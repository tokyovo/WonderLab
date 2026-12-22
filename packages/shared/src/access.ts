// What a reader can open without WonderLab Plus. This is an allowlist, so a
// topic a newer server adds is Plus until it is listed here.
export const FREE_TOPIC_SLUGS: readonly string[] = [
  "mekong-delta-floods",
  "why-do-earthquakes-happen",
  "why-is-the-ocean-blue",
  "how-do-rockets-launch",
  "mid-autumn-moon-tides",
  "pho-broth-chemistry",
  "tet-lunar-calendar",
  "why-the-sky-is-blue",
  "how-airplanes-stay-up",
  "why-do-cats-purr",
  "why-popcorn-pops",
  "why-saturn-has-flat-rings",
  "why-we-get-deja-vu",
  "why-we-get-goosebumps",
  "vietnamese-water-puppetry",
  "why-ice-floats",
  "how-volcanoes-erupt",
  "why-bees-dance",
  "why-dinosaurs-disappeared",
  "how-fish-sauce-is-made",
];

export type TopicAccess = "open" | "locked";

// Access is per topic: an open topic is open in every language and at every
// level. dailySlug is Today's Wonder, open to everyone for that day; pass null
// while it is unknown.
export function topicAccess(slug: string, hasPlus: boolean, dailySlug: string | null): TopicAccess {
  return hasPlus || slug === dailySlug || FREE_TOPIC_SLUGS.includes(slug) ? "open" : "locked";
}
