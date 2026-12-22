import type { ApiClient } from "@shared/api";

import type { GameData } from "../model/types";
import { mapGameData } from "./mapper";

export async function gameDataOf(api: ApiClient, signal?: AbortSignal): Promise<GameData> {
  const response = await api.v1.static(signal ? { signal } : {});

  if (!response.data) {
    throw new Error("Invalid game data response");
  }

  return mapGameData(response.data);
}
