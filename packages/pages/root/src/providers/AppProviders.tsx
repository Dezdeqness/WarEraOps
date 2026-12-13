import type { PropsWithChildren } from "react";
import { Provider } from "react-redux";

import { AppActionsProvider } from "../actions";
import type { AppRuntime } from "../bootstrap/runtime";

interface AppProvidersProps extends PropsWithChildren {
  runtime: AppRuntime;
}

export function AppProviders({ runtime, children }: AppProvidersProps) {
  return (
    <Provider store={runtime.store}>
      <AppActionsProvider actions={runtime.actions}>{children}</AppActionsProvider>
    </Provider>
  );
}
