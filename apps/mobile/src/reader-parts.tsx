// What an article and a Discovery have in common on the page.
import type { Source } from "@wonderlab/shared";
import { Fragment, useState, type ReactNode } from "react";
import { Linking, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { GrownUpCheck, giveGrownUpPass, hasGrownUpPass } from "./grown-up-gate.tsx";
import { RADIUS, SPACE } from "./theme.ts";
import { Button, Card, Heading, Txt } from "./ui.tsx";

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
      <Txt size={18} tone={tone} bold={speaking && theme.highContrast}>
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
    <View testID="reader-body" style={{ gap: SPACE.md }}>
      {paragraphs.map((paragraph, index) => (
        <Fragment key={paragraph}>
          {middle?.after === index ? middle.card : null}
          <Paragraph testID={`reader-paragraph-${index}`} text={paragraph} speaking={speaking === index} />
        </Fragment>
      ))}
    </View>
  );
}

// Where the facts were checked. The pages are on the open web, so a grown-up
// has to pass the check before one opens.
export function Sources({ sources }: { sources: readonly Source[] }) {
  const { locale } = useApp();
  const [asked, setAsked] = useState<string | null>(null);
  const t = UI[locale];
  const open = (url: string) => void Linking.openURL(url).catch(() => undefined);
  return (
    <Card testID="reader-sources">
      <Heading size={18}>{t.sources}</Heading>
      <Txt size={14} tone="muted">
        {t.sourcesHint}
      </Txt>
      {sources.map((source, index) => (
        <Button
          key={source.url}
          testID={`source-${index}`}
          role="link"
          label={`${source.title} ↗`}
          accessibilityLabel={source.title}
          style={{ alignItems: "flex-start" }}
          onPress={() => (hasGrownUpPass() ? open(source.url) : setAsked(source.url))}
        />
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
