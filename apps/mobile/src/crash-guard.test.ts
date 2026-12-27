import { beforeEach, describe, expect, it, vi } from "vitest";

const reportProblem = vi.hoisted(() => vi.fn());
vi.mock("./crash-report-phone.ts", () => ({ reportProblem }));

const phone = vi.fn();
let handler: (error: unknown, isFatal?: boolean) => void;

async function load(dev = false) {
  vi.resetModules();
  vi.stubGlobal("__DEV__", dev);
  return import("./crash-guard.ts");
}

beforeEach(() => {
  vi.clearAllMocks();
  handler = phone;
  vi.stubGlobal("ErrorUtils", { getGlobalHandler: () => handler, setGlobalHandler: (next: typeof handler) => (handler = next) });
});

describe("an error nothing expected", () => {
  const error = new TypeError("undefined is not a function");

  it("goes to the phone before the app is on the screen, so a broken update is taken back", async () => {
    await load();
    handler(error, true);
    expect(phone).toHaveBeenCalledWith(error, true);
  });

  it("shows our page once the app is on the screen, is reported, and leaves the phone out", async () => {
    const { guardWith } = await load();
    const show = vi.fn();
    guardWith(show);
    handler(error, true);
    expect(show).toHaveBeenCalledWith(error);
    expect(reportProblem).toHaveBeenCalledWith(error, true);
    expect(phone).not.toHaveBeenCalled();
  });

  it("leaves the app as it is when it is a small one", async () => {
    const { guardWith } = await load();
    const show = vi.fn();
    guardWith(show);
    handler(error, false);
    expect(show).not.toHaveBeenCalled();
    expect(reportProblem).toHaveBeenCalledWith(error, false);
    expect(phone).toHaveBeenCalledWith(error, false);
  });

  it("goes to the phone again when our page is gone", async () => {
    const { guardWith } = await load();
    const show = vi.fn();
    guardWith(show)();
    handler(error, true);
    expect(show).not.toHaveBeenCalled();
    expect(phone).toHaveBeenCalledWith(error, true);
  });

  it("is left to the dev server there", async () => {
    await load(true);
    expect(handler).toBe(phone);
  });
});
