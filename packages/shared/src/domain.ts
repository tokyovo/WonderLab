export const LOCALES = ["en", "vi"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEPTH_LEVELS = ["kids", "explorer", "adult", "deep_dive"] as const;
export type DepthLevel = (typeof DEPTH_LEVELS)[number];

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

export type TopicLevelContent = {
  readonly title: string;
  readonly dek: string;
  readonly body: string;
  readonly keyTakeaways: readonly [string, string, string];
  readonly didYouKnow: string;
  readonly quiz: Quiz;
};

export type TopicContent = Localized<Record<DepthLevel, TopicLevelContent>>;

export type Topic = {
  readonly slug: TopicSlug;
  readonly category: Category;
  readonly illustrationSvg: string;
  readonly content: TopicContent;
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

export type TopicDetail = {
  readonly slug: TopicSlug;
  readonly category: Category;
  readonly illustrationSvg: string;
  readonly content: TopicContent;
};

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

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export function isDepthLevel(value: unknown): value is DepthLevel {
  return (
    typeof value === "string" && (DEPTH_LEVELS as readonly string[]).includes(value)
  );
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
