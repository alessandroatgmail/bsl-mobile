// services/api.ts
// Central API client with automatic token refresh on 401.

import { API_BASE_URL } from "@/constants/config";
import { useAuthStore } from "@/stores/authStore";
import { storage } from "@/utils/storage";

// Custom error class carrying the HTTP status code and response body
export class ApiError extends Error {
  constructor(public status: number, public body?: unknown, message?: string) {
    super(message ?? `HTTP error ${status}`);
  }
}

// Core request function — injects auth header and handles 401 refresh
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const accessToken = useAuthStore.getState().accessToken;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // Token expired: try refresh once, then retry
  if (response.status === 401) {
    const refreshed = await attemptTokenRefresh();

    if (refreshed) {
      const newToken = useAuthStore.getState().accessToken;
      const retry = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: { ...headers, Authorization: `Bearer ${newToken}` },
      });
      if (!retry.ok) throw new ApiError(retry.status);
      return retry.json();
    } else {
      // Refresh token expired: force logout
      await useAuthStore.getState().clearAuth();
      throw new ApiError(401, "Session expired");
    }
  }

  if (!response.ok) {
    const text = await response.text();
    let body: unknown;
    try {
      body = text ? JSON.parse(text) : undefined;
    } catch {
      body = undefined;
    }
    throw new ApiError(response.status, body);
  }

  // Handle empty responses (204, 205 No Content)
  const text = await response.text();
  if (!text) return {} as T;
  try {
    return JSON.parse(text);
  } catch {
    return {} as T;
  }
}

// Tries to get a new access token using the stored refresh token
async function attemptTokenRefresh(): Promise<boolean> {
  try {
    const refreshToken = await storage.getRefreshToken();
    if (!refreshToken) return false;

    const response = await fetch(`${API_BASE_URL}/api/auth/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh: refreshToken }),
    });

    if (!response.ok) return false;

    const data = await response.json();

    // Update only the access token in the store
    const { user } = useAuthStore.getState();
    await useAuthStore.getState().setAuth(user!, {
      access: data.access,
      refresh: refreshToken,
    });

    return true;
  } catch {
    return false;
  }
}

export const apiClient = {
  get: <T>(endpoint: string) =>
    request<T>(endpoint),

  post: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  patch: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  delete: <T>(endpoint: string) =>
    request<T>(endpoint, { method: "DELETE" }),
};