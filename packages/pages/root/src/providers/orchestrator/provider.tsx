import type { PropsWithChildren } from "react";

import type { AppOrchestrator } from "../../bootstrap/orchestrator";
import { OrchestratorContext } from "./context";

interface OrchestratorProviderProps extends PropsWithChildren {
  orchestrator: AppOrchestrator;
}

export function OrchestratorProvider({ orchestrator, children }: OrchestratorProviderProps) {
  return (
    <OrchestratorContext.Provider value={orchestrator}>{children}</OrchestratorContext.Provider>
  );
}
