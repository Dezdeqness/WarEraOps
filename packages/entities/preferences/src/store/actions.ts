import type { ThunkAction, UnknownAction } from "@reduxjs/toolkit";

import { getUserPreferences, saveUserPreferences } from "../api/repository";
import { userPreferencesActions } from "./slice";
import type { UserPreferencesState } from "./types";

interface State {
  userPreferences: UserPreferencesState;
}

type UserPreferencesThunk = ThunkAction<void, State, unknown, UnknownAction>;

export function initializeUserPreferences(): UserPreferencesThunk {
  return (dispatch) => {
    const preferences = getUserPreferences();

    dispatch(userPreferencesActions.initialize(preferences));
  };
}

export function selectMu(id: string | null): UserPreferencesThunk {
  return (dispatch, getState) => {
    const userPreferences = {
      ...getState().userPreferences.data,
      selectedMuId: id,
    };

    saveUserPreferences(userPreferences);

    dispatch(userPreferencesActions.setSelectedMuId(id));
  };
}
