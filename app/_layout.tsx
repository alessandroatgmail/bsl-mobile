// app/_layout.tsx

import { useEffect } from "react";
import { Slot, useRouter, useSegments } from "expo-router";
import { useAuthStore } from "@/stores/authStore";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();

  // Read auth state from your store (Zustand, Context, ecc.)
  const { token, isLoading } = useAuthStore();

  useEffect(() => {
    if (isLoading) return; // wait until auth state is known

    const inAuthGroup = segments[0] === "(auth)";

    if (!token && !inAuthGroup) {
      // User is not logged in and trying to access protected route
      router.replace("/(auth)/login");
    } else if (token && inAuthGroup) {
      // User is logged in but still on login/register screen
      router.replace("/(tabs)");
    }
  }, [token, isLoading, segments]);

  // Slot renders the current active route
  return <Slot />;
}