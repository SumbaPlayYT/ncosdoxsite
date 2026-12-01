import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findLanding, LANDING_PAGES } from "@/content/pages";
import SeoPageView, { seoPageMetadata } from "@/views/SeoPageView";

type PageProps = { params: Promise<{ slug: string }> };

/** Only the landing pages listed in content/pages.ts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = findLanding((await params).slug);
  return page ? seoPageMetadata(page) : {};
}

export default async function LandingPage({ params }: PageProps) {
  const page = findLanding((await params).slug);
  if (!page) notFound();
  return <SeoPageView page={page} />;
}
