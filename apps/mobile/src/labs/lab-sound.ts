// What a lab should sound like when the reader moves something. Pure: it looks
// at the setting before and after, and lab-sound-out.ts does the playing.
import { ENGINES, type Lab, type LabInput, type LabOf, type Text } from "@wonderlab/shared";

export type LabSoundName =
  | "string-40" | "string-160" | "string-440" | "purr-30" | "voice-120" | "mew-380" | "ship-50" | "whale-220"
  | "dune-80" | "dune-320" | "squeak-900" | "beat-slow" | "beat-fast" | "knock-slow" | "knock-fast" | "glass-500"
  | "plop" | "sink" | "splash" | "fizz" | "pop" | "pops" | "rumble" | "puff" | "swish" | "tock" | "card" | "step"
  | "chime" | "right" | "wrong" | "boing" | "heart" | "buzz";

export type Cue = {
  readonly sound: LabSoundName;
  // Playback speed, which moves the pitch too. Android stops at 2.
  readonly speed: number;
  readonly volume: number;
  // Milliseconds the control must rest before the sound starts.
  readonly rest: number;
  // Fade out after this many milliseconds. null lets it ring to its own end.
  readonly lasts: number | null;
  // Played a moment later, unless something else happens first.
  readonly then: Cue | null;
};
export type Change = Cue | "hush" | null;

export const SPEED = { min: 0.2, max: 2 } as const;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function cue(sound: LabSoundName, speed = 1, volume = 0.7, more: Partial<Cue> = {}): Cue {
  return { sound, speed: clamp(speed, SPEED.min, SPEED.max), volume, rest: 0, lasts: null, then: null, ...more };
}

// The eight wave labs. A voice has a few recordings, each good for the rates up
// to `below`. `pitch` is what the recording has at normal speed, in hertz.
type Recording = { readonly sound: LabSoundName; readonly pitch: number; readonly below: number };
type Voice = {
  // From the number on the slider to hertz. Without it they are the same.
  readonly hertz?: (rate: number) => number;
  readonly recordings: readonly Recording[];
  // Separate beats, so a child can count them. They wait for the control to
  // rest: starting over at every step of a drag would add beats of its own.
  readonly beats?: boolean;
  // Below this nobody can hear it, and neither does the reader.
  readonly silentBelow?: number;
  readonly note?: { readonly below: number; readonly text: Text };
};

// Halving light's wiggle 40 times, about a trillion times slower, lands red to
// violet on 364 to 709 Hz. The order and the distances stay true.
const OCTAVES_DOWN = 2 ** 40;
const GLASS: readonly Recording[] = [{ sound: "glass-500", pitch: 500, below: Infinity }];
const LIGHT_NOTE: Voice["note"] = {
  below: Infinity,
  text: { en: "Light is silent. This note is its wiggle, slowed a trillion times.", vi: "Ánh sáng không có tiếng. Nốt này là nhịp rung của nó, chậm đi một nghìn tỉ lần." },
};

export const VOICES: Readonly<Record<string, Voice>> = {
  "how-music-makes-sound": {
    recordings: [
      { sound: "string-40", pitch: 40, below: 80 },
      { sound: "string-160", pitch: 160, below: 300 },
      { sound: "string-440", pitch: 440, below: Infinity },
    ],
  },
  "why-do-cats-purr": {
    recordings: [
      { sound: "purr-30", pitch: 30, below: 60 },
      { sound: "voice-120", pitch: 120, below: 240 },
      { sound: "mew-380", pitch: 380, below: Infinity },
    ],
  },
  "how-whales-talk": {
    recordings: [
      { sound: "ship-50", pitch: 50, below: 100 },
      { sound: "whale-220", pitch: 220, below: Infinity },
    ],
    silentBelow: 20,
    note: { below: 20, text: { en: "Shh... This is too low for your ears. Whales can hear it!", vi: "Suỵt... Tiếng này trầm quá, tai bạn không nghe được. Cá voi thì nghe thấy!" } },
  },
  "singing-sand-dunes": {
    recordings: [
      { sound: "dune-80", pitch: 80, below: 160 },
      { sound: "dune-320", pitch: 320, below: 600 },
      { sound: "squeak-900", pitch: 900, below: Infinity },
    ],
  },
  "why-we-dream": {
    beats: true,
    recordings: [
      { sound: "beat-slow", pitch: 2.5, below: 5 },
      { sound: "beat-fast", pitch: 15, below: Infinity },
    ],
    note: { below: Infinity, text: { en: "One soft beat for each brain wave. Real brain waves make no sound.", vi: "Mỗi sóng não là một nhịp gõ nhẹ. Sóng não thật thì không phát ra tiếng." } },
  },
  "why-do-earthquakes-happen": {
    beats: true,
    recordings: [
      { sound: "knock-slow", pitch: 2, below: 4 },
      { sound: "knock-fast", pitch: 6, below: Infinity },
    ],
    note: { below: Infinity, text: { en: "One toy knock for each shake. A real shake this slow is too low to hear.", vi: "Mỗi lần rung là một tiếng gõ đồ chơi. Rung thật chậm thế này thì tai không nghe được." } },
  },
  "how-rainbows-form": { hertz: (terahertz) => (terahertz * 1e12) / OCTAVES_DOWN, recordings: GLASS, note: LIGHT_NOTE },
  "how-chameleons-change-color": { hertz: (nanometres) => 299_792_458 / (nanometres * 1e-9) / OCTAVES_DOWN, recordings: GLASS, note: LIGHT_NOTE },
};

const LOUD = [0, 0.16, 0.3, 0.48, 0.72, 1];
// A tone rings this long after the control stops.
const RING_MS = 900;

function waveCue(slug: string, { rate, strength }: LabInput<"waves">): Change {
  const voice = VOICES[slug];
  if (!voice) return null;
  if (rate < (voice.silentBelow ?? 0)) return "hush";
  const hertz = voice.hertz?.(rate) ?? rate;
  const recording = voice.recordings.find((one) => hertz < one.below);
  if (!recording) return null;
  const volume = LOUD[strength] ?? 0.5;
  if (!voice.beats) return cue(recording.sound, hertz / recording.pitch, volume, { lasts: RING_MS });
  // Slower than one a second there is time for a single beat, and no more.
  const speed = Math.max(1, hertz) / recording.pitch;
  return cue(recording.sound, speed, volume, { rest: 180, lasts: hertz < 1 ? 700 : 1900 });
}

// Says how the sound differs from the real thing, when it does.
export function soundNote(slug: string, rate: number): Text | null {
  const note = VOICES[slug]?.note;
  return note && rate < note.below ? note.text : null;
}

// Real disasters. These labs only ever knock softly.
export const GENTLE: ReadonlySet<string> = new Set([
  "how-typhoons-form",
  "mekong-delta-floods",
  "why-did-lake-nyos-explode",
  "why-the-titanic-sank",
]);

// A sound for a stage or band, by its place in the list, where the plain one
// would miss the point.
export const MOMENTS: Readonly<Record<string, Readonly<Record<number, Cue>>>> = {
  "why-popcorn-pops": { 3: cue("pops") },
  "pho-broth-chemistry": { 2: cue("fizz", 0.7, 0.4), 3: cue("fizz", 0.8) },
  "why-bread-rises": { 2: cue("fizz", 0.6, 0.4) },
  "what-is-gravity": { 0: cue("boing", 1.3), 1: cue("boing"), 3: cue("step", 0.8), 4: cue("step", 0.6) },
  "why-do-knuckles-crack": { 2: cue("pop") },
  "how-volcanoes-erupt": { 1: cue("pops", 0.7), 2: cue("puff", 0.8) },
  "how-lightning-forms": { 2: cue("pops", 1.6) },
  "how-airplanes-stay-up": { 2: cue("swish") },
  "how-magnets-work": { 1: cue("tock", 1.3), 2: cue("pops", 1.8, 0.5) },
  "vietnamese-water-puppetry": { 1: cue("plop"), 2: cue("splash") },
  "how-angkor-managed-water": { 1: cue("plop"), 2: cue("splash", 1, 0.5) },
  "mu-cang-chai-rice-terraces": { 1: cue("plop"), 2: cue("splash", 1, 0.5) },
};

// Tune labs where the thing itself makes a sound at every setting.
export const LEVERS: Readonly<Record<string, (values: readonly number[]) => Cue>> = {
  "how-your-heart-works": ([beats = 70]) => cue("heart", clamp(beats / 80, 0.7, 1.8), 0.9, { rest: 120 }),
  "why-bees-dance": () => cue("buzz", 1, 0.5, { rest: 120 }),
};

// One quiet tap when a slider comes to rest between two stages: higher up the
// slider, higher the tap.
const rested = (value: number, min: number, max: number) => cue("tock", 0.8 + (0.8 * (value - min)) / (max - min), 0.3, { rest: 140 });

type Effect = LabOf<"mix">["config"]["results"][number]["effect"];
const RESULT: Record<Effect, Cue | null> = {
  bubbles: cue("fizz"),
  foam: cue("fizz", 0.8),
  glow: cue("chime"),
  harden: cue("tock", 0.8),
  swirl: cue("swish"),
  burst: cue("tock", 0.7),
  calm: null,
};
const DROP: Record<LabOf<"mix">["config"]["vessel"], Cue> = { beaker: cue("plop"), pot: cue("plop"), pond: cue("plop"), cell: cue("plop"), ground: cue("tock") };
// Mixes where nothing falls into water, or a burst is something else.
export const MIXES: Readonly<Record<string, { readonly drop?: Cue; readonly burst?: Cue }>> = {
  "aurora-lights": { drop: cue("swish", 1.2, 0.5) },
  "how-batteries-work": { drop: cue("tock") },
  "how-fireworks-get-colors": { drop: cue("tock"), burst: cue("pops", 1.2) },
  "why-we-get-deja-vu": { drop: cue("tock", 1.2), burst: cue("chime") },
  "glowing-oceans": { burst: cue("plop", 0.7) },
};

const plain = (slug: string, good: boolean, speed = 1): Cue => (good && !GENTLE.has(slug) ? cue("chime", speed) : cue("step", speed, 0.5));

// What to play when `lab` goes from one setting to the next. "hush" ends
// whatever still rings. null leaves it alone.
export function labChange(slug: string, lab: Lab, before: unknown, after: unknown): Change {
  switch (lab.engine) {
    case "waves":
      return waveCue(slug, after as LabInput<"waves">);
    case "float": {
      const [a, b] = [before, after] as [LabInput<"float">, LabInput<"float">];
      const { read } = ENGINES.float;
      const sinks = read(lab.config, b).sunk && !read(lab.config, a).sunk;
      const rises = !read(lab.config, b).sunk && read(lab.config, a).sunk;
      const loaded = b.cargo > a.cargo ? cue("tock", 0.9 + b.cargo * 0.05) : null;
      const water = GENTLE.has(slug) ? cue("plop", 0.8, 0.5) : sinks ? cue("sink") : cue("splash", 1, 0.6);
      if (sinks || rises) return loaded ? { ...loaded, then: water } : water;
      if (loaded) return loaded;
      return b.material !== a.material || b.cubicMetres !== a.cubicMetres ? cue("plop", 1.4 - b.cubicMetres * 0.1, 0.5) : null;
    }
    case "launch": {
      const [a, b] = [before, after] as [LabInput<"launch">, LabInput<"launch">];
      if (b.launched && !a.launched) return ENGINES.launch.read(lab.config, b).liftsOff ? cue("rumble", 0.8, 0.9) : cue("puff", 0.7);
      if (b.engines === a.engines && b.tanks === a.tanks) return "hush";
      return cue("tock", 0.7 + (b.engines + b.tanks) * 0.06);
    }
    case "orbit": {
      const [a, b] = [before, after] as [LabInput<"orbit">, LabInput<"orbit">];
      const { read } = ENGINES.orbit;
      const now = read(lab.config, b);
      // The fuller the light, the higher the note.
      return now.arc === read(lab.config, a).arc ? null : cue("chime", 0.8 + now.lit * 0.4, 0.55, { rest: 90 });
    }
    case "particles": {
      const [a, b] = [before, after] as [LabInput<"particles">, LabInput<"particles">];
      const { read } = ENGINES.particles;
      const { stage } = read(lab.config, b);
      if (stage !== read(lab.config, a).stage) return MOMENTS[slug]?.[stage] ?? cue("step", 0.8 + stage * 0.15, 0.55);
      // Hotter still, and more kernels go.
      if (slug === "why-popcorn-pops" && stage === 3 && b.value > a.value) return cue("pops", 1.2);
      return rested(b.value, lab.config.control.min, lab.config.control.max);
    }
    case "mix": {
      const [a, b] = [before, after] as [LabInput<"mix">, LabInput<"mix">];
      if (b.added.length <= a.added.length) return null;
      const { result } = ENGINES.mix.read(lab.config, b);
      const effect = lab.config.results[result]?.effect;
      const special = MIXES[slug];
      const follows = effect === "burst" ? (special?.burst ?? RESULT.burst) : effect ? RESULT[effect] : null;
      return { ...(special?.drop ?? DROP[lab.config.vessel]), then: follows };
    }
    case "tune": {
      const [a, b] = [before, after] as [LabInput<"tune">, LabInput<"tune">];
      const lever = LEVERS[slug];
      if (lever) return lever(b.values);
      const { read } = ENGINES.tune;
      const { band } = read(lab.config, b);
      if (band === read(lab.config, a).band) {
        const moved = b.values.findIndex((value, i) => value !== a.values[i]);
        const slider = lab.config.sliders[moved];
        return slider ? rested(b.values[moved] ?? slider.min, slider.min, slider.max) : null;
      }
      return MOMENTS[slug]?.[band] ?? plain(slug, lab.config.bands[band]?.mood === "good");
    }
    case "grow": {
      const [a, b] = [before, after] as [LabInput<"grow">, LabInput<"grow">];
      if (b.environment !== a.environment) return cue("swish", 1, 0.6);
      // Climbs a little with each month, year or playtime.
      return b.round > a.round ? cue("step", 0.8 + (0.7 * b.round) / lab.config.rounds, 0.6) : null;
    }
    case "arrange": {
      const [a, b] = [before, after] as [LabInput<"arrange">, LabInput<"arrange">];
      if (b.checks > a.checks) {
        const { right, total } = ENGINES.arrange.read(lab.config, b);
        return right === total ? cue("right") : cue("wrong", 1, 0.6);
      }
      return b.slots.some((slot, i) => slot !== null && slot !== a.slots[i]) ? cue("card") : null;
    }
    case "scale": {
      const [a, b] = [before, after] as [LabInput<"scale">, LabInput<"scale">];
      const { read } = ENGINES.scale;
      const now = read(lab.config, b);
      const was = read(lab.config, a);
      if (now.close && !(was.close && was.nearest === now.nearest)) return cue("chime", 1, 0.6);
      // Small things sound high, big things low.
      return cue("swish", b.power < a.power ? 1.3 : 0.8, 0.35);
    }
  }
}
