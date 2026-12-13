import { AppBottomNavigation } from "@widgets/app-bottom-navigation";
import { AppSidebar } from "@widgets/app-sidebar";
import { matchPath, Outlet, useLocation } from "react-router";
import { css, html } from "react-strict-dom";

import { useAllowed } from "../../access";
import { useAppName } from "../../providers/AppName";
import { AppHeaderBar } from "../AppHeaderBar";
import { useAppNavigation } from "../navigation";
import { appRoutes } from "../routes";
import { tabRoutes, useTabItems } from "../tabs";
import { useSelectedUnit } from "../useSelectedUnit";

const WIDE = "@media (min-width: 900px)";

export function WebTabsLayout() {
  const navigation = useAppNavigation();
  const unit = useSelectedUnit();
  const tabItems = useTabItems();
  const canChooseMu = useAllowed("mu.choose");
  const appName = useAppName();

  const { pathname } = useLocation();
  const activeKey =
    tabRoutes.find((route) => matchPath(appRoutes[route].path, pathname) !== null) ?? null;

  return (
    <html.div style={styles.root}>
      <html.div style={styles.sidebar}>
        <AppSidebar
          items={tabItems}
          activeKey={activeKey}
          onSelect={navigation.navigate}
          unit={canChooseMu ? unit : null}
          appName={appName}
          onChangeUnit={canChooseMu ? () => navigation.navigate("select-mu") : null}
        />
      </html.div>

      <html.main style={styles.content}>
        <html.div style={styles.header}>
          <AppHeaderBar unitButton="narrow" />
        </html.div>

        <Outlet />
      </html.main>

      <html.div style={styles.bottomBar}>
        <AppBottomNavigation
          items={tabItems}
          activeKey={activeKey}
          onSelect={navigation.navigate}
        />
      </html.div>
    </html.div>
  );
}

const styles = css.create({
  root: {
    display: "flex",
    flexDirection: {
      default: "column",
      [WIDE]: "row",
    },
    flexGrow: 1,
    minWidth: 0,
    minHeight: "100dvh",
  },

  sidebar: {
    display: {
      default: "none",
      [WIDE]: "flex",
    },
    position: "sticky",
    top: 0,
    height: "100dvh",
    flexShrink: 0,
  },

  content: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    minWidth: 0,
  },

  header: {
    position: "sticky",
    top: 0,
    zIndex: 2,
    paddingTop: 12,
    paddingBottom: 10,
    paddingInline: {
      default: 16,
      [WIDE]: 28,
    },
    backgroundColor: "#0d1117",
  },

  bottomBar: {
    display: {
      default: "block",
      [WIDE]: "none",
    },
    position: "sticky",
    bottom: 0,
    zIndex: 1,
  },
});
