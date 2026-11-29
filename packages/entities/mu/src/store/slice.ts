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
      .addCase(fetchMilitaryUnits.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMilitaryUnits.fulfilled, (state, action) => {
        state.data = action.payload.data;
        state.updatedAt = action.payload.updatedAt;
        state.status = "success";
      })
      .addCase(fetchMilitaryUnits.rejected, (state, action) => {
        state.status = action.meta.aborted
          ? state.updatedAt === null
            ? "idle"
            : "success"
          : "error";

        state.error = action.meta.aborted ? null : (action.error.message ?? "Unknown error");
      });
  },
});

export const muReducer = slice.reducer;
export const muActions = slice.actions;
