import { selectSelectedMuId } from "@entities/preferences";

import type { AppStore } from "../store/types";
import type { AppLifecycle } from "./lifecycle";
import type { AppOrchestrator } from "./orchestrator";

export function createAppBootstrap(
  store: AppStore,
  orchestrator: AppOrchestrator,
  lifecycle: AppLifecycle,
) {
  let initialized = false;

  let pending: Promise<void> | null = null;

  function initialize(): Promise<void> {
    if (initialized) {
      return Promise.resolve();
    }

    if (pending) {
      return pending;
    }

    pending = Promise.resolve()
      .then(async () => {
        orchestrator.activateScope("global");
        orchestrator.start();

        await orchestrator.initialize();

        const muId = selectSelectedMuId(store.getState());

        orchestrator.setContext({
          muId,
          userId: null,
        });

        if (muId) {
          orchestrator.activateScope("global");
        }
        lifecycle.start();

        initialized = true;
      })
      .finally(() => {
        pending = null;
      });

    return pending;
  }

  function isInitialized(): boolean {
    return initialized;
  }

  return {
    initialize,
    isInitialized,
  };
}

export type AppBootstrap = ReturnType<typeof createAppBootstrap>;
