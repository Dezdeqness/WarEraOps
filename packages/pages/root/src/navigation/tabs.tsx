import type { Feature } from "@config/access";
import { selectAccess } from "@entities/access";
import type { AppBottomNavigationItem } from "@widgets/app-bottom-navigation";
import { useMemo } from "react";

import { useAppSelector } from "../store/hooks";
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

interface TabDefinition extends AppBottomNavigationItem<TabRoute> {
  feature?: Feature;
}

const tabs: readonly TabDefinition[] = [
  { key: "battles", label: "Battles" },
  { key: "roster", label: "Roster", feature: "roster.view" },
  { key: "damage", label: "Damage", feature: "damage.view" },
  { key: "utils", label: "Utilities", shortLabel: "Utils" },
];

export function useTabItems(): AppBottomNavigationItem<TabRoute>[] {
  const access = useAppSelector(selectAccess);

  return useMemo(
    () =>
      tabs
        .filter((tab) => tab.feature === undefined || access.features.includes(tab.feature))
        .map(({ key, label, shortLabel }) =>
          shortLabel === undefined ? { key, label } : { key, label, shortLabel },
        ),
    [access],
  );
}
