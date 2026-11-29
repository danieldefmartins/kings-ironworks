import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/seo/ServicePage";
import { getSeoPage, hubSlugs, seoMetadata, siblings } from "@/lib/seo-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return hubSlugs("building-restoration");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getSeoPage(`/building-restoration/${(await params).slug}`);
  return page ? seoMetadata(page) : {};
}

export default async function SubPage({ params }: Props) {
  const page = getSeoPage(`/building-restoration/${(await params).slug}`);
  if (!page) notFound();
  return <ServicePage page={page} siblings={siblings(page)} />;
}
