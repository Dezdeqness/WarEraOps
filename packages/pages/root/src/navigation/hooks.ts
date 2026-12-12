import { useNavigation } from "@lib/navigation";

import { AppNavigationContext } from "./context";

export function useAppRouter() {
  return useNavigation(AppNavigationContext);
}
