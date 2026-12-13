import { App as SharedApp, createAppRuntime } from "@pages/root";
import { StatusBar, StyleSheet, useColorScheme, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { env } from "@/config/env.ts";

import { displayName } from "./app.json";

const runtime = createAppRuntime({
  appName: displayName,
  baseUrl: env.apiBaseUrl,
});

function App() {
  const isDarkMode = useColorScheme() === "dark";

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
      <View style={styles.container}>
        <SharedApp runtime={runtime} />
      </View>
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
