import { App as SharedApp, createAppStore } from "@pages/root";
import { createApiClient } from "@shared/api";
import { StatusBar, useColorScheme } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { env } from "@/config/env.ts";

const api = createApiClient({
  baseUrl: env.apiBaseUrl,
});

const store = createAppStore(api);

function App() {
  const isDarkMode = useColorScheme() === "dark";

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
      <SharedApp store={store} />
    </SafeAreaProvider>
  );
}

export default App;
