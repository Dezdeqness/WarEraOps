import { selectSelectedMuId } from "@entities/preferences";
import { MainPage } from "@pages/main";

import { useAppSelector } from "../../store/hooks";
import { useAppNavigation } from "../navigation";

export function MainScreen() {
  const navigation = useAppNavigation();
  const selectedMuId = useAppSelector(selectSelectedMuId);

  return (
    <MainPage selectedMuId={selectedMuId} onChangeMu={() => navigation.navigate("select-mu")} />
  );
}
