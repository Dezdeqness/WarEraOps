import { useContext } from "react";

import { AppActionsContext } from "./context";
import type { AppActions } from "./index";

export function useAppActions(): AppActions {
  const actions = useContext(AppActionsContext);

  if (!actions) {
    throw new Error("useAppActions must be used within AppActionsProvider");
  }

  return actions;
}
