import { getTopicBySlug, type Wonder } from "@wonderlab/shared";
import { router } from "expo-router";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI, fill } from "./copy.ts";
import { PictureCard } from "./picture.tsx";
import { canOpen, starsWon } from "./progress.ts";
import type { World } from "./theme.ts";
import { Art, Emoji, Stars } from "./ui.tsx";

// Opening takes a moment, and small children tap twice.
const DOUBLE_TAP_MS = 700;
let lastOpened = 0;

function openOnce(pathname: "/play/[slug]" | "/discovery/[slug]", slug: string) {
  const now = Date.now();
  if (now - lastOpened < DOUBLE_TAP_MS) return;
  lastOpened = now;
  router.push({ pathname, params: { slug } });
}

export const openPlay = (slug: string) => openOnce("/play/[slug]", slug);
export const openDiscovery = (slug: string) => openOnce("/discovery/[slug]", slug);

export function openArticle(slug: string) {
  router.push({ pathname: "/topic/[slug]", params: { slug } });
}

export function useIsOpen(): (slug: string) => boolean {
  const { plus, dailySlug, state } = useApp();
  return (slug) => canOpen(slug, { hasPlus: plus.kind === "owned", dailySlug, progress: state.progress });
}

// The round picture that stands for a wonder, and becomes its badge.
export function WonderIcon({ icon, world, size = 64 }: { icon: string; world: World; size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: Math.max(3, Math.round(size / 18)),
        borderColor: world.bright,
        backgroundColor: world.soft,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Emoji size={Math.round(size * 0.52)}>{icon}</Emoji>
    </View>
  );
}

// A wonder in a list, as a tile when it gets a width. The whole card starts playing.
export function WonderCard({ wonder, testID, width }: { wonder: Wonder; testID?: string; width?: number | undefined }) {
  const { state, locale } = useApp();
  const t = UI[locale];
  const stars = starsWon(state.progress, wonder.slug);
  const locked = !useIsOpen()(wonder.slug);
  const svg = getTopicBySlug(wonder.slug)?.illustrationSvg;
  const name = wonder.title[locale];
  const marks = [locked ? t.plusBadge : null, stars ? fill(t.starsLabel, { n: stars }) : null].filter((mark) => mark !== null);
  return (
    <PictureCard
      testID={testID ?? `wonder-card-${wonder.slug}`}
      art={svg ? <Art svg={svg} /> : null}
      title={name}
      note={wonder.hook[locale]}
      mark="play"
      locked={locked}
      width={width}
      accessibilityLabel={[locked ? name : `${t.play}: ${name}`, wonder.hook[locale], ...marks].join(". ")}
      onPress={() => openPlay(wonder.slug)}
    >
      {stars > 0 ? <Stars stars={stars} size={16} /> : null}
    </PictureCard>
  );
}
