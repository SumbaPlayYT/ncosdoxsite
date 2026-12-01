import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/config";
import { ARTICLES } from "@/content/pages";

const title = "Статьи об уходе за кожей с COSDOX (Косдокс)";
const description =
  "Статьи об уходе COSDOX: линейки бренда, порядок нанесения утром и вечером, уход при акне, постакне и куперозе, липосомальная косметика.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/stati" },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/stati`,
    siteName: "COSDOX Казахстан",
    locale: "ru_KZ",
    type: "website",
    images: [{ url: "/images/og-cosdox.jpg", width: 1200, height: 630, alt: "COSDOX Казахстан" }],
  },
};

export default function ArticlesPage() {
  return (
    <>
      <Header lang="ru" />
      <main className="flex-grow pt-16 bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pb-24">
          <nav aria-label="Хлебные крошки" className="flex items-center gap-2 py-5 border-b border-ink/15 label text-muted">
            <Link href="/" className="hover:text-ink">Главная</Link>
            <span aria-hidden>/</span>
            <span className="text-ink">Статьи</span>
          </nav>
          <h1 className="mt-12 text-[2.6rem] sm:text-6xl leading-[1.02] tracking-[-0.015em] max-w-3xl">
            Статьи об уходе <span className="accent">с COSDOX</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-2 max-w-[60ch]">
            Схемы ухода и разборы средств по каталогу COSDOX (Косдокс) от Шнарай Байболовой, официального партнёра бренда в Казахстане.
          </p>
          <ul className="mt-12 border-t border-ink/35">
            {ARTICLES.map((article) => (
              <li key={article.slug} className="border-b border-ink/15">
                <Link href={`/stati/${article.slug}`} className="group grid sm:grid-cols-[1fr_2fr] gap-2 sm:gap-8 py-6">
                  <h2 className="text-2xl leading-snug tracking-tight group-hover:text-clay transition-colors">{article.h1}</h2>
                  <p className="text-[16px] leading-relaxed text-ink-2">{article.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer lang="ru" />
    </>
  );
}
