import {
  createBrowserRouter,
  Navigate,
  Route,
  RouterProvider,
  Routes,
  useLocation,
} from "react-router";

import { RouteModal } from "./modal/RouteModal";
import { AppNavigationProvider } from "./navigation";
import { appRoutes, INITIAL_ROUTE } from "./routes";
import { matchWebModalRoute } from "./web/modals";
import { createWebNavigation, readHistoryState } from "./web/webNavigation";

const router = createBrowserRouter([{ path: "*", Component: AppRoutesContent }]);
const webNavigation = createWebNavigation(router);

function AppRoutesContent() {
  const location = useLocation();
  const modalRoute = matchWebModalRoute(location.pathname);
  const modal = modalRoute ? appRoutes[modalRoute] : undefined;

  const pageLocation = modal
    ? (readHistoryState(location.state).backgroundLocation ?? appRoutes[INITIAL_ROUTE].path)
    : location;

  return (
    <>
      <Routes location={pageLocation}>
        <Route path={appRoutes.main.path} element={<appRoutes.main.component />} />

        <Route path="*" element={<Navigate to={appRoutes[INITIAL_ROUTE].path} replace />} />
      </Routes>

      {modal && (
        <RouteModal onClose={webNavigation.back}>
          <modal.component />
        </RouteModal>
      )}
    </>
  );
}

export function AppNavigation() {
  return (
    <AppNavigationProvider navigation={webNavigation}>
      <RouterProvider router={router} />
    </AppNavigationProvider>
  );
}
