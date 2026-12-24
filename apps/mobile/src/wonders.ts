import { WONDERS, type Wonder } from "@wonderlab/shared";
import { readyPaths } from "./paths.ts";

const bySlug = new Map<string, Wonder>(WONDERS.map((wonder) => [wonder.slug, wonder]));

export function getWonder(slug: string): Wonder | null {
  return bySlug.get(slug) ?? null;
}

export const READY_PATHS = readyPaths(WONDERS);

// Path order first, then any wonder no path lists yet.
export const ORDERED_WONDERS: readonly Wonder[] = [
  ...new Set([...READY_PATHS.flatMap((path) => path.wonders), ...WONDERS]),
];

// What the Plus page shows: six Plus wonders that look and play differently.
// The first one steps through its story pictures.
// Their labs have no words above the scene, which would hide it at this size.
const PLUS_LAB_SLUGS = [
  "how-evolution-works",
  "dong-son-bronze-drums",
  "how-small-is-an-atom",
  "how-floating-markets-work",
  "tardigrades-in-space",
  "how-chameleons-change-color",
] as const;
export const PLUS_LABS: readonly Wonder[] = PLUS_LAB_SLUGS.flatMap((slug) => getWonder(slug) ?? []);
