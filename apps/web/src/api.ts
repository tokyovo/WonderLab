import {
  TOPICS,
  filterTopics,
  getTopicBySlug,
  parseTopic,
  pickDailyTopic,
  summarizeTopic,
  type Category,
  type DepthLevel,
  type Locale,
  type Topic,
  type TopicSummary,
} from "@wonderlab/shared";

export type CatalogSource = "api" | "fallback";

async function readJson(response: Response): Promise<unknown> {
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json() as Promise<unknown>;
}

function fallbackSummaries(
  locale: Locale,
  level: DepthLevel,
  category?: Category,
  q?: string,
): TopicSummary[] {
  return filterTopics(TOPICS, { locale, category, q }).map((topic) =>
    summarizeTopic(topic, locale, level),
  );
}

export async function fetchTopics(options: {
  locale: Locale;
  level: DepthLevel;
  category?: Category | undefined;
  q?: string | undefined;
}): Promise<{ source: CatalogSource; topics: TopicSummary[] }> {
  const params = new URLSearchParams({
    locale: options.locale,
    level: options.level,
  });
  if (options.category) params.set("category", options.category);
  if (options.q) params.set("q", options.q);
  try {
    const body = (await readJson(await fetch(`/api/topics?${params}`))) as {
      topics?: TopicSummary[];
    };
    if (!Array.isArray(body.topics)) {
      throw new Error("Malformed topics payload");
    }
    return { source: "api", topics: body.topics };
  } catch {
    return {
      source: "fallback",
      topics: fallbackSummaries(options.locale, options.level, options.category, options.q),
    };
  }
}

export async function fetchDaily(
  locale: Locale,
  level: DepthLevel,
): Promise<{ source: CatalogSource; topic: TopicSummary }> {
  try {
    const body = (await readJson(await fetch(`/api/daily?locale=${locale}&level=${level}`))) as {
      topic?: TopicSummary;
    };
    if (!body.topic) throw new Error("Malformed daily payload");
    return { source: "api", topic: body.topic };
  } catch {
    return {
      source: "fallback",
      topic: summarizeTopic(pickDailyTopic(TOPICS, new Date()), locale, level),
    };
  }
}

export async function fetchTopic(slug: string): Promise<{ source: CatalogSource; topic: Topic }> {
  try {
    const parsed = parseTopic(await readJson(await fetch(`/api/topics/${slug}`)));
    if (!parsed.ok) throw new Error("Malformed topic payload");
    return { source: "api", topic: parsed.value };
  } catch {
    const topic = getTopicBySlug(slug);
    if (!topic) throw new Error("Topic not found");
    return { source: "fallback", topic };
  }
}
