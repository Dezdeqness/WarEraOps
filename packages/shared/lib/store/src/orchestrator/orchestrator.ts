import { createScheduler } from "./scheduler";
import type {
  OrchestratorStatus,
  ScopeConfig,
  ScopeStatus,
  StoreOrchestrator,
  StoreOrchestratorOptions,
  StoreRegistration,
  StoreRuntimeState,
} from "./types";

interface StoreEntry<TContext, TScope extends string> {
  registration: StoreRegistration<TContext, TScope>;
  state: StoreRuntimeState;

  controller: AbortController | null;
  pending: Promise<void> | null;

  version: number;
}

function createRuntimeState(): StoreRuntimeState {
  return {
    status: "idle",
    initialized: false,
    active: false,
    lastUpdatedAt: null,
    error: null,
  };
}

export function createStoreOrchestrator<TContext, TScope extends string>(
  options: StoreOrchestratorOptions<TContext, TScope>,
): StoreOrchestrator<TContext, TScope> {
  const scheduler = createScheduler();

  const stores = new Map<string, StoreEntry<TContext, TScope>>();

  const scopeConfig = new Map(Object.entries(options.scopes) as [TScope, ScopeConfig<TContext>][]);

  const scopes = new Map<TScope, ScopeStatus>(
    [...scopeConfig.keys()].map((scope) => [scope, "inactive"]),
  );

  let status: OrchestratorStatus = "idle";
  let context = options.context;

  function register(registration: StoreRegistration<TContext, TScope>): void {
    assertNotDisposed();

    const { id, strategy } = registration;

    if (stores.has(id)) {
      throw new Error(`Store "${id}" is already registered`);
    }

    if (!scopeConfig.has(registration.scope)) {
      throw new Error(`Store "${id}" uses unknown scope "${registration.scope}"`);
    }

    if (!registration.initialize && !registration.refresh) {
      throw new Error(`Store "${id}" must provide initialize or refresh`);
    }

    if (strategy.type !== "once" && !registration.refresh) {
      throw new Error(`Store "${id}" must provide refresh`);
    }

    if (
      strategy.type === "polling" &&
      (!Number.isFinite(strategy.interval) || strategy.interval <= 0)
    ) {
      throw new Error(`Store "${id}" has an invalid polling interval`);
    }

    stores.set(id, {
      registration,
      state: createRuntimeState(),
      controller: null,
      pending: null,
      version: 0,
    });
  }

  function unregister(id: string): void {
    assertNotDisposed();

    const entry = getEntry(id);

    scheduler.cancel(id);
    cancelRequest(entry);

    stores.delete(id);
  }

  function getState(id: string): StoreRuntimeState | undefined {
    const entry = stores.get(id);

    return entry ? { ...entry.state } : undefined;
  }

  function cancelRequest(entry: StoreEntry<TContext, TScope>): void {
    entry.version += 1;

    if (!entry.controller || entry.controller.signal.aborted) {
      return;
    }

    entry.controller.abort();

    entry.state.status = entry.state.initialized ? "ready" : "idle";

    entry.state.error = null;
  }

  async function initializeStore(id: string): Promise<void> {
    assertNotDisposed();

    validateDependencies();

    const entry = getEntry(id);

    if (entry.state.initialized) {
      return;
    }

    await execute(id, "initialize");
  }

  function getContext(): Readonly<TContext> {
    return context;
  }

  function assertNotDisposed(): void {
    if (status === "disposed") {
      throw new Error("Store orchestrator is disposed");
    }
  }

  function getEntry(id: string): StoreEntry<TContext, TScope> {
    const entry = stores.get(id);

    if (!entry) {
      throw new Error(`Store "${id}" is not registered`);
    }

    return entry;
  }

  function activate(id: string): void {
    assertNotDisposed();

    const entry = getEntry(id);

    if (entry.state.active) {
      return;
    }

    entry.state.active = true;

    resumeEntry(entry);
  }

  function deactivate(id: string): void {
    assertNotDisposed();

    const entry = getEntry(id);

    entry.state.active = false;

    suspendEntry(entry);
  }

  function reset(id: string): void {
    assertNotDisposed();

    const entry = getEntry(id);

    deactivate(id);

    entry.state = createRuntimeState();

    entry.registration.reset?.();
  }

  function activateScope(scope: TScope): void {
    assertNotDisposed();

    if (getScopeStatus(scope) === "active") {
      return;
    }

    scopes.set(scope, "active");

    for (const entry of getScopeEntries(scope)) {
      resumeEntry(entry);
    }
  }

  function resumeScope(scope: TScope): void {
    assertNotDisposed();

    if (getScopeStatus(scope) !== "paused") {
      return;
    }

    scopes.set(scope, "active");

    for (const entry of getScopeEntries(scope)) {
      resumeEntry(entry);
    }
  }

  function pauseScope(scope: TScope): void {
    assertNotDisposed();

    if (getScopeStatus(scope) !== "active") {
      return;
    }

    scopes.set(scope, "paused");

    for (const entry of getScopeEntries(scope)) {
      suspendEntry(entry);
    }
  }

  function deactivateScope(scope: TScope): void {
    assertNotDisposed();

    scopes.set(scope, "inactive");

    for (const entry of getScopeEntries(scope)) {
      deactivate(entry.registration.id);
    }
  }

  function resetScope(scope: TScope): void {
    assertNotDisposed();

    scopes.set(scope, "inactive");

    for (const entry of getScopeEntries(scope)) {
      reset(entry.registration.id);
    }
  }

  function resetAll(): void {
    assertNotDisposed();

    for (const scope of scopes.keys()) {
      resetScope(scope);
    }
  }

  function canExecute(entry: StoreEntry<TContext, TScope>): boolean {
    return (
      status !== "paused" &&
      status !== "stopped" &&
      status !== "disposed" &&
      getScopeStatus(entry.registration.scope) === "active"
    );
  }

  function getScopeStatus(scope: TScope): ScopeStatus {
    return scopes.get(scope) ?? "inactive";
  }

  function getScopeEntries(scope: TScope): StoreEntry<TContext, TScope>[] {
    return [...stores.values()].filter((entry) => entry.registration.scope === scope);
  }

  function suspendEntry(entry: StoreEntry<TContext, TScope>): void {
    scheduler.cancel(entry.registration.id);
    cancelRequest(entry);
  }

  async function refreshAll(): Promise<void> {
    assertNotDisposed();

    const entries = [...stores.values()].filter(
      (entry) =>
        entry.state.active &&
        entry.state.initialized &&
        entry.registration.strategy.type !== "once" &&
        entry.registration.refresh !== undefined &&
        canExecute(entry),
    );

    await Promise.all(entries.map((entry) => refresh(entry.registration.id)));
  }

  async function refresh(id: string): Promise<void> {
    assertNotDisposed();

    validateDependencies();

    const entry = getEntry(id);

    await execute(id, entry.state.initialized ? "refresh" : "initialize");
  }

  async function ensure(id: string): Promise<void> {
    assertNotDisposed();

    const entry = getEntry(id);

    if (entry.pending && !entry.controller?.signal.aborted) {
      await entry.pending;
      return;
    }

    if (isFresh(entry)) {
      return;
    }

    await refresh(id);
  }

  function isFresh(entry: StoreEntry<TContext, TScope>): boolean {
    const { strategy } = entry.registration;
    const { initialized, lastUpdatedAt } = entry.state;

    if (!initialized || lastUpdatedAt === null) {
      return false;
    }

    switch (strategy.type) {
      case "once":
        return true;

      case "on-demand":
        return Date.now() - lastUpdatedAt < (strategy.staleTime ?? 0);

      case "polling":
        return Date.now() - lastUpdatedAt < strategy.interval;
    }
  }

  function setContext(nextContext: TContext): void {
    assertNotDisposed();

    const previousContext = context;

    context = nextContext;

    for (const [scope, { contextKeys }] of scopeConfig) {
      const changed = contextKeys.some((key) => !Object.is(previousContext[key], nextContext[key]));

      if (!changed) {
        continue;
      }

      const wasPaused = getScopeStatus(scope) === "paused";

      if (isScopeReady(scope, previousContext)) {
        resetScope(scope);
      }

      if (isScopeReady(scope, context)) {
        enableScope(scope, wasPaused);
      }
    }
  }

  function isScopeReady(scope: TScope, target: TContext): boolean {
    const config = scopeConfig.get(scope);

    return (
      config !== undefined &&
      config.contextKeys.every((key) => target[key] !== null && target[key] !== undefined)
    );
  }

  function enableScope(scope: TScope, keepPaused: boolean): void {
    if (keepPaused) {
      scopes.set(scope, "paused");
    } else {
      activateScope(scope);
    }

    for (const entry of getScopeEntries(scope)) {
      activate(entry.registration.id);
    }
  }

  function enableReadyScopes(): void {
    for (const scope of scopeConfig.keys()) {
      if (isScopeReady(scope, context)) {
        enableScope(scope, getScopeStatus(scope) === "paused");
      }
    }
  }

  function start(): void {
    assertNotDisposed();

    if (status === "running") {
      return;
    }

    status = "running";

    enableReadyScopes();
    resumePolling();
  }

  function pause(): void {
    assertNotDisposed();

    if (status !== "running") {
      return;
    }

    status = "paused";

    scheduler.cancelAll();

    for (const entry of stores.values()) {
      cancelRequest(entry);
    }
  }

  function resume(): void {
    assertNotDisposed();

    if (status !== "paused") {
      return;
    }

    status = "running";

    resumePolling();
  }

  function stop(): void {
    assertNotDisposed();

    status = "stopped";

    scheduler.cancelAll();

    for (const entry of stores.values()) {
      entry.state.active = false;

      cancelRequest(entry);
    }
  }

  function dispose(): void {
    if (status === "disposed") {
      return;
    }

    stop();

    status = "disposed";

    stores.clear();
    scopes.clear();
  }

  async function execute(id: string, mode: "initialize" | "refresh"): Promise<void> {
    assertNotDisposed();

    const entry = getEntry(id);
    const { registration } = entry;

    if (!canExecute(entry)) {
      throw new Error(`Store "${id}" execution is suspended`);
    }

    const initialVersion = entry.version;

    await waitForCancelledRequest(entry);

    if (stores.get(id) !== entry || !canExecute(entry)) {
      throw new Error(`Store "${id}" execution interrupted`);
    }

    if (entry.pending && !entry.controller?.signal.aborted) {
      return entry.pending;
    }

    if (entry.version !== initialVersion || entry.pending) {
      throw new Error(`Store "${id}" execution interrupted`);
    }

    if (mode === "initialize" && entry.state.initialized) {
      return;
    }

    const handler =
      mode === "initialize"
        ? (registration.initialize ?? registration.refresh)
        : registration.refresh;

    if (!handler) {
      throw new Error(`Store "${id}" does not support ${mode}`);
    }

    scheduler.cancel(id);

    const controller = new AbortController();
    const version = ++entry.version;
    const requestContext = context;

    entry.controller = controller;

    entry.state.status = mode === "initialize" ? "initializing" : "refreshing";

    entry.state.error = null;

    function isCurrent(): boolean {
      return stores.get(id) === entry && entry.version === version && !controller.signal.aborted;
    }

    function assertCurrent(): void {
      if (!isCurrent() || !canExecute(entry)) {
        throw new Error(`Store "${id}" execution interrupted`);
      }
    }

    const request = Promise.resolve()
      .then(async () => {
        assertCurrent();

        await initializeDependencies(entry);

        assertCurrent();

        await handler({
          signal: controller.signal,
          context: requestContext,
        });

        assertCurrent();

        entry.state.initialized = true;
        entry.state.status = "ready";
        entry.state.lastUpdatedAt = Date.now();
        entry.state.error = null;
      })
      .catch((error: unknown) => {
        if (isCurrent()) {
          entry.state.status = "error";
          entry.state.error = error;
        }

        throw error;
      })
      .finally(() => {
        if (entry.controller !== controller) {
          return;
        }

        entry.controller = null;
        entry.pending = null;

        if (stores.get(id) === entry) {
          scheduleNext(entry);
        }
      });

    entry.pending = request;

    return request;
  }

  async function initialize(): Promise<void> {
    assertNotDisposed();

    validateDependencies();

    const entries = [...stores.values()].filter(
      (entry) => entry.registration.autoInitialize === true && canExecute(entry),
    );

    await Promise.all(entries.map((entry) => initializeStore(entry.registration.id)));
  }

  async function initializeDependencies(entry: StoreEntry<TContext, TScope>): Promise<void> {
    const dependencies = entry.registration.dependencies ?? [];

    await Promise.all(dependencies.map((id) => initializeStore(id)));
  }

  function validateDependencies(): void {
    const visited = new Set<string>();
    const visiting = new Set<string>();

    function visit(id: string, path: string[]): void {
      if (visiting.has(id)) {
        throw new Error(`Circular store dependency: ${[...path, id].join(" -> ")}`);
      }

      if (visited.has(id)) {
        return;
      }

      const entry = getEntry(id);

      visiting.add(id);

      for (const dependency of entry.registration.dependencies ?? []) {
        visit(dependency, [...path, id]);
      }

      visiting.delete(id);
      visited.add(id);
    }

    for (const id of stores.keys()) {
      visit(id, []);
    }
  }

  function canPoll(entry: StoreEntry<TContext, TScope>): boolean {
    return (
      status === "running" &&
      entry.state.active &&
      entry.registration.strategy.type === "polling" &&
      canExecute(entry)
    );
  }

  function scheduleNext(entry: StoreEntry<TContext, TScope>, immediate = false): void {
    const { id, strategy } = entry.registration;

    if (stores.get(id) !== entry) {
      return;
    }

    scheduler.cancel(id);

    if (!canPoll(entry) || strategy.type !== "polling" || entry.pending) {
      return;
    }

    scheduler.schedule(id, immediate ? 0 : strategy.interval, () => {
      if (stores.get(id) !== entry || !canPoll(entry)) {
        return;
      }

      void refresh(id).catch(() => {
        if (stores.get(id) === entry && canPoll(entry) && !entry.pending && !scheduler.has(id)) {
          scheduleNext(entry);
        }
      });
    });
  }

  function resumeEntry(entry: StoreEntry<TContext, TScope>): void {
    const { strategy } = entry.registration;

    if (strategy.type !== "polling" || !canPoll(entry)) {
      return;
    }

    const immediate = !isFresh(entry) || strategy.refreshOnResume === true;

    const pending = entry.pending;

    if (pending) {
      const version = entry.version;

      const resumeAfterRequest = () => {
        if (
          stores.get(entry.registration.id) === entry &&
          entry.version === version &&
          canPoll(entry)
        ) {
          scheduleNext(entry, immediate);
        }
      };

      void pending.then(resumeAfterRequest, resumeAfterRequest);

      return;
    }

    scheduleNext(entry, immediate);
  }

  function resumePolling(): void {
    for (const entry of stores.values()) {
      resumeEntry(entry);
    }
  }

  async function waitForCancelledRequest(entry: StoreEntry<TContext, TScope>): Promise<void> {
    const pending = entry.pending;

    if (!pending || !entry.controller?.signal.aborted) {
      return;
    }

    try {
      await pending;
    } catch {
      // Intentionally ignored
    }
  }

  return {
    register,
    unregister,

    initialize,
    initializeStore,

    ensure,
    refresh,
    refreshAll,

    activate,
    deactivate,
    reset,

    activateScope,
    deactivateScope,
    pauseScope,
    resumeScope,
    resetScope,

    start,
    pause,
    resume,
    stop,

    setContext,
    getContext,

    getState,
    resetAll,
    dispose,
  };
}
