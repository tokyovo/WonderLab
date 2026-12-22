import { Stack } from "expo-router/stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppProvider, useApp } from "../app-provider.tsx";
import { UI } from "../copy.ts";
import { Welcome } from "../welcome.tsx";

function RootStack() {
  const { family, theme, locale } = useApp();
  const { palette } = theme;
  if (!family.welcomed) return <Welcome />;
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: palette.paper },
          headerTintColor: palette.brand,
          headerTitleStyle: { color: palette.ink },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: palette.paper },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="topic/[slug]" options={{ title: "" }} />
        <Stack.Screen name="play/[slug]" options={{ headerShown: false }} />
        <Stack.Screen name="path/[id]" options={{ title: "" }} />
        <Stack.Screen name="remember" options={{ title: UI[locale].rememberTitle }} />
        <Stack.Screen name="quiz" options={{ title: UI[locale].quizTitle }} />
        <Stack.Screen name="players" options={{ title: "" }} />
        <Stack.Screen name="settings" options={{ title: UI[locale].settings }} />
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
