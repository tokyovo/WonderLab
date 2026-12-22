import { Tabs } from "expo-router/js-tabs";
import { PixelRatio, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../../app-provider.tsx";
import { UI } from "../../copy.ts";
import { SPACE } from "../../theme.ts";
import { Emoji } from "../../ui.tsx";

const ICON_SIZE = 22;
const ICON_LINE = 28;
const LABEL_GAP = 4;

export default function TabsLayout() {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  const insets = useSafeAreaInsets();
  // The bar's height follows the label's real line height: the app's A / A+ /
  // A++ scale times Android's system font scale, plus the gesture/nav inset.
  // A fixed height clipped the labels at A++.
  // React Native scales fontSize and lineHeight by the system font scale when
  // rendering, so only the bar height multiplies by it here.
  // The app's scale and the phone's can multiply to more than a third of the
  // screen, so the label stops growing where its longest name still fits.
  const { width } = useWindowDimensions();
  const longest = Math.max(...[t.tabHome, t.tabBrowse, t.tabBadges].map((name) => name.length));
  const widestSize = width / 3 / (longest * 0.62) / PixelRatio.getFontScale();
  const labelSize = Math.min(theme.size(13), widestSize);
  const labelLine = Math.ceil(labelSize * 1.4);
  const renderedLabelLine = Math.ceil(labelLine * PixelRatio.getFontScale());
  const paddingTop = SPACE.sm;
  const paddingBottom = SPACE.sm + insets.bottom;
  const height = paddingTop + ICON_LINE + LABEL_GAP + renderedLabelLine + paddingBottom;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palette.brand,
        tabBarInactiveTintColor: palette.muted,
        tabBarStyle: {
          backgroundColor: palette.card,
          borderTopColor: theme.highContrast ? palette.ink : palette.line,
          borderTopWidth: theme.highContrast ? 2 : 1,
          height,
          paddingTop,
          paddingBottom,
        },
        tabBarItemStyle: { minHeight: 48 },
        tabBarIconStyle: { height: ICON_LINE },
        tabBarLabelStyle: {
          fontSize: labelSize,
          lineHeight: labelLine,
          fontWeight: "600",
          marginTop: LABEL_GAP,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t.tabHome,
          tabBarButtonTestID: "tab-home",
          tabBarIcon: () => <Emoji size={ICON_SIZE}>🚀</Emoji>,
        }}
      />
      <Tabs.Screen
        name="browse"
        options={{
          title: t.tabBrowse,
          tabBarButtonTestID: "tab-browse",
          tabBarIcon: () => <Emoji size={ICON_SIZE}>🔎</Emoji>,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: t.tabBadges,
          tabBarButtonTestID: "tab-collection",
          tabBarIcon: () => <Emoji size={ICON_SIZE}>🏅</Emoji>,
        }}
      />
    </Tabs>
  );
}
