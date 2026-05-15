// services/authService.ts
// Handles login, logout, and fetching the current user profile.

import { apiClient } from "./api";
import { useAuthStore } from "@/stores/authStore";
import { TokenResponse, User } from "@/types/auth.types";

interface LoginCredentials {
  email: string;
  password: string;
}

export const authService = {

  // POST /api/auth/login/
  // 1. Get tokens
  // 2. Fetch user profile with the new access token
  // 3. Save everything to store + SecureStore
  login: async (credentials: LoginCredentials): Promise<void> => {
    // Step 1: get tokens
    const tokens = await apiClient.post<TokenResponse>(
      "/api/auth/token/",
      credentials
    );

    // Step 2: fetch user profile using the new access token
    // We temporarily set the token in the store so apiClient can use it
    useAuthStore.setState({ accessToken: tokens.access });

    const user = await apiClient.get<User>("/api/auth/me/");

    // Step 3: persist tokens + user to SecureStore and update store
    await useAuthStore.getState().setAuth(user, tokens);
  },

  // POST /api/auth/logout/
  // Blacklists the refresh token on the server, then clears local state.
  logout: async (): Promise<void> => {
    try {
      const refreshToken = useAuthStore.getState().refreshToken;
      await apiClient.post("/api/auth/logout/", { refresh: refreshToken });
    } finally {
      // Always clear local state even if server call fails
      await useAuthStore.getState().clearAuth();
    }
  },

  // GET /api/auth/me/
  // Fetch the current user profile (useful for refreshing user data).
  getMe: async (): Promise<User> => {
    return apiClient.get<User>("/api/auth/me/");
  },
};