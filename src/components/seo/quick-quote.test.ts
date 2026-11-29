// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "@/app/api/contact/route";
import { resetFormCache } from "@/lib/crm360";
import type { FormVariant } from "@/lib/seo-pages/types";
import { NEEDS, buildQuickQuotePayload, photoTextHref, type QuickQuoteInput } from "./quick-quote";

const fetchMock = vi.fn();
const b64 = (v: object) => Buffer.from(JSON.stringify(v)).toString("base64url");
const token = () => `${b64({ ws: "8e40794c-055a-49a8-a190-7baea0587ba3", kind: "form", issuedAt: Date.now() - 10_000, exp: Date.now() + 3_600_000 })}.sig`;
const submitted = () => JSON.parse(fetchMock.mock.calls.find(([u]) => String(u).endsWith("/direct-submit"))![1].body);

const base: QuickQuoteInput = {
  variant: "fire-escape", pagePath: "/fire-escape/boston", pageLabel: "Boston",
  name: "Pat Lee", preferredContact: "phone", phone: "617-555-0100", email: "", address: "1 Main St, Boston",
  need: "Inspection / certification", deadline: "I have a notice with a deadline", details: "Three floors, rusty ladder", photosByText: true,
};

beforeEach(() => {
  resetFormCache();
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockReset().mockImplementation(async (url: string) =>
    url.includes("/forms/") ? Response.json({ token: token(), config: { requireCaptcha: false } }) : Response.json({ ok: true }));
});
afterEach(() => vi.unstubAllGlobals());

describe("quick quote form", () => {
  it("puts the need, details, photo plan and source page in the request details", () => {
    const body = buildQuickQuotePayload(base);
    expect(body.serviceType).toBe("Fire Escape");
    expect(body.timeline).toBe("I have a notice with a deadline");
    expect(body.projectDescription).toBe(
      "Fire escape quote: Inspection / certification\nThree floors, rusty ladder\nWill text photos to (617) 404-2589.\nSent from: Boston (https://kingsironworks.com/fire-escape/boston)",
    );
  });

  it("only sends the contact detail the visitor chose", () => {
    const body = buildQuickQuotePayload({ ...base, preferredContact: "email", email: "pat@example.com" });
    expect(body).toMatchObject({ phone: "", email: "pat@example.com" });
  });

  const cases: [FormVariant, string][] = (["fire-escape", "restoration"] as const).flatMap((v) => NEEDS[v].map((n): [FormVariant, string] => [v, n.label]));
  it.each(cases)(
    "%s / %s is accepted by /api/contact and reaches 360",
    async (variant, need) => {
      const body = buildQuickQuotePayload({ ...base, variant, need, details: "" });
      const res = await POST(new NextRequest("http://localhost/api/contact", {
        method: "POST", body: JSON.stringify(body), headers: { "Content-Type": "application/json", referer: "https://kingsironworks.com/fire-escape/boston" },
      }));
      expect(res.status).toBe(200);
      const answers = submitted().answers;
      expect(answers.service).toBe(NEEDS[variant].find((n) => n.label === need)!.service);
      expect(answers.details).toContain("Sent from: Boston");
      expect(submitted().attribution).toEqual({ landing_page: "https://kingsironworks.com/fire-escape/boston" });
    },
  );

  it("prefills the photo text with the request's name and address", () => {
    expect(decodeURIComponent(photoTextHref("restoration", "Pat", "1 Main St"))).toBe(
      "sms:+16174042589?&body=Photos for my restoration quote (Pat, 1 Main St):",
    );
  });
});
