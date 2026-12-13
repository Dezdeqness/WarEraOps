import { createStoreOrchestrator } from "@lib/store";

import type { AppStore } from "../store/types";
import { registerStores } from "./register";
import type { ApplicationContext, AppStoreScope } from "./types";

export function createAppOrchestrator(store: AppStore) {
  const orchestrator = createStoreOrchestrator<ApplicationContext, AppStoreScope>({
    context: {
      muId: null,
      userId: null,
    },
    scopes: {
      global: { contextKeys: [] },
      mu: { contextKeys: ["muId"] },
      user: { contextKeys: ["userId"] },
    },
  });

  registerStores(orchestrator, store);

  return orchestrator;
}

export type AppOrchestrator = ReturnType<typeof createAppOrchestrator>;
