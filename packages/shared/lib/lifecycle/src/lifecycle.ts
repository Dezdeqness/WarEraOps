import type {
  ApplicationLifecycle,
  ApplicationState,
  LifecycleListener,
  LifecycleUnsubscribe,
} from "./types";

function getState(): ApplicationState {
  if (typeof document === "undefined") {
    return "unknown";
  }

  return document.visibilityState === "visible" ? "active" : "background";
}

function subscribe(listener: LifecycleListener): LifecycleUnsubscribe {
  if (typeof document === "undefined") {
    return () => {};
  }

  function handleVisibilityChange(): void {
    listener(getState());
  }

  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
}

export const applicationLifecycle: ApplicationLifecycle = {
  getState,
  subscribe,
};
