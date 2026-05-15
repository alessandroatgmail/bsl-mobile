// app/_layout.tsx
import { useEffect, useState } from "react";
import { Slot, useRouter, useSegments } from "expo-router";
import { useAuthStore } from "@/stores/authStore";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { isAuthenticated, isLoading, initialize } = useAuthStore();

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    initialize();
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // Wait until layout is mounted, auth is resolved, and segments are available
    if (!isMounted || isLoading || !segments || segments.length === 0) return;

    const inAuthGroup = segments[0] === "(auth)";

    console.log("Auth state:", { isAuthenticated, segments: segments[0] });

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (isAuthenticated && inAuthGroup) {
      // Only redirect to tabs if user is authenticated AND on login screen
      // Allow access to register even if authenticated (edge case)
      if (segments[0] === "(auth)" && segments[1] === "login") {
        router.replace("/(tabs)");
      }
    }
  }, [isMounted, isAuthenticated, isLoading, segments]);

  return <Slot />;
}