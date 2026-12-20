import { describe, expect, it } from "vitest";
import { createSpeechNarrator, pickVoice, readSpeechEnv, type NarrationScript } from "./narration.ts";
import { readNarrationRate, writeNarrationRate } from "./storage.ts";
import { createFakeSpeech, fakeVoice } from "./test-speech.ts";

const EN_SCRIPT: NarrationScript = {
  locale: "en",
  paragraphs: ["First paragraph.", "Second paragraph.", "Third paragraph."],
};

const enUS = fakeVoice("en-US", { name: "US remote" });
const enGBLocal = fakeVoice("en-GB", { name: "GB local", localService: true, default: true });
const viVN = fakeVoice("vi-VN", { name: "Vietnamese" });

describe("pickVoice", () => {
  it("prefers the exact en-US or vi-VN voice over other regions", () => {
    expect(pickVoice([enGBLocal, enUS, viVN], "en")).toBe(enUS);
    expect(pickVoice([enGBLocal, enUS, viVN], "vi")).toBe(viVN);
  });

  it("falls back to any regional voice, matching underscore and case variants", () => {
    const underscore = fakeVoice("en_GB");
    const upper = fakeVoice("EN-AU", { localService: true });
    expect(pickVoice([underscore], "en")).toBe(underscore);
    expect(pickVoice([underscore, upper], "en")).toBe(upper);
    expect(pickVoice([fakeVoice("vi_vn")], "vi")?.lang).toBe("vi_vn");
  });

  it("prefers a local voice, then the default voice, among equal language matches", () => {
    const remote = fakeVoice("en-US", { name: "remote", default: true });
    const local = fakeVoice("en-US", { name: "local", localService: true });
    const localDefault = fakeVoice("en-US", { name: "local default", localService: true, default: true });
    expect(pickVoice([remote, local], "en")).toBe(local);
    expect(pickVoice([remote, local, localDefault], "en")).toBe(localDefault);
  });

  it("returns null when the locale has no voice", () => {
    expect(pickVoice([enUS, enGBLocal, fakeVoice("venda")], "vi")).toBeNull();
  });
});

describe("speech narrator", () => {
  it("reports unsupported without Web Speech, and jsdom has none", () => {
    expect(readSpeechEnv()).toBeNull();
    const narrator = createSpeechNarrator(null, EN_SCRIPT, 1);
    narrator.play();
    expect(narrator.getState()).toEqual({ status: "unsupported" });
  });

  it("reports no-voice when loaded voices lack the script locale", () => {
    const speech = createFakeSpeech([enUS]);
    const narrator = createSpeechNarrator(speech.env, { locale: "vi", paragraphs: ["Xin chào."] }, 1);
    expect(narrator.getState()).toEqual({ status: "no-voice", locale: "vi" });
    narrator.play();
    expect(speech.synth.speak).not.toHaveBeenCalled();
  });

  it("treats an empty voice list as still loading, then settles on play or voiceschanged", () => {
    const speech = createFakeSpeech([]);
    const narrator = createSpeechNarrator(speech.env, { locale: "vi", paragraphs: ["Xin chào."] }, 1);
    const disconnect = narrator.connect();
    expect(narrator.getState()).toEqual({ status: "idle" });
    narrator.play();
    expect(narrator.getState()).toEqual({ status: "no-voice", locale: "vi" });
    speech.loadVoices([enUS, viVN]);
    expect(narrator.getState()).toEqual({ status: "idle" });
    narrator.play();
    expect(speech.spoken[0]?.voice).toBe(viVN);
    expect(speech.spoken[0]?.lang).toBe("vi-VN");
    disconnect();
  });

  it("speaks one utterance per paragraph and advances on end", () => {
    const speech = createFakeSpeech([enGBLocal, enUS]);
    const narrator = createSpeechNarrator(speech.env, EN_SCRIPT, 1);
    let notifications = 0;
    narrator.subscribe(() => {
      notifications += 1;
    });

    narrator.play();
    expect(narrator.getState()).toEqual({ status: "playing", index: 0 });
    expect(speech.spoken.map((u) => u.text)).toEqual(["First paragraph."]);
    expect(speech.spoken[0]?.voice).toBe(enUS);

    speech.spoken[0]?.onend?.();
    expect(narrator.getState()).toEqual({ status: "playing", index: 1 });
    speech.spoken[1]?.onend?.();
    speech.spoken[2]?.onend?.();
    expect(speech.spoken.map((u) => u.text)).toEqual(EN_SCRIPT.paragraphs);
    expect(narrator.getState()).toEqual({ status: "idle" });
    expect(notifications).toBe(4);
  });

  it("pauses by cancelling and resumes by restarting the paused paragraph", () => {
    const speech = createFakeSpeech([enUS]);
    const narrator = createSpeechNarrator(speech.env, EN_SCRIPT, 1);
    narrator.play();
    speech.spoken[0]?.onend?.();
    narrator.pause();
    expect(speech.synth.cancel).toHaveBeenCalledTimes(1);
    expect(narrator.getState()).toEqual({ status: "paused", index: 1 });

    speech.spoken[1]?.onend?.();
    expect(narrator.getState()).toEqual({ status: "paused", index: 1 });
    expect(speech.spoken).toHaveLength(2);

    narrator.play();
    expect(narrator.getState()).toEqual({ status: "playing", index: 1 });
    expect(speech.spoken.map((u) => u.text)).toEqual([
      "First paragraph.",
      "Second paragraph.",
      "Second paragraph.",
    ]);
  });

  it("stops by cancelling, and a late callback from the cancelled utterance does nothing", () => {
    const speech = createFakeSpeech([enUS]);
    const narrator = createSpeechNarrator(speech.env, EN_SCRIPT, 1);
    narrator.play();
    narrator.stop();
    expect(speech.synth.cancel).toHaveBeenCalledTimes(1);
    expect(narrator.getState()).toEqual({ status: "idle" });

    speech.spoken[0]?.onend?.();
    speech.spoken[0]?.onerror?.();
    expect(speech.spoken).toHaveLength(1);
    expect(narrator.getState()).toEqual({ status: "idle" });
  });

  it("applies the rate and restarts the current paragraph when it changes mid-play", () => {
    const speech = createFakeSpeech([enUS]);
    const narrator = createSpeechNarrator(speech.env, EN_SCRIPT, 0.75);
    narrator.play();
    expect(speech.spoken[0]?.rate).toBe(0.75);

    narrator.setRate(1.25);
    expect(speech.synth.cancel).toHaveBeenCalledTimes(1);
    expect(speech.spoken[1]?.text).toBe("First paragraph.");
    expect(speech.spoken[1]?.rate).toBe(1.25);

    speech.spoken[0]?.onend?.();
    expect(speech.spoken).toHaveLength(2);
    speech.spoken[1]?.onend?.();
    expect(speech.spoken[2]?.text).toBe("Second paragraph.");
    expect(speech.spoken[2]?.rate).toBe(1.25);
  });

  it("goes idle when an utterance errors", () => {
    const speech = createFakeSpeech([enUS]);
    const narrator = createSpeechNarrator(speech.env, EN_SCRIPT, 1);
    narrator.play();
    speech.spoken[0]?.onerror?.();
    expect(narrator.getState()).toEqual({ status: "idle" });
    expect(speech.spoken).toHaveLength(1);
  });

  it("stops speech when disconnected", () => {
    const speech = createFakeSpeech([enUS]);
    const narrator = createSpeechNarrator(speech.env, EN_SCRIPT, 1);
    const disconnect = narrator.connect();
    narrator.play();
    disconnect();
    expect(speech.synth.cancel).toHaveBeenCalledTimes(1);
    expect(narrator.getState()).toEqual({ status: "idle" });
    speech.spoken[0]?.onend?.();
    expect(speech.spoken).toHaveLength(1);
  });
});

describe("narration rate storage", () => {
  it("round-trips a rate and falls back to 1 for anything else", () => {
    expect(readNarrationRate()).toBe(1);
    writeNarrationRate(1.25);
    expect(readNarrationRate()).toBe(1.25);
    for (const raw of ["2", "fast", "", "0"]) {
      localStorage.setItem("wonderlab.narrationRate", raw);
      expect(readNarrationRate()).toBe(1);
    }
  });
});
