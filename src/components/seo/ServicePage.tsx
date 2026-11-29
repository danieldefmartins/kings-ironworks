import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { PhoneLink } from "@/components/PhoneLink";
import { SEO_IMAGE_SIZES } from "@/lib/seo-pages/image-sizes";
import type { Section, SeoImage, SeoPage } from "@/lib/seo-pages/types";
import { breadcrumbs, pageJsonLd } from "@/lib/seo-pages/jsonld";
import QuickQuoteForm from "./QuickQuoteForm";
import { MAIN_PHONE, photoTextHref } from "./quick-quote";

const TEL = MAIN_PHONE.e164.slice(1);

/** Renders [label](/path) links inside page copy. */
export function rich(text: string): ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((p, i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(p);
    if (!m) return <Fragment key={i}>{p}</Fragment>;
    const [, label, href] = m;
    return href.startsWith("/") ? (
      <Link key={i} href={href} className="font-medium text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">{label}</Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noopener" className="font-medium underline decoration-accent decoration-2 underline-offset-4">{label}</a>
    );
  });
}

export function Photo({ img, sizes, eager = false, className = "" }: { img: SeoImage; sizes: string; eager?: boolean; className?: string }) {
  const [w1, h1, w2] = SEO_IMAGE_SIZES[img.key];
  return (
    // Pre-sized 480/960 WebP files with fixed width/height, so next/image's optimizer isn't needed.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/seo/${img.key}-480.webp`}
      srcSet={`/images/seo/${img.key}-480.webp ${w1}w, /images/seo/${img.key}-960.webp ${w2}w`}
      sizes={sizes}
      width={w1}
      height={h1}
      alt={img.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding={eager ? "sync" : "async"}
      className={`h-auto w-full object-cover ${className}`}
    />
  );
}

function SectionView({ s, i }: { s: Section; i: number }) {
  const tone = i % 2 === 0 ? "bg-background" : "bg-card";
  const head = (h2: string, intro?: string) => (
    <div className="mb-8 max-w-3xl">
      <h2 className="text-3xl md:text-4xl mb-3">{h2}</h2>
      {intro && <p className="text-lg text-muted-foreground leading-relaxed">{rich(intro)}</p>}
    </div>
  );
  return (
    <section id={s.id} className={`${tone} py-14 md:py-20 border-t border-border`}>
      <div className="container">
        {s.kind === "prose" && (
          <div className={s.aside ? "grid gap-10 lg:grid-cols-[1fr_360px] items-start" : ""}>
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl mb-5">{s.h2}</h2>
              <div className="space-y-4 text-lg leading-relaxed text-foreground/85">
                {s.body.map((p, k) => <p key={k}>{rich(p)}</p>)}
              </div>
            </div>
            {s.aside && (
              <figure className="border border-border bg-card">
                <Photo img={s.aside} sizes="(min-width: 1024px) 360px, 100vw" />
                {s.aside.caption && <figcaption className="p-3 text-sm text-muted-foreground">{s.aside.caption}</figcaption>}
              </figure>
            )}
          </div>
        )}

        {s.kind === "cards" && (
          <>
            {head(s.h2, s.intro)}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.items.map((c) => {
                const inner = (
                  <>
                    <h3 className="text-xl mb-2">{c.title}{c.href && <span aria-hidden className="text-accent"> →</span>}</h3>
                    <p className="text-muted-foreground leading-relaxed">{rich(c.text)}</p>
                  </>
                );
                return c.href ? (
                  <Link key={c.title} href={c.href} className="block border-2 border-border bg-background p-6 transition-colors hover:border-accent">{inner}</Link>
                ) : (
                  <div key={c.title} className="border border-border bg-background p-6">{inner}</div>
                );
              })}
            </div>
          </>
        )}

        {s.kind === "steps" && (
          <>
            {head(s.h2, s.intro)}
            <ol className="grid gap-4 md:grid-cols-2">
              {s.steps.map((st, k) => (
                <li key={st.title} className="flex gap-4 border border-border bg-background p-5">
                  <span className="font-display text-3xl font-bold leading-none text-accent">{String(k + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-lg mb-1">{st.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{rich(st.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}

        {s.kind === "checklist" && (
          <>
            {head(s.h2, s.intro)}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {s.groups.map((g) => (
                <div key={g.title} className="border border-border bg-background p-5">
                  <h3 className="text-lg mb-3">{g.title}</h3>
                  <ul className="space-y-2">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2 leading-relaxed">
                        <span aria-hidden className="mt-2 h-2 w-2 flex-none bg-accent" />
                        <span>{rich(it)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}

        {s.kind === "cases" && (
          <>
            {head(s.h2, s.intro)}
            <div className="grid gap-4 md:grid-cols-2">
              {s.cases.map((c) => (
                <article key={c.title} className="border-l-4 border-accent bg-background p-5 shadow-sm">
                  <p className="text-sm font-display font-bold uppercase tracking-wide text-muted-foreground">
                    {c.place} · {c.status}
                  </p>
                  <h3 className="text-xl my-2">{c.title}</h3>
                  <p className="leading-relaxed text-foreground/85">{c.text}</p>
                </article>
              ))}
            </div>
          </>
        )}

        {s.kind === "gallery" && (
          <>
            {head(s.h2, s.intro)}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {s.images.map((img) => (
                <figure key={img.key} className="bg-card">
                  <Photo img={img} sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw" className="aspect-[3/4]" />
                  {img.caption && <figcaption className="pt-2 text-sm text-muted-foreground">{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </>
        )}

        {s.kind === "rules" && (
          <>
            {head(s.h2, s.intro)}
            <div className="space-y-4">
              {s.rules.map((r) => (
                <div key={r.where + r.source.url} className="grid gap-2 border border-border bg-background p-5 md:grid-cols-[200px_1fr]">
                  <p className="font-display font-bold">{r.where}</p>
                  <div>
                    <p className="leading-relaxed">{rich(r.text)}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Source: <a href={r.source.url} target="_blank" rel="noopener" className="underline">{r.source.label}</a>
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {s.note && <p className="mt-6 max-w-3xl text-sm text-muted-foreground leading-relaxed">{rich(s.note)}</p>}
          </>
        )}
      </div>
    </section>
  );
}

export default function ServicePage({ page, siblings }: { page: SeoPage; siblings: { href: string; label: string }[] }) {
  const crumbs = breadcrumbs(page);
  const textHref = photoTextHref(page.form.variant, "", "");
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd(page)) }} />

      <section className="bg-sidebar text-sidebar-foreground">
        <div className="container pt-24 pb-10 md:pb-16 lg:pt-36">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-sidebar-foreground/70">
            <ol className="flex flex-wrap gap-x-2">
              {crumbs.map((c, k) => (
                <li key={c.path} className="flex gap-2">
                  {k > 0 && <span aria-hidden>/</span>}
                  {k < crumbs.length - 1 ? <Link href={c.path} className="hover:text-accent underline-offset-4 hover:underline">{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <p className="mb-3 font-display text-sm font-bold uppercase tracking-[0.12em] text-accent">{page.eyebrow}</p>
              <h1 className="mb-5 text-4xl md:text-6xl">{page.h1}</h1>
              <p className="mb-6 max-w-2xl text-lg leading-relaxed text-sidebar-foreground/85">{page.intro}</p>
              <div className="mb-7 max-w-2xl border-l-4 border-accent bg-white/5 p-4">
                <p className="text-base leading-relaxed"><strong className="text-accent">Short answer: </strong>{page.shortAnswer}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <PhoneLink tel={TEL} className="inline-flex min-h-12 items-center justify-center bg-accent px-6 font-display font-bold uppercase tracking-wide text-sidebar hover:opacity-90">
                  Call {MAIN_PHONE.display}
                </PhoneLink>
                <a href="#quote" className="inline-flex min-h-12 items-center justify-center border-2 border-sidebar-foreground/40 px-6 font-display font-bold uppercase tracking-wide hover:border-accent">
                  {page.form.heading}
                </a>
                <a href={textHref} className="inline-flex min-h-12 items-center justify-center px-2 font-display font-bold uppercase tracking-wide underline decoration-accent underline-offset-4">
                  Text photos
                </a>
              </div>
            </div>
            <figure className="hidden lg:block border border-sidebar-border">
              {/* Desktop-only photo; lazy so phones (where it is hidden) never download it. */}
              <Photo img={page.hero} sizes="380px" className="aspect-[3/4]" />
              {page.hero.caption && <figcaption className="p-3 text-sm text-sidebar-foreground/70">{page.hero.caption}</figcaption>}
            </figure>
          </div>
        </div>
      </section>

      {page.sections.map((s, i) => <SectionView key={s.h2} s={s} i={i} />)}

      <section id="quote" className="scroll-mt-24 bg-sidebar py-14 text-sidebar-foreground md:py-20">
        <div className="container grid gap-10 lg:grid-cols-[1fr_420px] items-start">
          <div className="text-foreground">
            <h2 className="mb-2 text-3xl text-sidebar-foreground md:text-4xl">{page.form.heading}</h2>
            <p className="mb-6 max-w-xl text-sidebar-foreground/80">
              A short form. We call or text back during business hours, Monday to Friday, 7 AM to 5 PM.
            </p>
            <QuickQuoteForm variant={page.form.variant} pagePath={page.path} pageLabel={page.shortName}
              need={page.form.need} submitLabel={page.form.heading} />
          </div>
          <aside className="space-y-6 lg:pt-20">
            <div className="border border-sidebar-border p-6">
              <h3 className="mb-2 text-xl">Faster with photos</h3>
              <p className="mb-4 text-sidebar-foreground/80 leading-relaxed">
                {page.form.variant === "fire-escape"
                  ? "Text a photo of the whole fire escape from the ground, close-ups of rust or damage, and a photo of any notice or inspection report. Add the address."
                  : "Text a photo of the whole piece, close-ups of the worst rust or breaks, and a tape measure along its length if you can. Add the address."}
              </p>
              <a href={textHref} className="inline-flex min-h-12 w-full items-center justify-center bg-accent px-4 font-display font-bold uppercase tracking-wide text-sidebar">
                Text photos to {MAIN_PHONE.display}
              </a>
              <p className="mt-3 text-sm text-sidebar-foreground/70">
                Or email them to <a className="underline" href="mailto:info@kingsironworks.com">info@kingsironworks.com</a>.
              </p>
            </div>
            <div className="border border-sidebar-border p-6">
              <h3 className="mb-2 text-xl">Rather talk it through?</h3>
              <PhoneLink tel={TEL} className="font-display text-3xl font-bold text-accent">{MAIN_PHONE.display}</PhoneLink>
              <p className="mt-2 text-sidebar-foreground/70">Shop and office: 69 Norman St, Unit 20, Everett, MA 02149.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-background py-14 md:py-20 border-t border-border">
        <div className="container max-w-4xl">
          <h2 className="mb-6 text-3xl md:text-4xl">Questions we get asked</h2>
          <div className="divide-y divide-border border-y border-border">
            {page.faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg font-bold">
                  <h3 className="text-lg">{f.q}</h3>
                  <span aria-hidden className="text-2xl leading-none text-accent group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-foreground/85">{rich(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-14 md:py-20 border-t border-border">
        <div className="container">
          <h2 className="mb-6 text-3xl md:text-4xl">Related</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.related.map((r) => (
              <Link key={r.href} href={r.href} className="block border-2 border-border bg-background p-5 transition-colors hover:border-accent">
                <h3 className="mb-1 text-lg">{r.label} <span aria-hidden className="text-accent">→</span></h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
              </Link>
            ))}
          </div>
          {siblings.length > 0 && (
            <nav aria-label="More pages in this section" className="mt-10">
              <p className="mb-3 font-display text-sm font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {page.hub === "fire-escape" ? "Fire escape services" : "Restoration services"}
              </p>
              <ul className="flex flex-wrap gap-2">
                {siblings.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} aria-current={s.href === page.path ? "page" : undefined}
                      className="inline-flex min-h-11 items-center border border-border bg-background px-4 text-sm hover:border-accent aria-[current=page]:border-accent aria-[current=page]:font-bold">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
