import type { ReactNode } from "react";
import { Provider } from "react-redux";

import type { AppRuntime } from "../bootstrap/runtime";
import { OrchestratorProvider } from "./orchestrator";

interface AppProvidersProps {
  runtime: AppRuntime;
  children: ReactNode;
}

export function AppProviders({ runtime, children }: AppProvidersProps) {
  return (
    <Provider store={runtime.store}>
      <OrchestratorProvider orchestrator={runtime.orchestrator}>{children}</OrchestratorProvider>
    </Provider>
  );
}
