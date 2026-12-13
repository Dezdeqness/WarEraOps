import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { AppBottomNavigation } from "@widgets/app-bottom-navigation";

import type { TabRoute } from "../tabs";
import { isTabRoute, useTabItems } from "../tabs";

export function NativeTabBar({ state, navigation, insets }: BottomTabBarProps) {
  const tabItems = useTabItems();
  const current = state.routes[state.index]?.name;
  const activeKey = current !== undefined && isTabRoute(current) ? current : null;

  function handleSelect(key: TabRoute) {
    const route = state.routes.find((item) => item.name === key);

    if (!route) {
      return;
    }

    const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });

    if (key !== activeKey && !event.defaultPrevented) {
      navigation.navigate(route.name, route.params);
    }
  }

  return (
    <AppBottomNavigation
      items={tabItems}
      activeKey={activeKey}
      onSelect={handleSelect}
      bottomInset={insets.bottom}
    />
  );
}
