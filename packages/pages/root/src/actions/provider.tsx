import type { PropsWithChildren } from "react";

import { AppActionsContext } from "./context";
import type { AppActions } from "./index";

interface AppActionsProviderProps extends PropsWithChildren {
  actions: AppActions;
}

export function AppActionsProvider({ actions, children }: AppActionsProviderProps) {
  return <AppActionsContext.Provider value={actions}>{children}</AppActionsContext.Provider>;
}
