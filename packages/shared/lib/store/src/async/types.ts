export type AsyncStatus = "idle" | "loading" | "success" | "error";

export interface AsyncState<T> {
  data: T;
  status: AsyncStatus;
  error: string | null;
  updatedAt: number | null;
  requestId: string | null;
}
