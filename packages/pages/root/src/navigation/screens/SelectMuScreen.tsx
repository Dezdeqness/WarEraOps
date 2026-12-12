import { selectMilitaryUnits, selectMuError, selectMuStatus } from "@entities/mu";
import { selectSelectedMuId } from "@entities/preferences";
import { SelectMuPage } from "@pages/select-mu";
import { useEffect } from "react";

import { useAppActions } from "../../actions";
import { useAppSelector } from "../../store/hooks";
import { useAppRouter } from "../hooks";

export function SelectMuScreen() {
  const navigation = useAppRouter();
  const { mu } = useAppActions();

  const units = useAppSelector(selectMilitaryUnits);
  const status = useAppSelector(selectMuStatus);
  const error = useAppSelector(selectMuError);

  const selectedMuId = useAppSelector(selectSelectedMuId);

  useEffect(() => {
    void mu.openMuSelection().catch(() => {});

    return () => {
      mu.cancelMuSelection();
    };
  }, [mu]);

  function selectMilitaryUnit(muId: string): void {
    mu.selectMilitaryUnit(muId);

    navigation.back();
  }

  function cancelMuSelection(): void {
    navigation.back();
  }

  function retryMuList(): void {
    mu.refreshMuList().catch(() => {});
  }

  return (
    <SelectMuPage
      units={units}
      loading={status === "loading"}
      error={error}
      {...(selectedMuId !== null ? { selectedMuId } : {})}
      onSelect={selectMilitaryUnit}
      onCancel={cancelMuSelection}
      onRetry={retryMuList}
    />
  );
}
