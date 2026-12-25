import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { ourServer } from "./api.ts";
import { createDiscoveryCovers } from "./discovery-covers.ts";
import { coverFiles, discoveryFiles } from "./discovery-files";
import { createDiscoveryLibrary, type LibraryState, type ListedDiscovery, type OpenedDiscovery } from "./discovery-library.ts";

// Reads no file and asks for nothing until a screen about Discoveries opens.
const library = createDiscoveryLibrary({ files: discoveryFiles, server: ourServer });
const covers = createDiscoveryCovers({ files: coverFiles, server: ourServer });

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

type CardPicture = { readonly address: string | null; readonly broken: () => void };

// The picture for a Discovery's card: its cover, or the photo of one that is
// saved. The server is asked for a cover only while the card is on the screen
// and the list just came from there, so without the internet nothing waits in
// vain. Null when the card has to do with its icon.
export function useCardPicture(card: ListedDiscovery, onScreen: boolean): CardPicture {
  const { saved, server } = useDiscoveryLibrary();
  const [found, setFound] = useState<{ readonly version: string; readonly address: string } | null>(null);
  const { slug, version, cover } = card;
  // A new set comes with every change to the files, so a photo that arrives
  // while its Discovery is open is on the card when the reader comes back.
  const files = saved.has(slug) ? saved : null;
  const asks = onScreen && server === "reached";
  const has = found?.version === version;
  useEffect(() => {
    if (has) return;
    let left = false;
    let stop = () => {};
    const show = (address: string) => {
      if (!left) setFound({ version, address });
    };
    void (async () => {
      const mine = (await covers.saved({ slug, version, cover })) ?? (files ? await library.photo(slug) : null);
      if (mine !== null) show(mine);
      else if (asks && !left) stop = covers.ask({ slug, version, cover }, show);
    })();
    return () => {
      left = true;
      stop();
    };
  }, [slug, version, cover, files, asks, has]);
  // The card keeps its icon until it is drawn anew, and then the cover is asked for again.
  const [broken, setBroken] = useState<string | null>(null);
  return {
    address: has && broken !== version ? found.address : null,
    broken: () => {
      setBroken(version);
      void covers.forget(card);
    },
  };
}
