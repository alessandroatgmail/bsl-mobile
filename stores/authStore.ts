// stores/authStore.ts
// Global authentication state managed by Zustand.
// Persists tokens to SecureStore via storage utility.

import { create } from "zustand";
import { User, TokenResponse } from "@/types/auth.types";
import { storage } from "@/utils/storage";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthActions {
  // Called on app startup: restores session from SecureStore
  initialize: () => Promise<void>;

  // Called after successful login: saves tokens + user
  setAuth: (user: User, tokens: TokenResponse) => Promise<void>;

  // Called on logout: clears everything
  clearAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState & AuthActions>((set) => ({
  // ── Initial state ──────────────────────────────
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true,

  // ── Actions ────────────────────────────────────

  initialize: async () => {
    try {
      const [accessToken, refreshToken, user] = await Promise.all([
        storage.getAccessToken(),
        storage.getRefreshToken(),
        storage.getUser(),
      ]);

      if (accessToken && refreshToken && user) {
        set({
          accessToken,
          refreshToken,
          user,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  setAuth: async (user, tokens) => {
    console.log("setAuth called", user.email);
    const userJson = JSON.stringify(user);
    console.log("user JSON length:", userJson.length)
    try {
        console.log("saving tokens...");
        await storage.saveTokens(tokens.access, tokens.refresh);
        console.log("tokens saved");

        await storage.saveUser(user);
        console.log("user saved");

        set({
          user,
          accessToken: tokens.access,
          refreshToken: tokens.refresh,
          isAuthenticated: true,
          isLoading: false,
        });
        console.log("setAuth done, isAuthenticated: true");
      } catch (e) {
        console.log("setAuth error:", e);
      }
  },

  clearAuth: async () => {
    await storage.clearAll();
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
    });
  },
}));