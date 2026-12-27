import { Stack } from "expo-router/stack";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppProvider, useApp } from "../app-provider.tsx";
import { BackButton } from "../back-button.tsx";
import { UI } from "../copy.ts";
import { CrashGuard, usePageLook } from "../crash-page.tsx";
import { SPACE, TEXT } from "../theme.ts";
import { BigButton, Emoji, Heading, Screen, Txt } from "../ui.tsx";
import { Welcome } from "../welcome.tsx";

// The header is one line high and shares its width with the back button. At 360
// wide the longest title still fits at this size, the phone's own scale included.
const LARGEST_TITLE = 26;

function RootStack() {
  const { family, theme, locale, retryLoad } = useApp();
  const { palette } = theme;
  usePageLook(locale, theme);
  if (retryLoad) return <CannotRead onRetry={retryLoad} />;
  if (!family.welcomed) return <Welcome />;
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: palette.paper },
        // The same way back as on the screens that lead with a picture.
        headerBackVisible: false,
        headerLeft: () => (
          <View style={{ marginRight: SPACE.md }}>
            <BackButton />
          </View>
        ),
        headerTitleStyle: { ...theme.face("title"), fontSize: Math.min(theme.size(TEXT.title), LARGEST_TITLE / theme.phoneScale), color: palette.ink },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: palette.paper },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="topic/[slug]" options={{ headerShown: false }} />
      <Stack.Screen name="discovery/[slug]" options={{ headerShown: false }} />
      <Stack.Screen name="play/[slug]" options={{ headerShown: false }} />
      <Stack.Screen name="path/[id]" options={{ title: "" }} />
      <Stack.Screen name="remember" options={{ title: UI[locale].rememberTitle }} />
      <Stack.Screen name="quiz" options={{ title: UI[locale].quizTitle }} />
      <Stack.Screen name="players" options={{ title: "" }} />
      <Stack.Screen name="settings" options={{ title: UI[locale].settings }} />
      <Stack.Screen name="plus" options={{ title: UI[locale].plus }} />
    </Stack>
  );
}

function CannotRead({ onRetry }: { onRetry: () => void }) {
  const { locale } = useApp();
  const t = UI[locale];
  return (
    <Screen testID="screen-cannot-read" edges={["top", "bottom"]}>
      <Emoji size={80}>🦉</Emoji>
      <Heading center>
        {t.cannotRead}
      </Heading>
      <Txt style={{ textAlign: "center" }}>{t.cannotReadBody}</Txt>
      <BigButton testID="cannot-read-retry" label={t.retry} onPress={onRetry} />
    </Screen>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <CrashGuard>
        <AppProvider>
          <RootStack />
        </AppProvider>
      </CrashGuard>
    </SafeAreaProvider>
  );
}
