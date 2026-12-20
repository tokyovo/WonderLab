export const LOCALES = ["en", "vi"] as const;
export type Locale = (typeof LOCALES)[number];

export const READING_MODES = ["en", "vi", "parallel"] as const;
export type ReadingMode = (typeof READING_MODES)[number];

export const DEPTH_LEVELS = ["kids", "explorer", "adult", "deep_dive"] as const;
export type DepthLevel = (typeof DEPTH_LEVELS)[number];

export const FONT_SCALES = ["a", "aplus", "aplusplus"] as const;
export type FontScale = (typeof FONT_SCALES)[number];

// Read-aloud speeds offered on web and mobile.
export const NARRATION_RATES = [0.75, 1, 1.25] as const;
export type NarrationRate = (typeof NARRATION_RATES)[number];

export function isNarrationRate(value: unknown): value is NarrationRate {
  return typeof value === "number" && (NARRATION_RATES as readonly number[]).includes(value);
}

export const WIDGET_IDS = [
  "sky-scattering",
  "rocket-thrust",
  "moon-tides",
  "plate-stress",
] as const;
export type WidgetId = (typeof WIDGET_IDS)[number];

export const CATEGORIES = [
  "science",
  "space",
  "nature",
  "strange",
  "history",
  "human_body",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type TopicSlug = string & { readonly __brand: "TopicSlug" };

export type Localized<T> = { readonly [L in Locale]: T };

export type Quiz = {
  readonly question: string;
  readonly choices: readonly [string, string, string];
  readonly correctIndex: 0 | 1 | 2;
  readonly explanation: string;
};

export type TryAtHome = {
  readonly title: string;
  readonly materials: readonly [string, ...string[]];
  readonly steps: readonly [string, string, ...string[]];
};

export type TopicLevelBase = {
  readonly title: string;
  readonly dek: string;
  readonly body: string;
  readonly keyTakeaways: readonly [string, string, string];
  readonly didYouKnow: string;
  readonly quiz: Quiz;
  readonly previewQuestion: string;
};

export type KidsLevelContent = TopicLevelBase & {
  readonly tryAtHome: TryAtHome;
};

export type ExplorerLevelContent = TopicLevelBase & {
  readonly tryAtHome: TryAtHome;
};

export type AdultLevelContent = TopicLevelBase;

export type DeepDiveLevelContent = TopicLevelBase & {
  readonly openQuestions: readonly [string, string, string];
};

export type TopicLevelContent =
  | KidsLevelContent
  | ExplorerLevelContent
  | AdultLevelContent
  | DeepDiveLevelContent;

export type TopicLevels = {
  readonly kids: KidsLevelContent;
  readonly explorer: ExplorerLevelContent;
  readonly adult: AdultLevelContent;
  readonly deep_dive: DeepDiveLevelContent;
};

export type TopicContent = Localized<TopicLevels>;

export type VocabTerm = {
  readonly id: string;
  readonly term: Localized<string>;
  readonly explanation: Localized<string>;
};

export type MythReality = Localized<{
  readonly myth: string;
  readonly reality: string;
}>;

export type Prediction = Localized<Quiz>;

export type CoreTopicLevelContent = {
  readonly title: string;
  readonly dek: string;
  readonly body: string;
  readonly keyTakeaways: readonly [string, string, string];
  readonly didYouKnow: string;
  readonly quiz: Quiz;
};

export type CoreTopicContent = Localized<Record<DepthLevel, CoreTopicLevelContent>>;

export type CoreTopic = {
  readonly slug: TopicSlug;
  readonly category: Category;
  readonly illustrationSvg: string;
  readonly content: CoreTopicContent;
};

export type Topic = {
  readonly slug: TopicSlug;
  readonly category: Category;
  readonly illustrationSvg: string;
  readonly content: TopicContent;
  readonly vocabulary: readonly [VocabTerm, VocabTerm, VocabTerm, ...VocabTerm[]];
  readonly mythReality: MythReality;
  readonly prediction: Prediction;
  readonly relatedSlugs: readonly [TopicSlug, TopicSlug, TopicSlug];
  readonly coReadPrompts: Localized<readonly [string, string, ...string[]]>;
  readonly widgetId: WidgetId | null;
};

export type TopicSummary = {
  readonly slug: TopicSlug;
  readonly category: Category;
  readonly illustrationSvg: string;
  readonly locale: Locale;
  readonly level: DepthLevel;
  readonly title: string;
  readonly dek: string;
};

export type TopicDetail = Topic;

export type CategoryInfo = {
  readonly id: Category;
  readonly labels: Localized<string>;
};

export const CATEGORY_LABELS: Localized<Record<Category, string>> = {
  en: {
    science: "Science",
    space: "Space",
    nature: "Nature",
    strange: "Strange Phenomena",
    history: "History",
    human_body: "Human Body",
  },
  vi: {
    science: "Khoa học",
    space: "Vũ trụ",
    nature: "Thiên nhiên",
    strange: "Hiện tượng kỳ lạ",
    history: "Lịch sử",
    human_body: "Cơ thể người",
  },
};

export const DEPTH_LABELS: Localized<Record<DepthLevel, string>> = {
  en: {
    kids: "Kids 6–9",
    explorer: "Explorer 10–14",
    adult: "Everyday Adult",
    deep_dive: "Deep Dive",
  },
  vi: {
    kids: "Thiếu nhi 6–9",
    explorer: "Khám phá 10–14",
    adult: "Người lớn",
    deep_dive: "Đào sâu",
  },
};

export const FONT_SCALE_VALUES: Record<FontScale, number> = {
  a: 1,
  aplus: 1.3,
  aplusplus: 1.75,
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export function isReadingMode(value: unknown): value is ReadingMode {
  return typeof value === "string" && (READING_MODES as readonly string[]).includes(value);
}

export function isDepthLevel(value: unknown): value is DepthLevel {
  return (
    typeof value === "string" && (DEPTH_LEVELS as readonly string[]).includes(value)
  );
}

export function isFontScale(value: unknown): value is FontScale {
  return typeof value === "string" && (FONT_SCALES as readonly string[]).includes(value);
}

export function isWidgetId(value: unknown): value is WidgetId {
  return typeof value === "string" && (WIDGET_IDS as readonly string[]).includes(value);
}

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isTopicSlug(value: unknown): value is TopicSlug {
  return typeof value === "string" && SLUG_PATTERN.test(value);
}

export function parseTopicSlug(value: string): TopicSlug {
  if (!isTopicSlug(value)) {
    throw new Error(`Invalid topic slug: ${value}`);
  }
  return value;
}

export function nextDepthLevel(level: DepthLevel): DepthLevel | null {
  const index = DEPTH_LEVELS.indexOf(level);
  return DEPTH_LEVELS[index + 1] ?? null;
}

export function localeFromReadingMode(mode: ReadingMode, fallback: Locale): Locale {
  return mode === "parallel" ? fallback : mode;
}
