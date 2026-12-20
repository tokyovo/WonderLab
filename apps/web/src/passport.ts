import {
  CATEGORIES,
  DEPTH_LEVELS,
  isDepthLevel,
  isTopicSlug,
  type Category,
  type DepthLevel,
  type Topic,
} from "@wonderlab/shared";

export type ClimbKey = `${string}:${DepthLevel}`;

export type Passport = {
  readonly explored: readonly string[];
  readonly climbed: readonly ClimbKey[];
};

export const EMPTY_PASSPORT: Passport = { explored: [], climbed: [] };

const PASSPORT_KEY = "wonderlab.passport";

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
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return EMPTY_PASSPORT;
  }
  if (typeof parsed !== "object" || parsed === null) return EMPTY_PASSPORT;
  const record = parsed as Record<string, unknown>;
  return {
    explored: uniqueList(record.explored, isTopicSlug),
    climbed: uniqueList(record.climbed, isClimbKey),
  };
}

export function readPassport(): Passport {
  return parsePassport(localStorage.getItem(PASSPORT_KEY));
}

export function writePassport(passport: Passport): void {
  localStorage.setItem(PASSPORT_KEY, JSON.stringify(passport));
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
