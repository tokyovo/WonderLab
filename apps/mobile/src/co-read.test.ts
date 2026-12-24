import { DEPTH_LEVELS, LOCALES, TOPICS, getTopicBySlug, type Topic } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { coReadContent, otherLocale, readerNarrationScript, resolveCoReadLocales } from "./co-read.ts";
import { UI } from "./copy.ts";

function cats(): Topic {
  const topic = getTopicBySlug("why-do-cats-purr");
  if (!topic) throw new Error("cats topic missing");
  return topic;
}

describe("resolveCoReadLocales", () => {
  it("defaults like the web: child reads the UI language, grown-up the other", () => {
    expect(resolveCoReadLocales({ child: null, adult: null }, "en")).toEqual({ child: "en", adult: "vi" });
    expect(resolveCoReadLocales({ child: null, adult: null }, "vi")).toEqual({ child: "vi", adult: "en" });
  });

  it("keeps a picked side whatever the UI language is", () => {
    expect(resolveCoReadLocales({ child: "en", adult: null }, "vi")).toEqual({ child: "en", adult: "en" });
    expect(resolveCoReadLocales({ child: null, adult: "vi" }, "vi")).toEqual({ child: "vi", adult: "vi" });
    expect(resolveCoReadLocales({ child: "vi", adult: "en" }, "en")).toEqual({ child: "vi", adult: "en" });
  });

  it("flips locales", () => {
    expect(otherLocale("en")).toBe("vi");
    expect(otherLocale("vi")).toBe("en");
  });
});

describe("coReadContent", () => {
  it("pairs the child's Kids copy with the grown-up's Adult copy and prompts", () => {
    const topic = cats();
    const content = coReadContent(topic, { child: "vi", adult: "en" });
    expect(content.child).toEqual({
      locale: "vi",
      title: topic.content.vi.kids.title,
      paragraphs: topic.content.vi.kids.body.split("\n\n"),
    });
    expect(content.child.title).toBe("Tại sao mèo gừ gừ?");
    expect(content.adult).toEqual({
      locale: "en",
      title: topic.content.en.adult.title,
      paragraphs: topic.content.en.adult.body.split("\n\n"),
    });
    expect(content.prompts).toEqual(topic.coReadPrompts.en);
  });

  it("switches prompts with the grown-up's language", () => {
    const topic = cats();
    expect(coReadContent(topic, { child: "en", adult: "vi" }).prompts).toEqual(topic.coReadPrompts.vi);
    expect(topic.coReadPrompts.vi[0]).not.toBe(topic.coReadPrompts.en[0]);
  });

  it("has a child side, a grown-up side and prompts for every topic and pairing", () => {
    for (const topic of TOPICS) {
      for (const child of LOCALES) {
        for (const adult of LOCALES) {
          const content = coReadContent(topic, { child, adult });
          expect(content.child.paragraphs.length).toBeGreaterThan(0);
          expect(content.adult.paragraphs.length).toBeGreaterThan(0);
          expect(content.prompts.length).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });
});

describe("readerNarrationScript", () => {
  it("reads the Kids body in the child's language in co-read", () => {
    const topic = cats();
    const script = readerNarrationScript(topic, { coRead: true, childLocale: "vi" });
    expect(script.locale).toBe("vi");
    expect(script.paragraphs).toEqual(topic.content.vi.kids.body.split("\n\n"));
  });

  it("reads the reader's level in the UI language otherwise", () => {
    const topic = cats();
    for (const level of DEPTH_LEVELS) {
      const script = readerNarrationScript(topic, { coRead: false, locale: "en", level, readingMode: "en" });
      expect(script.locale).toBe("en");
      expect(script.paragraphs).toEqual(topic.content.en[level].body.split("\n\n"));
    }
  });

  it("changes the script key, which stops narration, when the child language or mode changes", () => {
    const topic = cats();
    const enChild = readerNarrationScript(topic, { coRead: true, childLocale: "en" }).key;
    const viChild = readerNarrationScript(topic, { coRead: true, childLocale: "vi" }).key;
    const solo = readerNarrationScript(topic, { coRead: false, locale: "en", level: "kids", readingMode: "en" }).key;
    expect(new Set([enChild, viChild, solo]).size).toBe(3);
  });
});

describe("co-read copy", () => {
  it("matches the web labels in both languages", () => {
    expect(UI.en).toMatchObject({
      coread: "Co-read mode",
      childRead: "Child reads",
      adultRead: "Grown-up reads",
      prompts: "Talk together",
    });
    expect(UI.vi).toMatchObject({
      coread: "Đọc cùng",
      childRead: "Trẻ đọc",
      adultRead: "Người lớn đọc",
      prompts: "Cùng trò chuyện",
    });
  });

  it("has every interface string in both languages", () => {
    expect(Object.keys(UI.vi).sort()).toEqual(Object.keys(UI.en).sort());
    for (const locale of LOCALES) {
      for (const value of Object.values(UI[locale])) expect(value.trim()).not.toBe("");
    }
  });
});
