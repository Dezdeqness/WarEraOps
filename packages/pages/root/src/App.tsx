import {
  fetchMilitaryUnits,
  selectMilitaryUnits,
  selectMuError,
  selectMuStatus,
} from "@entities/mu";
import { initializeUserPreferences, selectMu, selectSelectedMuId } from "@entities/preferences";
import { SelectMuPage } from "@pages/select-mu";
import { useEffect } from "react";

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

  const selectedMuId = useAppSelector(selectSelectedMuId);

  useEffect(() => {
    dispatch(initializeUserPreferences());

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
      selectedMuId={selectedMuId ?? undefined}
      onSelect={(id) => {
        dispatch(selectMu(id));
      }}
      onRetry={() => {
        dispatch(fetchMilitaryUnits());
      }}
    />
  );
}
