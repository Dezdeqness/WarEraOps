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
import { WebTabsLayout } from "./web/WebTabsLayout";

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
        <Route element={<WebTabsLayout />}>
          <Route path={appRoutes.battles.path} element={<appRoutes.battles.component />} />
          <Route path={appRoutes.roster.path} element={<appRoutes.roster.component />} />
          <Route path={appRoutes.damage.path} element={<appRoutes.damage.component />} />
          <Route path={appRoutes.utils.path} element={<appRoutes.utils.component />} />
        </Route>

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
