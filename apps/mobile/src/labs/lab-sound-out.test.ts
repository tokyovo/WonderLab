import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Cue, LabSoundName } from "./lab-sound.ts";

type Fake = { playing: boolean; released: boolean; volume: number; rate: number };
let players: Fake[] = [];
let broken = false;
vi.mock("expo-audio", () => ({
  setAudioModeAsync: () => Promise.resolve(),
  createAudioPlayer: () => {
    if (broken) throw new Error("no audio");
    const player = {
      playing: false, released: false, volume: 1, rate: 1, shouldCorrectPitch: true,
      play: () => void (player.playing = true),
      pause: () => void (player.playing = false),
      replace: () => undefined,
      setPlaybackRate: (rate: number) => void (player.rate = rate),
      seekTo: () => Promise.resolve(),
      release: () => void (player.released = true),
    };
    players.push(player);
    return player;
  },
}));

const cue = (sound: LabSoundName, lasts: number | null = null): Cue => ({ sound, speed: 1.5, volume: 0.6, rest: 0, lasts, then: null });
const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);
const playing = () => players.filter((player) => player.playing).length;

describe("lab sound player", () => {
  let out: typeof import("./lab-sound-out.ts");
  beforeEach(async () => {
    vi.useFakeTimers();
    vi.resetModules();
    players = [];
    broken = false;
    out = await import("./lab-sound-out.ts");
  });
  afterEach(() => vi.useRealTimers());

  it("plays at the asked speed and volume, and never needs more than three players", async () => {
    for (const sound of ["plop", "tock", "fizz", "card", "plop", "chime"] as const) {
      out.labSoundOut.play(cue(sound));
      await pass(250);
    }
    expect(players).toHaveLength(3);
    expect(players.every((player) => player.rate === 1.5 && player.volume === 0.6)).toBe(true);
  });

  it("lets a new tone take over from the old one", async () => {
    out.labSoundOut.play(cue("string-40", 900));
    await pass(250);
    out.labSoundOut.play(cue("string-440", 900));
    await pass(250);
    expect(playing()).toBe(1);
  });

  it("stops at once on hush, even for a sound still being started", async () => {
    out.labSoundOut.play(cue("plop"));
    await pass(50);
    out.labSoundOut.play(cue("tock"));
    out.labSoundOut.hush();
    await pass(100);
    expect(playing()).toBe(0);
  });

  it("stays quiet while the app reads aloud", async () => {
    out.labSoundOut.play(cue("plop"));
    await pass(50);
    out.setSpeaking(true);
    await pass(100);
    expect(playing()).toBe(0);
    out.labSoundOut.play(cue("tock"));
    await pass(100);
    expect(playing()).toBe(0);
    out.setSpeaking(false);
    out.labSoundOut.play(cue("tock"));
    await pass(100);
    expect(playing()).toBe(1);
  });

  it("frees every player when the lab closes", async () => {
    out.labSoundOut.play(cue("plop"));
    out.labSoundOut.play(cue("tock"));
    await pass(50);
    out.labSoundOut.close();
    await pass(300);
    expect(players).toHaveLength(2);
    expect(players.every((player) => player.released && !player.playing)).toBe(true);
  });

  it("shrugs when the phone has no player to give", async () => {
    broken = true;
    out.labSoundOut.play(cue("plop"));
    await pass(50);
    broken = false;
    out.labSoundOut.play(cue("plop"));
    await pass(50);
    expect(playing()).toBe(1);
  });
});
