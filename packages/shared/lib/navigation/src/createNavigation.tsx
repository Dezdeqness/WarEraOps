import type { PropsWithChildren } from "react";
import { createContext, useContext } from "react";

import type { Navigation, RouteMap } from "./types";

interface NavigationProviderProps<TRoutes extends RouteMap> extends PropsWithChildren {
  navigation: Navigation<TRoutes>;
}

export function createNavigation<TRoutes extends RouteMap>() {
  const NavigationContext = createContext<Navigation<TRoutes> | null>(null);

  function NavigationProvider({ navigation, children }: NavigationProviderProps<TRoutes>) {
    return <NavigationContext.Provider value={navigation}>{children}</NavigationContext.Provider>;
  }

  function useNavigation(): Navigation<TRoutes> {
    const navigation = useContext(NavigationContext);

    if (!navigation) {
      throw new Error("NavigationProvider is not mounted");
    }

    return navigation;
  }

  return { NavigationProvider, useNavigation };
}
