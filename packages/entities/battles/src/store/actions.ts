import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ApiClient } from "@shared/api";

import { battlesOf } from "../api/battles-of";
import type { BattlesSnapshot } from "../model/types";

export const fetchBattles = createAsyncThunk<
  {
    data: BattlesSnapshot;
    updatedAt: number;
  },
  void,
  {
    extra: {
      api: ApiClient;
    };
  }
>("battles/fetchBattles", async (_, { extra, signal }) => {
  const data = await battlesOf(extra.api, signal);

  return {
    data,
    updatedAt: Date.now(),
  };
});
