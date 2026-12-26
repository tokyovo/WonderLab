// Compares credit and license of the Discoveries photos with the page they link to.
//   PAGE_TOOL=/path/to/get npx tsx scripts/check-picture-links.mts [slug...]
// PAGE_TOOL is called as `PAGE_TOOL URL FILE`. It must save the raw page, keep
// pauses between requests and give up when a site refuses. Without slugs: all.
// It cannot see whether the picture is the same one. Look at both for that.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

type Photo = { readonly kind: "photo"; readonly credit: string; readonly license: string; readonly sourceUrl: string };
type Found = { readonly credit: string; readonly license: string };

const tool = process.env["PAGE_TOOL"];
if (!tool) throw new Error("Set PAGE_TOOL to a program that downloads politely: PAGE_TOOL URL FILE");
const folder = "content/discoveries";
const file = join(mkdtempSync(join(tmpdir(), "pictures-")), "page");

const load = (url: string): string => {
  execFileSync(tool, [url, file], { stdio: ["ignore", "ignore", "pipe"] });
  return readFileSync(file, "utf8");
};
const plain = (html: string): string =>
  html.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;|’/g, "'").replace(/\s+/g, " ");
const words = (text: string): string[] => text.replace(/’/g, "'").toLowerCase().match(/[\p{L}\d]{3,}/gu) ?? [];
// Words of our own in a credit line, which the page need not have.
const ours = new Set(["and", "artist", "commons", "crew", "cropped", "directory", "from", "photo", "photographer", "the", "unknown", "wikimedia", "with", "wordpress"]);
const reason = (error: unknown): string => String((error as { stderr?: Buffer }).stderr ?? error).trim().slice(0, 160);
const joined = (text: string): string => words(text).join("");

type CommonsInfo = Record<string, { readonly value: unknown } | undefined>;
const commonsTitle = (url: string): string | undefined => {
  const title = /commons\.wikimedia\.org\/wiki\/(File:[^?#]+)/.exec(url)?.[1];
  return title && decodeURIComponent(title).replace(/_/g, " ");
};
// Commons answers for 50 files at once, so the whole library takes a handful of requests.
const loadCommons = (titles: readonly string[]): Map<string, CommonsInfo> => {
  const found = new Map<string, CommonsInfo>();
  for (let start = 0; start < titles.length; start += 50) {
    const some = titles.slice(start, start + 50);
    try {
      const { query } = JSON.parse(load(`https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&prop=imageinfo&iiprop=extmetadata&redirects=1&titles=${encodeURIComponent(some.join("|"))}`));
      const moved = new Map<string, string>([...(query.normalized ?? []), ...(query.redirects ?? [])].map((step: { from: string; to: string }) => [step.from, step.to]));
      const pages = new Map<string, CommonsInfo | undefined>(query.pages.map((page: { title: string; imageinfo?: { extmetadata: CommonsInfo }[] }) => [page.title, page.imageinfo?.[0]?.extmetadata]));
      for (const title of some) {
        let end = title;
        for (let next = moved.get(end); next; next = moved.get(end)) end = next;
        const data = pages.get(end);
        if (data) found.set(title, data);
      }
    } catch (error) {
      console.log(`! Commons, files ${start + 1} to ${start + some.length}: ${reason(error)}`);
    }
  }
  return found;
};

// What the page says, or null for a site this script does not know.
const read = (url: string): Found | null => {
  const inat = /inaturalist\.org\/observations\/(\d+)/.exec(url)?.[1];
  if (inat) {
    const [seen] = JSON.parse(load(`https://api.inaturalist.org/v1/observations/${inat}`)).results;
    const licenses = new Set(seen.photos.map((photo: { license_code: string | null }) => photo.license_code ?? "all rights reserved"));
    return { credit: `${seen.user.name ?? ""} ${seen.user.login} iNaturalist`, license: [...licenses].join(" / ") };
  }
  const title = commonsTitle(url);
  if (title) {
    const data = commons.get(title);
    if (!data) throw new Error("no answer from Commons for this file");
    const get = (key: string): string => plain(String(data[key]?.value ?? ""));
    return { credit: `${get("Artist")} ${get("Credit")} ${get("Attribution")} ${get("ImageDescription")}`, license: get("LicenseShortName") };
  }
  const nasa = /images\.nasa\.gov\/details\/([^/?]+)/.exec(url)?.[1];
  if (nasa) {
    const [data] = JSON.parse(load(`https://images-api.nasa.gov/search?nasa_id=${nasa}`)).collection.items[0].data;
    const about = plain(data.description ?? "");
    // "Credit: CSA/..." or "courtesy of ..." names someone who may not be NASA.
    const other = /(?:credit:?|courtesy of)\s*\(?(?!.{0,25}NASA)([^.)]{3,60})/i.exec(about)?.[1];
    return { credit: `NASA ${data.photographer ?? ""} ${data.secondary_creator ?? ""} ${about}`, license: other ? `not NASA? "${other}"` : "Public domain" };
  }
  if (/wordpress\.org\/photos|flickr\.com|esahubble\.org|esawebb\.org|eso\.org|fws\.gov\/media/.test(url)) {
    const html = load(url);
    const text = plain(html);
    if (url.includes("fws.gov")) return { credit: `${/Photo By\/Credit (.{3,80}?) Copy Credit/.exec(text)?.[1] ?? ""} US Fish and Wildlife Service`, license: /Usage Rights\/License (Public Domain|\S+)/.exec(text)?.[1] ?? "none found" };
    if (/wordpress|flickr/.test(url)) return { credit: text, license: /creativecommons\.org\/(?:licenses|publicdomain)\/([a-z-]+\/\d\.\d)/.exec(html)?.[1] ?? "none found" };
    return { credit: / Credit: (?:Credit: )?(.{3,400}?) (?:Usage of|More Information)/.exec(text)?.[1] ?? "", license: "CC BY 4.0" };
  }
  return null;
};

const sameLicense = (own: string, page: string): boolean => {
  const bare = (text: string): string => text.toLowerCase().replace(/zero\/1\.0/, "cc0").replace(/^by\//, "cc by ").replace(/^cc-by$/, "cc by").replace(/^cc0 1\.0$/, "cc0");
  return bare(page).startsWith(bare(own)) || bare(own).startsWith(bare(page));
};

const named = process.argv.slice(2);
const slugs = named.length > 0 ? named : readdirSync(folder).filter((name) => name.endsWith(".json")).map((name) => name.slice(0, -5));
const pictureOf = (slug: string): Photo | { readonly kind: "drawing" } => JSON.parse(readFileSync(join(folder, `${slug}.json`), "utf8")).picture;
const commons = loadCommons([...new Set(slugs.flatMap((slug) => {
  const picture = pictureOf(slug);
  return (picture.kind === "photo" && commonsTitle(picture.sourceUrl)) || [];
}))]);
let odd = 0;
for (const slug of slugs) {
  const picture = pictureOf(slug);
  if (picture.kind !== "photo") continue;
  const notes: string[] = [];
  try {
    const page = read(picture.sourceUrl);
    if (!page) {
      console.log(`- ${slug}: read by hand, ${picture.sourceUrl}`);
      continue;
    }
    if (!sameLicense(picture.license, page.license)) notes.push(`license: we say ${picture.license}, the page ${page.license}`);
    const missing = words(picture.credit).filter((word) => !joined(page.credit).includes(word) && !ours.has(word));
    if (missing.length > 0) notes.push(`not on the page: ${missing.join(", ")}`);
    if (/esahubble|esawebb|eso\.org/.test(picture.sourceUrl) && joined(picture.credit) !== joined(page.credit)) notes.push(`full credit line: ${page.credit}`);
  } catch (error) {
    notes.push(`not read: ${reason(error)}`);
  }
  if (notes.length > 0) odd += 1;
  console.log(notes.length > 0 ? `? ${slug}: ${notes.join("; ")}` : `✓ ${slug}`);
}
console.log(`${odd} to look at`);
