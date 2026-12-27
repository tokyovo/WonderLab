import { CATEGORY_LABELS } from "@wonderlab/shared";
import type { ComponentRef, Ref } from "react";
import { Image, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import type { ListedDiscovery } from "./discovery-library.ts";
import { PictureCard } from "./picture.tsx";
import { SPACE } from "./theme.ts";
import { Button, Card, Emoji, Heading, Mark, Txt } from "./ui.tsx";
import { useCardPicture } from "./use-discoveries.ts";
import { openDiscovery } from "./wonder-card.tsx";

// A Discovery in a list, as a tile when it gets a width. The whole card opens it.
export function DiscoveryCard({ card, saved, testID, face, width, brief = false, onScreen = false }: {
  card: ListedDiscovery;
  saved: boolean;
  testID?: string;
  face?: Ref<ComponentRef<typeof View>>;
  width?: number | undefined;
  // Leaves out the line below the title. A screen reader still says it.
  brief?: boolean;
  // Our server is asked for the cover only while this is true.
  onScreen?: boolean;
}) {
  const { locale } = useApp();
  const t = UI[locale];
  return (
    <PictureCard
      testID={testID ?? `discovery-card-${card.slug}`}
      face={face}
      art={<Cover card={card} onScreen={onScreen} />}
      title={card.title[locale]}
      note={brief ? undefined : card.hook[locale]}
      width={width}
      accessibilityLabel={[card.title[locale], card.hook[locale], CATEGORY_LABELS[locale][card.category], ...(saved ? [t.discoveryOnPhone] : [])].join(". ")}
      onPress={() => openDiscovery(card.slug)}
    >
      {saved ? <Mark icon="check" label={t.discoveryOnPhone} /> : null}
    </PictureCard>
  );
}

// Its photo, or its icon on its own color until that is here. A drawing never
// shows, because it gives the guess away.
function Cover({ card, onScreen }: { card: ListedDiscovery; onScreen: boolean }) {
  const { theme } = useApp();
  const { address, broken } = useCardPicture(card, onScreen);
  if (address) return <Image testID={`discovery-cover-${card.slug}`} source={{ uri: address }} onError={broken} resizeMode="cover" resizeMethod="resize" style={{ width: "100%", height: "100%" }} accessible={false} />;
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
            <Heading size="large">{title}</Heading>
          </View>
        </View>
        {body ? <Txt>{body}</Txt> : null}
      </View>
      <Button testID={`${testID}-retry`} icon="again" label={asking ? t.loading : t.retry} disabled={asking} onPress={onRetry} />
    </Card>
  );
}
