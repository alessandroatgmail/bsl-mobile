// stores/authStore.ts

import { create } from "zustand";

interface AuthState {
  token: string | null;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  isLoading: true,      // true on startup: we don't know yet if user is logged in

  login: (token) => set({ token, isLoading: false }),
  logout: () => set({ token: null, isLoading: false }),
}));