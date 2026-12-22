import { Stack } from "expo-router/stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppProvider, useApp } from "../app-provider.tsx";
import { UI } from "../copy.ts";

function RootStack() {
  const { theme, locale } = useApp();
  const { palette } = theme;
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: palette.paper },
          headerTintColor: palette.brand,
          headerTitleStyle: { color: palette.ink },
          contentStyle: { backgroundColor: palette.paper },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="topic/[slug]" options={{ title: "" }} />
        <Stack.Screen name="play/[id]" options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="plus" options={{ title: UI[locale].plus }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <RootStack />
      </AppProvider>
    </SafeAreaProvider>
  );
}
