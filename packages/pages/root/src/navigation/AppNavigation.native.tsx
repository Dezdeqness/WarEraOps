import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { NativeNavigationProvider } from "./native/NativeNavigationProvider";
import type { AppRoutes } from "./routes";
import { MainScreen } from "./screens/MainScreen";
import { SelectMuScreen } from "./screens/SelectMuScreen";

const Stack = createNativeStackNavigator<AppRoutes>();

function NativeMainScreen() {
  return (
    <NativeNavigationProvider>
      <MainScreen />
    </NativeNavigationProvider>
  );
}

function NativeSelectMuScreen() {
  return (
    <NativeNavigationProvider>
      <SelectMuScreen />
    </NativeNavigationProvider>
  );
}

export function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="main"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="main" component={NativeMainScreen} />

        <Stack.Screen
          name="select-mu"
          component={NativeSelectMuScreen}
          options={{
            presentation: "formSheet",
            sheetAllowedDetents: [0.9],
            sheetInitialDetentIndex: 0,
            sheetGrabberVisible: false,
            sheetCornerRadius: 24,
            sheetExpandsWhenScrolledToEdge: false,
            contentStyle: {
              backgroundColor: "#18181b",
            },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
