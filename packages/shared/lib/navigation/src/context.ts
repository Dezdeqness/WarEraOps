import { createContext } from "react";

import type { Navigation, RouteMap } from "./types";

export function createNavigationContext<TRoutes extends RouteMap>() {
  return createContext<Navigation<TRoutes> | null>(null);
}
