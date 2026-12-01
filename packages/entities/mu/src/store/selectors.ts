import { createSelector } from "@reduxjs/toolkit";

import type { MuState } from "./types";

interface State {
  mu: MuState;
}

export const selectMuState = (state: State) => state.mu;

export const selectMilitaryUnits = (state: State) => state.mu.data;

export const selectMuError = (state: State) => state.mu.error;

export const selectMuStatus = (state: State) => state.mu.status;

export const selectMuLoading = (state: State) => state.mu.status === "loading";

export const selectMuUpdatedAt = (state: State) => state.mu.updatedAt;

export const selectActiveMilitaryUnits = createSelector([selectMilitaryUnits], (units) =>
  units.filter((unit) => unit.active),
);

export const selectInActiveMilitaryUnits = createSelector([selectMilitaryUnits], (units) =>
  units.filter((unit) => !unit.active),
);

export const selectSortedMilitaryUnits = createSelector([selectMilitaryUnits], (units) =>
  [...units].sort((a, b) => Number(b.active) - Number(a.active) || a.name.localeCompare(b.name)),
);
