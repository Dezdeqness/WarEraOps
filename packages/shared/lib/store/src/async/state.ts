import type { AsyncState } from "./types";

export function initialAsyncState<T>(data: T): AsyncState<T> {
  return {
    data,
    status: "idle",
    error: null,
    updatedAt: null,
    requestId: null,
  };
}
