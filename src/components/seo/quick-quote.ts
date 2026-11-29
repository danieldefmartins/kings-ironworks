import type { FormVariant } from "@/lib/seo-pages/types";

/** "What do you need?" choices per form, mapped to the service list /api/contact accepts. */
export const NEEDS: Record<FormVariant, { label: string; service: string }[]> = {
  "fire-escape": [
    { label: "Inspection / certification", service: "Fire Escape" },
    { label: "Failed inspection or violation notice", service: "Fire Escape" },
    { label: "Repair (rust, loose rails, stairs, ladder)", service: "Fire Escape" },
    { label: "Scrape, prime and paint", service: "Fire Escape" },
    { label: "New fire escape or full replacement", service: "Fire Escape" },
    { label: "Not sure yet, need someone to look", service: "Fire Escape" },
  ],
  restoration: [
    { label: "Railing restoration", service: "Railings" },
    { label: "Iron fence or gate restoration", service: "Fences & Gates" },
    { label: "Historic ironwork (repair or replica)", service: "Custom Ironwork" },
    { label: "Strip and refinish (paint, galvanize, powder coat)", service: "Welding & Repairs" },
    { label: "Rust or weld repair", service: "Welding & Repairs" },
    { label: "Not sure yet", service: "Other" },
  ],
};

export const DEADLINES = [
  "I have a notice with a deadline",
  "As soon as possible",
  "In the next 1 to 3 months",
  "Just planning ahead",
];

export const MAIN_PHONE = { display: "(617) 404-2589", e164: "+16174042589" };

export type QuickQuoteInput = {
  variant: FormVariant;
  pagePath: string;
  pageLabel: string;
  name: string;
  preferredContact: "phone" | "email";
  phone: string;
  email: string;
  address: string;
  need: string;
  deadline: string;
  details: string;
  photosByText: boolean;
};

/** Body for POST /api/contact (the same 360 form as /contact), with the source page in the details. */
export function buildQuickQuotePayload(input: QuickQuoteInput) {
  const choice = NEEDS[input.variant].find((n) => n.label === input.need);
  const lines = [
    `${input.variant === "fire-escape" ? "Fire escape" : "Restoration"} quote: ${input.need || "not chosen"}`,
    input.details.trim() || "(No details typed.)",
  ];
  if (input.photosByText) lines.push(`Will text photos to ${MAIN_PHONE.display}.`);
  lines.push(`Sent from: ${input.pageLabel} (https://kingsironworks.com${input.pagePath})`);
  return {
    name: input.name.trim(),
    preferredContact: input.preferredContact,
    phone: input.preferredContact === "phone" ? input.phone.trim() : "",
    email: input.preferredContact === "email" ? input.email.trim() : "",
    serviceType: choice?.service ?? (input.variant === "fire-escape" ? "Fire Escape" : "Other"),
    projectAddress: input.address.trim(),
    projectDescription: lines.join("\n").slice(0, 5000),
    timeline: input.deadline,
    source: "",
  };
}

/** Prefilled text message so photos land in the same 360 conversation as the request. */
export function photoTextHref(variant: FormVariant, name: string, address: string) {
  const what = variant === "fire-escape" ? "fire escape" : "restoration";
  const who = [name.trim(), address.trim()].filter(Boolean).join(", ");
  const body = `Photos for my ${what} quote${who ? ` (${who})` : ""}:`;
  return `sms:${MAIN_PHONE.e164}?&body=${encodeURIComponent(body)}`;
}
