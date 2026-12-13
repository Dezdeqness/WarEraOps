import type { RouteName } from "@lib/navigation";

import type { AppRoutes } from "../routes";

export type NativeParent = never;

export const nativePlacement = {
  main: null,
  "select-mu": null,
} as const satisfies Record<RouteName<AppRoutes>, NativeParent | null>;
