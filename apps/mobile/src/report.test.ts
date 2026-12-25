import { LOCALES } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { reportMailUrl } from "./report.ts";

// Reads the link the way a mail app does: "+" is a plus sign, not a space.
function readMail(url: string) {
  const [, to, query] = /^mailto:([^?]*)\?(.*)$/.exec(url) ?? [];
  const fields = Object.fromEntries((query ?? "").split("&").map((pair) => pair.split("=").map(decodeURIComponent)));
  return { to, ...fields } as { to: string; subject: string; body: string };
}

describe("the mail that reports a mistake", () => {
  it("is addressed, titled and names the version and the language", () => {
    const en = readMail(reportMailUrl("wonder+facts@example.com", "en", "1.1.0"));
    expect(en.to).toBe("wonder+facts@example.com");
    expect(en.subject).toBe("WonderLab: a mistake to fix");
    expect(en.body).toMatch(/App version: 1\.1\.0\r\nLanguage: English$/);

    const vi = readMail(reportMailUrl("facts@example.com", "vi", "1.1.0"));
    expect(vi.subject).toBe("WonderLab: báo lỗi nội dung");
    expect(vi.body).toMatch(/Phiên bản ứng dụng: 1\.1\.0\r\nNgôn ngữ: Tiếng Việt$/);
  });

  it.each(LOCALES)("has only a subject and a body in %s, with nothing left to fill in", (locale) => {
    const mail = readMail(reportMailUrl("facts@example.com", locale, "1.1.0"));
    expect(Object.keys(mail).sort()).toEqual(["body", "subject", "to"]);
    expect(mail.subject + mail.body).not.toMatch(/[{}]/);
  });
});
