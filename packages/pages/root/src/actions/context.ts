import { createContext } from "react";

import type { AppActions } from "./index";

export const AppActionsContext = createContext<AppActions | null>(null);
