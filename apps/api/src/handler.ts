import {
  CATEGORIES,
  CATEGORY_LABELS,
  filterTopics,
  isTopicSlug,
  parseOptionalLevel,
  parseOptionalLocale,
  parseTopicQuery,
  pickDailyTopic,
  summarizeTopic,
  type DepthLevel,
  type Locale,
  type Topic,
} from "@wonderlab/shared";
import { answerDiscoveries, type DiscoveryStore } from "./discoveries.ts";
import { PRIVACY_HTML } from "./privacy-page.ts";
import type { TopicStore } from "./store.ts";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, If-None-Match",
  "Access-Control-Expose-Headers": "ETag",
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
    },
  });
}

function error(status: number, code: string, message: string): Response {
  return json({ error: { code, message } }, status);
}

const PRIVACY_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "public, max-age=3600",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy":
    "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};

// HEAD carries the GET headers with no body, so `curl -sI /privacy` sees 200.
function privacyPage(method: string): Response {
  if (method === "GET") {
    return new Response(PRIVACY_HTML, { status: 200, headers: PRIVACY_HEADERS });
  }
  if (method === "HEAD") {
    return new Response(null, { status: 200, headers: PRIVACY_HEADERS });
  }
  return new Response(null, {
    status: 405,
    headers: { Allow: "GET, HEAD" },
  });
}

function projectDetail(
  topic: Topic,
  locale: Locale | undefined,
  level: DepthLevel | undefined,
) {
  if (!locale && !level) {
    return topic;
  }
  if (locale && level) {
    return {
      slug: topic.slug,
      category: topic.category,
      illustrationSvg: topic.illustrationSvg,
      locale,
      level,
      variant: topic.content[locale][level],
    };
  }
  if (locale) {
    return {
      slug: topic.slug,
      category: topic.category,
      illustrationSvg: topic.illustrationSvg,
      locale,
      content: topic.content[locale],
    };
  }
  return {
    slug: topic.slug,
    category: topic.category,
    illustrationSvg: topic.illustrationSvg,
    level,
    content: {
      en: topic.content.en[level!],
      vi: topic.content.vi[level!],
    },
  };
}

export async function handleRequest(
  request: Request,
  store: TopicStore,
  discoveries: DiscoveryStore,
  now: Date = new Date(),
): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (path === "/privacy") {
    return privacyPage(request.method);
  }
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (request.method !== "GET") {
    return error(405, "method_not_allowed", "Only GET is supported");
  }

  try {
    if (path === "/api/health") {
      const topics = await store.list();
      return json({ ok: true, topics: topics.length });
    }

    if (path === "/api/categories") {
      return json({
        categories: CATEGORIES.map((id) => ({
          id,
          labels: {
            en: CATEGORY_LABELS.en[id],
            vi: CATEGORY_LABELS.vi[id],
          },
        })),
      });
    }

    if (path === "/api/daily") {
      const query = parseTopicQuery(url.searchParams);
      if (!query.ok) {
        return error(400, "invalid_query", query.errors[0]?.message ?? "Invalid query");
      }
      const topics = await store.list();
      if (topics.length === 0) {
        return error(503, "empty_catalog", "No topics are available");
      }
      const topic = pickDailyTopic(topics, now);
      return json({
        date: now.toISOString().slice(0, 10),
        topic: summarizeTopic(topic, query.value.locale, query.value.level),
        prediction: topic.prediction,
      });
    }

    if (path === "/api/topics") {
      const query = parseTopicQuery(url.searchParams);
      if (!query.ok) {
        return error(400, "invalid_query", query.errors[0]?.message ?? "Invalid query");
      }
      const topics = filterTopics(await store.list(), query.value);
      return json({
        locale: query.value.locale,
        level: query.value.level,
        topics: topics.map((topic) =>
          summarizeTopic(topic, query.value.locale, query.value.level),
        ),
      });
    }

    const topicMatch = path.match(/^\/api\/topics\/([^/]+)$/);
    if (topicMatch) {
      const slug = decodeURIComponent(topicMatch[1] ?? "");
      if (!isTopicSlug(slug)) {
        return error(400, "invalid_slug", "Slug must be kebab-case");
      }
      const locale = parseOptionalLocale(url.searchParams);
      if (!locale.ok) {
        return error(400, "invalid_query", locale.errors[0]?.message ?? "Invalid locale");
      }
      const level = parseOptionalLevel(url.searchParams);
      if (!level.ok) {
        return error(400, "invalid_query", level.errors[0]?.message ?? "Invalid level");
      }
      const topic = await store.get(slug);
      if (!topic) {
        return error(404, "not_found", "Topic not found");
      }
      return json(projectDetail(topic, locale.value, level.value));
    }

    if (path === "/api/discoveries" || path.startsWith("/api/discoveries/")) {
      const answer = await answerDiscoveries(path, url, request, discoveries);
      if (!answer) {
        return error(404, "not_found", "Discovery not found");
      }
      for (const [name, value] of Object.entries(CORS_HEADERS)) {
        answer.headers.set(name, value);
      }
      return answer;
    }

    return error(404, "not_found", "Route not found");
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Unexpected error";
    return error(500, "internal_error", message);
  }
}
