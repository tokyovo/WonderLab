// What an article and a Discovery have in common on the page.
import type { Source } from "@wonderlab/shared";
import { Fragment, useState, type ReactNode } from "react";
import { Linking, Pressable, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { GrownUpCheck, giveGrownUpPass, hasGrownUpPass } from "./grown-up-gate.tsx";
import { Icon, type IconName } from "./icon.tsx";
import { MIN_TOUCH, RADIUS, SPACE } from "./theme.ts";
import { Card, Heading, Title, Txt } from "./ui.tsx";

// One body paragraph. The paragraph being read aloud gets a brand rule and a
// card background; high contrast uses a heavier ink rule instead of tint.
export function Paragraph({
  testID,
  text,
  speaking,
  tone = "ink",
}: {
  testID: string;
  text: string;
  speaking: boolean;
  tone?: "ink" | "brand";
}) {
  const { theme } = useApp();
  const { palette } = theme;
  return (
    <View
      testID={testID}
      style={{
        borderLeftWidth: speaking ? (theme.highContrast ? 6 : 4) : 0,
        borderLeftColor: theme.highContrast ? palette.ink : palette.brand,
        backgroundColor: speaking ? palette.card : "transparent",
        paddingLeft: speaking ? SPACE.md : 0,
        paddingVertical: speaking ? SPACE.xs : 0,
        borderRadius: speaking ? RADIUS.sm : 0,
      }}
    >
      <Txt size="large" tone={tone} bold={speaking && theme.highContrast} style={{ lineHeight: theme.size(29) }}>
        {text}
      </Txt>
    </View>
  );
}

// A card between two paragraphs. It is not a paragraph, so read-aloud and its
// highlight keep their numbers.
export type Middle = { readonly after: number; readonly card: ReactNode };

export function Body({ paragraphs, speaking, middle = null }: { paragraphs: readonly string[]; speaking: number | null; middle?: Middle | null }) {
  return (
    <View testID="reader-body" style={{ gap: SPACE.lg }}>
      {paragraphs.map((paragraph, index) => (
        <Fragment key={paragraph}>
          {middle?.after === index ? middle.card : null}
          <Paragraph testID={`reader-paragraph-${index}`} text={paragraph} speaking={speaking === index} />
        </Fragment>
      ))}
    </View>
  );
}

// Short facts in a column, each with a mark in front.
export function Points({ items, icon }: { items: readonly string[]; icon: IconName }) {
  const { theme } = useApp();
  return items.map((item) => (
    <View key={item} style={{ flexDirection: "row", gap: SPACE.sm }}>
      {/* Level with the middle of the first line, which is taller than the icon. */}
      <View style={{ paddingTop: 2 }}>
        <Icon name={icon} size={theme.size(20)} tone="accent" />
      </View>
      <Txt style={{ flex: 1 }}>{item}</Txt>
    </View>
  ));
}

// A science word in both languages and what it means.
export function Word({ term, meaning }: { term: { readonly en: string; readonly vi: string }; meaning: string }) {
  return (
    <View>
      <Title>{`${term.en} · ${term.vi}`}</Title>
      <Txt>{meaning}</Txt>
    </View>
  );
}

// Where the facts were checked. The pages are on the open web, so a grown-up
// has to pass the check before one opens.
export function Sources({ sources }: { sources: readonly Source[] }) {
  const { locale, theme } = useApp();
  const [asked, setAsked] = useState<string | null>(null);
  const t = UI[locale];
  const open = (url: string) => void Linking.openURL(url).catch(() => undefined);
  return (
    <Card testID="reader-sources" style={{ gap: 0 }}>
      <View style={{ paddingBottom: SPACE.md }}>
        <Heading>{t.sources}</Heading>
        <Txt size="small" tone="muted">
          {t.sourcesHint}
        </Txt>
      </View>
      {sources.map((source, index) => (
        <Pressable
          key={source.url}
          testID={`source-${index}`}
          accessibilityRole="link"
          accessibilityLabel={source.title}
          onPress={() => (hasGrownUpPass() ? open(source.url) : setAsked(source.url))}
          style={({ pressed }) => ({
            minHeight: MIN_TOUCH,
            flexDirection: "row",
            alignItems: "center",
            gap: SPACE.md,
            paddingVertical: SPACE.sm,
            borderTopWidth: theme.highContrast ? 2 : 1,
            borderColor: theme.palette.line,
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Txt tone="brand" bold style={{ flex: 1 }}>
            {source.title}
          </Txt>
          <Icon name="open" size={theme.size(20)} tone="brand" />
        </Pressable>
      ))}
      {asked !== null ? (
        <GrownUpCheck
          onPass={() => {
            giveGrownUpPass();
            setAsked(null);
            open(asked);
          }}
        />
      ) : null}
    </Card>
  );
}
