import type { AppHeaderProps } from "@widgets/app-header";
import { AppHeader } from "@widgets/app-header";

import { useAllowed } from "../access";
import { useAppName } from "../providers/AppName";
import { useAppNavigation } from "./navigation";
import { useSelectedUnit } from "./useSelectedUnit";

interface AppHeaderBarProps {
  unitButton?: AppHeaderProps["unitButton"];
}

export function AppHeaderBar({ unitButton = "always" }: AppHeaderBarProps) {
  const navigation = useAppNavigation();
  const unit = useSelectedUnit();
  const canChooseMu = useAllowed("mu.choose");
  const appName = useAppName();

  return (
    <AppHeader
      unit={canChooseMu ? unit : null}
      appName={appName}
      unitButton={unitButton}
      onChangeUnit={canChooseMu ? () => navigation.navigate("select-mu") : null}
    />
  );
}
