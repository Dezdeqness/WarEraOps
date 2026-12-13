import { applicationLifecycle } from "@lib/lifecycle";
import { createApiClient } from "@shared/api";

import { createAppActions } from "../actions";
import { createAppStore } from "../store/store";
import { createAppBootstrap } from "./bootstrap";
import { createAppLifecycle } from "./lifecycle";
import { createAppOrchestrator } from "./orchestrator";

export interface AppRuntimeConfig {
  appName: string;
  baseUrl: string;
}

export function createAppRuntime(config: AppRuntimeConfig) {
  const api = createApiClient({
    baseUrl: config.baseUrl,
  });

  const store = createAppStore(api);

  const orchestrator = createAppOrchestrator(store);

  const lifecycle = createAppLifecycle(orchestrator, applicationLifecycle);

  const bootstrap = createAppBootstrap(store, orchestrator, lifecycle);

  const actions = createAppActions(store, orchestrator);

  function dispose(): void {
    lifecycle.stop();
    orchestrator.dispose();
  }

  return {
    appName: config.appName,
    api,
    store,
    orchestrator,
    bootstrap,
    lifecycle,
    actions,
    dispose,
  };
}

export type AppRuntime = ReturnType<typeof createAppRuntime>;
