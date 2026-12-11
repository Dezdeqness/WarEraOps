import {
  fetchMilitaryUnits,
  selectMilitaryUnits,
  selectMuError,
  selectMuStatus,
} from "@entities/mu";
import { initializeUserPreferences, selectMu, selectSelectedMuId } from "@entities/preferences";
import { SelectMuPage } from "@pages/select-mu";
import { useEffect } from "react";

import type { AppRuntime } from "./bootstrap/runtime";
import { AppProviders } from "./providers/AppProviders";
import { useAppDispatch, useAppSelector } from "./store/hooks";

interface AppProps {
  runtime: AppRuntime;
}

export function App({ runtime }: AppProps) {
  return (
    <AppProviders runtime={runtime}>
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
