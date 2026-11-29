import type { Metadata } from "next";
import GateClient from "./GateClient";
import { GATE_FAQS } from "./gate-faqs";

export const metadata: Metadata = {
  title: "Custom Iron & Driveway Gates in Massachusetts",
  description:
    "Custom iron driveway, garden and pedestrian gates, swing or sliding, manual or automated, built in our Everett, MA shop. Boston to Worcester County. Call (617) 404-2589.",
  alternates: { canonical: "https://kingsironworks.com/gate" },
  openGraph: {
    title: "Custom Iron Gate Design & Fabrication | King Iron Works",
    description: "500+ gates fabricated. Driveway, pedestrian, garden & security gates. Hand-forged, 100% custom designs. 25+ years.",
    url: "https://kingsironworks.com/gate",
    images: [{ url: "/images/portfolio-organized/Gates/king-iron-works-gate-ornamental-black-gold-scrollwork.jpg", width: 1200, height: 630, alt: "Custom iron gate by King Iron Works" }],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GATE_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function GatePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <GateClient />
    </>
  );
}
