import { router } from "expo-router";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { RoundButton } from "./ui.tsx";

// A screen opened from a link has nothing before it, so Home is next.
export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace("/");
}

export function BackButton() {
  const { locale } = useApp();
  return <RoundButton testID="back-button" icon="back" label={UI[locale].back} onPress={goBack} />;
}
