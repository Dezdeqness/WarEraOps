import type { RouteName } from "@lib/navigation";
import { matchPath } from "react-router";

import type { AppRoutes } from "../routes";
import { appRoutes } from "../routes";

export const webModalRoutes = ["select-mu"] as const satisfies readonly RouteName<AppRoutes>[];

export type WebModalRoute = (typeof webModalRoutes)[number];

export function isWebModalRoute(route: RouteName<AppRoutes>): route is WebModalRoute {
  return (webModalRoutes as readonly string[]).includes(route);
}

export function matchWebModalRoute(pathname: string): WebModalRoute | undefined {
  return webModalRoutes.find((route) => matchPath(appRoutes[route].path, pathname));
}
