import type { Metadata } from "next";
import ServicePage from "@/components/seo/ServicePage";
import { getSeoPage, seoMetadata, siblings } from "@/lib/seo-pages";

const page = getSeoPage("/building-restoration")!;

export const metadata: Metadata = seoMetadata(page);

export default function HubPage() {
  return <ServicePage page={page} siblings={siblings(page)} />;
}
