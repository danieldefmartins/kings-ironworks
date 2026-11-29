# HANDOFF: seo-fire-restoration

Fire escape + restoration SEO (owner request 11/28). **Not deployed.** Publishing is the owner's call after the preview.
Full page list, owner questions and Lighthouse numbers: `~/laptop-briefs/kiw-seo/PAGES.md`. Sources: `~/laptop-briefs/kiw-seo/RESEARCH.md` (+ RESEARCH-MARKET.md).

## What was built
- `src/lib/seo-pages/`: page data (fire-escape.ts, restoration.ts, cities.ts), official sources (rules.ts), JSON-LD (jsonld.ts), image registry.
- `src/components/seo/ServicePage.tsx`: one server-rendered template (hero + short answer, sections, quote form, FAQ, related, in-section nav).
- `src/components/seo/QuickQuoteForm.tsx` + `quick-quote.ts`: short form → `/api/contact` → 360 form `kiw-website-quote`. Source page goes in the details, and 360 also records the landing page. Same SMS notice text as every KIW form. "Photos first" option = prefilled text to (617) 404-2589.
- Routes: `/fire-escape`, `/fire-escape/[slug]` (4 services + 5 cities), `/building-restoration`, `/building-restoration/[slug]` (4 services). Static, `dynamicParams = false`.
- Photos: `public/images/seo/*-{480,960}.webp`, KIW's own portfolio photos. Made with sharp from public/images/portfolio-organized (480 and 960 wide, WebP q62).
- To add a page: add an entry to the data file. Tests check title/description length, FAQs, broken internal links, image files, and that the only phone is (617) 404-2589.

## How to test
```
pnpm install && pnpm build && pnpm start
npx vitest run src/components/seo src/lib/seo-pages     # 35 tests
```
Repo-wide: `vitest run src` = 1685 pass; 11 fail in the shop laser tests (`src/lib/shop/laser/client.test.ts`, `LaserControl.test.tsx`), which fail the same way on origin/main. `pnpm lint` has 12 pre-existing errors in shop files; new files lint clean.

## After deploy
`node scripts/indexnow-fire-restoration.mjs --dry`, then without `--dry`. Resubmit the sitemap in Search Console.

## Left / decisions
See "Owner decisions" in PAGES.md (case notes by town, lead-safe license, fire escape licence number, in-house finishes, creationfireescapes.com using KIW's address).
