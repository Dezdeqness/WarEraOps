import type { PropsWithChildren } from "react";
import { Provider } from "react-redux";

import { AppActionsProvider } from "../actions";
import type { AppRuntime } from "../bootstrap/runtime";
import { AppNameProvider } from "./AppName";

interface AppProvidersProps extends PropsWithChildren {
  runtime: AppRuntime;
}

export function AppProviders({ runtime, children }: AppProvidersProps) {
  return (
    <Provider store={runtime.store}>
      <AppNameProvider appName={runtime.appName}>
        <AppActionsProvider actions={runtime.actions}>{children}</AppActionsProvider>
      </AppNameProvider>
    </Provider>
  );
}
