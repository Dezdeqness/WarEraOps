import { selectSelectedMuId } from "@entities/preferences";
import { MainPage } from "@pages/main";

import { useAppSelector } from "../../store/hooks";
import { useAppRouter } from "../hooks";

export function MainScreen() {
  const navigation = useAppRouter();

  const selectedMuId = useAppSelector(selectSelectedMuId);

  function openMuSelection(): void {
    navigation.navigate("select-mu");
  }

  return <MainPage selectedMuId={selectedMuId} onChangeMu={openMuSelection} />;
}
