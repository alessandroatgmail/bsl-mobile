// components/ui/CitySearch.tsx
// Search input that calls /api/auth/cities/ and shows a dropdown of results.
// Debounced to avoid too many API calls while the user is typing.

import { useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { cityService } from "@/services/cityService";
import { CityResult } from "@/types/city.types";
import { BRAND_ORANGE, BRAND_GOLD, BRAND_DARK } from "@/styles/auth.styles";

interface CitySearchProps {
  label: string;
  value: string;           // displayed text in the input
  onSelect: (city: CityResult) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
}

export function CitySearch({
  label,
  value,
  onSelect,
  error,
  required,
  placeholder = "Cerca città...",
}: CitySearchProps) {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<CityResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debounceTimer, setDebounceTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  // Debounce: wait 400ms after the user stops typing before calling the API
  const handleChange = useCallback((text: string) => {
    setQuery(text);

    // Clear previous timer
    if (debounceTimer) clearTimeout(debounceTimer);

    if (text.length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      const cities = await cityService.search(text);
      setResults(cities);
      setIsLoading(false);
    }, 400);

    setDebounceTimer(timer);
  }, [debounceTimer]);

  function handleSelect(city: CityResult) {
    setQuery(city.name);   // show city name in input
    setResults([]);         // close dropdown
    onSelect(city);         // notify parent
  }

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>

      <TextInput
        style={[styles.input, !!error && styles.inputError]}
        value={query}
        onChangeText={handleChange}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        autoCapitalize="words"
        autoCorrect={false}
      />

      {/* Loading indicator */}
      {isLoading && (
        <ActivityIndicator
          size="small"
          color={BRAND_ORANGE}
          style={styles.loader}
        />
      )}

      {/* Dropdown results */}
      {results.length > 0 && (
        <View style={styles.dropdown}>
          {results.map((item, index) => (
            <View key={String(item.id)}>
              <TouchableOpacity
                style={styles.resultItem}
                onPress={() => handleSelect(item)}
                activeOpacity={0.7}
              >
                <Text style={styles.cityName}>{item.name}</Text>
                <Text style={styles.countryName}>{item.country_name}</Text>
              </TouchableOpacity>
              {index < results.length - 1 && (
                <View style={styles.itemSeparator} />
              )}
            </View>
          ))}
        </View>
      )}

      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    color: BRAND_DARK,
    marginBottom: 6,
  },

  required: {
    color: "#dc2626",
  },

  input: {
    borderWidth: 1,
    borderColor: `${BRAND_GOLD}99`,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: BRAND_DARK,
    backgroundColor: "#fafafa",
  },

  inputError: {
    borderColor: "#dc2626",
  },

  loader: {
    marginTop: 8,
    alignSelf: "flex-start",
  },

  // ── Dropdown ───────────────────────────────────
  dropdown: {
    borderWidth: 1,
    borderColor: `${BRAND_GOLD}99`,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    marginTop: 4,
    // Shadow so the dropdown appears above other elements
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },

  resultItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  cityName: {
    fontSize: 15,
    color: BRAND_DARK,
    fontWeight: "500",
  },

  countryName: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },

  itemSeparator: {
    height: 1,
    backgroundColor: `${BRAND_GOLD}33`,
  },

  errorText: {
    fontSize: 12,
    color: "#dc2626",
    marginTop: 4,
  },
});