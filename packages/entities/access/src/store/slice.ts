import type { Access } from "@config/access";
import { DEFAULT_ACCESS } from "@config/access";
import { initialAsyncState } from "@lib/store";
import { createSlice } from "@reduxjs/toolkit";

import { fetchAccess } from "./actions";

const initialState = initialAsyncState<Access>(DEFAULT_ACCESS);

const slice = createSlice({
  name: "access",
  initialState,
  reducers: {
    reset: () => initialAsyncState<Access>(DEFAULT_ACCESS),
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccess.pending, (state, action) => {
        state.requestId = action.meta.requestId;
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchAccess.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }

        state.data = action.payload.data;
        state.updatedAt = action.payload.updatedAt;
        state.status = "success";
        state.error = null;
        state.requestId = null;
      })
      .addCase(fetchAccess.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) {
          return;
        }

        state.requestId = null;

        if (action.meta.aborted) {
          state.status = state.updatedAt !== null ? "success" : "idle";
          state.error = null;

          return;
        }

        // The last answer stays in place; with none yet, only the default (All battles).
        state.status = "error";
        state.error = action.error.message ?? "Unknown error";
      });
  },
});

export const accessReducer = slice.reducer;
export const accessActions = slice.actions;
