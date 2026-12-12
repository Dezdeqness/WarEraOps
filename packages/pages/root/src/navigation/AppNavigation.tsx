import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router";

import { MainScreen } from "./screens/MainScreen";
import { WEB_ROUTES } from "./web/routes";
import { SelectMuDialog } from "./web/SelectMuDialog";
import type { NavigationHistoryState } from "./web/useWebNavigation";
import { WebNavigationProvider } from "./web/WebNavigationProvider";

function AppRoutesContent() {
  const location = useLocation();

  const state = location.state as NavigationHistoryState | null;

  const backgroundLocation = state?.backgroundLocation;

  const isSelectMu = location.pathname === WEB_ROUTES["select-mu"];

  const pageLocation = isSelectMu ? (backgroundLocation ?? WEB_ROUTES.main) : location;

  return (
    <>
      <Routes location={pageLocation}>
        <Route path={WEB_ROUTES.main} element={<MainScreen />} />

        <Route path="*" element={<Navigate to={WEB_ROUTES.main} replace />} />
      </Routes>

      {isSelectMu && <SelectMuDialog />}
    </>
  );
}

export function AppNavigation() {
  return (
    <BrowserRouter>
      <WebNavigationProvider>
        <AppRoutesContent />
      </WebNavigationProvider>
    </BrowserRouter>
  );
}
