import {
  fetchMilitaryUnits,
  selectMilitaryUnits,
  selectMuError,
  selectMuStatus,
} from "@entities/mu";
import { SelectMuPage } from "@pages/select-mu";
import { useEffect, useState } from "react";

import { AppProviders } from "./providers/AppProviders";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import type { AppStore } from "./store/types";

interface AppProps {
  store: AppStore;
}

export function App({ store }: AppProps) {
  return (
    <AppProviders store={store}>
      <AppContent />
    </AppProviders>
  );
}

function AppContent() {
  const dispatch = useAppDispatch();

  const units = useAppSelector(selectMilitaryUnits);
  const status = useAppSelector(selectMuStatus);
  const error = useAppSelector(selectMuError);

  const [selectedMuId, setSelectedMuId] = useState<string>();

  useEffect(() => {
    const request = dispatch(fetchMilitaryUnits());

    return () => {
      request.abort();
    };
  }, [dispatch]);

  return (
    <SelectMuPage
      units={units}
      loading={status === "idle" || status === "loading"}
      error={error}
      selectedMuId={selectedMuId}
      onSelect={setSelectedMuId}
      onRetry={() => {
        dispatch(fetchMilitaryUnits());
      }}
    />
  );
}
