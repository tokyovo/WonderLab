import { describe, expect, it } from "vitest";
import {
  createNarrator,
  pickVoice,
  speakingIndex,
  type NarrationState,
  type SpeakOptions,
  type SpeechEngine,
} from "./narration.ts";

type Call = { readonly text: string; readonly options: SpeakOptions };

// Records every utterance. Like Android, stop() reports onStopped for the
// utterance in flight, after the fact.
function fakeEngine() {
  const calls: Call[] = [];
  let stops = 0;
  const engine: SpeechEngine = {
    speak: (text, options) => {
      calls.push({ text, options });
    },
    stop: () => {
      stops += 1;
      calls.at(-1)?.options.onStopped();
    },
  };
  return { engine, calls, stops: () => stops, last: () => calls.at(-1)! };
}

function setup() {
  const fake = fakeEngine();
  const states: NarrationState[] = [];
  const narrator = createNarrator(fake.engine, (state) => states.push(state));
  return { ...fake, narrator, states };
}

const EN = { locale: "en" as const, paragraphs: ["One.", "Two.", "Three."] };

describe("narrator", () => {
  it("reads paragraphs in order in the script's language, then goes idle", () => {
    const { narrator, calls, last } = setup();
    narrator.play(EN, 1);
    expect(narrator.getState()).toEqual({ status: "playing", index: 0 });
    expect(last()).toMatchObject({ text: "One.", options: { language: "en-US", rate: 1 } });

    last().options.onDone();
    expect(speakingIndex(narrator.getState())).toBe(1);
    last().options.onDone();
    last().options.onDone();
    expect(narrator.getState()).toEqual({ status: "idle" });
    expect(calls.map((call) => call.text)).toEqual(EN.paragraphs);
  });

  it("speaks Vietnamese with vi-VN and the chosen voice", () => {
    const { narrator, last } = setup();
    narrator.play({ locale: "vi", paragraphs: ["Một."], voice: "vi-voice" }, 0.75);
    expect(last().options).toMatchObject({ language: "vi-VN", rate: 0.75, voice: "vi-voice" });
  });

  it("stops cleanly, and the late onStopped/onDone from the cancelled utterance changes nothing", () => {
    const { narrator, calls, stops } = setup();
    narrator.play(EN, 1);
    const first = calls[0]!;
    narrator.stop();
    expect(stops()).toBe(1);
    expect(narrator.getState()).toEqual({ status: "idle" });

    first.options.onDone();
    expect(narrator.getState()).toEqual({ status: "idle" });
    expect(calls).toHaveLength(1);
  });

  it("does not call the engine when stopping while idle", () => {
    const { narrator, stops, states } = setup();
    narrator.stop();
    expect(stops()).toBe(0);
    expect(states).toEqual([]);
  });

  it("restarts the current paragraph at a new rate", () => {
    const { narrator, calls, last } = setup();
    narrator.play(EN, 1);
    last().options.onDone();
    narrator.setRate(1.25);
    expect(last()).toMatchObject({ text: "Two.", options: { rate: 1.25 } });
    expect(narrator.getState()).toEqual({ status: "playing", index: 1 });

    // The utterance replaced by the rate change finishing late is ignored.
    calls[1]!.options.onDone();
    expect(narrator.getState()).toEqual({ status: "playing", index: 1 });
  });

  it("keeps a rate change while idle for the next play", () => {
    const { narrator, calls, last } = setup();
    narrator.setRate(0.75);
    expect(calls).toHaveLength(0);
    narrator.play(EN, 0.75);
    expect(last().options.rate).toBe(0.75);
  });

  it("play while playing starts over from the first paragraph", () => {
    const { narrator, last } = setup();
    narrator.play(EN, 1);
    last().options.onDone();
    narrator.play(EN, 1);
    expect(last().text).toBe("One.");
    expect(narrator.getState()).toEqual({ status: "playing", index: 0 });
  });

  it("goes idle when the engine reports an error", () => {
    const { narrator, last } = setup();
    narrator.play(EN, 1);
    last().options.onError(new Error("no engine"));
    expect(narrator.getState()).toEqual({ status: "idle" });
  });

  it("ignores an empty script", () => {
    const { narrator, calls } = setup();
    narrator.play({ locale: "en", paragraphs: [] }, 1);
    expect(calls).toHaveLength(0);
    expect(narrator.getState()).toEqual({ status: "idle" });
  });
});

describe("pickVoice", () => {
  const voices = [
    { identifier: "en-gb", language: "en-GB", quality: "Default" },
    { identifier: "en-us", language: "en-US", quality: "Default" },
    { identifier: "en-us-hq", language: "en_US", quality: "Enhanced" },
    { identifier: "fr", language: "fr-FR" },
  ];

  it("prefers the exact regional voice, then quality", () => {
    expect(pickVoice(voices, "en")?.identifier).toBe("en-us-hq");
  });

  it("falls back to any voice in the language", () => {
    expect(pickVoice([{ identifier: "vi", language: "vi" }], "vi")?.identifier).toBe("vi");
  });

  it("returns null when no voice speaks the locale", () => {
    expect(pickVoice(voices, "vi")).toBeNull();
  });
});
