export type AppRoute = "main" | "select-mu";

export interface AppNavigationState {
  route: AppRoute;
}

export interface AppNavigationActions {
  openMuSelection(): void;
  cancelMuSelection(): void;
  selectMilitaryUnit(muId: string): void;
}

export interface AppNavigationController extends AppNavigationState, AppNavigationActions {}
