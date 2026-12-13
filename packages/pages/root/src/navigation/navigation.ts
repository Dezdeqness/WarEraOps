import { createNavigation } from "@lib/navigation";

import type { AppRoutes } from "./routes";

export const { NavigationProvider: AppNavigationProvider, useNavigation: useAppNavigation } =
  createNavigation<AppRoutes>();
