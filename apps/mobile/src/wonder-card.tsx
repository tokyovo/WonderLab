import type { Wonder } from "@wonderlab/shared";
import { router } from "expo-router";
import { Pressable, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI, fill } from "./copy.ts";
import { canOpen, starsWon } from "./progress.ts";
import { RADIUS, SPACE, type World } from "./theme.ts";
import { Emoji, PlusBadge, Stars, Txt } from "./ui.tsx";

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

// A wonder in a list. The whole card starts playing.
export function WonderCard({ wonder, testID }: { wonder: Wonder; testID?: string }) {
  const { state, locale, theme } = useApp();
  const t = UI[locale];
  const world = theme.world(wonder.color);
  const stars = starsWon(state.progress, wonder.slug);
  const locked = !useIsOpen()(wonder.slug);
  const marks = [locked ? t.plusBadge : null, stars ? fill(t.starsLabel, { n: stars }) : null].filter((mark) => mark !== null);
  return (
    <Pressable
      testID={testID ?? `wonder-card-${wonder.slug}`}
      accessibilityRole="link"
      accessibilityLabel={[wonder.title[locale], wonder.hook[locale], ...marks].join(". ")}
      onPress={() => openPlay(wonder.slug)}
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
      <WonderIcon icon={wonder.icon} world={world} />
      <View style={{ flex: 1, gap: 2 }}>
        <Txt size={18} bold>
          {wonder.title[locale]}
        </Txt>
        <Txt size={15} tone="muted">
          {wonder.hook[locale]}
        </Txt>
        {locked ? <PlusBadge /> : <Stars stars={stars} size={16} />}
      </View>
    </Pressable>
  );
}
