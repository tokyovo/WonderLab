import { discoveryCard } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import type { DiscoverFilters } from "./discover-filters.ts";
import { sampleDiscovery } from "./discovery-sample.ts";
import { filterDiscoveries, prepareCards } from "./discovery-search.ts";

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
      // Also when the cards have both.
      const mixed = ["Sao Hỏa", "Sao Hoả", "Tòa nhà", "Toà nhà", "Hoa sen"].map((vi, i) => discoveryCard(sampleDiscovery(`mixed-${i}`, { title: { en: "Xx", vi } })));
      const find = (query: string) => filterDiscoveries(mixed, { query, category: "all" }).map((card) => card.slug);
      for (const query of ["sao hỏa", "sao hoả", "SAO HOẢ"]) expect(find(query)).toEqual(["mixed-0", "mixed-1"]);
      for (const query of ["tòa nhà", "toà nhà"]) expect(find(query)).toEqual(["mixed-2", "mixed-3"]);
    });

    it("puts one search word that says it all before two that say half each", () => {
      const rocks = [["red", "stone", "old", "big"], ["old", "big", "wall", "red stone"]].map((en, i) => discoveryCard(sampleDiscovery(`rock-${i}`, { search: { en, vi: ["a", "b", "c", "d"] } })));
      expect(filterDiscoveries(rocks, { query: "red stone", category: "all" }).map((card) => card.slug)).toEqual(["rock-1", "rock-0"]);
    });
  });

  describe("in the right order", () => {
    // Each has only the words given here, in English and Vietnamese.
    const card = (slug: string, en: string, vi: string, more: { hook?: [string, string]; search?: [string, string] } = {}) => {
      const four = (word: string, rest: string) => [word, ...[1, 2, 3].map((n) => `${rest}${n}`)];
      return discoveryCard(
        sampleDiscovery(slug, {
          title: { en, vi },
          hook: { en: more.hook?.[0] ?? "Xx.", vi: more.hook?.[1] ?? "Xx." },
          ...(more.search ? { search: { en: four(more.search[0], "x"), vi: four(more.search[1], "y") } } : {}),
        }),
      );
    };
    const some = [
      card("dunes", "How dunes march", "Đụn cát đi bộ"),
      card("onions", "Onions and tears", "Cắt hành thì khóc"),
      card("cameras", "How cameras catch light", "Máy ảnh bắt ánh sáng"),
      card("cheetahs", "Running fast", "Chạy nhanh", { search: ["cat", "mèo"] }),
      card("planets", "Why planets are round", "Hành tinh tròn"),
      card("jets", "Jet engines", "Động cơ phản lực", { search: ["plane", "máy bay"] }),
      card("bears", "How bears sleep all winter", "Gấu ngủ suốt mùa đông"),
      card("tickles", "Tickling", "Vì sao cù lại buồn cười?", { hook: ["Xx.", "Con người ai cũng cười."] }),
      card("mammoths", "Woolly giants", "Voi ma mút"),
      card("codes", "Codes", "Mã vạch", { hook: ["Xx.", "Mạng nhện."] }),
      card("balloons", "Up in the air", "Bong bóng bay"),
    ];
    const look = (query: string): string[] => filterDiscoveries(some, { query, category: "all" }).map((each) => each.slug);

    it("puts a whole word before the beginning of a longer one, wherever it stands", () => {
      expect(look("plane")).toEqual(["jets", "planets"]);
      expect(look("cat").indexOf("cheetahs")).toBeLessThan(look("cat").indexOf("cameras"));
    });

    it("puts a word as it was typed before one with other accents", () => {
      expect(look("cat")).toEqual(["cheetahs", "dunes", "onions", "cameras"]);
      expect(look("cát")).toEqual(["dunes"]);
    });

    it("takes one or two letters for a whole word, and for a beginning only when there is none", () => {
      expect(look("ma")).toEqual(["mammoths", "codes"]);
      expect(look("gi")).toEqual(["mammoths"]);
    });

    it.each(["why do we sleep", "do you sleep", "how does my cat sleep"])("leaves out the small words of %s", (query) => {
      expect(look(query)).toEqual(query.includes("cat") ? [] : look("sleep"));
    });

    it.each(["vì sao ta ngủ", "tại sao mình ngủ", "bạn có ngủ không", "vi sao ban ngu"])("leaves out the small words of %s", (query) => {
      expect(look(query)[0]).toBe("bears");
    });

    it("keeps a small word when there is nothing else", () => {
      expect(look("the")).toEqual(["balloons"]);
      expect(look("con")).toEqual(["tickles"]);
    });

    it("shows nothing rather than words that only look alike and stand apart", () => {
      for (const query of ["buồn ngủ", "buon ngu", "buồn ngũ"]) expect(look(query)).toEqual([]);
    });

    it("needs both halves of a doubled word", () => {
      for (const query of ["bong bóng", "bong bong", "bóng bong"]) expect(look(query)).toEqual(["balloons"]);
    });

    it("takes one and many for the same English word", () => {
      expect(look("cats")).toEqual(["cheetahs"]);
      expect(look("camera")).toEqual(["cameras"]);
      expect(look("planet")).toEqual(["planets"]);
    });
  });

  describe("typed without accents", () => {
    const card = (slug: string, vi: string, hook: string, search?: string) =>
      discoveryCard(sampleDiscovery(slug, { title: { en: "Xx", vi }, hook: { en: "Xx.", vi: hook }, ...(search ? { search: { en: ["x1", "x2", "x3", "x4"], vi: [search, "y1", "y2", "y3"] } } : {}) }));
    const some = [
      card("bath", "Cho Sao Thổ đi tắm", "Khi nước đủ rộng."),
      card("microscope", "Kính hiển vi", "Con người nhìn rõ hơn khi có nó."),
      card("wolves", "Sói đi săn", "Cả đàn.", "con chó"),
      card("dogs", "Chó vẫy đuôi", "Vui hay lo?"),
      card("nazca", "Đường Nazca", "Rất dài.", "khỉ"),
      card("fish-rain", "Mưa cá", "Sao cá lại ở trên trời?"),
      card("mammoths", "Voi ma mút lông xoăn", "Kỷ băng hà."),
      card("saucers", "Đám mây như đĩa bay", "Lạ thật."),
      card("sound", "Tiếng nổ siêu thanh", "Ầm!", "máy bay"),
      card("salt-tree", "Loài cây toát ra muối", "Nước ở biển thì mặn."),
      card("springs", "Suối nóng", "Có đất, có lửa, lại có động vật."),
      card("tsunami", "Sóng thần", "Đáy biển rung.", "động đất"),
    ];
    const look = (query: string): string[] => filterDiscoveries(some, { query, category: "all" }).map((each) => each.slug);

    it("finds what the question means, like the one with accents", () => {
      for (const query of ["vì sao trời mưa", "vi sao troi mua"]) expect(look(query)).toEqual(["fish-rain"]);
      for (const query of ["nước biển mặn", "nuoc bien man", "vi sao nuoc bien lai man"]) expect(look(query)).toEqual(["salt-tree"]);
      expect(look("vi sao lai co dong dat")[0]).toBe("tsunami");
    });

    it("needs the two words of a phrase together", () => {
      expect(look("ha long")).toEqual([]);
      expect(look("may bay")).toEqual(["sound", "saucers"]);
    });

    it("puts another word before a small one that looks the same", () => {
      expect(look("cho")).toEqual(["dogs", "wolves", "bath"]);
      expect(look("khi")[0]).toBe("nazca");
    });

    it("takes what follows con for a thing", () => {
      expect(look("con cho").slice(0, 2)).toEqual(["wolves", "dogs"]);
      expect(look("con khi")[0]).toBe("nazca");
    });

    it("finds an animal with and without its con", () => {
      expect(look("con chó")).toEqual(["wolves", "dogs"]);
      expect(look("con người")).toEqual(["microscope"]);
    });

    it("knows the older spelling of a word", () => {
      const genes = discoveryCard(sampleDiscovery("genes", { title: { en: "Xx", vi: "DNA là gì?" } }));
      const cars = discoveryCard(sampleDiscovery("cars", { title: { en: "Xx", vi: "Ô tô chạy ra sao?" } }));
      const find = (query: string) => filterDiscoveries([genes, cars], { query, category: "all" }).map((each) => each.slug);
      expect(find("ADN")).toEqual(["genes"]);
      expect(find("xe hơi")).toEqual(["cars"]);
    });

    it("knows words that the cards do not have", () => {
      const stars = discoveryCard(sampleDiscovery("stars", { title: { en: "The color of a tire", vi: "Kính thiên văn trên tàu vũ trụ" } }));
      const cars = discoveryCard(sampleDiscovery("cars", { title: { en: "Xx", vi: "Ô tô chạy ra sao?" } }));
      const find = (query: string) => filterDiscoveries([stars, cars], { query, category: "all" }).map((each) => each.slug);
      for (const query of ["kính viễn vọng", "kinh vien vong", "Phi thuyền", "colour", "tyres"]) expect(find(query)).toEqual(["stars"]);
      expect(find("xe hoi")).toEqual(["cars"]);
    });

    it("keeps small words small when they have their accents", () => {
      expect(look("chó")).toEqual(["dogs", "wolves"]);
      expect(look("cho sao thổ")).toEqual(["bath"]);
    });

    it("does not take the English has for ha", () => {
      const giraffe = discoveryCard(sampleDiscovery("giraffe", { title: { en: "It has a long neck", vi: "Cổ dài" } }));
      expect(filterDiscoveries([giraffe], { query: "ha long", category: "all" })).toEqual([]);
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
