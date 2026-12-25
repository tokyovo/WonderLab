import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { TOPICS } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { COVERS } from "./covers.ts";

// The tests run from apps/mobile.
const folder = "assets/covers";
const drawnFrom: Record<string, string> = JSON.parse(readFileSync(`${folder}/drawn-from.json`, "utf8"));

describe("covers", () => {
  // When this fails, run `pnpm --filter @wonderlab/mobile covers`.
  it("are drawn from the pictures as they are now", () => {
    const now = Object.fromEntries(TOPICS.map(({ slug, illustrationSvg }) => [slug, createHash("sha256").update(illustrationSvg).digest("hex").slice(0, 16)]));
    expect(drawnFrom).toEqual(now);
  });

  it("are in the app for every topic", () => {
    expect(Object.keys(COVERS).sort()).toEqual(TOPICS.map(({ slug }) => slug as string).sort());
    expect(TOPICS.filter(({ slug }) => !existsSync(`${folder}/${slug}.webp`))).toEqual([]);
  });
});
