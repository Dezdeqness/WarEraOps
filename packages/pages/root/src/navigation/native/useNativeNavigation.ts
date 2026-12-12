import type { Navigation, NavigationArguments } from "@lib/navigation";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import type { AppRoutes } from "../routes";

type NativeNavigation = NativeStackNavigationProp<AppRoutes>;

type AppNavigationArguments = NavigationArguments<AppRoutes>;

export function useNativeNavigation(): Navigation<AppRoutes> {
  const navigation = useNavigation<NativeNavigation>();

  function navigate(...args: AppNavigationArguments): void {
    navigation.navigate(...args);
  }

  function replace(...args: AppNavigationArguments): void {
    navigation.replace(...args);
  }

  function canGoBack(): boolean {
    return navigation.canGoBack();
  }

  function back(): void {
    if (canGoBack()) {
      navigation.goBack();

      return;
    }

    navigation.replace("main");
  }

  return {
    navigate,
    replace,
    back,
    canGoBack,
  };
}
