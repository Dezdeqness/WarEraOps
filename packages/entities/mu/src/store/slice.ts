import { initialAsyncState } from "@lib/store";
import { createSlice } from "@reduxjs/toolkit";

import type { MilitaryUnit } from "../model/types";
import { fetchMilitaryUnits } from "./actions";

const initialState = initialAsyncState<MilitaryUnit[]>([]);

const slice = createSlice({
  name: "mu",
  initialState,
  reducers: {
    reset: () => initialAsyncState<MilitaryUnit[]>([]),
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMilitaryUnits.pending, (state, action) => {
        state.requestId = action.meta.requestId;
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMilitaryUnits.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }

        state.data = action.payload.data;
        state.updatedAt = action.payload.updatedAt;
        state.status = "success";
        state.error = null;
        state.requestId = null;
      })
      .addCase(fetchMilitaryUnits.rejected, (state, action) => {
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

export const muReducer = slice.reducer;
export const muActions = slice.actions;
