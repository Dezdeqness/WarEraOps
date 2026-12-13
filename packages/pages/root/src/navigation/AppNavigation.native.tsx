import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { modalScreen } from "./native/modalScreen";
import type { RootStackRoutes } from "./native/nativeNavigation";
import { nativeNavigation, navigationRef } from "./native/nativeNavigation";
import { AppNavigationProvider } from "./navigation";
import { appRoutes, INITIAL_ROUTE } from "./routes";

const RootStack = createNativeStackNavigator<RootStackRoutes>();

const selectMuModal = modalScreen(appRoutes["select-mu"], "sheet");

export function AppNavigation() {
  return (
    <AppNavigationProvider navigation={nativeNavigation}>
      <NavigationContainer ref={navigationRef}>
        <RootStack.Navigator
          initialRouteName={INITIAL_ROUTE}
          screenOptions={{ headerShown: false }}
        >
          <RootStack.Screen name="main" component={appRoutes.main.component} />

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
