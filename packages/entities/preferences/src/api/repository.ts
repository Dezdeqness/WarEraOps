import { storage } from "@lib/storage";

import type { UserPreferences } from "../model/types";

const STORAGE_KEY = "settings";

export function getUserPreferences(): UserPreferences {
  return (
    storage.get<UserPreferences>(STORAGE_KEY) ?? {
      selectedMuId: null,
    }
  );
}

export function saveUserPreferences(preferences: UserPreferences): void {
  storage.set(STORAGE_KEY, preferences);
}

export function removeUserPreferences(): void {
  storage.remove(STORAGE_KEY);
}
