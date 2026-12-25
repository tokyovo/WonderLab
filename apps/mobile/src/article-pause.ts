// The pause to think halfway through a longer article: where it goes, what it
// asks and which picture stands above it.
import { ENGINES, type DepthLevel, type Lab, type PlayQuestion, type Topic, type Wonder } from "@wonderlab/shared";

export type ArticlePause = {
  // How many paragraphs come before the card.
  readonly after: number;
  readonly question: PlayQuestion;
  // A setting of the wonder's lab, or null for no picture.
  readonly picture: unknown;
};

// Three paragraphs are about 130 words, too short to break up.
const MIN_PARAGRAPHS = 4;

type PauseLevel = Extract<DepthLevel, "adult" | "deep_dive">;
const BOTH: readonly PauseLevel[] = ["adult", "deep_dive"];

// Where the quiz or the myth card of the page already asks the first Prove
// question in other words. These levels ask the second one.
const FIRST_IS_ON_PAGE: Readonly<Record<string, readonly PauseLevel[]>> = {
  "blood-falls-antarctica": BOTH,
  "glowing-oceans": ["deep_dive"],
  "how-big-is-space": BOTH,
  "how-fireworks-get-colors": BOTH,
  "how-fossils-form": ["adult"],
  "how-maps-got-better": BOTH,
  "how-muscles-get-strong": BOTH,
  "how-music-makes-sound": BOTH,
  "how-typhoons-form": BOTH,
  "how-volcanoes-erupt": BOTH,
  "how-you-taste-food": BOTH,
  "how-your-heart-works": ["adult"],
  "how-your-stomach-digests": BOTH,
  "living-on-the-space-station": ["adult"],
  "mekong-delta-floods": ["adult"],
  "roman-concrete": ["adult"],
  "son-doong-cave-jungle": ["adult"],
  "tardigrades-in-space": ["adult"],
  "what-is-a-solar-eclipse": BOTH,
  "why-coffee-wakes-you-up": BOTH,
  "why-did-lake-nyos-explode": BOTH,
  "why-fireflies-glow": ["adult"],
  "why-pluto-is-a-dwarf-planet": BOTH,
  "why-popcorn-pops": BOTH,
  "why-we-get-deja-vu": ["adult"],
  "why-we-get-goosebumps": BOTH,
  "why-you-yawn": BOTH,
};

// A lab before anyone touches it does not tell the answer, so that is the usual
// picture. These start empty or do tell it, and show this story picture
// instead. null: every picture of the lab tells the answer.
const STORY_PICTURE: Readonly<Record<string, number | null>> = {
  "aurora-lights": 1,
  "dong-son-bronze-drums": 1,
  "how-batteries-work": 1,
  "how-cuts-heal": 1,
  "how-telescopes-see-the-past": 1,
  "how-you-taste-food": null,
  "roman-concrete": 1,
  "the-deepest-place-on-earth": 2,
  "why-pluto-is-a-dwarf-planet": null,
};

export function articlePause(topic: Topic, level: DepthLevel, wonder: Wonder | null): ArticlePause | null {
  if (wonder === null || (level !== "adult" && level !== "deep_dive")) return null;
  const after = breakNearMiddle(topic.content.en[level].body.split("\n\n"), topic.content.vi[level].body.split("\n\n"));
  if (after === null) return null;
  const second = FIRST_IS_ON_PAGE[wonder.slug]?.includes(level) ?? false;
  return { after, question: wonder.prove[second ? 1 : 0], picture: pictureOf(wonder) };
}

// Weighs both languages together, so the card keeps its place when the reader
// changes language or reads them side by side.
export function breakNearMiddle(en: readonly string[], vi: readonly string[]): number | null {
  const count = Math.min(en.length, vi.length);
  if (count < MIN_PARAGRAPHS) return null;
  const size = (from: number, to?: number) => [...en.slice(from, to), ...vi.slice(from, to)].join("").length;
  const lean = (after: number) => Math.abs(size(0, after) - size(after));
  return Array.from({ length: count - 1 }, (_, index) => index + 1).reduce((best, after) => (lean(after) < lean(best) ? after : best));
}

function pictureOf({ slug, lab }: Wonder): unknown {
  const shot = STORY_PICTURE[slug];
  if (shot !== undefined) return shot === null ? null : (lab.shots?.[shot] ?? null);
  // A sorting board starts with nothing on it.
  if (lab.engine === "arrange") return lab.shots?.find((picture) => picture !== null) ?? null;
  return startOf(lab);
}

function startOf(lab: Lab): unknown {
  // The engine and its config come from the same lab, which the union cannot express.
  const engine = ENGINES[lab.engine] as unknown as { start(config: unknown): unknown };
  return engine.start(lab.config);
}
