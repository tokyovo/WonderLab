import { vi, type Mock } from "vitest";
import type { SpeechEnv } from "./narration.ts";

export function fakeVoice(
  lang: string,
  options: { localService?: boolean; default?: boolean; name?: string } = {},
): SpeechSynthesisVoice {
  const name = options.name ?? lang;
  return {
    name,
    lang,
    voiceURI: name,
    localService: options.localService ?? false,
    default: options.default ?? false,
  };
}

export class FakeUtterance {
  lang = "";
  rate = 1;
  voice: SpeechSynthesisVoice | null = null;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(readonly text: string) {}
}

export type FakeSpeech = {
  readonly env: SpeechEnv;
  readonly synth: {
    readonly getVoices: () => SpeechSynthesisVoice[];
    readonly speak: Mock<(utterance: FakeUtterance) => void>;
    readonly cancel: Mock<() => void>;
    readonly addEventListener: (type: string, listener: () => void) => void;
    readonly removeEventListener: (type: string, listener: () => void) => void;
  };
  readonly spoken: FakeUtterance[];
  readonly loadVoices: (next: SpeechSynthesisVoice[]) => void;
};

// A Web Speech stand-in that records what the app asks it to say. Like
// Chrome, it leaves cancelled utterances' callbacks for the test to fire late.
export function createFakeSpeech(initialVoices: SpeechSynthesisVoice[]): FakeSpeech {
  let voices = initialVoices;
  const spoken: FakeUtterance[] = [];
  const voiceListeners = new Set<() => void>();
  const synth = {
    getVoices: () => voices,
    speak: vi.fn((utterance: FakeUtterance) => {
      spoken.push(utterance);
    }),
    cancel: vi.fn(() => {}),
    addEventListener: (_type: string, listener: () => void) => {
      voiceListeners.add(listener);
    },
    removeEventListener: (_type: string, listener: () => void) => {
      voiceListeners.delete(listener);
    },
  };
  const env: SpeechEnv = {
    synth: synth as unknown as SpeechSynthesis,
    createUtterance: (text) => new FakeUtterance(text) as unknown as SpeechSynthesisUtterance,
  };
  return {
    env,
    synth,
    spoken,
    loadVoices(next: SpeechSynthesisVoice[]) {
      voices = next;
      for (const listener of voiceListeners) listener();
    },
  };
}
