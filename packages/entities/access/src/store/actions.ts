import type { Access } from "@config/access";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ApiClient } from "@shared/api";

import { accessOf } from "../api/access-of";

export const fetchAccess = createAsyncThunk<
  {
    data: Access;
    updatedAt: number;
  },
  void,
  {
    extra: {
      api: ApiClient;
    };
  }
>("access/fetchAccess", async (_, { extra, signal }) => {
  const data = await accessOf(extra.api, signal);

  return {
    data,
    updatedAt: Date.now(),
  };
});
