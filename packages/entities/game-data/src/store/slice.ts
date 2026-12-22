import { initialAsyncState } from "@lib/store";
import { createSlice } from "@reduxjs/toolkit";

import type { GameData } from "../model/types";
import { fetchGameData } from "./actions";

const EMPTY_GAME_DATA: GameData = {
  version: null,
  countries: {},
  regions: {},
  round: null,
};

const initialState = initialAsyncState<GameData>(EMPTY_GAME_DATA);

const slice = createSlice({
  name: "gameData",
  initialState,
  reducers: {
    reset: () => initialAsyncState<GameData>(EMPTY_GAME_DATA),
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGameData.pending, (state, action) => {
        state.requestId = action.meta.requestId;
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchGameData.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }

        state.data = action.payload.data;
        state.updatedAt = action.payload.updatedAt;
        state.status = "success";
        state.error = null;
        state.requestId = null;
      })
      .addCase(fetchGameData.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }

        state.requestId = null;

        if (action.meta.aborted) {
          state.status = state.updatedAt !== null ? "success" : "idle";
          state.error = null;

          return;
        }

        state.status = "error";
        state.error = action.error.message ?? "Unknown error";
      });
  },
});

export const gameDataReducer = slice.reducer;
export const gameDataActions = slice.actions;
