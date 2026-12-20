import { parseTopicSlug, type Category, type Topic, type TopicContent } from "./domain.ts";
import { parseTopic } from "./validate.ts";

export function defineTopic(input: {
  slug: string;
  category: Category;
  illustrationSvg: string;
  content: TopicContent;
}): Topic {
  const topic = {
    slug: parseTopicSlug(input.slug),
    category: input.category,
    illustrationSvg: input.illustrationSvg,
    content: input.content,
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img" aria-hidden="true"><rect width="320" height="200" fill="${background}"/>${inner}</svg>`;
}
