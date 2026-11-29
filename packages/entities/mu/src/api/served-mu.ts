import { type ApiClient } from "@shared/api";

import { mapMilitaryUnit } from "./mapper";

export async function servedMu(api: ApiClient, signal?: AbortSignal) {
  const response = await api.v1.servedMus(signal ? { signal } : {});

  if (!response.data) {
    throw new Error("Invalid military units response");
  }

  return response.data.mus.map(mapMilitaryUnit);
}
