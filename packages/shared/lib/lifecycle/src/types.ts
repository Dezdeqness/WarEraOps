export type ApplicationState = "active" | "inactive" | "background" | "unknown";

export type LifecycleListener = (state: ApplicationState) => void;

export type LifecycleUnsubscribe = () => void;

export interface ApplicationLifecycle {
  getState(): ApplicationState;

  subscribe(listener: LifecycleListener): LifecycleUnsubscribe;
}
