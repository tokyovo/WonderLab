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
