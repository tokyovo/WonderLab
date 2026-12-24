import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { ENGINES, WONDERS, type Engine, type Lab, type LabInput, type Wonder } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { GENTLE, LEVERS, MIXES, MOMENTS, SPEED, VOICES, labChange, soundNote, type Cue } from "./lab-sound.ts";

const wonder = (slug: string): Wonder => {
  const found = WONDERS.find((one) => one.slug === slug);
  if (!found) throw new Error(`no wonder ${slug}`);
  return found;
};
const change = (slug: string, before: unknown, after: unknown) => labChange(slug, wonder(slug).lab, before, after);
const heard = (slug: string, before: unknown, after: unknown): Cue => {
  const cue = change(slug, before, after);
  if (cue === null || cue === "hush") throw new Error(`${slug} made no sound`);
  return cue;
};

const settings = (lab: Lab): unknown[] => {
  const engine = ENGINES[lab.engine] as unknown as Engine<unknown, unknown, unknown, unknown>;
  const all = [...engine.inputs(lab.config)];
  const few = Math.ceil(all.length / 400);
  return all.filter((_, i) => i % few === 0);
};
// Every sound a wonder makes between its start and any setting, either way.
function sounds(one: Wonder): Cue[] {
  const engine = ENGINES[one.lab.engine] as unknown as Engine<unknown, unknown, unknown, unknown>;
  const start = engine.start(one.lab.config);
  const found: Cue[] = [];
  const keep = (cue: Cue | null) => {
    for (let each = cue; each; each = each.then) found.push(each);
  };
  for (const setting of settings(one.lab))
    for (const [a, b] of [[start, setting], [setting, start]] as const) {
      const cue = labChange(one.slug, one.lab, a, b);
      if (cue !== "hush") keep(cue);
    }
  return found;
}

describe("labChange", () => {
  it("gives every lab a sound", () => {
    expect(WONDERS.filter((one) => sounds(one).length === 0).map((one) => one.slug)).toEqual([]);
  });

  it("only names wonders that exist, and gives all wave labs a voice", () => {
    const named = [VOICES, MOMENTS, LEVERS, MIXES].flatMap((table) => Object.keys(table)).concat([...GENTLE]);
    const slugs = new Set<string>(WONDERS.map((one) => one.slug));
    expect(named.filter((slug) => !slugs.has(slug))).toEqual([]);
    const waves = WONDERS.filter((one) => one.lab.engine === "waves").map((one) => one.slug as string);
    expect(Object.keys(VOICES).sort()).toEqual(waves.sort());
  });

  it("points each moment at a stage or band the lab has", () => {
    for (const [slug, moments] of Object.entries(MOMENTS)) {
      const { lab } = wonder(slug);
      const count = lab.engine === "tune" ? lab.config.bands.length : lab.engine === "particles" ? lab.config.stages.length : 0;
      expect(Object.keys(moments).filter((index) => Number(index) >= count), slug).toEqual([]);
    }
  });

  it("raises the pitch with the rate and the volume with the strength", () => {
    for (const slug of Object.keys(VOICES)) {
      const { lab } = wonder(slug);
      if (lab.engine !== "waves") throw new Error(slug);
      const { min, max, step } = lab.config.rate;
      const wavelength = lab.config.rate.unit === "nm";
      let last = wavelength ? Infinity : 0;
      for (let rate = min; rate <= max + step / 2; rate += step) {
        const at: LabInput<"waves"> = { rate, strength: 3 };
        const cue = labChange(slug, lab, at, at);
        if (cue === "hush" || cue === null) continue;
        const pitch = VOICES[slug]?.recordings.find((one) => one.sound === cue.sound)?.pitch ?? NaN;
        const hertz = pitch * cue.speed;
        if (wavelength) expect(hertz, `${slug} ${rate}`).toBeLessThan(last);
        else expect(hertz, `${slug} ${rate}`).toBeGreaterThanOrEqual(last);
        expect(cue.speed, `${slug} ${rate}`).toBeGreaterThan(SPEED.min);
        expect(cue.speed, `${slug} ${rate}`).toBeLessThanOrEqual(SPEED.max);
        // Without a stated mapping, what is heard is the number on the slider.
        if (!VOICES[slug]?.hertz && rate >= 1) expect(hertz).toBeCloseTo(rate, 3);
        last = hertz;
      }
      const volumes = [1, 2, 3, 4, 5].map((strength) => heard(slug, null, { rate: max, strength }).volume);
      expect(volumes).toEqual([...volumes].sort((a, b) => a - b));
    }
  });

  it("goes quiet where a whale is too low to hear, and says why", () => {
    expect(change("how-whales-talk", { rate: 30, strength: 5 }, { rate: 15, strength: 5 })).toBe("hush");
    expect(soundNote("how-whales-talk", 15)?.vi).toContain("Cá voi");
    expect(soundNote("how-whales-talk", 200)).toBeNull();
    expect(soundNote("how-rainbows-form", 500)?.en).toContain("silent");
  });

  it("pops the corn only when it is hot enough", () => {
    expect(heard("why-popcorn-pops", { value: 175 }, { value: 180 }).sound).toBe("pops");
    expect(heard("why-popcorn-pops", { value: 180 }, { value: 185 }).sound).toBe("pops");
    expect(heard("why-popcorn-pops", { value: 185 }, { value: 180 }).sound).toBe("tock");
    expect(heard("why-popcorn-pops", { value: 160 }, { value: 165 }).sound).toBe("tock");
  });

  it("loads the raft, then sinks it, but only softly for the Titanic", () => {
    const [light, heavy] = [{ material: 0, cubicMetres: 1, cargo: 0 }, { material: 0, cubicMetres: 1, cargo: 14 }];
    const loaded = heard("why-ice-floats", light, heavy);
    expect([loaded.sound, loaded.then?.sound]).toEqual(["tock", "sink"]);
    expect(heard("why-the-titanic-sank", light, heavy).then?.sound).toBe("plop");
  });

  it("keeps labs about real disasters gentle", () => {
    const soft = new Set(["step", "plop", "tock"]);
    for (const slug of GENTLE) expect(sounds(wonder(slug)).filter((cue) => !soft.has(cue.sound)), slug).toEqual([]);
    for (const cue of sounds(wonder("why-do-earthquakes-happen"))) expect(cue.sound).toMatch(/^knock/);
  });

  it("answers a check, a placed card and a card taken back", () => {
    const slug = "how-silk-is-made";
    const { lab } = wonder(slug);
    if (lab.engine !== "arrange") throw new Error(slug);
    const slots = lab.config.items.map((_, i) => i);
    const none = slots.map(() => null);
    expect(heard(slug, { slots: none, checks: 0 }, { slots: [2, ...none.slice(1)], checks: 0 }).sound).toBe("card");
    expect(change(slug, { slots, checks: 0 }, { slots: none, checks: 0 })).toBeNull();
    expect(heard(slug, { slots, checks: 0 }, { slots, checks: 1 }).sound).toBe("right");
    expect(heard(slug, { slots: none, checks: 0 }, { slots: none, checks: 1 }).sound).toBe("wrong");
  });

  it("roars for a rocket that flies and puffs for one that is stuck", () => {
    const slug = "how-do-rockets-launch";
    const go = (engines: number, tanks: number) => heard(slug, { engines, tanks, launched: false }, { engines, tanks, launched: true }).sound;
    expect(go(3, 1)).toBe("rumble");
    expect(go(1, 4)).toBe("puff");
    const flown = { engines: 3, tanks: 1, launched: true };
    expect(heard(slug, flown, { ...flown }).sound).toBe("rumble");
  });
});

describe("the sound files", () => {
  const folder = fileURLToPath(new URL("../../assets/sounds/", import.meta.url).href);
  const files = readdirSync(folder).filter((name) => name.startsWith("lab-"));

  it("start and end in silence, never clip and stay small", () => {
    let total = 0;
    for (const name of files) {
      const wav = readFileSync(join(folder, name));
      total += wav.length;
      const at = (i: number) => Math.abs(wav.readInt16LE(44 + i * 2)) / 32767;
      const count = (wav.length - 44) / 2;
      const peak = Array.from({ length: count }, (_, i) => at(i)).reduce((a, b) => Math.max(a, b), 0);
      expect(at(0), name).toBeLessThan(0.01);
      expect(at(count - 1), name).toBeLessThan(0.01);
      expect(peak, name).toBeGreaterThan(0.2);
      expect(peak, name).toBeLessThan(0.85);
    }
    expect(total).toBeLessThan(400 * 1024);
  });

  it("are all used, so none ships for nothing", () => {
    const used = new Set(WONDERS.flatMap((one) => sounds(one).map((cue) => `lab-${cue.sound}.wav`)));
    expect(files.filter((name) => !used.has(name))).toEqual([]);
    expect([...used].filter((name) => !files.includes(name))).toEqual([]);
  });
});
