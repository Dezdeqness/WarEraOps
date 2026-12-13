import type { RouteDefinitions } from "@lib/navigation";

import { MainScreen } from "./screens/MainScreen";
import { SelectMuScreen } from "./screens/SelectMuScreen";

export interface AppRoutes {
  main: undefined;
  "select-mu": undefined;
}

export const appRoutes = {
  main: {
    path: "/",
    component: MainScreen,
  },
  "select-mu": {
    path: "/select-mu",
    title: "Choose a military unit",
    component: SelectMuScreen,
  },
} as const satisfies RouteDefinitions<AppRoutes>;

export const INITIAL_ROUTE = "main" satisfies keyof AppRoutes;
