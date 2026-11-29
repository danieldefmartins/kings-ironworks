import type { Metadata } from "next";
import { CITY_PAGES } from "./cities";
import { FIRE_ESCAPE_PAGES } from "./fire-escape";
import { withJobNotes } from "./job-notes";
import { SITE } from "./jsonld";
import { RESTORATION_PAGES } from "./restoration";
import type { SeoPage } from "./types";

export const ALL_SEO_PAGES: SeoPage[] = [...FIRE_ESCAPE_PAGES, ...CITY_PAGES, ...RESTORATION_PAGES].map((p) => withJobNotes(p));

export function getSeoPage(path: string): SeoPage | undefined {
  return ALL_SEO_PAGES.find((p) => p.path === path);
}

/** Slugs under a hub, for generateStaticParams. */
export function hubSlugs(hub: SeoPage["hub"]) {
  return ALL_SEO_PAGES.filter((p) => p.hub === hub && p.kind !== "hub").map((p) => ({ slug: p.path.split("/")[2] }));
}

/** The in-section navigation shown at the foot of each page. */
export function siblings(page: SeoPage) {
  return ALL_SEO_PAGES.filter((p) => p.hub === page.hub).map((p) => ({
    href: p.path,
    label: p.kind === "city" ? `${p.shortName}` : p.kind === "hub" ? "Overview" : p.shortName,
  }));
}

export function seoMetadata(page: SeoPage): Metadata {
  const url = `${SITE}${page.path}`;
  const image = { url: `/images/seo/${page.hero.key}-960.webp`, alt: page.hero.alt };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: `${page.title} | King Iron Works`, description: page.description, url, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image.url] },
  };
}
