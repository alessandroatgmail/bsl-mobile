// services/cityService.ts
// Calls GET /api/auth/cities/?q=<query> to search for cities.
// No auth required (AllowAny on the backend).

import { API_BASE_URL } from "@/constants/config";
import { CityResult } from "@/types/city.types";

export const cityService = {
  search: async (query: string): Promise<CityResult[]> => {
    if (query.trim().length < 2) return [];

    const response = await fetch(
      `${API_BASE_URL}/api/auth/cities/?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) return [];

    return response.json();
  },
};