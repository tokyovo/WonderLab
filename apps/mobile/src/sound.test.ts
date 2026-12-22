import { beforeEach, describe, expect, it, vi } from "vitest";

const calls: string[] = [];
let finishMode: () => void;
let finishSeek: () => void;
let failMode: () => void;
const setAudioModeAsync = vi.fn(
  () =>
    new Promise<void>((resolve, reject) => {
      finishMode = resolve;
      failMode = () => reject(new Error("no audio"));
    }),
);
vi.mock("expo-audio", () => ({
  setAudioModeAsync,
  createAudioPlayer: () => ({
    play: () => calls.push("play"),
    seekTo: () => {
      calls.push("seek");
      return new Promise<void>((resolve) => (finishSeek = resolve));
    },
  }),
}));

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

async function freshSound() {
  vi.resetModules();
  return (await import("./sound.ts")).playSound;
}

describe("playSound", () => {
  beforeEach(() => {
    calls.length = 0;
    setAudioModeAsync.mockClear();
  });

  it("plays nothing until the phone knows to mix with music and respect silent mode", async () => {
    const playSound = await freshSound();
    playSound("tap");
    await settle();
    expect(calls).toEqual([]);
    expect(setAudioModeAsync).toHaveBeenCalledWith({ interruptionMode: "mixWithOthers", playsInSilentMode: false });
    finishMode();
    await settle();
    expect(calls).toEqual(["play"]);
    playSound("win");
    await settle();
    expect(setAudioModeAsync).toHaveBeenCalledTimes(1);
  });

  it("stays silent if the mode cannot be set", async () => {
    const playSound = await freshSound();
    playSound("tap");
    failMode();
    await settle();
    playSound("tap");
    await settle();
    expect(calls).toEqual([]);
  });

  it("does not stack plays while a sound is still rewinding", async () => {
    const playSound = await freshSound();
    playSound("tap");
    playSound("tap");
    playSound("tap");
    finishMode();
    await settle();
    expect(calls).toEqual(["play"]);
    playSound("tap");
    playSound("tap");
    playSound("tap");
    await settle();
    expect(calls).toEqual(["play", "seek"]);
    finishSeek();
    await settle();
    expect(calls).toEqual(["play", "seek", "play"]);
    playSound("tap");
    await settle();
    expect(calls).toEqual(["play", "seek", "play", "seek"]);
  });
});
