import type { DepthLevel, Locale, ReadingMode, Topic } from "@wonderlab/shared";

// Co-read mode, ported from the web reader (apps/web/src/App.tsx CoReadPanel):
// a child reads the Kids body in one language while a grown-up reads the
// Everyday Adult body in the other, with talk-together prompts in the
// grown-up's language.

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "vi" : "en";
}

export type CoReadLocales = { readonly child: Locale; readonly adult: Locale };

// A side the reader has never picked follows the interface language, the way
// the web defaults it: child = UI locale, adult = the other locale. A side the
// reader did pick is stored and kept, so changing the global language later
// does not undo a deliberate choice (for example a Vietnamese grandparent
// reading alongside an English-reading child).
export function resolveCoReadLocales(
  picked: { readonly child: Locale | null; readonly adult: Locale | null },
  ui: Locale,
): CoReadLocales {
  return { child: picked.child ?? ui, adult: picked.adult ?? otherLocale(ui) };
}

export type CoReadSide = {
  readonly locale: Locale;
  readonly title: string;
  readonly paragraphs: readonly string[];
};

export type CoReadContent = {
  readonly child: CoReadSide;
  readonly adult: CoReadSide;
  readonly prompts: readonly string[];
};

export function coReadContent(
  topic: Pick<Topic, "content" | "coReadPrompts">,
  locales: CoReadLocales,
): CoReadContent {
  const kids = topic.content[locales.child].kids;
  const adult = topic.content[locales.adult].adult;
  return {
    child: { locale: locales.child, title: kids.title, paragraphs: splitBody(kids.body) },
    adult: { locale: locales.adult, title: adult.title, paragraphs: splitBody(adult.body) },
    prompts: topic.coReadPrompts[locales.adult],
  };
}

// What the Listen bar reads. In co-read it reads the child's Kids body, in
// the child's language, as on the web; otherwise the reader's own level in
// the interface language. The key changes whenever the script does, which
// stops any narration in progress.
export type NarrationScript = {
  readonly key: string;
  readonly locale: Locale;
  readonly paragraphs: readonly string[];
};

export function readerNarrationScript(
  topic: Pick<Topic, "slug" | "content">,
  view:
    | { readonly coRead: true; readonly childLocale: Locale }
    | { readonly coRead: false; readonly locale: Locale; readonly level: DepthLevel; readonly readingMode: ReadingMode },
): NarrationScript {
  if (view.coRead) {
    return {
      key: `${topic.slug}:coread:${view.childLocale}`,
      locale: view.childLocale,
      paragraphs: splitBody(topic.content[view.childLocale].kids.body),
    };
  }
  return {
    key: `${topic.slug}:${view.locale}:${view.level}:${view.readingMode}`,
    locale: view.locale,
    paragraphs: splitBody(topic.content[view.locale][view.level].body),
  };
}

function splitBody(body: string): readonly string[] {
  return body.split("\n\n");
}
