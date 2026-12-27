import type { DepthLevel, Localized, TopicSlug } from "./domain.ts";
import { parseTopicSlug } from "./domain.ts";
import { labIssues, type Lab, type Text, type Triple } from "./labs/index.ts";

// The playable form of a topic: Guess, Play, Discover, Prove, Remember.
// Wonders ship inside the app, because their labs are code. The API serves
// only the articles, so a new wonder needs an app release.
export type PlayQuestion = {
  readonly question: Text;
  readonly choices: Triple<Text>;
  readonly correct: 0 | 1 | 2;
  readonly why: Text;
};
export type StoryCard = { readonly icon: string; readonly title: Text; readonly body: Text };
export type Source = { readonly title: string; readonly url: string };
export const WONDER_COLORS = ["ocean", "space", "night", "forest", "ember", "berry", "earth", "sky"] as const;
export type WonderColor = (typeof WONDER_COLORS)[number];

export type Wonder = {
  readonly slug: TopicSlug;
  readonly color: WonderColor;
  readonly icon: string;
  readonly title: Text;
  readonly hook: Text;
  readonly guess: PlayQuestion;
  readonly lab: Lab;
  readonly story: readonly [StoryCard, StoryCard, StoryCard, ...StoryCard[]];
  readonly prove: readonly [PlayQuestion, PlayQuestion];
  readonly badge: Text;
  // Something a child and a grown-up can do away from the screen.
  readonly together: Text;
  // The same for a reader at a grown-up level, where the one above sends the reader
  // to a grown-up. A child can choose that level too, so it still warns of dangers.
  readonly togetherGrownUp?: Text;
  // Where the facts here and in the article were checked.
  readonly sources: readonly [Source, Source, ...Source[]];
};

export const t = (en: string, vi: string): Text => ({ en, vi });

// wonder.test.ts runs wonderIssues over every wonder. The app does not: trying
// every setting of every lab would slow its start.
export function defineWonder(input: Omit<Wonder, "slug"> & { readonly slug: string }): Wonder {
  return { ...input, slug: parseTopicSlug(input.slug) };
}

export function togetherFor(wonder: Wonder, level: DepthLevel): Text {
  const grownUp = level === "adult" || level === "deep_dive";
  return (grownUp && wonder.togetherGrownUp) || wonder.together;
}

const LIMITS = { title: 32, hook: 90, story: 260, choice: 80 } as const;

export function wonderIssues(wonder: Wonder): string[] {
  const issues = labIssues(wonder.lab);
  const long = (name: string, text: Localized<string>, limit: number) => {
    for (const [locale, value] of Object.entries(text))
      if (value.length > limit) issues.push(`${name} ${locale} is ${value.length} characters, limit ${limit}`);
  };
  long("title", wonder.title, LIMITS.title);
  long("hook", wonder.hook, LIMITS.hook);
  wonder.story.forEach((card, i) => long(`story ${i + 1}`, card.body, LIMITS.story));
  for (const source of wonder.sources)
    if (!source.url.startsWith("https://") || source.title.trim() === "") issues.push(`bad source ${source.url}`);
  if (new Set(wonder.sources.map((source) => source.url)).size < wonder.sources.length) issues.push("sources repeat");
  if (wonder.lab.shots && wonder.lab.shots.length !== wonder.story.length) issues.push("shots must match the story cards");
  if (wonder.story.length > 5) issues.push("story has more than 5 cards");
  for (const question of [wonder.guess, ...wonder.prove]) {
    question.choices.forEach((choice) => long("choice", choice, LIMITS.choice));
    if (new Set(question.choices.map((choice) => choice.en)).size < 3) issues.push("choices repeat");
  }
  for (const [path, value] of texts(wonder, "wonder"))
    if (value.en.trim() === "" || value.vi.trim() === "") issues.push(`${path} is empty`);
  return issues;
}

function* texts(value: unknown, path: string): Generator<[string, Text]> {
  if (typeof value !== "object" || value === null) return;
  if ("en" in value && "vi" in value) return yield [path, value as Text];
  for (const [key, child] of Object.entries(value)) yield* texts(child, `${path}.${key}`);
}
