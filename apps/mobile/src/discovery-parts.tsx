import { CATEGORY_LABELS } from "@wonderlab/shared";
import { Image, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import type { ListedDiscovery } from "./discovery-library.ts";
import { PictureCard } from "./picture.tsx";
import { SPACE } from "./theme.ts";
import { Button, Card, Emoji, Heading, Mark, Txt } from "./ui.tsx";
import { useDiscoveryPhoto } from "./use-discoveries.ts";
import { openDiscovery } from "./wonder-card.tsx";

// A Discovery in a list, as a tile when it gets a width. The whole card opens it.
export function DiscoveryCard({ card, saved, testID, width }: { card: ListedDiscovery; saved: boolean; testID?: string; width?: number | undefined }) {
  const { locale } = useApp();
  const t = UI[locale];
  return (
    <PictureCard
      testID={testID ?? `discovery-card-${card.slug}`}
      art={<Cover card={card} />}
      title={card.title[locale]}
      note={card.hook[locale]}
      width={width}
      accessibilityLabel={[card.title[locale], card.hook[locale], CATEGORY_LABELS[locale][card.category], ...(saved ? [t.discoveryOnPhone] : [])].join(". ")}
      onPress={() => openDiscovery(card.slug)}
    >
      {saved ? <Mark icon="check" label={t.discoveryOnPhone} /> : null}
    </PictureCard>
  );
}

// Its photo when the phone has it. Its icon on its own color until then, and
// always when the picture is a drawing that gives the guess away.
function Cover({ card }: { card: ListedDiscovery }) {
  const { theme } = useApp();
  const photo = useDiscoveryPhoto(card.slug);
  if (photo) return <Image source={{ uri: photo }} resizeMode="cover" resizeMethod="resize" style={{ width: "100%", height: "100%" }} accessible={false} />;
  return (
    <View style={{ width: "100%", height: "100%", alignItems: "center", justifyContent: "center", backgroundColor: theme.world(card.color).soft }}>
      <Emoji size={64}>{card.icon}</Emoji>
    </View>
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
      <Button testID={`${testID}-retry`} icon="again" label={asking ? t.loading : t.retry} disabled={asking} onPress={onRetry} />
    </Card>
  );
}
