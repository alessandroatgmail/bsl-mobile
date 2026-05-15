// app/(auth)/_layout.tsx
// Simple stack navigator for login/register screens

import { Stack } from "expo-router";

export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}