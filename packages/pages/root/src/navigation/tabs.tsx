import type { AppBottomNavigationItem } from "@widgets/app-bottom-navigation";

import type { AppRoutes } from "./routes";

export const tabRoutes = [
  "battles",
  "roster",
  "damage",
  "utils",
] as const satisfies readonly (keyof AppRoutes)[];

export type TabRoute = (typeof tabRoutes)[number];

export function isTabRoute(route: string): route is TabRoute {
  return (tabRoutes as readonly string[]).includes(route);
}

export const tabItems = [
  { key: "battles", label: "Battles" },
  { key: "roster", label: "Roster" },
  { key: "damage", label: "Damage" },
  { key: "utils", label: "Utilities", shortLabel: "Utils" },
] as const satisfies readonly AppBottomNavigationItem<TabRoute>[];
