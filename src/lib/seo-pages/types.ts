import type { SeoImageKey } from "./image-sizes";

/** A photo of King Iron Works' own work. Alt text says only what the photo shows. */
export type SeoImage = { key: SeoImageKey; alt: string; caption?: string };

/**
 * Body text supports one inline markup: [label](/path) for links.
 * Keep every sentence honest: business facts only from the site, the shop records or the owner.
 */
export type Section =
  | { kind: "prose"; id?: string; h2: string; body: string[]; aside?: SeoImage }
  | { kind: "cards"; id?: string; h2: string; intro?: string; items: { title: string; text: string; href?: string }[] }
  | { kind: "steps"; id?: string; h2: string; intro?: string; steps: { title: string; text: string }[] }
  | { kind: "checklist"; id?: string; h2: string; intro?: string; groups: { title: string; items: string[] }[] }
  | { kind: "cases"; id?: string; h2: string; intro?: string; cases: { place: string; title: string; text: string; status: "Completed" | "Booked" }[] }
  | { kind: "gallery"; id?: string; h2: string; intro?: string; images: SeoImage[] }
  | { kind: "rules"; id?: string; h2: string; intro?: string; rules: { where: string; text: string; source: { label: string; url: string } }[]; note?: string };

export type FormVariant = "fire-escape" | "restoration";

export type SeoPage = {
  /** Path without trailing slash, e.g. "/fire-escape/repair". */
  path: string;
  hub: "fire-escape" | "building-restoration";
  kind: "hub" | "service" | "city";
  /** <title> without the brand (the layout template appends "| King Iron Works"). */
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** Short answer box under the H1: the page's answer in two or three sentences. */
  shortAnswer: string;
  hero: SeoImage;
  /** Schema.org Service name and type. */
  serviceName: string;
  serviceType: string;
  /** Cities for Service.areaServed; defaults to the Greater Boston list. */
  areaServed?: string[];
  sections: Section[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string; text: string }[];
  form: { variant: FormVariant; heading: string; need?: string };
  /** Label used in breadcrumbs and in links to this page. */
  shortName: string;
};
