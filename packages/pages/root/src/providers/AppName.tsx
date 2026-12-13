import type { PropsWithChildren } from "react";
import { createContext, useContext } from "react";

const AppNameContext = createContext<string | null>(null);

interface AppNameProviderProps extends PropsWithChildren {
  appName: string;
}

export function AppNameProvider({ appName, children }: AppNameProviderProps) {
  return <AppNameContext.Provider value={appName}>{children}</AppNameContext.Provider>;
}

export function useAppName(): string {
  const appName = useContext(AppNameContext);

  if (appName === null) {
    throw new Error("useAppName must be used within AppNameProvider");
  }

  return appName;
}
