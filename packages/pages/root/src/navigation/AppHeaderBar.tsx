import type { AppHeaderProps } from "@widgets/app-header";
import { AppHeader } from "@widgets/app-header";

import { useAppNavigation } from "./navigation";
import { useSelectedUnit } from "./useSelectedUnit";

interface AppHeaderBarProps {
  unitButton?: AppHeaderProps["unitButton"];
}

export function AppHeaderBar({ unitButton = "always" }: AppHeaderBarProps) {
  const navigation = useAppNavigation();
  const unit = useSelectedUnit();

  return (
    <AppHeader
      unit={unit}
      unitButton={unitButton}
      onChangeUnit={() => navigation.navigate("select-mu")}
    />
  );
}
