import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import { MainScreen } from "./screens/MainScreen";
import { SelectMuScreen } from "./screens/SelectMuScreen";
import { WEB_ROUTES } from "./web/routes";
import { WebNavigationProvider } from "./web/WebNavigationProvider";

export function AppNavigation() {
  return (
    <BrowserRouter>
      <WebNavigationProvider>
        <Routes>
          <Route path={WEB_ROUTES.main} element={<MainScreen />} />

          <Route path={WEB_ROUTES["select-mu"]} element={<SelectMuScreen />} />

          <Route path="*" element={<Navigate to={WEB_ROUTES.main} replace />} />
        </Routes>
      </WebNavigationProvider>
    </BrowserRouter>
  );
}
