import { createSelector } from "@reduxjs/toolkit";

import type { BattlesState } from "./types";

interface State {
  battles: BattlesState;
}

export const selectBattlesState = (state: State) => state.battles;

export const selectBattles = (state: State) => state.battles.data.battles;

export const selectBattlesStatus = (state: State) => state.battles.status;

export const selectBattlesError = (state: State) => state.battles.error;

export const selectBattlesCollectedAt = (state: State) => state.battles.data.collectedAt;

export const selectFailedBattleIds = (state: State) => state.battles.data.failed;

export const selectBattlesById = createSelector([selectBattles], (battles) =>
  Object.fromEntries(battles.map((battle) => [battle.id, battle])),
);

export const selectBattle = (state: State, id: string) => selectBattlesById(state)[id] ?? null;
