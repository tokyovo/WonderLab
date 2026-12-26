import { TOPICS, discoveryCard, summarizeTopic, type Locale, type TopicSummary } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import {
  applyDiscoverFilters,
  countResults,
  countTopicsByCategory,
  filterDiscoveries,
  hasActiveFilters,
  normalizeForSearch,
  prepareCards,
  pickSurpriseTopic,
  surprisePool,
  type DiscoverFilters,
} from "./discover-filters.ts";
import { sampleDiscovery } from "./discovery-sample.ts";

function summaries(locale: Locale): TopicSummary[] {
  return TOPICS.map((topic) => summarizeTopic(topic, locale, "kids"));
}

const EN = summaries("en");
const VI = summaries("vi");

function slugs(list: readonly TopicSummary[]): string[] {
  return list.map((topic) => topic.slug);
}

function search(query: string, overrides: Partial<DiscoverFilters> = {}, list = EN): string[] {
  return slugs(applyDiscoverFilters(list, { query, category: "all", locale: "en", ...overrides }));
}

describe("normalizeForSearch", () => {
  it("lowercases, strips Vietnamese diacritics, and folds đ to d", () => {
    expect(normalizeForSearch("Sơn Đoòng")).toBe("son doong");
    expect(normalizeForSearch("Hạ Long")).toBe("ha long");
    expect(normalizeForSearch("Trống đồng Đông Sơn")).toBe("trong dong dong son");
    expect(normalizeForSearch("Tại sao mèo gừ gừ?")).toBe("tai sao meo gu gu?");
  });

  it("trims and collapses whitespace", () => {
    expect(normalizeForSearch("  cats \n\t purr  ")).toBe("cats purr");
    expect(normalizeForSearch("   ")).toBe("");
  });
});

describe("applyDiscoverFilters search", () => {
  it("matches Vietnamese titles without diacritics from either UI language", () => {
    expect(search("ha long")[0]).toBe("ha-long-bay-karst-towers");
    expect(search("ha long", { locale: "vi" }, VI)[0]).toBe("ha-long-bay-karst-towers");
    expect(search("son doong")[0]).toBe("son-doong-cave-jungle");
    expect(search("son doong", { locale: "vi" }, VI)[0]).toBe("son-doong-cave-jungle");
  });

  it("still matches when the query is typed with diacritics", () => {
    expect(search("Hạ Long")[0]).toBe("ha-long-bay-karst-towers");
    expect(search("SƠN ĐOÒNG")[0]).toBe("son-doong-cave-jungle");
  });

  it("treats đ and d as the same letter in both directions", () => {
    expect(search("trong dong")).toContain("dong-son-bronze-drums");
    expect(search("trống đồng")).toContain("dong-son-bronze-drums");
    expect(search("Đong Son")[0]).toBe("dong-son-bronze-drums");
    expect(search("Đong Son").length).toBeLessThanOrEqual(20);
  });

  it("finds topics by the other locale's title", () => {
    expect(search("meo gu gu")).toContain("why-do-cats-purr");
    expect(search("cats", { locale: "vi" }, VI)).toContain("why-do-cats-purr");
  });

  it("is case-insensitive and ignores extra whitespace", () => {
    expect(search("  CATS   ")).toContain("why-do-cats-purr");
  });

  it("requires every token, in any order", () => {
    expect(search("cats purr")).toEqual(["why-do-cats-purr"]);
    expect(search("purr cats")).toEqual(["why-do-cats-purr"]);
    expect(search("cats zzqx")).toEqual([]);
  });

  it("lists only wonders about all the words, not ones that hold letters of each", () => {
    // "ha" must not match "has", and Vietnamese syllables must stand together.
    for (const query of ["Ha Long", "Hạ Long", "ha long bay", "vịnh hạ long"]) {
      for (const [locale, list] of [["en", EN], ["vi", VI]] as const) {
        const found = search(query, { locale }, list);
        expect(found[0]).toBe("ha-long-bay-karst-towers");
        expect(found.length, `${query}: ${found.join(" ")}`).toBeLessThanOrEqual(10);
      }
    }
  });

  it("tells whales from the common words that look like them", () => {
    // "cá voi" is whale. "cả" and "với" are "all" and "with", in every article.
    for (const query of ["cá voi", "ca voi"]) {
      const found = search(query, { locale: "vi" }, VI);
      expect(found[0]).toBe("how-whales-talk");
      expect(found.length, `${query}: ${found.join(" ")}`).toBeLessThanOrEqual(20);
    }
    expect(search("ho den", { locale: "vi" }, VI)[0]).toBe("time-near-black-holes");
    expect(search("ho den", { locale: "vi" }, VI).length).toBeLessThanOrEqual(20);
  });

  it("matches a word without its ending, before another word", () => {
    expect(search("cat purr")[0]).toBe("why-do-cats-purr");
    expect(search("rocket launch")[0]).toBe("how-do-rockets-launch");
  });

  it("matches word starts, so half-typed words work but word middles do not", () => {
    expect(search("son doo")[0]).toBe("son-doong-cave-jungle");
    expect(search("urr")).toEqual([]);
  });

  it("ranks title matches ahead of body matches", () => {
    const results = search("moon");
    const titled = results.slice(0, 2);
    expect(titled).toEqual(expect.arrayContaining(["the-moon-keeps-one-face", "mid-autumn-moon-tides"]));
  });

  it("ranks the word as typed ahead of words that only look like it", () => {
    // "tim" is heart. "tìm" is find, and "time" only starts the same way.
    expect(search("tim", { locale: "vi" }, VI)[0]).toBe("how-your-heart-works");
    expect(search("ong", { locale: "vi" }, VI)[0]).toBe("why-bees-dance");
  });

  it("finds a topic by its wonder's name", () => {
    expect(search("the wall that heals")[0]).toBe("roman-concrete");
    expect(search("buc tuong tu lanh", { locale: "vi" }, VI)[0]).toBe("roman-concrete");
  });

  it("puts a wonder first when the query is its name or its badge", () => {
    const first = (query: string) => search(query)[0];
    expect(["Penguin Rescue", "Bounce the Blue", "pop master", "Bậc thầy bỏng ngô"].map(first)).toEqual([
      "why-ice-floats", "why-the-sky-is-blue", "why-popcorn-pops", "why-popcorn-pops",
    ]);
  });

  it("finds topics through body text and vocabulary", () => {
    expect(search("larynx")).toContain("why-do-cats-purr");
  });

  it("returns every topic for an empty or blank query", () => {
    expect(search("")).toHaveLength(TOPICS.length);
    expect(search("   ")).toEqual(slugs(EN));
  });

  it("matches a summary the bundled catalog does not know by its own text", () => {
    const stranger: TopicSummary = { ...EN[0]!, slug: EN[0]!.slug, title: "Mực ống phát sáng", dek: "" };
    const list = [{ ...stranger, slug: "glowing-squid" as TopicSummary["slug"] }];
    expect(search("muc ong", {}, list)).toEqual(["glowing-squid"]);
  });
});

describe("category filters", () => {
  it("keeps only the chosen category", () => {
    const nature = search("", { category: "nature" });
    expect(nature).toContain("son-doong-cave-jungle");
    expect(nature).not.toContain("how-do-rockets-launch");
  });

  it("combines a query with a category", () => {
    expect(search("ha long", { category: "nature" })[0]).toBe("ha-long-bay-karst-towers");
    expect(search("ha long", { category: "space" })).not.toContain("ha-long-bay-karst-towers");
    expect(search("cats", { category: "history" })).toEqual([]);
    expect(search("son doong", { category: "human_body" })).toEqual([]);
  });

  it("counts topics per category and in total", () => {
    const { all, ...byCategory } = countTopicsByCategory(EN);
    expect(all).toBe(EN.length);
    expect(Object.values(byCategory).reduce((sum, count) => sum + count, 0)).toBe(all);
    expect(byCategory.strange).toBeGreaterThan(0);
    expect(countResults(EN, { query: "", category: "strange", locale: "en" })).toBe(byCategory.strange);
    expect(countResults(EN, { query: "cats purr", category: "all", locale: "en" })).toBe(1);
  });

  it("knows when any filter is active", () => {
    expect(hasActiveFilters({ query: "", category: "all" })).toBe(false);
    expect(hasActiveFilters({ query: "  ", category: "all" })).toBe(false);
    expect(hasActiveFilters({ query: "moon", category: "all" })).toBe(true);
    expect(hasActiveFilters({ query: "", category: "space" })).toBe(true);
  });
});

describe("pickSurpriseTopic", () => {
  const list = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];

  it("prefers topics the reader has not explored", () => {
    expect(pickSurpriseTopic(list, ["a", "c"], () => 0)).toEqual({ slug: "b" });
    expect(pickSurpriseTopic(list, ["a", "c"], () => 0.99)).toEqual({ slug: "b" });
    expect(pickSurpriseTopic(list, ["a"], () => 0)).toEqual({ slug: "b" });
    expect(pickSurpriseTopic(list, ["a"], () => 0.75)).toEqual({ slug: "c" });
  });

  it("falls back to any topic once everything is explored", () => {
    expect(pickSurpriseTopic(list, ["a", "b", "c"], () => 0.5)).toEqual({ slug: "b" });
  });

  it("stays in range for edge random values", () => {
    expect(pickSurpriseTopic(list, [], () => 0.999999)).toEqual({ slug: "c" });
    expect(pickSurpriseTopic(list, [], () => 1)).toEqual({ slug: "c" });
  });

  it("returns null for an empty list", () => {
    expect(pickSurpriseTopic([], ["a"], () => 0.5)).toBeNull();
  });
});

describe("surprisePool", () => {
  const isOpen = (slug: string) => slug.startsWith("free");

  it("keeps only the open topics on screen", () => {
    expect(surprisePool(["free-a", "plus-a"], ["free-a", "free-b", "plus-a"], isOpen)).toEqual(["free-a"]);
  });

  it("falls back to any open topic when everything on screen is locked or nothing matches", () => {
    expect(surprisePool(["plus-a"], ["free-a", "plus-a"], isOpen)).toEqual(["free-a"]);
    expect(surprisePool([], ["free-a", "plus-a"], isOpen)).toEqual(["free-a"]);
  });

  it("offers a locked topic only when nothing is open", () => {
    expect(surprisePool(["plus-a"], ["plus-a", "plus-b"], isOpen)).toEqual(["plus-a", "plus-b"]);
  });
});

describe("filterDiscoveries", () => {
  const cards = [
    sampleDiscovery("hoi-an-the-old-port", { category: "history", title: { en: "The old port", vi: "Phố cổ Hội An" }, hook: { en: "Ships came from Japan.", vi: "Tàu từ Nhật Bản đến đây." } }),
    sampleDiscovery("why-we-hiccup", { category: "human_body", title: { en: "Why we hiccup", vi: "Vì sao ta bị nấc?" }, hook: { en: "Hic!", vi: "Hức! Lại nấc." } }),
  ].map(discoveryCard);
  const find = (query: string, category: DiscoverFilters["category"] = "all") => filterDiscoveries(cards, { query, category }).map((card) => card.slug);

  it("finds a title or hook in either language, with or without accents", () => {
    for (const query of ["hoi an", "Hội An", "PHO CO", "old port", "japan", "nhat ban"]) expect(find(query)).toEqual(["hoi-an-the-old-port"]);
    for (const query of ["nấc", "hicc", "vi sao ta"]) expect(find(query)).toEqual(["why-we-hiccup"]);
    expect(find("zzqx")).toEqual([]);
  });

  describe("with search words", () => {
    const some = [
      sampleDiscovery("map-colors", { title: { en: "Four colors for a map", vi: "Bản đồ chỉ cần bốn màu thế nào?" }, hook: { en: "How few can you use?", vi: "Vì sao không cần năm?" } }),
      sampleDiscovery("old-port", { title: { en: "The old port", vi: "Thương cảng xưa" }, hook: { en: "Mud saved it.", vi: "Bùn cát giữ lại phố cổ." }, search: { en: ["Vietnam", "trade", "silk", "river"], vi: ["Việt Nam", "buôn bán", "tơ lụa", "sông"] } }),
      sampleDiscovery("blushing", { title: { en: "Why we blush", vi: "Vì sao ta đỏ mặt?" }, hook: { en: "Cheeks tell a secret, by the light of the moon.", vi: "Đôi má mách lẻo. Nam nữ đều thế." }, search: { en: ["blood", "shy", "cheeks", "face"], vi: ["máu", "má", "xấu hổ", "ngượng"] } }),
      sampleDiscovery("moon-rock", { title: { en: "A walk in the dark", vi: "Đi dạo" }, search: { en: ["Moon rock", "Apollo", "dust", "boots"], vi: ["đá Mặt Trăng", "Apollo", "bụi", "ủng"] } }),
      sampleDiscovery("moon-made", { title: { en: "How the Moon was made", vi: "Mặt Trăng ra đời thế nào?" }, hook: { en: "A loud beginning.", vi: "Một cú va chạm." } }),
      sampleDiscovery("brain-talk", { title: { en: "How your brain talks", vi: "Não trò chuyện bằng cách nào?" } }),
      sampleDiscovery("red-planet", { title: { en: "The red planet", vi: "Đường lên Sao Hỏa" } }),
    ].map(discoveryCard);
    const look = (query: string) => filterDiscoveries(some, { query, category: "all" }).map((card) => card.slug);

    it("finds what the card does not say, with accents and without", () => {
      for (const query of ["việt nam", "viet nam", "Vietnam", "VIỆT NAM"]) expect(look(query)).toEqual(["old-port"]);
      for (const query of ["blood", "máu"]) expect(look(query)).toEqual(["blushing"]);
    });

    it("puts the title first, then the search words, then the line below the title", () => {
      expect(look("moon")).toEqual(["moon-made", "moon-rock", "blushing"]);
    });

    it("respects accents that were typed, and finds both without them", () => {
      expect(look("màu")).toEqual(["map-colors"]);
      expect(look("mau")).toEqual(["map-colors", "blushing"]);
    });

    it("leaves a wrong accent out when nothing has it", () => {
      expect(look("mầu")).toEqual(look("mau"));
      expect(look("viết nam")).toEqual(["old-port"]);
      expect(look("vì sao mắt đỏ")).toEqual(["blushing"]);
      expect(look("zzqế")).toEqual([]);
    });

    it("does not take a question word for something to find", () => {
      for (const query of ["não", "nao"]) expect(look(query)).toEqual(["brain-talk"]);
      expect(look("vì sao mặt đỏ")).toEqual(["blushing"]);
      expect(look("how is the blood")).toEqual(["blushing"]);
    });

    it("still finds question words when there is nothing better", () => {
      expect(look("thế nào")).toEqual(["map-colors", "moon-made"]);
      expect(look("the nao")).toEqual(["map-colors", "moon-made"]);
      expect(look("vi sao")).toEqual(["blushing", "map-colors"]);
      expect(look("how")).toEqual(["moon-made", "brain-talk", "map-colors"]);
    });

    it("takes both ways to place a tone mark", () => {
      for (const query of ["sao hỏa", "sao hoả"]) expect(look(query)).toEqual(["red-planet"]);
    });

    it("puts one search word that says it all before two that say half each", () => {
      const rocks = [["red", "stone", "old", "big"], ["old", "big", "wall", "red stone"]].map((en, i) => discoveryCard(sampleDiscovery(`rock-${i}`, { search: { en, vi: ["a", "b", "c", "d"] } })));
      expect(filterDiscoveries(rocks, { query: "red stone", category: "all" }).map((card) => card.slug)).toEqual(["rock-1", "rock-0"]);
    });
  });

  it("gets ready a few cards at a time", () => {
    const many = Array.from({ length: 60 }, (_, i) => discoveryCard(sampleDiscovery(`card-${i}`)));
    expect([1, 2, 3, 4].map(() => prepareCards(many))).toEqual([true, true, false, false]);
  });

  it("keeps to the category", () => {
    expect(find("", "history")).toEqual(["hoi-an-the-old-port"]);
    expect(find("hiccup", "history")).toEqual([]);
    expect(find("")).toHaveLength(2);
  });
});
