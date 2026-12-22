import { initialAsyncState } from "@lib/store";
import { createSlice } from "@reduxjs/toolkit";

import type { BattlesSnapshot } from "../model/types";
import { fetchBattles } from "./actions";

const EMPTY_SNAPSHOT: BattlesSnapshot = {
  battles: [],
  failed: [],
  collectedAt: null,
};

const initialState = initialAsyncState<BattlesSnapshot>(EMPTY_SNAPSHOT);

const slice = createSlice({
  name: "battles",
  initialState,
  reducers: {
    reset: () => initialAsyncState<BattlesSnapshot>(EMPTY_SNAPSHOT),
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBattles.pending, (state, action) => {
        state.requestId = action.meta.requestId;
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchBattles.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }

        state.data = action.payload.data;
        state.updatedAt = action.payload.updatedAt;
        state.status = "success";
        state.error = null;
        state.requestId = null;
      })
      .addCase(fetchBattles.rejected, (state, action) => {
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

export const battlesReducer = slice.reducer;
export const battlesActions = slice.actions;
