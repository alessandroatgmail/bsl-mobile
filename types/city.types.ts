// types/city.types.ts
// Mirrors the CitySearchView response from the backend.

export interface CityResult {
  id: number;
  name: string;
  country_id: number;
  country_name: string;
}