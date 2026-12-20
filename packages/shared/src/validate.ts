import {
  DEPTH_LEVELS,
  LOCALES,
  isCategory,
  isDepthLevel,
  isLocale,
  isTopicSlug,
  type Category,
  type DepthLevel,
  type Locale,
  type Quiz,
  type Topic,
  type TopicLevelContent,
} from "./domain.ts";

export type ParseError = {
  readonly path: string;
  readonly message: string;
};

export type ParseResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly errors: readonly ParseError[] };

function fail(path: string, message: string): ParseResult<never> {
  return { ok: false, errors: [{ path, message }] };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(
  record: Record<string, unknown>,
  key: string,
  path: string,
): ParseResult<string> {
  const value = record[key];
  if (typeof value !== "string" || value.trim() === "") {
    return fail(`${path}.${key}`, "expected a non-empty string");
  }
  return { ok: true, value };
}

function parseQuiz(value: unknown, path: string): ParseResult<Quiz> {
  if (!isRecord(value)) {
    return fail(path, "expected a quiz object");
  }
  const question = readString(value, "question", path);
  if (!question.ok) return question;
  const explanation = readString(value, "explanation", path);
  if (!explanation.ok) return explanation;
  const choices = value.choices;
  if (
    !Array.isArray(choices) ||
    choices.length !== 3 ||
    choices.some((choice) => typeof choice !== "string" || choice.trim() === "")
  ) {
    return fail(`${path}.choices`, "expected exactly three non-empty choices");
  }
  const correctIndex = value.correctIndex;
  if (correctIndex !== 0 && correctIndex !== 1 && correctIndex !== 2) {
    return fail(`${path}.correctIndex`, "expected 0, 1, or 2");
  }
  return {
    ok: true,
    value: {
      question: question.value,
      choices: [choices[0] as string, choices[1] as string, choices[2] as string],
      correctIndex,
      explanation: explanation.value,
    },
  };
}

export function parseTopicLevelContent(
  value: unknown,
  path = "content",
): ParseResult<TopicLevelContent> {
  if (!isRecord(value)) {
    return fail(path, "expected a topic level object");
  }
  const title = readString(value, "title", path);
  if (!title.ok) return title;
  const dek = readString(value, "dek", path);
  if (!dek.ok) return dek;
  const body = readString(value, "body", path);
  if (!body.ok) return body;
  const didYouKnow = readString(value, "didYouKnow", path);
  if (!didYouKnow.ok) return didYouKnow;
  const takeaways = value.keyTakeaways;
  if (
    !Array.isArray(takeaways) ||
    takeaways.length !== 3 ||
    takeaways.some((item) => typeof item !== "string" || item.trim() === "")
  ) {
    return fail(`${path}.keyTakeaways`, "expected exactly three takeaways");
  }
  const quiz = parseQuiz(value.quiz, `${path}.quiz`);
  if (!quiz.ok) return quiz;
  return {
    ok: true,
    value: {
      title: title.value,
      dek: dek.value,
      body: body.value,
      keyTakeaways: [
        takeaways[0] as string,
        takeaways[1] as string,
        takeaways[2] as string,
      ],
      didYouKnow: didYouKnow.value,
      quiz: quiz.value,
    },
  };
}

export function parseTopic(value: unknown, path = "topic"): ParseResult<Topic> {
  if (!isRecord(value)) {
    return fail(path, "expected a topic object");
  }
  if (!isTopicSlug(value.slug)) {
    return fail(`${path}.slug`, "expected a kebab-case slug");
  }
  if (!isCategory(value.category)) {
    return fail(`${path}.category`, "expected a known category");
  }
  const illustration = readString(value, "illustrationSvg", path);
  if (!illustration.ok) return illustration;
  if (!illustration.value.includes("<svg")) {
    return fail(`${path}.illustrationSvg`, "expected SVG markup");
  }
  if (!isRecord(value.content)) {
    return fail(`${path}.content`, "expected localized content");
  }

  const content: {
    en: Record<DepthLevel, TopicLevelContent>;
    vi: Record<DepthLevel, TopicLevelContent>;
  } = {
    en: {} as Record<DepthLevel, TopicLevelContent>,
    vi: {} as Record<DepthLevel, TopicLevelContent>,
  };
  for (const locale of LOCALES) {
    const localeBlock = value.content[locale];
    if (!isRecord(localeBlock)) {
      return fail(`${path}.content.${locale}`, "missing locale content");
    }
    for (const level of DEPTH_LEVELS) {
      const parsed = parseTopicLevelContent(
        localeBlock[level],
        `${path}.content.${locale}.${level}`,
      );
      if (!parsed.ok) return parsed;
      content[locale][level] = parsed.value;
    }
  }

  return {
    ok: true,
    value: {
      slug: value.slug,
      category: value.category,
      illustrationSvg: illustration.value,
      content,
    },
  };
}

export type TopicQuery = {
  readonly locale: Locale;
  readonly level: DepthLevel;
  readonly category?: Category;
  readonly q?: string;
};

export function parseTopicQuery(params: URLSearchParams): ParseResult<TopicQuery> {
  const localeRaw = params.get("locale") ?? "en";
  if (!isLocale(localeRaw)) {
    return fail("locale", "expected en or vi");
  }
  const levelRaw = params.get("level") ?? "adult";
  if (!isDepthLevel(levelRaw)) {
    return fail("level", "expected kids, explorer, adult, or deep_dive");
  }
  const categoryRaw = params.get("category");
  if (categoryRaw !== null && categoryRaw !== "" && !isCategory(categoryRaw)) {
    return fail("category", "expected a known category");
  }
  const qRaw = params.get("q");
  const q = qRaw?.trim() ? qRaw.trim() : undefined;
  return {
    ok: true,
    value: {
      locale: localeRaw,
      level: levelRaw,
      ...(categoryRaw && isCategory(categoryRaw) ? { category: categoryRaw } : {}),
      ...(q ? { q } : {}),
    },
  };
}

export function parseOptionalLocale(
  params: URLSearchParams,
): ParseResult<Locale | undefined> {
  const localeRaw = params.get("locale");
  if (localeRaw === null || localeRaw === "") {
    return { ok: true, value: undefined };
  }
  if (!isLocale(localeRaw)) {
    return fail("locale", "expected en or vi");
  }
  return { ok: true, value: localeRaw };
}

export function parseOptionalLevel(
  params: URLSearchParams,
): ParseResult<DepthLevel | undefined> {
  const levelRaw = params.get("level");
  if (levelRaw === null || levelRaw === "") {
    return { ok: true, value: undefined };
  }
  if (!isDepthLevel(levelRaw)) {
    return fail("level", "expected kids, explorer, adult, or deep_dive");
  }
  return { ok: true, value: levelRaw };
}
