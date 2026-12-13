import type { RouteDefinitions } from "@lib/navigation";

import { BattlesScreen } from "./screens/BattlesScreen";
import { SelectMuScreen } from "./screens/SelectMuScreen";
import { tabPlaceholderScreen } from "./screens/TabPlaceholderScreen";

// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
export type AppRoutes = {
  battles: undefined;
  roster: undefined;
  damage: undefined;
  utils: undefined;
  "select-mu": undefined;
};

export const appRoutes = {
  battles: {
    path: "/",
    title: "Battles",
    component: BattlesScreen,
  },
  roster: {
    path: "/roster",
    title: "Roster",
    component: tabPlaceholderScreen("Roster"),
  },
  damage: {
    path: "/damage",
    title: "Damage",
    component: tabPlaceholderScreen("Damage"),
  },
  utils: {
    path: "/utils",
    title: "Utils",
    component: tabPlaceholderScreen("Utils"),
  },
  "select-mu": {
    path: "/select-mu",
    title: "Choose a military unit",
    component: SelectMuScreen,
  },
} as const satisfies RouteDefinitions<AppRoutes>;

export const INITIAL_ROUTE = "battles" satisfies keyof AppRoutes;
