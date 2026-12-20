import type {
  Category,
  DepthLevel,
  Locale,
  Topic,
  TopicSummary,
} from "./domain.ts";

export function summarizeTopic(
  topic: Topic,
  locale: Locale,
  level: DepthLevel,
): TopicSummary {
  const variant = topic.content[locale][level];
  return {
    slug: topic.slug,
    category: topic.category,
    illustrationSvg: topic.illustrationSvg,
    locale,
    level,
    title: variant.title,
    dek: variant.dek,
  };
}

export function topicMatchesQuery(topic: Topic, locale: Locale, q: string): boolean {
  const needle = q.trim().toLowerCase();
  if (needle === "") return true;
  const haystacks: string[] = [topic.slug, topic.category];
  for (const level of Object.values(topic.content[locale])) {
    haystacks.push(level.title, level.dek, level.body, level.didYouKnow, level.previewQuestion);
  }
  for (const term of topic.vocabulary) {
    haystacks.push(term.term.en, term.term.vi, term.explanation[locale]);
  }
  return haystacks.some((text) => text.toLowerCase().includes(needle));
}

export function filterTopics(
  topics: readonly Topic[],
  options: {
    readonly locale: Locale;
    readonly category?: Category | undefined;
    readonly q?: string | undefined;
  },
): Topic[] {
  return topics.filter((topic) => {
    if (options.category && topic.category !== options.category) {
      return false;
    }
    if (options.q && !topicMatchesQuery(topic, options.locale, options.q)) {
      return false;
    }
    return true;
  });
}

export function dailyTopicIndex(date: Date, topicCount: number): number {
  if (topicCount <= 0) {
    throw new Error("topicCount must be positive");
  }
  const utc = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const dayNumber = Math.floor(utc / 86_400_000);
  return ((dayNumber % topicCount) + topicCount) % topicCount;
}

export function pickDailyTopic(topics: readonly Topic[], date: Date): Topic {
  if (topics.length === 0) {
    throw new Error("catalog is empty");
  }
  const index = dailyTopicIndex(date, topics.length);
  const topic = topics[index];
  if (!topic) {
    throw new Error("daily topic index out of range");
  }
  return topic;
}
