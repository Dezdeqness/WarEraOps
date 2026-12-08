import { createContext } from "react";

import type { AppOrchestrator } from "../../bootstrap/orchestrator";

export const OrchestratorContext = createContext<AppOrchestrator | null>(null);
