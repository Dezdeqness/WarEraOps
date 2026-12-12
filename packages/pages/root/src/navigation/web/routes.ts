import type { AppRoutes } from "../routes";

export const WEB_ROUTES = {
  main: "/",
  "select-mu": "/select-mu",
} as const satisfies Record<keyof AppRoutes, string>;
