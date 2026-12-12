import { selectMu, selectSelectedMuId } from "@entities/preferences";

import type { AppOrchestrator } from "../bootstrap/orchestrator";
import { STORE_IDS } from "../bootstrap/types";
import type { AppStore } from "../store/types";

export function createMuActions(store: AppStore, orchestrator: AppOrchestrator) {
  function resumeScopes(): void {
    orchestrator.resumeScope("mu");
    orchestrator.resumeScope("user");
  }

  async function openMuSelection(): Promise<void> {
    orchestrator.pauseScope("mu");
    orchestrator.pauseScope("user");

    await orchestrator.ensure(STORE_IDS.muList);
  }

  function cancelMuSelection(): void {
    resumeScopes();
  }

  function selectMilitaryUnit(muId: string): void {
    const currentMuId = selectSelectedMuId(store.getState());

    if (currentMuId === muId) {
      resumeScopes();
      return;
    }

    store.dispatch(selectMu(muId));

    orchestrator.resetScope("user");
    orchestrator.resetScope("mu");

    orchestrator.setContext({
      ...orchestrator.getContext(),
      muId,
      userId: null,
    });

    orchestrator.activateScope("mu");
  }

  async function refreshMuList(): Promise<void> {
    await orchestrator.refresh(STORE_IDS.muList);
  }

  return {
    openMuSelection,
    cancelMuSelection,
    selectMilitaryUnit,
    refreshMuList,
  };
}

export type MuActions = ReturnType<typeof createMuActions>;
