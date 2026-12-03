import type { UserPreferences } from "../model/types";

export interface UserPreferencesState {
  data: UserPreferences;
  initialized: boolean;
}
