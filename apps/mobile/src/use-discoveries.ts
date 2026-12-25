import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { ourServer } from "./api.ts";
import { discoveryFiles } from "./discovery-files";
import { createDiscoveryLibrary, type LibraryState, type OpenedDiscovery } from "./discovery-library.ts";

// Reads no file and asks for nothing until a screen about Discoveries opens.
const library = createDiscoveryLibrary({ files: discoveryFiles, server: ourServer });

export const refreshDiscoveries = (): void => void library.refresh();

export function useDiscoveryLibrary(): LibraryState {
  return useSyncExternalStore(library.subscribe, library.getState);
}

export function useDiscovery(slug: string): { readonly opened: OpenedDiscovery; readonly retry: () => void } {
  const [opened, setOpened] = useState<OpenedDiscovery>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let left = false;
    void library.open(slug, (next) => {
      if (!left) setOpened(next);
    });
    return () => {
      left = true;
    };
  }, [slug, attempt]);
  const retry = useCallback(() => {
    setOpened({ kind: "loading" });
    setAttempt((count) => count + 1);
  }, []);
  return { opened, retry };
}
