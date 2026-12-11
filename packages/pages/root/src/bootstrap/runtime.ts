import { createApiClient } from "@shared/api";

import { createAppStore } from "../store/store";
import { createAppOrchestrator } from "./orchestrator";

export interface AppRuntimeConfig {
  baseUrl: string;
}

export function createAppRuntime(config: AppRuntimeConfig) {
  const api = createApiClient({
    baseUrl: config.baseUrl,
  });

  const store = createAppStore(api);

  const orchestrator = createAppOrchestrator(store);

  function dispose() {
    orchestrator.dispose();
  }

  return {
    api,
    store,
    orchestrator,
    dispose,
  };
}

export type AppRuntime = ReturnType<typeof createAppRuntime>;
