import type { RouteName } from "@lib/navigation";

import type { AppRoutes } from "../routes";

export type NativeParent = "tabs";

export const nativePlacement = {
  battles: "tabs",
  roster: "tabs",
  damage: "tabs",
  utils: "tabs",
  "select-mu": null,
} as const satisfies Record<RouteName<AppRoutes>, NativeParent | null>;
