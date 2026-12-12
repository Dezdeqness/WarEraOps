import type { AppOrchestrator } from "../bootstrap/orchestrator";
import type { AppStore } from "../store/types";
import { createMuActions } from "./mu";

export function createAppActions(store: AppStore, orchestrator: AppOrchestrator) {
  return {
    mu: createMuActions(store, orchestrator),
  };
}

export type AppActions = ReturnType<typeof createAppActions>;

export { useAppActions } from "./hooks";
export { AppActionsProvider } from "./provider";
