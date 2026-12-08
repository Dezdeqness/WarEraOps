import { useContext } from "react";

import type { AppOrchestrator } from "../../bootstrap/orchestrator";
import { OrchestratorContext } from "./context";

export function useOrchestrator(): AppOrchestrator {
  const orchestrator = useContext(OrchestratorContext);

  if (!orchestrator) {
    throw new Error("useOrchestrator must be used within the context");
  }

  return orchestrator;
}
