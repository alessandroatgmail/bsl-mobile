// utils/storage.ts
// Thin wrapper around expo-secure-store.
// SecureStore saves data in the device's secure enclave
// (Keychain on iOS, Keystore on Android).
// Values must be strings, so objects are JSON-serialized.

import * as SecureStore from "expo-secure-store";
import { User } from "@/types/auth.types";

// Key constants — centralized to avoid typos across the codebase
const KEYS = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  USER: "user",
} as const;

export const storage = {

  // ── Tokens ─────────────────────────────────────
  saveTokens: async (access: string, refresh: string): Promise<void> => {
    await SecureStore.setItemAsync(KEYS.ACCESS_TOKEN, access);
    await SecureStore.setItemAsync(KEYS.REFRESH_TOKEN, refresh);
  },

  getAccessToken: (): Promise<string | null> =>
    SecureStore.getItemAsync(KEYS.ACCESS_TOKEN),

  getRefreshToken: (): Promise<string | null> =>
    SecureStore.getItemAsync(KEYS.REFRESH_TOKEN),

  // ── User ───────────────────────────────────────
  saveUser: async (user: User): Promise<void> => {
    await SecureStore.setItemAsync(KEYS.USER, JSON.stringify(user));
  },

  getUser: async (): Promise<User | null> => {
    const raw = await SecureStore.getItemAsync(KEYS.USER);
    return raw ? (JSON.parse(raw) as User) : null;
  },

  // ── Clear ──────────────────────────────────────
  clearAll: async (): Promise<void> => {
    await Promise.all([
      SecureStore.deleteItemAsync(KEYS.ACCESS_TOKEN),
      SecureStore.deleteItemAsync(KEYS.REFRESH_TOKEN),
      SecureStore.deleteItemAsync(KEYS.USER),
    ]);
  },
};