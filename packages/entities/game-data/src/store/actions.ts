import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ApiClient } from "@shared/api";

import { gameDataOf } from "../api/game-data-of";
import type { GameData } from "../model/types";

export const fetchGameData = createAsyncThunk<
  {
    data: GameData;
    updatedAt: number;
  },
  void,
  {
    extra: {
      api: ApiClient;
    };
  }
>("gameData/fetchGameData", async (_, { extra, signal }) => {
  const data = await gameDataOf(extra.api, signal);

  return {
    data,
    updatedAt: Date.now(),
  };
});
