import { describe, expect, it } from "vitest";
import { parseReportEmail } from "./config.ts";

describe("the address for reporting a mistake", () => {
  it("accepts a plain address and trims it", () => {
    expect(parseReportEmail("facts@example.com")).toBe("facts@example.com");
    expect(parseReportEmail("  wonder.lab+facts@mail.example.co.uk\n")).toBe("wonder.lab+facts@mail.example.co.uk");
  });

  it("is null when the build sets none", () => {
    expect(parseReportEmail(undefined)).toBeNull();
    expect(parseReportEmail("  ")).toBeNull();
  });

  it.each([
    "facts",
    "facts@example",
    "@example.com",
    "facts@.com",
    "a@example.com, b@example.com",
    "mailto:facts@example.com",
    "Facts <facts@example.com>",
    "facts@example.com?bcc=other@example.com",
    "facts%0A@example.com",
  ])("is null for %s", (raw) => {
    expect(parseReportEmail(raw)).toBeNull();
  });
});
