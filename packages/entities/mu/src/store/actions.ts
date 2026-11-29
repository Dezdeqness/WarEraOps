import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ApiClient } from "@shared/api";

import { servedMu } from "../api/served-mu";
import type { MilitaryUnit } from "../model/types";

export const fetchMilitaryUnits = createAsyncThunk<
  {
    data: MilitaryUnit[];
    updatedAt: number;
  },
  void,
  {
    extra: {
      api: ApiClient;
    };
  }
>("mu/fetchServedMilitaryUnits", async (_, { extra, signal }) => {
  const data = await servedMu(extra.api, signal);

  return {
    data,
    updatedAt: Date.now(),
  };
});
