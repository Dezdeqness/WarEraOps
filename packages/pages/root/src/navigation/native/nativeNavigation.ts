import type { Navigation, NavigationArguments } from "@lib/navigation";
import type { NavigatorScreenParams, ParamListBase } from "@react-navigation/native";
import { createNavigationContainerRef, StackActions } from "@react-navigation/native";

import type { AppRoutes } from "../routes";
import { INITIAL_ROUTE } from "../routes";
import type { TabRoute } from "../tabs";
import { nativePlacement } from "./placement";

export type TabRoutes = Pick<AppRoutes, TabRoute>;

// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
export type RootStackRoutes = {
  tabs: NavigatorScreenParams<TabRoutes> | undefined;
  "select-mu": AppRoutes["select-mu"];
};

export const navigationRef = createNavigationContainerRef<ParamListBase>();

interface RootTarget {
  name: string;
  params: object | undefined;
}

function resolveTarget(...[route, params]: NavigationArguments<AppRoutes>): RootTarget {
  const parent = nativePlacement[route];

  return parent === null
    ? { name: route, params }
    : { name: parent, params: { screen: route, params } };
}

export const nativeNavigation: Navigation<AppRoutes> = {
  navigate(...args) {
    if (navigationRef.isReady()) {
      const { name, params } = resolveTarget(...args);

      navigationRef.navigate(name, params);
    }
  },

  replace(...args) {
    if (navigationRef.isReady()) {
      const { name, params } = resolveTarget(...args);

      navigationRef.dispatch(StackActions.replace(name, params));
    }
  },

  canGoBack() {
    return navigationRef.isReady() && navigationRef.canGoBack();
  },

  back() {
    if (nativeNavigation.canGoBack()) {
      navigationRef.goBack();

      return;
    }

    nativeNavigation.replace(INITIAL_ROUTE);
  },
};
