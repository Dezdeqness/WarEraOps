import { accessActions, fetchAccess } from "@entities/access";
import { fetchMilitaryUnits, muActions } from "@entities/mu";
import { initializeUserPreferences } from "@entities/preferences";
import type { StoreOrchestrator } from "@lib/store";

import type { AppStore } from "../store/types";
import type { ApplicationContext, AppStoreScope } from "./types";
import { STORE_IDS } from "./types";

export function registerStores(
  orchestrator: StoreOrchestrator<ApplicationContext, AppStoreScope>,
  store: AppStore,
): void {
  const { dispatch } = store;

  orchestrator.register({
    id: STORE_IDS.preferences,
    scope: "global",
    autoInitialize: true,
    strategy: {
      type: "once",
    },
    initialize: () => dispatch(initializeUserPreferences()),
  });

  // TODO(sign-in): refresh when the signed-in user changes.
  orchestrator.register({
    id: STORE_IDS.access,
    scope: "global",
    autoInitialize: false,
    strategy: {
      type: "on-demand",
    },
    refresh: async ({ signal }) => {
      await dispatch(fetchAccess(undefined, { signal })).unwrap();
    },
    reset: () => {
      dispatch(accessActions.reset());
    },
  });

  orchestrator.register({
    id: STORE_IDS.muList,
    scope: "global",
    autoInitialize: false,
    strategy: {
      type: "on-demand",
    },
    refresh: async ({ signal }) => {
      await dispatch(fetchMilitaryUnits(undefined, { signal })).unwrap();
    },
    reset: () => {
      dispatch(muActions.reset());
    },
  });
}
