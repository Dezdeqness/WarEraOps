import type { ApplicationLifecycle, ApplicationState, LifecycleUnsubscribe } from "@lib/lifecycle";

import type { AppOrchestrator } from "./orchestrator";

export function createAppLifecycle(orchestrator: AppOrchestrator, lifecycle: ApplicationLifecycle) {
  let unsubscribe: LifecycleUnsubscribe | null = null;

  function handleState(state: ApplicationState): void {
    switch (state) {
      case "active":
        orchestrator.resume();
        break;

      case "inactive":
      case "background":
        orchestrator.pause();
        break;

      case "unknown":
        break;
    }
  }

  function start(): void {
    if (unsubscribe) {
      return;
    }

    unsubscribe = lifecycle.subscribe(handleState);

    handleState(lifecycle.getState());
  }

  function stop(): void {
    unsubscribe?.();
    unsubscribe = null;
  }

  return {
    start,
    stop,
  };
}

export type AppLifecycle = ReturnType<typeof createAppLifecycle>;
