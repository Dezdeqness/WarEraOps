export type AppStoreScope = "global" | "mu" | "user";

export interface ApplicationContext {
  muId: string | null;
  userId: string | null;
}

export const STORE_IDS = {
  preferences: "preferences",
  muList: "mu-list",
  access: "access",
} as const;

export type BootstrapStatus = "idle" | "initializing" | "ready" | "error";

export interface BootstrapState {
  status: BootstrapStatus;
  error: Error | null;
}
