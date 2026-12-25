import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { describe, expect, it } from "vitest";
import { PRIVACY_HTML } from "../src/privacy-page.ts";

describe("static privacy page", () => {
  it("matches the Worker copy (run pnpm privacy:sync after editing privacy-page.ts)", () => {
    const staticCopy = readFileSync(
      new URL("../../web/public/privacy.html", import.meta.url),
      "utf8",
    );
    expect(staticCopy).toBe(PRIVACY_HTML);
  });
});
