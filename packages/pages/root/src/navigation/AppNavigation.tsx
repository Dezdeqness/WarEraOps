import { selectMilitaryUnits, selectMuError, selectMuStatus } from "@entities/mu";
import { selectSelectedMuId } from "@entities/preferences";
import { MainPage } from "@pages/main";
import { SelectMuPage } from "@pages/select-mu";

import { useAppActions } from "../actions";
import { useAppSelector } from "../store/hooks";
import { useAppNavigation } from "./useAppNavigation";

export function AppNavigation() {
  const navigation = useAppNavigation();

  const { mu } = useAppActions();

  const units = useAppSelector(selectMilitaryUnits);

  const status = useAppSelector(selectMuStatus);

  const error = useAppSelector(selectMuError);

  const selectedMuId = useAppSelector(selectSelectedMuId);

  function retryMuList(): void {
    void mu.refreshMuList().catch(() => {});
  }

  switch (navigation.route) {
    case "select-mu":
      return (
        <SelectMuPage
          units={units}
          loading={status === "loading"}
          error={error}
          selectedMuId={selectedMuId ?? undefined}
          onSelect={navigation.selectMilitaryUnit}
          onCancel={navigation.cancelMuSelection}
          onRetry={retryMuList}
        />
      );

    case "main":
      return <MainPage selectedMuId={selectedMuId} onChangeMu={navigation.openMuSelection} />;
  }
}
