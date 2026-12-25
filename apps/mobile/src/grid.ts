import { SPACE } from "./theme.ts";

export type Grid = { readonly columns: number; readonly cell: number };

export const GRID_GAP = SPACE.md;

// A page this wide is a tablet, where half as many again fit.
const WIDE = 560;

// How many cells fit side by side in `room`, and how wide each is. `least` is
// the narrowest a cell may be, and `most` how many a phone shows in a row.
export function gridFor({ room, least, most, gap = GRID_GAP }: { room: number; least: number; most: number; gap?: number }): Grid {
  const limit = room >= WIDE ? Math.round(most * 1.5) : most;
  const columns = Math.min(limit, Math.max(1, Math.floor((room + gap) / (least + gap))));
  return { columns, cell: Math.floor((room - gap * (columns - 1)) / columns) };
}
