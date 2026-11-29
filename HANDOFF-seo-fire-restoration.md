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
npx vitest run src/components/seo src/lib/seo-pages     # 40 tests
```
Repo-wide: `vitest run src` = 1685 pass; 11 fail in the shop laser tests (`src/lib/shop/laser/client.test.ts`, `LaserControl.test.tsx`), which fail the same way on origin/main. `pnpm lint` has 12 pre-existing errors in shop files; new files lint clean.

## After deploy
`node scripts/indexnow-fire-restoration.mjs --dry`, then without `--dry`. Resubmit the sitemap in Search Console.

## Owner answers applied (11/29)
- **Job notes shown (owner: "Yes, we can mention jobs by town"):** `SHOW_JOB_NOTES = true` in `src/lib/seo-pages/job-notes.ts` (applied in `index.ts`). The job-by-town mentions in prose and FAQs are restored (Boston replica fence and bay window, Westwood, Cambridge railing, Peabody fire escapes): town and scope only, never client names. Set the flag to false to hide the "cases" sections; the prose would then need rewording again.
- **No lead-safe license text** (sections, FAQ, descriptions, source links removed).
- **"King Iron Works is a licensed fire escape installer."** on /fire-escape, /fire-escape/inspection-certification and /fire-escape/boston; Boston's official certifier wording kept.
- **Sandblasting, galvanizing and powder coating** are described as services KIW offers, with nothing about in-house vs outsourced.
- **Name, address, phone, URL consistency:** King Iron Works (not "Kings Ironworks"), 69 Norman St, Unit 20, (617) 404-2589 (/staircases showed (617) 300-3530), non-www canonicals.
- **Site-wide:** veteran-owned and the 10% military discount removed; since 2004; 25+ years. "1,000+" kept.
- `<main>` landmark added to the SEO page template (Lighthouse 13.6 a11y).
- Tests: job notes show, every case place is a town, and the flag can still hide them; job-by-town text present; no lead, license or veteran wording; licensed-installer sentence; Unit 20. `npx vitest run src/lib/seo-pages src/components/seo` = 40 pass. `npx next build` passes. Lighthouse 13.6 (mobile) on the 15 pages: SEO 100, A11y 100, Perf 100, Best Practices 77 (site-wide Google Ads cookies and a localhost 403).

## Left / decisions
- creationfireescapes.com shares the building; no change beyond the name, address and phone consistency above.
