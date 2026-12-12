import type { Context, PropsWithChildren } from "react";

import type { Navigation, RouteMap } from "./types";

type NavigationProviderProps<TRoutes extends RouteMap> = PropsWithChildren<{
  context: Context<Navigation<TRoutes> | null>;
  navigation: Navigation<TRoutes>;
}>;

export function NavigationProvider<TRoutes extends RouteMap>({
  context: NavigationContext,
  navigation,
  children,
}: NavigationProviderProps<TRoutes>) {
  return <NavigationContext.Provider value={navigation}>{children}</NavigationContext.Provider>;
}
