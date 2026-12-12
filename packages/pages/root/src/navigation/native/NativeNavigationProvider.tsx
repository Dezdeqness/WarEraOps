import { NavigationProvider } from "@lib/navigation";
import type { PropsWithChildren } from "react";

import { AppNavigationContext } from "../context";
import { useNativeNavigation } from "./useNativeNavigation";

export function NativeNavigationProvider({ children }: PropsWithChildren) {
  const navigation = useNativeNavigation();

  return (
    <NavigationProvider context={AppNavigationContext} navigation={navigation}>
      {children}
    </NavigationProvider>
  );
}
