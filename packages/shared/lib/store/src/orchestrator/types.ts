export type RefreshStrategy =
  | {
      type: "once";
    }
  | {
      type: "on-demand";
      staleTime?: number;
    }
  | {
      type: "polling";
      interval: number;
      refreshOnResume?: boolean;
    };

export interface StoreContext<TContext> {
  signal: AbortSignal;
  context: Readonly<TContext>;
}

export interface StoreRegistration<TContext, TScope extends string> {
  id: string;
  scope: TScope;

  initialize?: (context: StoreContext<TContext>) => Promise<void> | void;
  refresh?: (context: StoreContext<TContext>) => Promise<void> | void;
  reset?: () => void;

  dependencies?: readonly string[];
  autoInitialize?: boolean;

  strategy: RefreshStrategy;
}

export interface ScopeConfig<TContext> {
  contextKeys: readonly (keyof TContext)[];
}

export interface StoreOrchestratorOptions<TContext, TScope extends string> {
  context: TContext;
  scopes: Record<TScope, ScopeConfig<TContext>>;
}

export type ScopeStatus = "active" | "paused" | "inactive";

export type OrchestratorStatus = "idle" | "running" | "paused" | "stopped" | "disposed";

export type StoreStatus = "idle" | "initializing" | "refreshing" | "ready" | "error";

export interface StoreRuntimeState {
  status: StoreStatus;

  initialized: boolean;
  active: boolean;

  lastUpdatedAt: number | null;
  error: unknown;
}

export interface StoreOrchestrator<TContext, TScope extends string> {
  register(store: StoreRegistration<TContext, TScope>): void;
  unregister(id: string): void;

  initialize(): Promise<void>;
  initializeStore(id: string): Promise<void>;

  ensure(id: string): Promise<void>;
  refresh(id: string): Promise<void>;
  refreshAll(): Promise<void>;

  activate(id: string): void;
  deactivate(id: string): void;
  reset(id: string): void;

  activateScope(scope: TScope): void;
  deactivateScope(scope: TScope): void;
  pauseScope(scope: TScope): void;
  resumeScope(scope: TScope): void;
  resetScope(scope: TScope): void;

  start(): void;
  pause(): void;
  resume(): void;
  stop(): void;

  setContext(context: TContext): void;
  getContext(): Readonly<TContext>;

  getState(id: string): StoreRuntimeState | undefined;
  resetAll(): void;
  dispose(): void;
}
