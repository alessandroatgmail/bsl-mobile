// types/auth.types.ts
// Mirrors the Django UserProfileSerializer and related nested serializers.

export interface City {
  id: number;
  name: string;
}

export interface Country {
  id: number;
  name: string;
}

export type UserRole = "admin" | "student";

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  role: UserRole;
  date_of_birth: string;         // ISO date string: "YYYY-MM-DD"
  place_of_birth: City;
  ci: string;                    // codice fiscale / N.I.
  address: string;
  city: City;
  postal_code: string;
  country: Country;
  acsi: boolean;
  acsi_number: number | null;
  acsi_expiration_date: string | null;
  privacy_consent: boolean;
  marketing_consent: boolean;
  is_active: boolean;
  date_joined: string;           // ISO datetime string
}

// Response from POST /api/auth/login/
export interface TokenResponse {
  access: string;
  refresh: string;
}