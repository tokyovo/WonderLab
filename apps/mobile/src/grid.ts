import { SPACE } from "./theme.ts";

export type Grid = { readonly columns: number; readonly cell: number };

export const GRID_GAP = SPACE.md;

// A page this wide is a tablet, where half as many again fit.
const WIDE = 560;

// How many cells fit side by side in `room`, and how wide each is. `least` is
// the narrowest a cell may be, and `most` how many a phone shows in a row.
export function gridFor({ room, least, most, gap = GRID_GAP }: { room: number; least: number; most: number; gap?: number }): Grid {
  const columns = Math.min(limit(room, most), Math.max(1, Math.floor((room + gap) / (least + gap))));
  return { columns, cell: Math.floor((room - gap * (columns - 1)) / columns) };
}

const limit = (room: number, most: number) => (room >= WIDE ? Math.round(most * 1.5) : most);

// How much of the next card shows at the end of a shelf.
const PEEK = 40;

// The same for a row that scrolls sideways. `room` goes to the edge of the
// page, and `columns` counts the whole cards in it.
export function shelfFor({ room, least, most, gap = GRID_GAP }: { room: number; least: number; most: number; gap?: number }): Grid {
  const columns = Math.min(limit(room, most), Math.max(1, Math.floor((room - PEEK) / (least + gap))));
  return { columns, cell: Math.floor((room - PEEK) / columns) - gap };
}
