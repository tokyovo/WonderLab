import {
  DEPTH_LEVELS,
  LOCALES,
  isCategory,
  isDepthLevel,
  isLocale,
  isTopicSlug,
  isWidgetId,
  type AdultLevelContent,
  type Category,
  type CoreTopic,
  type CoreTopicLevelContent,
  type DeepDiveLevelContent,
  type DepthLevel,
  type ExplorerLevelContent,
  type KidsLevelContent,
  type Locale,
  type Localized,
  type MythReality,
  type Prediction,
  type Quiz,
  type Topic,
  type TopicLevels,
  type TopicSummary,
  type TryAtHome,
  type VocabTerm,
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

function parseStringTuple3(
  value: unknown,
  path: string,
  label: string,
): ParseResult<readonly [string, string, string]> {
  if (
    !Array.isArray(value) ||
    value.length !== 3 ||
    value.some((item) => typeof item !== "string" || item.trim() === "")
  ) {
    return fail(path, `expected exactly three ${label}`);
  }
  return { ok: true, value: [value[0] as string, value[1] as string, value[2] as string] };
}

function parseNonEmptyStrings(
  value: unknown,
  path: string,
  min: number,
): ParseResult<readonly string[]> {
  if (
    !Array.isArray(value) ||
    value.length < min ||
    value.some((item) => typeof item !== "string" || item.trim() === "")
  ) {
    return fail(path, `expected at least ${min} non-empty strings`);
  }
  return { ok: true, value: value as string[] };
}

function parseTryAtHome(value: unknown, path: string): ParseResult<TryAtHome> {
  if (!isRecord(value)) {
    return fail(path, "expected a try-at-home object");
  }
  const title = readString(value, "title", path);
  if (!title.ok) return title;
  const materials = parseNonEmptyStrings(value.materials, `${path}.materials`, 1);
  if (!materials.ok) return materials;
  const steps = parseNonEmptyStrings(value.steps, `${path}.steps`, 2);
  if (!steps.ok) return steps;
  return {
    ok: true,
    value: {
      title: title.value,
      materials: materials.value as [string, ...string[]],
      steps: steps.value as [string, string, ...string[]],
    },
  };
}

function parseLevelBase(
  value: unknown,
  path: string,
): ParseResult<{
  title: string;
  dek: string;
  body: string;
  keyTakeaways: readonly [string, string, string];
  didYouKnow: string;
  quiz: Quiz;
  previewQuestion: string;
}> {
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
  const previewQuestion = readString(value, "previewQuestion", path);
  if (!previewQuestion.ok) return previewQuestion;
  const takeaways = parseStringTuple3(value.keyTakeaways, `${path}.keyTakeaways`, "takeaways");
  if (!takeaways.ok) return takeaways;
  const quiz = parseQuiz(value.quiz, `${path}.quiz`);
  if (!quiz.ok) return quiz;
  return {
    ok: true,
    value: {
      title: title.value,
      dek: dek.value,
      body: body.value,
      keyTakeaways: takeaways.value,
      didYouKnow: didYouKnow.value,
      quiz: quiz.value,
      previewQuestion: previewQuestion.value,
    },
  };
}

export function parseTopicLevelContent(
  value: unknown,
  path = "content",
  level: DepthLevel = "adult",
): ParseResult<KidsLevelContent | ExplorerLevelContent | AdultLevelContent | DeepDiveLevelContent> {
  const base = parseLevelBase(value, path);
  if (!base.ok) return base;
  if (!isRecord(value)) {
    return fail(path, "expected a topic level object");
  }
  switch (level) {
    case "kids":
    case "explorer": {
      const tryAtHome = parseTryAtHome(value.tryAtHome, `${path}.tryAtHome`);
      if (!tryAtHome.ok) return tryAtHome;
      return { ok: true, value: { ...base.value, tryAtHome: tryAtHome.value } };
    }
    case "adult":
      return { ok: true, value: base.value };
    case "deep_dive": {
      const openQuestions = parseStringTuple3(
        value.openQuestions,
        `${path}.openQuestions`,
        "open questions",
      );
      if (!openQuestions.ok) return openQuestions;
      return { ok: true, value: { ...base.value, openQuestions: openQuestions.value } };
    }
    default: {
      const exhaustive: never = level;
      return fail(path, `unhandled level ${String(exhaustive)}`);
    }
  }
}

function parseCoreLevel(value: unknown, path: string): ParseResult<CoreTopicLevelContent> {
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
  const takeaways = parseStringTuple3(value.keyTakeaways, `${path}.keyTakeaways`, "takeaways");
  if (!takeaways.ok) return takeaways;
  const quiz = parseQuiz(value.quiz, `${path}.quiz`);
  if (!quiz.ok) return quiz;
  return {
    ok: true,
    value: {
      title: title.value,
      dek: dek.value,
      body: body.value,
      keyTakeaways: takeaways.value,
      didYouKnow: didYouKnow.value,
      quiz: quiz.value,
    },
  };
}

function parseLocalizedLevels<T>(
  value: unknown,
  path: string,
  parseLevel: (levelValue: unknown, levelPath: string, level: DepthLevel) => ParseResult<T>,
): ParseResult<Localized<Record<DepthLevel, T>>> {
  if (!isRecord(value)) {
    return fail(path, "expected localized content");
  }
  const content = {
    en: {} as Record<DepthLevel, T>,
    vi: {} as Record<DepthLevel, T>,
  };
  for (const locale of LOCALES) {
    const localeBlock = value[locale];
    if (!isRecord(localeBlock)) {
      return fail(`${path}.${locale}`, "missing locale content");
    }
    for (const level of DEPTH_LEVELS) {
      const parsed = parseLevel(localeBlock[level], `${path}.${locale}.${level}`, level);
      if (!parsed.ok) return parsed;
      content[locale][level] = parsed.value;
    }
  }
  return { ok: true, value: content };
}

export function parseCoreTopic(value: unknown, path = "topic"): ParseResult<CoreTopic> {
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
  const content = parseLocalizedLevels(value.content, `${path}.content`, (levelValue, levelPath) =>
    parseCoreLevel(levelValue, levelPath),
  );
  if (!content.ok) return content;
  return {
    ok: true,
    value: {
      slug: value.slug,
      category: value.category,
      illustrationSvg: illustration.value,
      content: content.value,
    },
  };
}

function parseLocalizedString(value: unknown, path: string): ParseResult<Localized<string>> {
  if (!isRecord(value)) {
    return fail(path, "expected a localized string");
  }
  const en = readString(value, "en", path);
  if (!en.ok) return en;
  const vi = readString(value, "vi", path);
  if (!vi.ok) return vi;
  return { ok: true, value: { en: en.value, vi: vi.value } };
}

function parseVocabulary(value: unknown, path: string): ParseResult<Topic["vocabulary"]> {
  if (!Array.isArray(value) || value.length < 3 || value.length > 6) {
    return fail(path, "expected 3 to 6 vocabulary terms");
  }
  const terms: VocabTerm[] = [];
  const ids = new Set<string>();
  for (const [index, item] of value.entries()) {
    const itemPath = `${path}[${index}]`;
    if (!isRecord(item)) {
      return fail(itemPath, "expected a vocabulary term");
    }
    const id = readString(item, "id", itemPath);
    if (!id.ok) return id;
    if (ids.has(id.value)) {
      return fail(`${itemPath}.id`, "duplicate vocabulary id");
    }
    ids.add(id.value);
    const term = parseLocalizedString(item.term, `${itemPath}.term`);
    if (!term.ok) return term;
    const explanation = parseLocalizedString(item.explanation, `${itemPath}.explanation`);
    if (!explanation.ok) return explanation;
    terms.push({ id: id.value, term: term.value, explanation: explanation.value });
  }
  const [first, second, third, ...rest] = terms;
  if (!first || !second || !third) {
    return fail(path, "expected 3 to 6 vocabulary terms");
  }
  return { ok: true, value: [first, second, third, ...rest] };
}

function parseMythReality(value: unknown, path: string): ParseResult<MythReality> {
  if (!isRecord(value)) {
    return fail(path, "expected localized myth and reality");
  }
  const parsed: { en?: MythReality["en"]; vi?: MythReality["vi"] } = {};
  for (const locale of LOCALES) {
    const block = value[locale];
    if (!isRecord(block)) {
      return fail(`${path}.${locale}`, "missing myth and reality");
    }
    const myth = readString(block, "myth", `${path}.${locale}`);
    if (!myth.ok) return myth;
    const reality = readString(block, "reality", `${path}.${locale}`);
    if (!reality.ok) return reality;
    parsed[locale] = { myth: myth.value, reality: reality.value };
  }
  if (!parsed.en || !parsed.vi) {
    return fail(path, "expected localized myth and reality");
  }
  return { ok: true, value: { en: parsed.en, vi: parsed.vi } };
}

export function parsePrediction(value: unknown, path = "prediction"): ParseResult<Prediction> {
  if (!isRecord(value)) {
    return fail(path, "expected a localized prediction");
  }
  const en = parseQuiz(value.en, `${path}.en`);
  if (!en.ok) return en;
  const vi = parseQuiz(value.vi, `${path}.vi`);
  if (!vi.ok) return vi;
  return { ok: true, value: { en: en.value, vi: vi.value } };
}

function parseRelatedSlugs(value: unknown, path: string): ParseResult<Topic["relatedSlugs"]> {
  if (!Array.isArray(value) || value.length !== 3 || value.some((item) => !isTopicSlug(item))) {
    return fail(path, "expected exactly three related slugs");
  }
  return {
    ok: true,
    value: [value[0] as Topic["slug"], value[1] as Topic["slug"], value[2] as Topic["slug"]],
  };
}

function parseCoReadPrompts(value: unknown, path: string): ParseResult<Topic["coReadPrompts"]> {
  if (!isRecord(value)) {
    return fail(path, "expected localized co-read prompts");
  }
  const parsed: { en?: Topic["coReadPrompts"]["en"]; vi?: Topic["coReadPrompts"]["vi"] } = {};
  for (const locale of LOCALES) {
    const prompts = parseNonEmptyStrings(value[locale], `${path}.${locale}`, 2);
    if (!prompts.ok) return prompts;
    if (prompts.value.length > 3) {
      return fail(`${path}.${locale}`, "expected 2 or 3 co-read prompts");
    }
    parsed[locale] = prompts.value as [string, string, ...string[]];
  }
  if (!parsed.en || !parsed.vi) {
    return fail(path, "expected localized co-read prompts");
  }
  return { ok: true, value: { en: parsed.en, vi: parsed.vi } };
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
  const illustration = readIllustration(value, path);
  if (!illustration.ok) return illustration;
  if (!isRecord(value.content)) {
    return fail(`${path}.content`, "expected localized content");
  }

  const content: { en: TopicLevels; vi: TopicLevels } = {
    en: {} as TopicLevels,
    vi: {} as TopicLevels,
  };
  for (const locale of LOCALES) {
    const localeBlock = value.content[locale];
    if (!isRecord(localeBlock)) {
      return fail(`${path}.content.${locale}`, "missing locale content");
    }
    const kids = parseTopicLevelContent(
      localeBlock.kids,
      `${path}.content.${locale}.kids`,
      "kids",
    );
    if (!kids.ok) return kids;
    const explorer = parseTopicLevelContent(
      localeBlock.explorer,
      `${path}.content.${locale}.explorer`,
      "explorer",
    );
    if (!explorer.ok) return explorer;
    const adult = parseTopicLevelContent(
      localeBlock.adult,
      `${path}.content.${locale}.adult`,
      "adult",
    );
    if (!adult.ok) return adult;
    const deep = parseTopicLevelContent(
      localeBlock.deep_dive,
      `${path}.content.${locale}.deep_dive`,
      "deep_dive",
    );
    if (!deep.ok) return deep;
    content[locale] = {
      kids: kids.value as KidsLevelContent,
      explorer: explorer.value as ExplorerLevelContent,
      adult: adult.value as AdultLevelContent,
      deep_dive: deep.value as DeepDiveLevelContent,
    };
  }

  const vocabulary = parseVocabulary(value.vocabulary, `${path}.vocabulary`);
  if (!vocabulary.ok) return vocabulary;
  const mythReality = parseMythReality(value.mythReality, `${path}.mythReality`);
  if (!mythReality.ok) return mythReality;
  const prediction = parsePrediction(value.prediction, `${path}.prediction`);
  if (!prediction.ok) return prediction;
  const relatedSlugs = parseRelatedSlugs(value.relatedSlugs, `${path}.relatedSlugs`);
  if (!relatedSlugs.ok) return relatedSlugs;
  const coReadPrompts = parseCoReadPrompts(value.coReadPrompts, `${path}.coReadPrompts`);
  if (!coReadPrompts.ok) return coReadPrompts;
  if (value.widgetId !== null && !isWidgetId(value.widgetId)) {
    return fail(`${path}.widgetId`, "expected a known widget id or null");
  }

  return {
    ok: true,
    value: {
      slug: value.slug,
      category: value.category,
      illustrationSvg: illustration.value,
      content,
      vocabulary: vocabulary.value,
      mythReality: mythReality.value,
      prediction: prediction.value,
      relatedSlugs: relatedSlugs.value,
      coReadPrompts: coReadPrompts.value,
      widgetId: value.widgetId,
    },
  };
}

export function parseTopicSummary(value: unknown, path = "topic"): ParseResult<TopicSummary> {
  if (!isRecord(value)) {
    return fail(path, "expected a topic summary object");
  }
  if (!isTopicSlug(value.slug)) {
    return fail(`${path}.slug`, "expected a kebab-case slug");
  }
  if (!isCategory(value.category)) {
    return fail(`${path}.category`, "expected a known category");
  }
  if (!isLocale(value.locale)) {
    return fail(`${path}.locale`, "expected en or vi");
  }
  if (!isDepthLevel(value.level)) {
    return fail(`${path}.level`, "expected kids, explorer, adult, or deep_dive");
  }
  const illustration = readIllustration(value, path);
  if (!illustration.ok) return illustration;
  const title = readString(value, "title", path);
  if (!title.ok) return title;
  const dek = readString(value, "dek", path);
  if (!dek.ok) return dek;
  return {
    ok: true,
    value: {
      slug: value.slug,
      category: value.category,
      illustrationSvg: illustration.value,
      locale: value.locale,
      level: value.level,
      title: title.value,
      dek: dek.value,
    },
  };
}

function readIllustration(record: Record<string, unknown>, path: string): ParseResult<string> {
  const illustration = readString(record, "illustrationSvg", path);
  if (!illustration.ok) return illustration;
  if (!illustration.value.includes("<svg")) {
    return fail(`${path}.illustrationSvg`, "expected SVG markup");
  }
  return illustration;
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
