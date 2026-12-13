import { selectMilitaryUnits, selectMuError, selectMuStatus } from "@entities/mu";
import { selectSelectedMuId } from "@entities/preferences";
import { SelectMuPage } from "@pages/select-mu";
import { useEffect } from "react";

import { useAppActions } from "../../actions";
import { useAppSelector } from "../../store/hooks";
import { useAppNavigation } from "../navigation";

export function SelectMuScreen() {
  const navigation = useAppNavigation();
  const { mu } = useAppActions();

  const units = useAppSelector(selectMilitaryUnits);
  const status = useAppSelector(selectMuStatus);
  const error = useAppSelector(selectMuError);
  const selectedMuId = useAppSelector(selectSelectedMuId);

  useEffect(() => {
    mu.loadMuList();
  }, [mu]);

  function handleSelect(muId: string): void {
    mu.selectMilitaryUnit(muId);
    navigation.back();
  }

  return (
    <SelectMuPage
      units={units}
      loading={status === "idle" || status === "loading"}
      error={error}
      selectedMuId={selectedMuId}
      onSelect={handleSelect}
      onCancel={navigation.back}
      onRetry={mu.refreshMuList}
    />
  );
}
