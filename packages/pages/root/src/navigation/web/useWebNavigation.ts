import type { Navigation, NavigationArguments } from "@lib/navigation";
import type { Location } from "react-router";
import { useLocation, useNavigate } from "react-router";

import type { AppRoutes } from "../routes";
import { WEB_ROUTES } from "./routes";

type AppNavigationArguments = NavigationArguments<AppRoutes>;

export interface NavigationHistoryState {
  appDepth: number;
  backgroundLocation?: Location;
}

export function useWebNavigation(): Navigation<AppRoutes> {
  const routerNavigate = useNavigate();
  const location = useLocation();

  const historyState = location.state as NavigationHistoryState | null;

  const depth = historyState?.appDepth ?? 0;

  function navigate(...[route]: AppNavigationArguments): void {
    const state: NavigationHistoryState = {
      appDepth: depth + 1,
    };

    if (route === "select-mu") {
      state.backgroundLocation = historyState?.backgroundLocation ?? location;
    }

    routerNavigate(WEB_ROUTES[route], { state });
  }

  function replace(...[route]: AppNavigationArguments): void {
    routerNavigate(WEB_ROUTES[route], {
      replace: true,
      state: {
        appDepth: depth,
      },
    });
  }

  function canGoBack(): boolean {
    return depth > 0;
  }

  function back(): void {
    if (canGoBack()) {
      routerNavigate(-1);

      return;
    }

    replace("main");
  }

  return {
    navigate,
    replace,
    back,
    canGoBack,
  };
}
