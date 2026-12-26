import { describe, expect, it } from "vitest";
import { TOPICS } from "@wonderlab/shared";
import { noDiscoveries } from "./discoveries.ts";
import { handleRequest } from "./handler.ts";
import { PRIVACY_HTML } from "./privacy-page.ts";
import { memoryStore } from "./store.ts";

const store = memoryStore(TOPICS);

function request(path: string, method = "GET"): Promise<Response> {
  return handleRequest(new Request(`http://wonderlab.test${path}`, { method }), store, noDiscoveries);
}

describe("/privacy", () => {
  it("serves the bilingual policy as HTML", async () => {
    const response = await request("/privacy");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
    const body = await response.text();
    expect(body).toBe(PRIVACY_HTML);
    expect(body).toMatch(/<section class="policy" id="en" lang="en"/);
    expect(body).toMatch(/<section class="policy" id="vi" lang="vi"/);
    expect(body).toContain("Privacy Policy");
    expect(body).toContain("Chính sách quyền riêng tư");
    expect(body).toContain("mr.nhatvo@gmail.com");
    expect(body).toContain("Tokyovo");
    expect(body).toContain("26 December 2026");
    expect(body).toContain('href="/"');
  });

  it("says in both languages that opening a Discovery asks our server for it", () => {
    expect(PRIVACY_HTML).toContain("the request shows our server which Discovery it is");
    expect(PRIVACY_HTML).toContain("máy chủ của chúng tôi biết đó là bài nào");
  });

  it("says in both languages that looking through the list asks our server for small photos", () => {
    expect(PRIVACY_HTML).toContain("these requests show our server which cards came on the screen");
    expect(PRIVACY_HTML).toContain("máy chủ của chúng tôi biết những thẻ nào đã hiện ra");
  });

  it("loads nothing from outside the page", () => {
    expect(PRIVACY_HTML).not.toMatch(/<script|<link|@import|src="http/i);
  });

  it("answers HEAD with the GET headers and no body", async () => {
    const response = await request("/privacy", "HEAD");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
    expect(await response.text()).toBe("");
  });

  it("accepts a trailing slash", async () => {
    const response = await request("/privacy/");
    expect(response.status).toBe(200);
    expect(await response.text()).toBe(PRIVACY_HTML);
  });

  it("rejects other methods", async () => {
    const response = await request("/privacy", "POST");
    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("GET, HEAD");
  });

  it("keeps API routes GET-only", async () => {
    const response = await request("/api/health", "HEAD");
    expect(response.status).toBe(405);
  });
});
