import type { SeoPage } from "./types";

export const SITE = "https://kingsironworks.com";

export const GREATER_BOSTON = [
  "Boston", "Cambridge", "Somerville", "Everett", "Malden", "Medford", "Chelsea", "Revere",
  "Lynn", "Quincy", "Brookline", "Newton", "Peabody", "Salem", "Worcester", "Lowell", "Lawrence",
];

const PROVIDER = {
  "@type": "LocalBusiness",
  "@id": SITE,
  name: "King Iron Works",
  url: SITE,
  telephone: "+1-617-404-2589",
  email: "info@kingsironworks.com",
  image: `${SITE}/images/og-default.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "69 Norman St, Unit 20",
    addressLocality: "Everett",
    addressRegion: "MA",
    postalCode: "02149",
    addressCountry: "US",
  },
};

const HUB_NAMES = { "fire-escape": "Fire Escapes", "building-restoration": "Ironwork Restoration" } as const;

export function breadcrumbs(page: SeoPage) {
  const list = [{ name: "Home", path: "/" }, { name: HUB_NAMES[page.hub], path: `/${page.hub}` }];
  if (page.kind !== "hub") list.push({ name: page.shortName, path: page.path });
  return list;
}

/** Service + FAQPage + BreadcrumbList for one page, as one @graph. */
export function pageJsonLd(page: SeoPage) {
  const url = `${SITE}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.serviceName,
        serviceType: page.serviceType,
        description: page.description,
        url,
        image: `${SITE}/images/seo/${page.hero.key}-960.webp`,
        provider: PROVIDER,
        areaServed: (page.areaServed ?? GREATER_BOSTON).map((name) => ({ "@type": "City", name })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          // FAQ answers may hold [label](/path) links; schema gets the plain text.
          acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: breadcrumbs(page).map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `${SITE}${c.path === "/" ? "" : c.path}`,
        })),
      },
    ],
  };
}
