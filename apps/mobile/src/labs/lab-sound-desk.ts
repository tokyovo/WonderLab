// Decides when a cue is heard. A finger on a slider makes many cues a second;
// this turns them into a few notes and always ends on the last one.
import type { Change, Cue } from "./lab-sound.ts";

export type SoundOut = {
  readonly play: (cue: Cue) => void;
  // Fade out and stop everything.
  readonly hush: () => void;
};
export type Desk = { readonly change: (change: Change) => void; readonly hush: () => void };

// No two sounds start closer than this.
export const GAP_MS = 220;
const THEN_MS = 170;

export function createDesk(out: SoundOut): Desk {
  let last = -Infinity;
  let start: ReturnType<typeof setTimeout> | undefined;
  let end: ReturnType<typeof setTimeout> | undefined;
  let next: ReturnType<typeof setTimeout> | undefined;

  const play = (cue: Cue) => {
    last = Date.now();
    clearTimeout(end);
    clearTimeout(next);
    out.play(cue);
    if (cue.lasts !== null) end = setTimeout(out.hush, cue.lasts);
    const { then } = cue;
    if (then) next = setTimeout(() => play(then), THEN_MS);
  };
  const hush = () => {
    clearTimeout(start);
    clearTimeout(end);
    clearTimeout(next);
    out.hush();
  };
  return {
    hush,
    change(change) {
      if (change === null) return;
      if (change === "hush") return hush();
      clearTimeout(start);
      const wait = Math.max(change.rest, last + GAP_MS - Date.now());
      if (wait <= 0) play(change);
      else start = setTimeout(() => play(change), wait);
    },
  };
}
