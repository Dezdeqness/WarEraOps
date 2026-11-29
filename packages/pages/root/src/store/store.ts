import { muReducer } from "@entities/mu";
import { configureStore } from "@reduxjs/toolkit";
import type { ApiClient } from "@shared/api";

export function createAppStore(api: ApiClient) {
  return configureStore({
    reducer: {
      mu: muReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: {
            api,
          },
        },
      }),
  });
}
