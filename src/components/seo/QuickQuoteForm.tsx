"use client";

import { useId, useState } from "react";
import { SMS_NOTICE_TEXT } from "@/lib/crm360";
import type { FormVariant } from "@/lib/seo-pages/types";
import { DEADLINES, MAIN_PHONE, NEEDS, buildQuickQuotePayload, photoTextHref } from "./quick-quote";

const label = "block font-display font-semibold text-sm uppercase tracking-[0.02em] mb-2 text-foreground";
const input =
  "w-full px-4 py-3 border-2 border-border bg-white text-base text-foreground outline-none transition-colors focus:border-accent placeholder:text-muted-foreground/70";

type Props = { variant: FormVariant; pagePath: string; pageLabel: string; need?: string; submitLabel: string };

/**
 * Short quote form for the fire escape and restoration pages. Sends to the same 360 form as
 * /contact through /api/contact; the source page goes in the details and 360 also records it.
 */
export default function QuickQuoteForm({ variant, pagePath, pageLabel, need = "", submitLabel }: Props) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [f, setF] = useState({
    name: "", preferredContact: "phone" as "phone" | "email", phone: "", email: "",
    address: "", need, deadline: "", details: "", photosByText: false,
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sentPhotoHref, setSentPhotoHref] = useState("");

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const t = e.target as HTMLInputElement;
    setF((p) => ({ ...p, [k]: t.type === "checkbox" ? t.checked : t.value }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildQuickQuotePayload({ variant, pagePath, pageLabel, ...f })),
      });
      const out = (await res.json()) as { success?: boolean };
      if (res.ok && out.success) {
        setSentPhotoHref(photoTextHref(variant, f.name, f.address));
        setStatus("sent");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-2 border-foreground bg-background p-6 md:p-8 text-center">
        <h3 className="text-2xl mb-3">Request received</h3>
        <p className="text-muted-foreground mb-6">
          Thank you. Our office will reach out during business hours (Mon–Fri, 7 AM–5 PM).
        </p>
        <a href={sentPhotoHref} className="inline-flex min-h-12 items-center justify-center bg-accent px-6 font-display font-bold uppercase tracking-wide text-sidebar">
          Text your photos now
        </a>
        <p className="mt-4 text-sm text-muted-foreground">
          Urgent? Call <a className="underline" href={`tel:${MAIN_PHONE.e164}`}>{MAIN_PHONE.display}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border-2 border-foreground bg-background p-5 md:p-8">
      <fieldset disabled={status === "sending"} className="space-y-5">
        <div>
          <label htmlFor={id("name")} className={label}>Name *</label>
          <input id={id("name")} required maxLength={120} autoComplete="name" className={input}
            value={f.name} onChange={set("name")} placeholder="Your name" />
        </div>

        <fieldset>
          <legend className={label}>Best way to reach you</legend>
          <div className="flex gap-6">
            {(["phone", "email"] as const).map((v) => (
              <label key={v} className="flex min-h-11 cursor-pointer items-center gap-2">
                <input type="radio" name={id("pc")} value={v} checked={f.preferredContact === v}
                  onChange={() => setF((p) => ({ ...p, preferredContact: v }))} className="accent-[oklch(0.66_0.12_75)]" />
                {v === "phone" ? "Phone or text" : "Email"}
              </label>
            ))}
          </div>
        </fieldset>

        {f.preferredContact === "phone" ? (
          <div>
            <label htmlFor={id("phone")} className={label}>Phone *</label>
            <input id={id("phone")} type="tel" required maxLength={40} pattern="[+()0-9 .-]{7,40}" autoComplete="tel"
              className={input} value={f.phone} onChange={set("phone")} placeholder="(617) 555-1234" />
          </div>
        ) : (
          <div>
            <label htmlFor={id("email")} className={label}>Email *</label>
            <input id={id("email")} type="email" required maxLength={254} autoComplete="email"
              className={input} value={f.email} onChange={set("email")} placeholder="you@example.com" />
          </div>
        )}

        <div>
          <label htmlFor={id("address")} className={label}>Property address</label>
          <input id={id("address")} maxLength={300} autoComplete="street-address" className={input}
            value={f.address} onChange={set("address")} placeholder="Street, city" />
        </div>

        <div className={variant === "fire-escape" ? "grid gap-5 md:grid-cols-2" : ""}>
          <div>
            <label htmlFor={id("need")} className={label}>What do you need? *</label>
            <select id={id("need")} required className={`${input} appearance-none`} value={f.need} onChange={set("need")}>
              <option value="">Choose one…</option>
              {NEEDS[variant].map((n) => <option key={n.label} value={n.label}>{n.label}</option>)}
            </select>
          </div>
          {variant === "fire-escape" && (
            <div>
              <label htmlFor={id("deadline")} className={label}>Deadline?</label>
              <select id={id("deadline")} className={`${input} appearance-none`} value={f.deadline} onChange={set("deadline")}>
                <option value="">Choose one…</option>
                {DEADLINES.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          )}
        </div>

        <div>
          <label htmlFor={id("details")} className={label}>Anything we should know?</label>
          <textarea id={id("details")} rows={3} maxLength={4000} className={`${input} resize-y`}
            value={f.details} onChange={set("details")}
            placeholder={variant === "fire-escape"
              ? "Number of floors, what the notice or report says, what you see (rust, loose rail, stuck ladder)…"
              : "What it is (railing, fence, gate), roughly how long, what's wrong, the finish you want…"} />
        </div>

        <label className="flex cursor-pointer items-start gap-3 border border-border bg-muted/40 p-3">
          <input type="checkbox" checked={f.photosByText} onChange={set("photosByText")} className="mt-1 h-4 w-4 accent-[oklch(0.66_0.12_75)]" />
          <span className="text-sm">
            <strong>Photos first:</strong> I&apos;ll text photos to {MAIN_PHONE.display} after sending this. Photos usually let us
            price it faster.
          </span>
        </label>

        {/* Same text-message notice as every KIW form: sending the form is the agreement (no checkbox). */}
        <p id={id("sms")} className="text-xs leading-relaxed text-muted-foreground">{SMS_NOTICE_TEXT}</p>

        <button type="submit" aria-describedby={id("sms")}
          className="w-full bg-accent px-6 py-4 font-display text-lg font-bold uppercase tracking-wide text-sidebar transition-opacity hover:opacity-90 disabled:opacity-50">
          {status === "sending" ? "Sending…" : submitLabel}
        </button>
        {status === "error" && (
          <p role="alert" className="text-center text-sm text-red-700">
            Something went wrong. Please try again or call {MAIN_PHONE.display}.
          </p>
        )}
      </fieldset>
    </form>
  );
}
