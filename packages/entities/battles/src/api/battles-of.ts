import type { ApiClient } from "@shared/api";

import type { BattlesSnapshot } from "../model/types";
import { mapBattlesSnapshot } from "./mapper";

export async function battlesOf(api: ApiClient, signal?: AbortSignal): Promise<BattlesSnapshot> {
  const response = await api.v1.battles(signal ? { signal } : {});

  if (!response.data) {
    throw new Error("Invalid battles response");
  }

  return mapBattlesSnapshot(response.data);
}
