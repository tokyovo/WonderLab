import { EMPTY_PASSPORT, recordVisit } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { readPassport, writePassport } from "./passport.ts";

describe("passport storage", () => {
  it("round-trips through localStorage", () => {
    const passport = recordVisit(
      recordVisit(EMPTY_PASSPORT, "why-the-sky-is-blue", "adult"),
      "roman-concrete",
      "explorer",
    );
    writePassport(passport);
    expect(readPassport()).toEqual(passport);
  });

  it("starts empty when storage is missing or not a passport", () => {
    expect(readPassport()).toEqual(EMPTY_PASSPORT);
    localStorage.setItem("wonderlab.passport", "{not json");
    expect(readPassport()).toEqual(EMPTY_PASSPORT);
  });
});
