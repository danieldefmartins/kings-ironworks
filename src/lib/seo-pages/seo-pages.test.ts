// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ALL_SEO_PAGES, getSeoPage } from "./index";
import { SEO_IMAGE_SIZES } from "./image-sizes";
import { pageJsonLd } from "./jsonld";

const root = path.resolve(__dirname, "../../..");
const json = JSON.stringify(ALL_SEO_PAGES);

/** An internal link is valid if it is one of these pages or an existing app route. */
function routeExists(href: string) {
  const clean = href.split("#")[0];
  if (getSeoPage(clean)) return true;
  return existsSync(path.join(root, "src/app", clean, "page.tsx"))
    || (clean.startsWith("/blog/") && readFileSync(path.join(root, "src/lib/blog-data.ts"), "utf8").includes(`"${clean.slice(6)}"`))
    || (clean.startsWith("/blog/") && readFileSync(path.join(root, "src/lib/blog-data-1126.ts"), "utf8").includes(`"${clean.slice(6)}"`))
    || (clean.startsWith("/portfolio/") && readFileSync(path.join(root, "src/lib/portfolio-data.ts"), "utf8").includes(`"${clean.slice(11)}"`));
}

describe("fire escape and restoration pages", () => {
  it("have unique paths and titles", () => {
    expect(new Set(ALL_SEO_PAGES.map((p) => p.path)).size).toBe(ALL_SEO_PAGES.length);
    expect(new Set(ALL_SEO_PAGES.map((p) => p.title)).size).toBe(ALL_SEO_PAGES.length);
  });

  it.each(ALL_SEO_PAGES.map((p) => [p.path, p] as const))("%s has search-sized metadata and real FAQs", (_, p) => {
    expect(p.title.length).toBeLessThanOrEqual(60);
    expect(p.description.length).toBeGreaterThanOrEqual(110);
    expect(p.description.length).toBeLessThanOrEqual(160);
    expect(p.faqs.length).toBeGreaterThanOrEqual(3);
    expect(p.related.length).toBeGreaterThanOrEqual(3);
  });

  it("link only to pages that exist", () => {
    const hrefs = new Set<string>();
    for (const m of json.matchAll(/\]\((\/[^)]*)\)/g)) hrefs.add(m[1]);
    for (const m of json.matchAll(/"href":"(\/[^"]*)"/g)) hrefs.add(m[1]);
    const broken = [...hrefs].filter((h) => !routeExists(h));
    expect(broken).toEqual([]);
  });

  it("use only our own processed photos, each with alt text", () => {
    const keys = [...json.matchAll(/"key":"([^"]+)"/g)].map((m) => m[1]);
    for (const k of keys) {
      expect(SEO_IMAGE_SIZES).toHaveProperty(k);
      expect(existsSync(path.join(root, "public/images/seo", `${k}-480.webp`))).toBe(true);
      expect(existsSync(path.join(root, "public/images/seo", `${k}-960.webp`))).toBe(true);
    }
    for (const m of json.matchAll(/"key":"[^"]+","alt":"([^"]*)"/g)) expect(m[1].length).toBeGreaterThan(15);
  });

  it("show only the main phone number", () => {
    const phones = [...json.matchAll(/\(?\d{3}\)?[ .-]\d{3}-\d{4}/g)].map((m) => m[0]);
    expect(new Set(phones)).toEqual(new Set(["(617) 404-2589"]));
  });

  it("emit Service, FAQPage and BreadcrumbList structured data", () => {
    for (const p of ALL_SEO_PAGES) {
      const types = pageJsonLd(p)["@graph"].map((g) => g["@type"]);
      expect(types).toEqual(["Service", "FAQPage", "BreadcrumbList"]);
    }
  });
});
