import type { Metadata } from "next";
import Link from "next/link";
import { manrope, playfairDisplay } from "./(ru)/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Страница не найдена — COSDOX Казахстан",
  robots: { index: false, follow: true },
};

/** 404 for URLs that match no route. The site has two root layouts, so this one stands alone. */
export default function GlobalNotFound() {
  return (
    <html lang="ru" className={`${playfairDisplay.variable} ${manrope.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans antialiased">
        <main className="flex-grow flex items-center">
          <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 py-20">
            <p className="label text-muted flex items-center gap-2">
              <span className="cross" aria-hidden /> 404
            </p>
            <h1 className="mt-4 text-[2.6rem] sm:text-6xl leading-[1.02] tracking-[-0.015em] max-w-3xl">
              Такой страницы <span className="accent">нет</span>
            </h1>
            <p className="mt-4 text-lg text-ink-2 max-w-[56ch]">
              Возможно, ссылка устарела. Каталог COSDOX, цены и контакты — на главной странице.
            </p>
            <p lang="kk" className="mt-2 text-[15px] text-muted max-w-[56ch]">
              Мұндай бет жоқ. COSDOX каталогы, бағалар мен байланыстар басты бетте.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-ink">На главную <span aria-hidden>→</span></Link>
              <Link href="/#catalog" className="btn btn-line">Каталог и цены</Link>
              <Link href="/kz" className="btn btn-line">Қазақша</Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
