import { createMMKV } from "react-native-mmkv";

import type { Storage } from "./types";

const mmkv = createMMKV({
  id: "wareraops",
});

export const storage: Storage = {
  get<T>(key: string): T | null {
    const value = mmkv.getString(key);

    return value === undefined ? null : (JSON.parse(value) as T);
  },

  set<T>(key: string, value: T): void {
    const serialized = JSON.stringify(value);
    if (serialized === undefined) {
      throw new Error(`Cannot serialize storage key: ${key}`);
    }

    mmkv.set(key, serialized);
  },
  remove(key: string): void {
    mmkv.remove(key);
  },
  has(key: string): boolean {
    return mmkv.contains(key);
  },
  clear(): void {
    mmkv.clearAll();
  },
};
