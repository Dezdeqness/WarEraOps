import type { Navigation, NavigationArguments } from "@lib/navigation";
import type { DataRouter, Location } from "react-router";
import { generatePath } from "react-router";

import type { AppRoutes } from "../routes";
import { appRoutes, INITIAL_ROUTE } from "../routes";
import { isWebModalRoute } from "./modals";

export interface WebHistoryState {
  backgroundLocation?: Location;
}

export function readHistoryState(state: unknown): WebHistoryState {
  return typeof state === "object" && state !== null ? (state as WebHistoryState) : {};
}

export function createWebNavigation(router: DataRouter): Navigation<AppRoutes> {
  function go(replace: boolean, ...[route, params]: NavigationArguments<AppRoutes>): void {
    const current = router.state.location;

    const state: WebHistoryState = {};

    if (isWebModalRoute(route)) {
      state.backgroundLocation = readHistoryState(current.state).backgroundLocation ?? current;
    }

    const path = generatePath(appRoutes[route].path, params as Record<string, string> | undefined);

    void router.navigate(path, { replace, state });
  }

  const navigation: Navigation<AppRoutes> = {
    navigate: (...args) => go(false, ...args),
    replace: (...args) => go(true, ...args),

    canGoBack() {
      const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;

      return idx > 0;
    },

    back() {
      if (navigation.canGoBack()) {
        void router.navigate(-1);

        return;
      }

      navigation.replace(INITIAL_ROUTE);
    },
  };

  return navigation;
}
