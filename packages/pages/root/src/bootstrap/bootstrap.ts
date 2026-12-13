import { selectSelectedMuId } from "@entities/preferences";

import type { AppStore } from "../store/types";
import type { AppLifecycle } from "./lifecycle";
import type { AppOrchestrator } from "./orchestrator";
import { STORE_IDS } from "./types";

function ignore(): void {}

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
        orchestrator.start();

        orchestrator.ensure(STORE_IDS.access).catch(ignore);

        await orchestrator.initialize();

        orchestrator.setContext({
          ...orchestrator.getContext(),
          muId: selectSelectedMuId(store.getState()),
        });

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
