import { useState } from "react";

import { useAppActions } from "../actions";
import type { AppNavigationController, AppRoute } from "./types";

export function useAppNavigation(): AppNavigationController {
  const { mu } = useAppActions();

  const [route, setRoute] = useState<AppRoute>("main");

  function openMuSelection(): void {
    void mu.openMuSelection().catch(() => {});

    setRoute("select-mu");
  }

  function cancelMuSelection(): void {
    mu.cancelMuSelection();

    setRoute("main");
  }

  function selectMilitaryUnit(muId: string): void {
    mu.selectMilitaryUnit(muId);

    setRoute("main");
  }

  return {
    route,
    openMuSelection,
    cancelMuSelection,
    selectMilitaryUnit,
  };
}
