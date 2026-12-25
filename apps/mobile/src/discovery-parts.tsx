import { CATEGORY_LABELS } from "@wonderlab/shared";
import { Pressable, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import type { ListedDiscovery } from "./discovery-library.ts";
import { RADIUS, SPACE } from "./theme.ts";
import { Button, Card, Emoji, Heading, Txt } from "./ui.tsx";
import { WonderIcon, openDiscovery } from "./wonder-card.tsx";

// A Discovery in a list. The whole card opens it.
export function DiscoveryCard({ card, saved, testID }: { card: ListedDiscovery; saved: boolean; testID?: string }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const category = CATEGORY_LABELS[locale][card.category];
  return (
    <Pressable
      testID={testID ?? `discovery-card-${card.slug}`}
      accessibilityRole="link"
      accessibilityLabel={[card.title[locale], card.hook[locale], category, ...(saved ? [t.discoveryOnPhone] : [])].join(". ")}
      onPress={() => openDiscovery(card.slug)}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: SPACE.md,
        padding: SPACE.md,
        borderRadius: RADIUS.md,
        borderWidth: theme.highContrast ? 2 : 1,
        borderColor: theme.palette.line,
        backgroundColor: theme.palette.card,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <WonderIcon icon={card.icon} world={theme.world(card.color)} />
      <View style={{ flex: 1, gap: 2 }}>
        <Txt size={13} tone="muted" bold>
          {category}
        </Txt>
        <Txt size={18} bold>
          {card.title[locale]}
        </Txt>
        <Txt size={15}>{card.hook[locale]}</Txt>
        {saved ? (
          <Txt size={13} tone="ok" bold>
            ✓ {t.discoveryOnPhone}
          </Txt>
        ) : null}
      </View>
    </Pressable>
  );
}

// Nobody did anything wrong, so this says what still works and offers another go.
export function Unreachable({ testID, title, body, asking = false, onRetry }: { testID: string; title: string; body: string | null; asking?: boolean; onRetry: () => void }) {
  const { locale } = useApp();
  const t = UI[locale];
  return (
    <Card testID={testID}>
      <View accessibilityLiveRegion="polite" style={{ gap: SPACE.sm }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
          <Emoji size={34}>🦉</Emoji>
          <View style={{ flex: 1 }}>
            <Heading size={18}>{title}</Heading>
          </View>
        </View>
        {body ? <Txt>{body}</Txt> : null}
      </View>
      <Button testID={`${testID}-retry`} label={asking ? t.loading : t.retry} disabled={asking} onPress={onRetry} />
    </Card>
  );
}
