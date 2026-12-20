import {
  DEPTH_LEVELS,
  LOCALES,
  parseTopicSlug,
  type CoreTopic,
  type DepthLevel,
  type Topic,
  type TopicContent,
  type TopicLevels,
  type TryAtHome,
} from "./domain.ts";
import { parseTopic } from "./validate.ts";

export type LevelEnrichment = {
  readonly previewQuestion: string;
  readonly tryAtHome?: TryAtHome;
  readonly openQuestions?: readonly [string, string, string];
};

export type TopicEnrichment = {
  readonly vocabulary: Topic["vocabulary"];
  readonly mythReality: Topic["mythReality"];
  readonly prediction: Topic["prediction"];
  readonly relatedSlugs: readonly [string, string, string];
  readonly coReadPrompts: Topic["coReadPrompts"];
  readonly widgetId: Topic["widgetId"];
  readonly levels: {
    readonly en: Record<DepthLevel, LevelEnrichment>;
    readonly vi: Record<DepthLevel, LevelEnrichment>;
  };
};

function enrichLevels(
  core: CoreTopic,
  enrichment: TopicEnrichment,
  locale: "en" | "vi",
): TopicLevels {
  const kids = enrichment.levels[locale].kids;
  const explorer = enrichment.levels[locale].explorer;
  const adult = enrichment.levels[locale].adult;
  const deep = enrichment.levels[locale].deep_dive;
  if (!kids.tryAtHome || !explorer.tryAtHome || !deep.openQuestions) {
    throw new Error(`Incomplete enrichment for ${core.slug} ${locale}`);
  }
  return {
    kids: {
      ...core.content[locale].kids,
      previewQuestion: kids.previewQuestion,
      tryAtHome: kids.tryAtHome,
    },
    explorer: {
      ...core.content[locale].explorer,
      previewQuestion: explorer.previewQuestion,
      tryAtHome: explorer.tryAtHome,
    },
    adult: {
      ...core.content[locale].adult,
      previewQuestion: adult.previewQuestion,
    },
    deep_dive: {
      ...core.content[locale].deep_dive,
      previewQuestion: deep.previewQuestion,
      openQuestions: deep.openQuestions,
    },
  };
}

export function enrichTopic(core: CoreTopic, enrichment: TopicEnrichment): Topic {
  const content: TopicContent = {
    en: enrichLevels(core, enrichment, "en"),
    vi: enrichLevels(core, enrichment, "vi"),
  };
  const parsed = parseTopic({
    slug: core.slug,
    category: core.category,
    illustrationSvg: core.illustrationSvg,
    content,
    vocabulary: enrichment.vocabulary,
    mythReality: enrichment.mythReality,
    prediction: enrichment.prediction,
    relatedSlugs: enrichment.relatedSlugs.map((slug) => parseTopicSlug(slug)),
    coReadPrompts: enrichment.coReadPrompts,
    widgetId: enrichment.widgetId,
  });
  if (!parsed.ok) {
    const first = parsed.errors[0];
    throw new Error(
      `Enrichment failed for ${core.slug}: ${first?.path ?? ""} ${first?.message ?? ""}`,
    );
  }
  for (const locale of LOCALES) {
    for (const level of DEPTH_LEVELS) {
      if (core.content[locale][level].body !== parsed.value.content[locale][level].body) {
        throw new Error(`Enrichment mutated body for ${core.slug} ${locale} ${level}`);
      }
    }
  }
  return parsed.value;
}
