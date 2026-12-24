// What a finger does in the picture, turned into slider steps. No drawing here.
export type Point = { readonly x: number; readonly y: number };
// One touch, from the finger going down until it lifts.
export type Touch = { readonly move?: (p: Point) => void; readonly end?: () => void };
export type Values = {
  readonly get: (slider: number) => number;
  // Snaps to the slider's own stops and keeps inside its ends.
  readonly set: (slider: number, value: number) => void;
  // Moves by whole stops and says how many it could move.
  readonly step: (slider: number, by: number) => number;
};

// Carries an object: it stays under the finger, one stop for every `units` along `way`.
export const carry = (values: Values, slider: number, way: Point, units: number) => (from: Point): Touch => {
  let done = 0;
  return {
    move: (p) => {
      const want = Math.round(((p.x - from.x) * way.x + (p.y - from.y) * way.y) / units);
      done += values.step(slider, want - done);
    },
  };
};

// Pulls away from `centre` for more and pushes toward it for less.
export const stretch = (values: Values, slider: number, centre: Point, units: number) => (from: Point): Touch => {
  const start = Math.hypot(from.x - centre.x, from.y - centre.y);
  let done = 0;
  return {
    move: (p) => {
      const want = Math.round((Math.hypot(p.x - centre.x, p.y - centre.y) - start) / units);
      done += values.step(slider, want - done);
    },
  };
};

// Counts travel in steps of `size`. Turning back counts at once, even past the end of a slider.
export function ratchet(size: number, click: (direction: 1 | -1) => void): (travel: number) => void {
  let left = 0;
  return (travel) => {
    left += travel;
    while (Math.abs(left) >= size) {
      const direction = left > 0 ? 1 : -1;
      left -= direction * size;
      click(direction);
    }
  };
}

// Strokes again and again: each stroke adds to the last.
export const rub = (values: Values, slider: number, way: Point, units: number) => (from: Point): Touch => {
  const turn = ratchet(units, (direction) => void values.step(slider, direction));
  let last = from;
  return {
    move: (p) => {
      turn((p.x - last.x) * way.x + (p.y - last.y) * way.y);
      last = p;
    },
  };
};

// Goes round and round. Clockwise is more.
export const spin = (values: Values, slider: number, centre: Point, degrees: number) => (from: Point): Touch => {
  const turn = ratchet(degrees, (direction) => void values.step(slider, direction));
  const angle = (p: Point) => (Math.atan2(p.y - centre.y, p.x - centre.x) * 180) / Math.PI;
  let last = angle(from);
  return {
    move: (p) => {
      const now = angle(p);
      turn(((now - last + 540) % 360) - 180);
      last = now;
    },
  };
};

// Shaking back and forth. `swung` hears how wide each swing was as the finger turns back.
export function swings(start: number, swung: (width: number) => void, least = 4): (at: number) => void {
  let direction = 0;
  let turned = start;
  let far = start;
  return (at) => {
    if (direction === 0) {
      if (Math.abs(at - start) < least) return;
      direction = Math.sign(at - start);
      far = at;
    } else if ((at - far) * direction >= 0) far = at;
    else if (Math.abs(at - far) >= least) {
      swung(Math.abs(far - turned));
      turned = far;
      far = at;
      direction = -direction;
    }
  };
}

const PAUSE_MS = 2000;
// Beats a minute from the last few taps, or null until there are two in a row.
export function tempo(): (now: number) => number | null {
  let taps: number[] = [];
  return (now) => {
    const last = taps[taps.length - 1];
    taps = last !== undefined && now - last > PAUSE_MS ? [now] : [...taps, now].slice(-4);
    const first = taps[0] ?? now;
    return taps.length < 2 ? null : (60_000 * (taps.length - 1)) / (now - first);
  };
}

// The turn from straight up, clockwise, from above -180 to 180.
export const bearing = (from: Point, to: Point): number => {
  const degrees = (Math.atan2(to.x - from.x, from.y - to.y) * 180) / Math.PI;
  return degrees <= -172.5 ? 180 : degrees;
};
