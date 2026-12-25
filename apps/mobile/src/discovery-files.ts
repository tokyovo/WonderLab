// Discoveries as files on the phone. AsyncStorage is no place for them: it has a
// small limit for the whole app, and each child's badges are in it. The browser
// preview uses discovery-files.web.ts instead, so import this one without its
// extension.
import { Directory, File, Paths } from "expo-file-system";
import type { DiscoveryFiles } from "./discovery-library.ts";

function filesIn(parent: Directory, name: string): DiscoveryFiles {
  function folder(): Directory {
    const found = new Directory(parent, name);
    if (!found.exists) found.create({ intermediates: true, idempotent: true });
    return found;
  }
  const file = (name: string) => new File(folder(), name);
  return {
    all: async () => folder().list().flatMap((entry) => (entry instanceof File ? [{ name: entry.name, size: entry.size }] : [])),
    size: async (name) => (file(name).exists ? file(name).size : null),
    read: async (name) => (file(name).exists ? file(name).text() : null),
    write: async (name, data) => file(name).write(data),
    remove: async (name) => {
      if (file(name).exists) file(name).delete();
    },
    address: async (name) => file(name).uri,
  };
}

// Not the cache folder: Android empties that when it runs low on space, and
// these are the ones a child opened to keep.
export const discoveryFiles = filesIn(Paths.document, "discoveries");

// The cache folder: a cover is quick to get again, and here it takes no room in
// Android's backup of each child's badges.
export const coverFiles = filesIn(Paths.cache, "discovery-covers");
