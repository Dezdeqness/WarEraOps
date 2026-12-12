import type { AppStateStatus } from "react-native";
import { AppState } from "react-native";

import type {
  ApplicationLifecycle,
  ApplicationState,
  LifecycleListener,
  LifecycleUnsubscribe,
} from "./types";

function mapState(state: AppStateStatus | null): ApplicationState {
  switch (state) {
    case "active":
      return "active";

    case "inactive":
      return "inactive";

    case "background":
      return "background";

    default:
      return "unknown";
  }
}

function getState(): ApplicationState {
  return mapState(AppState.currentState as AppStateStatus);
}

function subscribe(listener: LifecycleListener): LifecycleUnsubscribe {
  const subscription = AppState.addEventListener("change", (state) => {
    listener(mapState(state));
  });

  return () => {
    subscription.remove();
  };
}

export const applicationLifecycle: ApplicationLifecycle = {
  getState,
  subscribe,
};
