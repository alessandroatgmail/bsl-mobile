// app/_layout.tsx
// Root layout — handles auth-based navigation.
// The redirect is delayed until after the layout is fully mounted.

import { useEffect, useState } from "react";
import { Slot, useRouter, useSegments } from "expo-router";
import { useAuthStore } from "@/stores/authStore";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { isAuthenticated, isLoading } = useAuthStore();

  // Track whether the layout has mounted before attempting any navigation
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // Do not navigate until the layout is mounted and auth state is known
    if (!isMounted || isLoading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (isAuthenticated && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [isMounted, isAuthenticated, isLoading, segments]);

  // Slot renders the current active route
  return <Slot />;
}