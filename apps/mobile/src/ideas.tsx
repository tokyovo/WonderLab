// Something to tap where a screen would be empty, or has just ended.
import { CATEGORY_LABELS, getTopicBySlug, type Wonder } from "@wonderlab/shared";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { pickIdeas } from "./next-step.ts";
import { PictureCard, PictureGrid } from "./picture.tsx";
import { SPACE } from "./theme.ts";
import { Cover, Heading } from "./ui.tsx";
import { useGrid } from "./use-grid.ts";
import { WonderCard, openArticle, useIsOpen } from "./wonder-card.tsx";
import { ORDERED_WONDERS } from "./wonders.ts";

export function WonderShelf({ testID, title, wonders, reads = false }: {
  testID: string;
  title: string;
  wonders: readonly Wonder[];
  // Opens the articles, for a place that is about reading.
  reads?: boolean;
}) {
  const { locale } = useApp();
  const t = UI[locale];
  const { cell } = useGrid(118, 2);
  if (wonders.length === 0) return null;
  return (
    <View testID={testID} style={{ gap: SPACE.md }}>
      <Heading>{title}</Heading>
      <PictureGrid>
        {wonders.map((wonder) => {
          const name = wonder.title[locale];
          const category = CATEGORY_LABELS[locale][getTopicBySlug(wonder.slug)?.category ?? "science"];
          return reads ? (
            <PictureCard
              key={wonder.slug}
              testID={`idea-${wonder.slug}`}
              width={cell}
              art={<Cover slug={wonder.slug} />}
              title={name}
              note={category}
              mark="book"
              accessibilityLabel={`${t.readIt}: ${name}, ${category}`}
              onPress={() => openArticle(wonder.slug)}
            />
          ) : (
            <WonderCard key={wonder.slug} testID={`idea-${wonder.slug}`} wonder={wonder} width={cell} />
          );
        })}
      </PictureGrid>
    </View>
  );
}

export function Ideas({ testID = "ideas", title, reads = false }: { testID?: string; title?: string; reads?: boolean }) {
  const { state, locale, day } = useApp();
  const isOpen = useIsOpen();
  const wonders = pickIdeas({ progress: state.progress, wonders: ORDERED_WONDERS, isOpen, day, count: 2 });
  return <WonderShelf testID={testID} title={title ?? UI[locale].tryThese} wonders={wonders} reads={reads} />;
}
