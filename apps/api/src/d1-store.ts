import {
  DEPTH_LEVELS,
  LOCALES,
  parseTopic,
  type Topic,
} from "@wonderlab/shared";
import type { TopicStore } from "./store.ts";

type TopicRow = {
  slug: string;
  category: string;
  illustration_svg: string;
  sort_order: number;
  extras_json: string;
};

type LevelRow = {
  slug: string;
  locale: string;
  level: string;
  title: string;
  dek: string;
  body: string;
  key_takeaways: string;
  did_you_know: string;
  quiz_json: string;
  extras_json: string;
};

function parseJson(value: string): unknown {
  return JSON.parse(value) as unknown;
}

function assembleTopic(topicRow: TopicRow, levelRows: readonly LevelRow[]): Topic {
  const extras = parseJson(topicRow.extras_json);
  const extrasRecord =
    typeof extras === "object" && extras !== null && !Array.isArray(extras)
      ? (extras as Record<string, unknown>)
      : {};
  const content: Record<string, Record<string, unknown>> = {};
  for (const locale of LOCALES) {
    content[locale] = {};
  }
  for (const row of levelRows) {
    const localeBucket = content[row.locale];
    if (!localeBucket) {
      throw new Error(`Unexpected locale in D1: ${row.locale}`);
    }
    const levelExtras = parseJson(row.extras_json);
    const levelRecord =
      typeof levelExtras === "object" && levelExtras !== null && !Array.isArray(levelExtras)
        ? (levelExtras as Record<string, unknown>)
        : {};
    localeBucket[row.level] = {
      title: row.title,
      dek: row.dek,
      body: row.body,
      keyTakeaways: parseJson(row.key_takeaways),
      didYouKnow: row.did_you_know,
      quiz: parseJson(row.quiz_json),
      ...levelRecord,
    };
  }
  for (const locale of LOCALES) {
    for (const level of DEPTH_LEVELS) {
      if (!content[locale]?.[level]) {
        throw new Error(`Missing ${topicRow.slug} ${locale} ${level} in D1`);
      }
    }
  }
  const parsed = parseTopic({
    slug: topicRow.slug,
    category: topicRow.category,
    illustrationSvg: topicRow.illustration_svg,
    content,
    vocabulary: extrasRecord.vocabulary,
    mythReality: extrasRecord.mythReality,
    prediction: extrasRecord.prediction,
    relatedSlugs: extrasRecord.relatedSlugs,
    coReadPrompts: extrasRecord.coReadPrompts,
    widgetId: extrasRecord.widgetId ?? null,
  });
  if (!parsed.ok) {
    const first = parsed.errors[0];
    throw new Error(
      `Invalid D1 topic ${topicRow.slug}: ${first?.path ?? ""} ${first?.message ?? ""}`,
    );
  }
  return parsed.value;
}

const TOPIC_COLUMNS = "SELECT slug, category, illustration_svg, sort_order, extras_json FROM topics";
const LEVEL_COLUMNS =
  "SELECT slug, locale, level, title, dek, body, key_takeaways, did_you_know, quiz_json, extras_json FROM topic_levels";

export function d1Store(db: D1Database): TopicStore {
  return {
    async list() {
      const topicResult = await db.prepare(`${TOPIC_COLUMNS} ORDER BY sort_order ASC`).all<TopicRow>();
      const levelResult = await db.prepare(LEVEL_COLUMNS).all<LevelRow>();
      const levelsBySlug = new Map<string, LevelRow[]>();
      for (const row of levelResult.results) {
        const list = levelsBySlug.get(row.slug) ?? [];
        list.push(row);
        levelsBySlug.set(row.slug, list);
      }
      return topicResult.results.map((topicRow) =>
        assembleTopic(topicRow, levelsBySlug.get(topicRow.slug) ?? []),
      );
    },
    async get(slug) {
      const topicRow = await db.prepare(`${TOPIC_COLUMNS} WHERE slug = ?`).bind(slug).first<TopicRow>();
      if (!topicRow) return undefined;
      const levelResult = await db.prepare(`${LEVEL_COLUMNS} WHERE slug = ?`).bind(slug).all<LevelRow>();
      return assembleTopic(topicRow, levelResult.results);
    },
  };
}
