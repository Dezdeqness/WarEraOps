import { selectMu, selectSelectedMuId } from "@entities/preferences";

import type { AppOrchestrator } from "../bootstrap/orchestrator";
import { STORE_IDS } from "../bootstrap/types";
import type { AppStore } from "../store/types";

function ignore(): void {}

export function createMuActions(store: AppStore, orchestrator: AppOrchestrator) {
  function loadMuList(): void {
    orchestrator.ensure(STORE_IDS.muList).catch(ignore);
  }

  function refreshMuList(): void {
    orchestrator.refresh(STORE_IDS.muList).catch(ignore);
  }

  function selectMilitaryUnit(muId: string): void {
    if (selectSelectedMuId(store.getState()) === muId) {
      return;
    }

    store.dispatch(selectMu(muId));

    orchestrator.setContext({
      ...orchestrator.getContext(),
      muId,
    });

    orchestrator.resetScope("mu");
    orchestrator.activateScope("mu");
  }

  return {
    loadMuList,
    refreshMuList,
    selectMilitaryUnit,
  };
}

export type MuActions = ReturnType<typeof createMuActions>;
