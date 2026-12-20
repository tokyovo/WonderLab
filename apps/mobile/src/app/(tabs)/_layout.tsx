import { Tabs } from "expo-router/js-tabs";
import { PixelRatio, Text, type ColorValue } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../../app-provider.tsx";
import { UI } from "../../copy.ts";
import { SPACE } from "../../theme.ts";

const ICON_SIZE = 22;
const ICON_LINE = 28;
const LABEL_GAP = 4;

function TabIcon({ glyph, color }: { glyph: string; color: ColorValue }) {
  return (
    <Text
      allowFontScaling={false}
      style={{ color, fontSize: ICON_SIZE, lineHeight: ICON_LINE, textAlign: "center" }}
    >
      {glyph}
    </Text>
  );
}

export default function TabsLayout() {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const insets = useSafeAreaInsets();
  // The bar's height follows the label's real line height: the app's A / A+ /
  // A++ scale times Android's system font scale, plus the gesture/nav inset.
  // A fixed height clipped "Discover" / "Khám phá" at A++.
  // React Native scales fontSize and lineHeight by the system font scale when
  // rendering, so only the bar height multiplies by it here.
  const labelSize = theme.size(13);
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
          title: UI[locale].discover,
          tabBarButtonTestID: "tab-discover",
          tabBarIcon: ({ color }) => <TabIcon glyph="✦" color={color} />,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: UI[locale].saved,
          tabBarButtonTestID: "tab-saved",
          tabBarIcon: ({ color }) => <TabIcon glyph="★" color={color} />,
        }}
      />
    </Tabs>
  );
}
