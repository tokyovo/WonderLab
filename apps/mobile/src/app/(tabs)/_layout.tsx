import { Tabs } from "expo-router/js-tabs";
import { PixelRatio, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../../app-provider.tsx";
import { UI } from "../../copy.ts";
import { Icon, type IconName } from "../../icon.tsx";
import { RADIUS, SPACE, TEXT } from "../../theme.ts";

const ICON_LINE = 32;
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
  const labelSize = Math.min(theme.size(TEXT.small), widestSize);
  const labelLine = Math.ceil(labelSize * 1.46);
  const renderedLabelLine = Math.ceil(labelLine * PixelRatio.getFontScale());
  const paddingTop = SPACE.sm;
  const paddingBottom = SPACE.sm + insets.bottom;
  const height = paddingTop + ICON_LINE + LABEL_GAP + renderedLabelLine + paddingBottom;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: palette.paper },
        tabBarActiveTintColor: palette.ink,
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
        tabBarIconStyle: { height: ICON_LINE, width: 58 },
        tabBarLabelStyle: {
          ...theme.face("strong"),
          fontSize: labelSize,
          lineHeight: labelLine,
          marginTop: LABEL_GAP,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t.tabHome,
          tabBarButtonTestID: "tab-home",
          tabBarIcon: ({ focused }) => <TabIcon name="home" on={focused} />,
        }}
      />
      <Tabs.Screen
        name="browse"
        options={{
          title: t.tabBrowse,
          tabBarButtonTestID: "tab-browse",
          tabBarIcon: ({ focused }) => <TabIcon name="search" on={focused} />,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: t.tabBadges,
          tabBarButtonTestID: "tab-collection",
          tabBarIcon: ({ focused }) => <TabIcon name="medal" on={focused} />,
        }}
      />
    </Tabs>
  );
}

// The bright pill marks the tab that is open.
function TabIcon({ name, on }: { name: IconName; on: boolean }) {
  const { palette } = useApp().theme;
  return (
    <View style={{ width: 58, height: ICON_LINE, borderRadius: RADIUS.pill, alignItems: "center", justifyContent: "center", backgroundColor: on ? palette.brand : "transparent" }}>
      <Icon name={name} tone={on ? "onBrand" : "muted"} />
    </View>
  );
}
