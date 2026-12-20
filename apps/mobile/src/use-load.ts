import { useEffect, useState } from "react";

export type LoadState<T> =
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly value: T }
  | { readonly kind: "error" };

// Runs a memoized loader and keeps its result. A new loader identity (new
// locale, level, or query) reads as loading until its own result lands, so a
// screen never shows the previous request's data under new controls.
export function useLoad<T>(load: () => Promise<T>): LoadState<T> {
  const [result, setResult] = useState<{
    readonly load: () => Promise<T>;
    readonly state: LoadState<T>;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    load().then(
      (value) => {
        if (!cancelled) setResult({ load, state: { kind: "ready", value } });
      },
      () => {
        if (!cancelled) setResult({ load, state: { kind: "error" } });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [load]);

  return result?.load === load ? result.state : { kind: "loading" };
}
