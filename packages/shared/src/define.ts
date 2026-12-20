import {
  parseTopicSlug,
  type Category,
  type CoreTopic,
  type CoreTopicContent,
  type Topic,
  type TopicContent,
} from "./domain.ts";
import { parseCoreTopic, parseTopic } from "./validate.ts";

export function defineCoreTopic(input: {
  slug: string;
  category: Category;
  illustrationSvg: string;
  content: CoreTopicContent;
}): CoreTopic {
  const topic = {
    slug: parseTopicSlug(input.slug),
    category: input.category,
    illustrationSvg: input.illustrationSvg,
    content: input.content,
  };
  const parsed = parseCoreTopic(topic);
  if (!parsed.ok) {
    const first = parsed.errors[0];
    throw new Error(
      `Invalid topic ${input.slug}: ${first?.path ?? "topic"} ${first?.message ?? ""}`,
    );
  }
  return parsed.value;
}

export function defineTopic(input: {
  slug: string;
  category: Category;
  illustrationSvg: string;
  content: TopicContent;
  vocabulary: Topic["vocabulary"];
  mythReality: Topic["mythReality"];
  prediction: Topic["prediction"];
  relatedSlugs: readonly [string, string, string];
  coReadPrompts: Topic["coReadPrompts"];
  widgetId: Topic["widgetId"];
}): Topic {
  const topic = {
    slug: parseTopicSlug(input.slug),
    category: input.category,
    illustrationSvg: input.illustrationSvg,
    content: input.content,
    vocabulary: input.vocabulary,
    mythReality: input.mythReality,
    prediction: input.prediction,
    relatedSlugs: input.relatedSlugs.map((slug) => parseTopicSlug(slug)),
    coReadPrompts: input.coReadPrompts,
    widgetId: input.widgetId,
  };
  const parsed = parseTopic(topic);
  if (!parsed.ok) {
    const first = parsed.errors[0];
    throw new Error(
      `Invalid topic ${input.slug}: ${first?.path ?? "topic"} ${first?.message ?? ""}`,
    );
  }
  return parsed.value;
}

export function svg(inner: string, background: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true"><rect width="320" height="200" fill="${background}"/>${inner}</svg>`;
}
