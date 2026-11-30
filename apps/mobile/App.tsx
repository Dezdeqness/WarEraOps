import { App as SharedApp, createAppStore } from "@pages/root";
import { createApiClient } from "@shared/api";
import { StatusBar, StyleSheet, useColorScheme } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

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
      <SafeAreaView style={styles.container}>
        <SharedApp store={store} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
  },
});

export default App;
