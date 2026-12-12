import type { Context } from "react";
import { useContext } from "react";

import type { Navigation, RouteMap } from "./types";

export function useNavigation<TRoutes extends RouteMap>(
  context: Context<Navigation<TRoutes> | null>,
): Navigation<TRoutes> {
  const navigation = useContext(context);

  if (!navigation) {
    throw new Error("NavigationProvider is not mounted");
  }

  return navigation;
}
