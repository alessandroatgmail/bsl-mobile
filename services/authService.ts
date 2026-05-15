// services/authService.ts
// Handles login, logout, registration, and fetching the current user profile.

import { apiClient, ApiError } from "./api";
import { useAuthStore } from "@/stores/authStore";
import { TokenResponse, User } from "@/types/auth.types";

// ── Types ─────────────────────────────────────────────────────────────────────

interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  password2: string;
  first_name: string;
  last_name: string;
  phone: string;
  date_of_birth: string;
  place_of_birth: number | null;
  ci: string;
  address: string;
  city: number | null;
  postal_code: string;
  country: number | null;
  acsi: boolean;
  acsi_number?: number;
  acsi_expiration_date?: string;
  privacy_consent: boolean;
  marketing_consent: boolean;
}

// ── Service ───────────────────────────────────────────────────────────────────

export const authService = {

  // POST /api/auth/login/
  // 1. Get tokens
  // 2. Fetch user profile with the new access token
  // 3. Save everything to store + SecureStore
  login: async (credentials: LoginCredentials): Promise<void> => {
    const tokens = await apiClient.post<TokenResponse>(
      "/api/auth/token/",
      credentials
    );

    // Temporarily set the access token so apiClient can use it for /me/
    useAuthStore.setState({ accessToken: tokens.access });

    const user = await apiClient.get<User>("/api/auth/me/");

    await useAuthStore.getState().setAuth(user, tokens);
  },

  // POST /api/auth/register/
  // Throws ApiError with body containing field-level errors on 4xx.
  register: async (payload: RegisterPayload): Promise<void> => {
    await apiClient.post("/api/auth/register/", payload);
  },

  // POST /api/auth/logout/
  // Blacklists the refresh token on the server, then clears local state.
  logout: async (): Promise<void> => {
    try {
      const refreshToken = useAuthStore.getState().refreshToken;
      await apiClient.post("/api/auth/logout/", { refresh: refreshToken });
    } finally {
      await useAuthStore.getState().clearAuth();
    }
  },

  // GET /api/auth/me/
  getMe: async (): Promise<User> => {
    return apiClient.get<User>("/api/auth/me/");
  },
};