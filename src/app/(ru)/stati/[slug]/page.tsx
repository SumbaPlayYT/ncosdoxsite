import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES, findArticle } from "@/content/pages";
import SeoPageView, { seoPageMetadata } from "@/views/SeoPageView";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = findArticle((await params).slug);
  return article ? seoPageMetadata(article) : {};
}

export default async function ArticlePage({ params }: PageProps) {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  return <SeoPageView page={article} />;
}
