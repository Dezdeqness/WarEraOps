import { createNavigationContext } from "@lib/navigation";

import type { AppRoutes } from "./routes";

export const AppNavigationContext = createNavigationContext<AppRoutes>();
