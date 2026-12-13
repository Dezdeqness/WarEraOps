import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { css, html } from "react-strict-dom";

import { AppHeaderBar } from "./AppHeaderBar";
import { modalScreen } from "./native/modalScreen";
import type { RootStackRoutes, TabRoutes } from "./native/nativeNavigation";
import { nativeNavigation, navigationRef } from "./native/nativeNavigation";
import { NativeTabBar } from "./native/NativeTabBar";
import { AppNavigationProvider } from "./navigation";
import { appRoutes, INITIAL_ROUTE } from "./routes";

const RootStack = createNativeStackNavigator<RootStackRoutes>();
const Tabs = createBottomTabNavigator<TabRoutes>();

const selectMuModal = modalScreen(appRoutes["select-mu"], "sheet");

function renderTabBar(props: Parameters<typeof NativeTabBar>[0]) {
  return <NativeTabBar {...props} />;
}

function TabsNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <html.div style={styles.tabs}>
      <html.div style={[styles.header, styles.topInset(insets.top)]}>
        <AppHeaderBar />
      </html.div>

      <Tabs.Navigator
        initialRouteName={INITIAL_ROUTE}
        backBehavior="firstRoute"
        tabBar={renderTabBar}
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen name="battles" component={appRoutes.battles.component} />
        <Tabs.Screen name="roster" component={appRoutes.roster.component} />
        <Tabs.Screen name="damage" component={appRoutes.damage.component} />
        <Tabs.Screen name="utils" component={appRoutes.utils.component} />
      </Tabs.Navigator>
    </html.div>
  );
}

export function AppNavigation() {
  return (
    <AppNavigationProvider navigation={nativeNavigation}>
      <NavigationContainer ref={navigationRef}>
        <RootStack.Navigator initialRouteName="tabs" screenOptions={{ headerShown: false }}>
          <RootStack.Screen name="tabs" component={TabsNavigator} />

          <RootStack.Screen
            name="select-mu"
            component={selectMuModal.component}
            options={selectMuModal.options}
          />
        </RootStack.Navigator>
      </NavigationContainer>
    </AppNavigationProvider>
  );
}

const styles = css.create({
  tabs: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    backgroundColor: "#0d1117",
  },

  header: {
    paddingTop: 12,
    paddingBottom: 10,
    paddingInline: 16,
  },

  topInset: (top: number) => ({
    marginTop: top,
  }),
});
