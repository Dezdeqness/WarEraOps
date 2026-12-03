import type { UserPreferencesState } from "./types";

interface State {
  userPreferences: UserPreferencesState;
}

export const selectUserPreferencesState = (state: State) => state.userPreferences;

export const selectUserPreferences = (state: State) => state.userPreferences.data;

export const selectUserPreferencesInitialized = (state: State) => state.userPreferences.initialized;

export const selectSelectedMuId = (state: State) => state.userPreferences.data.selectedMuId;
