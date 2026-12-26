// Long lists show one page at a time. Pages count from 0.
export type Page<T> = { readonly items: readonly T[]; readonly index: number; readonly count: number };

// A list that grows instead: all pages up to this one, without holding an index in range.
export function upTo<T>(list: readonly T[], index: number, size: number): readonly T[] {
  return list.slice(0, (index + 1) * size);
}

// Side by side in rows, for a list that draws one row at a time.
export function rowsOf<T>(list: readonly T[], columns: number): T[][] {
  return Array.from({ length: Math.ceil(list.length / columns) }, (_, row) => list.slice(row * columns, (row + 1) * columns));
}

// A list can shrink while its last page is open, so the index is held in range.
export function pageOf<T>(list: readonly T[], index: number, size: number): Page<T> {
  const count = Math.max(1, Math.ceil(list.length / size));
  const at = Math.min(Math.max(0, index), count - 1);
  return { items: list.slice(at * size, (at + 1) * size), index: at, count };
}
