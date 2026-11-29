import {
  fetchMilitaryUnits,
  selectMilitaryUnits,
  selectMuError,
  selectMuStatus,
} from "@entities/mu";
import { useEffect } from "react";
import { css, html } from "react-strict-dom";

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

  useEffect(() => {
    const request = dispatch(fetchMilitaryUnits());

    return () => {
      request.abort();
    };
  }, [dispatch]);

  return (
    <html.div style={styles.container}>
      <html.h1 style={styles.title}>Choose a military unit</html.h1>

      {status === "loading" && <html.div>loading...</html.div>}

      {status === "error" && <html.div>{error}</html.div>}

      {units.map((unit) => (
        <html.div key={unit.id} style={styles.item}>
          <html.span style={styles.itemText}>
            {unit.name} - {unit.members}
          </html.span>
        </html.div>
      ))}
    </html.div>
  );
}

const styles = css.create({
  container: {
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  item: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#161b22",
    color: "#e6edf3",
  },
  itemText: {
    color: "#e6edf3",
    fontSize: 16,
    fontWeight: "500",
  },
});
