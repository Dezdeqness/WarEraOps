import { NavigationProvider } from "@lib/navigation";
import type { PropsWithChildren } from "react";

import { AppNavigationContext } from "../context";
import { useWebNavigation } from "./useWebNavigation";

export function WebNavigationProvider({ children }: PropsWithChildren) {
  const navigation = useWebNavigation();

  return (
    <NavigationProvider context={AppNavigationContext} navigation={navigation}>
      {children}
    </NavigationProvider>
  );
}
