import type { Metadata } from "next";
import Image from "next/image";
import { AddToCart } from "@/components/Cart";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { EXPERT_INFO, formatPrice, SITE_URL } from "@/config";
import { ARTICLES, LANDING_PAGES, type Article, type SeoPage } from "@/content/pages";
import { priceFrom } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { JsonLd, ORGANIZATION_ID } from "@/lib/seo";

const OG_IMAGE = { url: "/images/og-cosdox.jpg", width: 1200, height: 630, alt: "COSDOX Казахстан" };

export function seoPagePath(page: SeoPage) {
  return "published" in page ? `/stati/${page.slug}` : `/${page.slug}`;
}

export function seoPageMetadata(page: SeoPage | Article): Metadata {
  const path = seoPagePath(page);
  const isArticle = "published" in page;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${SITE_URL}${path}`,
      siteName: "COSDOX Казахстан",
      locale: "ru_KZ",
      type: isArticle ? "article" : "website",
      ...(isArticle ? { publishedTime: (page as Article).published, authors: [EXPERT_INFO.name] } : {}),
      images: [OG_IMAGE],
    },
  };
}

export default function SeoPageView({ page }: { page: SeoPage | Article }) {
  const isArticle = "published" in page;
  const path = seoPagePath(page);
  const url = `${SITE_URL}${path}`;
  const products = getContent("ru").products;
  const pageProducts = (page.productIds ?? [])
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product !== undefined);

  const related = [...LANDING_PAGES, ...ARTICLES].filter((item) => item.slug !== page.slug);

  const crumbs = [
    { name: "Главная", item: SITE_URL },
    ...(isArticle ? [{ name: "Статьи", item: `${SITE_URL}/stati` }] : []),
    { name: page.h1, item: url },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      isArticle
        ? {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: page.h1,
            description: page.metaDescription,
            datePublished: (page as Article).published,
            dateModified: (page as Article).published,
            inLanguage: "ru",
            mainEntityOfPage: url,
            image: `${SITE_URL}${OG_IMAGE.url}`,
            author: { "@type": "Person", name: EXPERT_INFO.name, url: SITE_URL },
            publisher: { "@id": ORGANIZATION_ID },
          }
        : {
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            url,
            name: page.metaTitle,
            description: page.metaDescription,
            inLanguage: "ru",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": ORGANIZATION_ID },
          },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
      ...(page.faq?.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: page.faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ]
        : []),
    ],
  };

  const whatsappHref = `${EXPERT_INFO.whatsappLink}?text=${encodeURIComponent(
    `Здравствуйте, Шнарай! Пишу с сайта, со страницы «${page.h1}». Хочу проконсультироваться.`
  )}`;

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header lang="ru" />

      <main className="flex-grow pt-16 bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <nav aria-label="Хлебные крошки" className="flex flex-wrap items-center gap-2 py-5 border-b border-ink/15 label text-muted">
            <Link href="/" className="hover:text-ink">Главная</Link>
            {isArticle && (
              <>
                <span aria-hidden>/</span>
                <Link href="/stati" className="hover:text-ink">Статьи</Link>
              </>
            )}
            <span aria-hidden>/</span>
            <span className="text-ink">{page.h1}</span>
          </nav>

          <article className="grid grid-cols-12 md:gap-x-8 gap-y-10 py-12 sm:py-16">
            <header className="col-span-12 lg:col-span-8">
              <p className="label text-muted flex items-center gap-2">
                <span className="cross" aria-hidden />
                {page.label}
                {isArticle && (
                  <>
                    {" · "}
                    <time dateTime={(page as Article).published}>
                      {new Date((page as Article).published).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}
                    </time>
                  </>
                )}
              </p>
              <h1 className="mt-4 text-[2.4rem] sm:text-6xl leading-[1.02] tracking-[-0.015em]">{page.h1}</h1>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-ink-2 max-w-[60ch]">{page.lead}</p>
              {isArticle && (
                <p className="mt-6 text-[13px] text-muted">
                  Автор: {EXPERT_INFO.name}, официальный партнёр COSDOX в Казахстане, медицинский стаж более 20 лет.
                </p>
              )}
            </header>

            <div className="col-span-12 lg:col-span-8 space-y-12">
              {page.sections.map((section) => (
                <section key={section.title} className="border-t border-ink/35 pt-6">
                  <h2 className="text-2xl sm:text-3xl tracking-tight">{section.title}</h2>
                  {section.paragraphs?.map((text) => (
                    <p key={text} className="mt-4 text-[16px] sm:text-[17px] leading-[1.75] text-ink-2 max-w-[68ch]">
                      {text}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-4 space-y-2.5 text-[16px] leading-[1.6] text-ink-2 max-w-[68ch]">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-baseline gap-3">
                          <span className="w-1.5 h-1.5 bg-clay shrink-0 translate-y-[-2px]" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.steps && (
                    <ol className="mt-5 border-t border-ink/15">
                      {section.steps.map((step, index) => (
                        <li key={step.title + index} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4 border-b border-ink/15">
                          <span className="font-mono text-clay tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                          <div>
                            <p className="font-medium">{step.title}</p>
                            <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{step.text}</p>
                            {step.products && (
                              <p className="mt-2 label text-muted">{step.products.join(" · ")}</p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              ))}

              {page.sources && (
                <section className="border-t border-ink/35 pt-6">
                  <h2 className="text-2xl tracking-tight">Источники</h2>
                  <ul className="mt-4 space-y-3 text-[15px] text-ink-2">
                    {page.sources.map(({ title, href }) => (
                      <li key={href}>
                        <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-clay">
                          {title} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {page.faq && page.faq.length > 0 && (
                <section className="border-t border-ink/35 pt-6">
                  <h2 className="text-2xl sm:text-3xl tracking-tight">Вопросы</h2>
                  <dl className="mt-4">
                    {page.faq.map((item) => (
                      <div key={item.id} className="py-4 border-b border-ink/15">
                        <dt className="font-medium text-[17px]">{item.question}</dt>
                        <dd className="mt-2 text-[15px] leading-relaxed text-ink-2">{item.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
            </div>

            <aside className="col-span-12 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2">
              <div className="lg:sticky lg:top-24 bg-mint rounded-2xl p-6 space-y-4">
                <p className="label text-muted">Подбор ухода</p>
                <p className="text-xl leading-snug">
                  Не знаете, что подойдёт вашей коже? {EXPERT_INFO.name} подберёт схему ухода COSDOX.
                </p>
                <div className="flex flex-col gap-2">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink justify-center">
                    Написать в WhatsApp <span aria-hidden>→</span>
                  </a>
                  <Link href="/#lead-form" className="btn btn-line justify-center">Оставить заявку</Link>
                </div>
                <p className="text-[13px] leading-relaxed text-ink-2">
                  Консультация бесплатная.
                  <br />
                  {EXPERT_INFO.phone}
                  <br />
                  Офис: {EXPERT_INFO.officeAddress}
                  <br />
                  Ежедневно, 10:00–18:00
                </p>
              </div>
            </aside>
          </article>

          {pageProducts.length > 0 && (
            <section className="pb-16 sm:pb-20">
              <div className="flex items-end justify-between gap-4 border-t border-ink/35 pt-6 mb-8">
                <h2 className="text-2xl sm:text-3xl tracking-tight">{page.productsTitle ?? "Средства"}</h2>
                <Link href="/#catalog" className="label text-muted hover:text-ink whitespace-nowrap">Весь каталог →</Link>
              </div>
              <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink/15 border border-ink/15">
                {pageProducts.map((item) => (
                  <li key={item.id} className="bg-paper flex flex-col min-w-0">
                    <Link href={`/catalog/${item.id}`} className="group flex flex-col flex-1 p-3 sm:p-4">
                      <div className="relative aspect-square bg-white overflow-hidden rounded-2xl">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                          sizes="(min-width: 1024px) 300px, 50vw"
                        />
                      </div>
                      <h3 className="mt-4 text-[15px] sm:text-[17px] leading-snug tracking-tight group-hover:text-clay transition-colors">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-[13px] text-muted">{item.volume}</p>
                      <div className="mt-auto pt-4 flex items-baseline justify-between">
                        <span className="font-mono text-[13px] sm:text-[15px] tabular-nums">
                          {priceFrom("ru", formatPrice(item.price))}
                        </span>
                        <span className="text-ink/40 group-hover:text-clay transition-colors" aria-hidden>→</span>
                      </div>
                    </Link>
                    <AddToCart id={item.id} name={item.name} lang="ru" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="pb-20 sm:pb-28">
            <h2 className="border-t border-ink/35 pt-6 mb-6 text-2xl sm:text-3xl tracking-tight">Читайте также</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
              {related.map((item) => (
                <li key={item.slug} className="border-b border-ink/15">
                  <Link href={seoPagePath(item)} className="group block py-4">
                    <span className="label text-muted">{item.label}</span>
                    <span className="mt-1 block text-[17px] leading-snug group-hover:text-clay transition-colors">{item.h1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer lang="ru" />
    </>
  );
}
