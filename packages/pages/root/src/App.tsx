import { selectMilitaryUnits, selectMuError, selectMuStatus } from "@entities/mu";
import { selectMu, selectSelectedMuId } from "@entities/preferences";
import { SelectMuPage } from "@pages/select-mu";
import { useEffect } from "react";
import { html } from "react-strict-dom";

import { useAppActions } from "./actions";
import type { AppBootstrap } from "./bootstrap/bootstrap";
import type { AppRuntime } from "./bootstrap/runtime";
import { useBootstrap } from "./bootstrap/useBootstrap";
import { AppProviders } from "./providers/AppProviders";
import { useAppDispatch, useAppSelector } from "./store/hooks";

interface AppBootstrapGateProps {
  bootstrap: AppBootstrap;
}

function AppBootstrapGate({ bootstrap }: AppBootstrapGateProps) {
  const { status, error, retry } = useBootstrap(bootstrap);

  if (status === "idle" || status === "initializing") {
    return <html.div>Initializing application...</html.div>;
  }

  if (status === "error") {
    return (
      <html.div>
        <html.span>{error?.message}</html.span>

        <html.button onClick={retry}>Retry</html.button>
      </html.div>
    );
  }

  return <AppContent />;
}

interface AppProps {
  runtime: AppRuntime;
}

export function App({ runtime }: AppProps) {
  return (
    <AppProviders runtime={runtime}>
      <AppBootstrapGate bootstrap={runtime.bootstrap} />
    </AppProviders>
  );
}

function AppContent() {
  const dispatch = useAppDispatch();

  const units = useAppSelector(selectMilitaryUnits);
  const status = useAppSelector(selectMuStatus);
  const error = useAppSelector(selectMuError);

  const selectedMuId = useAppSelector(selectSelectedMuId);

  const { mu } = useAppActions();

  useEffect(() => {
    mu.openMuSelection().catch(() => {});
  });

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
        void mu.refreshMuList().catch(() => {});
      }}
    />
  );
}
