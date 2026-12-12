import type { Navigation, RouteArguments, RouteName } from "@lib/navigation";
import { useLocation, useNavigate } from "react-router";

import type { AppRoutes } from "../routes";
import { WEB_ROUTES } from "./routes";

type AppRouteName = RouteName<AppRoutes>;

interface NavigationHistoryState {
  appDepth: number;
}

export function useWebNavigation(): Navigation<AppRoutes> {
  const routerNavigate = useNavigate();
  const location = useLocation();

  const historyState = location.state as NavigationHistoryState | null;

  const depth = historyState?.appDepth ?? 0;

  function navigate<TRoute extends AppRouteName>(
    route: TRoute,
    ..._args: RouteArguments<AppRoutes, TRoute>
  ): void {
    routerNavigate(WEB_ROUTES[route], {
      state: {
        appDepth: depth + 1,
      },
    });
  }

  function replace<TRoute extends AppRouteName>(
    route: TRoute,
    ..._args: RouteArguments<AppRoutes, TRoute>
  ): void {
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
