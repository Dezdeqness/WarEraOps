import type { createAppStore } from "./store";

export type AppStore = ReturnType<typeof createAppStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
