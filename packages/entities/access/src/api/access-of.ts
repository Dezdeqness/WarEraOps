import type { Access } from "@config/access";
import type { ApiClient } from "@shared/api";

import { mapAccess } from "./mapper";

export async function accessOf(api: ApiClient, signal?: AbortSignal): Promise<Access> {
  const response = await api.v1.accessOf(signal ? { signal } : {});

  if (!response.data) {
    throw new Error("Invalid access response");
  }

  return mapAccess(response.data);
}
