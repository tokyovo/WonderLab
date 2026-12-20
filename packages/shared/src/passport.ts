import {
  CATEGORIES,
  DEPTH_LEVELS,
  isDepthLevel,
  isTopicSlug,
  type Category,
  type DepthLevel,
  type Topic,
} from "./domain.ts";

export type ClimbKey = `${string}:${DepthLevel}`;

export type Passport = {
  readonly explored: readonly string[];
  readonly climbed: readonly ClimbKey[];
};

export const EMPTY_PASSPORT: Passport = { explored: [], climbed: [] };

export type SavedWord = {
  readonly id: string;
  readonly slug: string;
  readonly termEn: string;
  readonly termVi: string;
};

export function climbKey(slug: string, level: DepthLevel): ClimbKey {
  return `${slug}:${level}`;
}

export function recordVisit(passport: Passport, slug: string, level: DepthLevel): Passport {
  const key = climbKey(slug, level);
  const seenTopic = passport.explored.includes(slug);
  const seenLevel = passport.climbed.includes(key);
  if (seenTopic && seenLevel) return passport;
  return {
    explored: seenTopic ? passport.explored : [...passport.explored, slug],
    climbed: seenLevel ? passport.climbed : [...passport.climbed, key],
  };
}

export function parsePassport(raw: string | null): Passport {
  if (!raw) return EMPTY_PASSPORT;
  try {
    return parsePassportValue(JSON.parse(raw));
  } catch {
    return EMPTY_PASSPORT;
  }
}

// Lenient by design: keeps every valid entry and drops the rest, so a stored
// passport never throws away progress because one entry went bad.
export function parsePassportValue(value: unknown): Passport {
  if (typeof value !== "object" || value === null) return EMPTY_PASSPORT;
  const record = value as Record<string, unknown>;
  return {
    explored: uniqueList(record.explored, isTopicSlug),
    climbed: uniqueList(record.climbed, isClimbKey),
  };
}

export function isSavedWord(value: unknown): value is SavedWord {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.slug === "string" &&
    typeof record.termEn === "string" &&
    typeof record.termVi === "string"
  );
}

type CatalogEntry = Pick<Topic, "slug" | "category">;

export type Stamp = {
  readonly category: Category;
  readonly explored: number;
  readonly total: number;
  readonly earned: boolean;
};

// Categories with no topics get no stamp, so every stamp shown can be earned.
export function categoryStamps(passport: Passport, topics: readonly CatalogEntry[]): Stamp[] {
  return CATEGORIES.flatMap((category) => {
    const inCategory = topics.filter((topic) => topic.category === category);
    if (inCategory.length === 0) return [];
    const explored = inCategory.filter((topic) => passport.explored.includes(topic.slug)).length;
    return [{ category, explored, total: inCategory.length, earned: explored > 0 }];
  });
}

export const MILESTONE_IDS = ["summit", "first-word"] as const;
export type MilestoneId = (typeof MILESTONE_IDS)[number];

export type Milestone = { readonly id: MilestoneId; readonly earned: boolean };

export function milestones(passport: Passport, wordsSaved: number): Milestone[] {
  const summit = passport.explored.some((slug) =>
    DEPTH_LEVELS.every((level) => passport.climbed.includes(climbKey(slug, level))),
  );
  return [
    { id: "summit", earned: summit },
    { id: "first-word", earned: wordsSaved > 0 },
  ];
}

function isClimbKey(value: unknown): value is ClimbKey {
  if (typeof value !== "string") return false;
  const [slug, level, ...rest] = value.split(":");
  return rest.length === 0 && isTopicSlug(slug) && isDepthLevel(level);
}

function uniqueList<T extends string>(value: unknown, isItem: (item: unknown) => item is T): T[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter(isItem))];
}
