import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { UserPreferences } from "../model/types";
import type { UserPreferencesState } from "./types";

const initialState: UserPreferencesState = {
  data: {
    selectedMuId: null,
  },
  initialized: false,
};

const slice = createSlice({
  name: "userPreferences",
  initialState,
  reducers: {
    initialize(state, action: PayloadAction<UserPreferences>) {
      state.data = action.payload;
      state.initialized = true;
    },

    setSelectedMuId(state, action: PayloadAction<string | null>) {
      state.data.selectedMuId = action.payload;
    },

    reset() {
      return initialState;
    },
  },
});

export const userPreferencesReducer = slice.reducer;
export const userPreferencesActions = slice.actions;
