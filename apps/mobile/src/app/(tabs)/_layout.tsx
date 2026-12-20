import { Tabs } from "expo-router/js-tabs";
import { Text } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { UI } from "../../copy.ts";

export default function TabsLayout() {
  const { locale, theme } = useApp();
  const { palette } = theme;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palette.brand,
        tabBarInactiveTintColor: palette.muted,
        tabBarStyle: {
          backgroundColor: palette.card,
          borderTopColor: palette.line,
          borderTopWidth: theme.highContrast ? 2 : 1,
          minHeight: 64,
        },
        tabBarLabelStyle: { fontSize: theme.size(13), fontWeight: "600" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: UI[locale].discover,
          tabBarButtonTestID: "tab-discover",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>✦</Text>,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: UI[locale].saved,
          tabBarButtonTestID: "tab-saved",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>★</Text>,
        }}
      />
    </Tabs>
  );
}
