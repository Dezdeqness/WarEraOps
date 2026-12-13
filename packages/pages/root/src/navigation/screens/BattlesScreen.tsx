import { selectSelectedMuId } from "@entities/preferences";
import { MainPage } from "@pages/main";

import { useAppSelector } from "../../store/hooks";

export function BattlesScreen() {
  const selectedMuId = useAppSelector(selectSelectedMuId);

  return <MainPage selectedMuId={selectedMuId} />;
}
