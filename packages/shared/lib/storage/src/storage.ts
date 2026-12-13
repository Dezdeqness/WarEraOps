import type { Storage } from "./types";

const PREFIX = "wareraops:";

export const storage: Storage = {
  get<T>(key: string): T | null {
    const value = localStorage.getItem(PREFIX + key);
    return value === null ? null : (JSON.parse(value) as T);
  },

  set<T>(key: string, value: T): void {
    const serialized = JSON.stringify(value);
    if (serialized === undefined) {
      throw new Error(`Cannot serialize storage key: ${key}`);
    }

    localStorage.setItem(PREFIX + key, serialized);
  },
  remove(key: string): void {
    localStorage.removeItem(PREFIX + key);
  },
  has(key: string): boolean {
    return localStorage.getItem(PREFIX + key) !== null;
  },
  clear(): void {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);

      if (key?.startsWith(PREFIX)) {
        localStorage.removeItem(key);
      }
    }
  },
};
