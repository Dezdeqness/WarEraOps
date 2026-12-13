import { accessReducer } from "@entities/access";
import { muReducer } from "@entities/mu";
import { userPreferencesReducer } from "@entities/preferences";
import { configureStore } from "@reduxjs/toolkit";
import type { ApiClient } from "@shared/api";

export function createAppStore(api: ApiClient) {
  return configureStore({
    reducer: {
      access: accessReducer,
      mu: muReducer,
      userPreferences: userPreferencesReducer,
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
