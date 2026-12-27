import type { Metadata } from "next";
import Image from "next/image";
import { AddToCart } from "@/components/Cart";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { EXPERT_INFO, formatPrice, LINE_LABELS, PRODUCTS, SITE_URL } from "@/config";
import { localePath, OG_LOCALE, priceFrom, type Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { t } from "@/i18n/ui";

export function productStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

function findProduct(lang: Lang, id: string) {
  return getContent(lang).products.find((item) => item.id === id);
}

export function productMetadata(lang: Lang, id: string): Metadata {
  const ui = t(lang).product;
  const product = findProduct(lang, id);

  if (!product) {
    return { title: ui.notFound };
  }

  const path = localePath(lang, `/catalog/${product.id}`);
  const title = ui.metaTitle(product.name);
  const description = ui.metaDescription(
    product.name,
    product.volume,
    formatPrice(product.price)
  );

  return {
    // Product names are long, so the short brand suffix replaces the layout template.
    title: { absolute: `${title} | COSDOX` },
    description,
    alternates: {
      canonical: path,
      languages: {
        ru: `/catalog/${product.id}`,
        kk: localePath("kk", `/catalog/${product.id}`),
        "x-default": `/catalog/${product.id}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      locale: OG_LOCALE[lang],
      type: "website",
      siteName: lang === "kk" ? "COSDOX Қазақстан" : "COSDOX Казахстан",
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default function ProductView({ lang, id }: { lang: Lang; id: string }) {
  const all = t(lang);
  const ui = all.product;
  const content = getContent(lang);
  const product = findProduct(lang, id);

  if (!product) {
    notFound();
  }

  const home = localePath(lang, "/");
  const catalogHref = localePath(lang, "/#catalog");
  const productUrl = `${SITE_URL}${localePath(lang, `/catalog/${product.id}`)}`;
  const categoryLabel = content.categoryLabels[product.category];
  const whatsappHref = `${EXPERT_INFO.whatsappLink}?text=${encodeURIComponent(
    ui.message(`${product.name}${product.subname ? ` (${product.subname})` : ""}`)
  )}`;

  const relatedProducts = content.products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        alternateName: product.subname,
        description: product.description,
        category: categoryLabel,
        size: product.volume,
        image: product.image.startsWith("http") ? product.image : `${SITE_URL}${product.image}`,
        brand: { "@type": "Brand", name: "COSDOX", alternateName: ["Косдокс", "Skindox"] },
        offers: {
          "@type": "Offer",
          url: productUrl,
          priceCurrency: "KZT",
          price: product.price,
          availability: "https://schema.org/InStock",
          seller: { "@id": `${SITE_URL}/#organization` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: `${SITE_URL}${home}` },
          { "@type": "ListItem", position: 2, name: ui.catalog, item: `${SITE_URL}${catalogHref}` },
          { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <Header lang={lang} />

      <main className="flex-grow pt-16 bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label={ui.breadcrumbsAria}
            className="flex flex-wrap items-center gap-2 py-5 border-b border-ink/15 label text-muted"
          >
            <Link href={home} className="hover:text-ink">{ui.home}</Link>
            <span aria-hidden>/</span>
            <Link href={catalogHref} className="hover:text-ink">{ui.catalog}</Link>
            <span aria-hidden>/</span>
            <span className="text-ink">{product.name}</span>
          </nav>

          <div className="grid grid-cols-12 md:gap-x-8 gap-y-10 py-10 sm:py-14">
            {/* Image */}
            <div className="col-span-12 lg:col-span-6">
              <div className="relative aspect-square bg-white overflow-hidden rounded-2xl">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  className="object-contain p-4"
                  sizes="(max-width: 1024px) 100vw, 620px"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 label bg-clay text-white px-3 py-1.5 rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>
              <Link href={catalogHref} className="mt-4 inline-flex label text-muted hover:text-ink">
                {ui.back}
              </Link>
            </div>

            {/* Details */}
            <div className="col-span-12 lg:col-span-6 flex flex-col">
              <p className="label text-muted flex items-center gap-2">
                <span className="cross" aria-hidden />
                {categoryLabel}
              </p>
              <h1 className="mt-4 text-[2.2rem] sm:text-5xl leading-[1.02] tracking-[-0.015em]">{product.name}</h1>
              {product.subname && <p className="mt-3 text-lg text-muted">{product.subname}</p>}
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 label text-muted">
                <span>{ui.volume}: <span className="text-ink">{product.volume}</span></span>
                <span>{ui.line}: <span className="text-ink">{LINE_LABELS[product.line]}</span></span>
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-ink/35 py-5">
                <p className="font-mono text-2xl tabular-nums">{priceFrom(lang, formatPrice(product.price))}</p>
                <div className="flex flex-wrap gap-3">
                  <AddToCart id={product.id} name={product.name} lang={lang} primary />
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                    {ui.order} <span aria-hidden>→</span>
                  </a>
                  <Link href={localePath(lang, "/#lead-form")} className="btn btn-line">
                    {ui.pickScheme}
                  </Link>
                </div>
              </div>

              <p className="mt-8 text-[17px] leading-[1.7] text-ink-2">{product.description}</p>

              <dl className="mt-10 border-t border-ink/15">
                <div className="grid grid-cols-12 gap-4 py-5 border-b border-ink/15">
                  <dt className="col-span-12 sm:col-span-4 label text-muted pt-1">{ui.actives}</dt>
                  <dd className="col-span-12 sm:col-span-8">
                    <ul className="space-y-1.5">
                      {product.keyActives.map((active) => (
                        <li key={active} className="flex items-baseline gap-3">
                          <span className="w-1.5 h-1.5 bg-clay shrink-0 translate-y-[-2px]" aria-hidden />
                          {active}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-4 py-5 border-b border-ink/15">
                  <dt className="col-span-12 sm:col-span-4 label text-muted pt-1">{ui.usage}</dt>
                  <dd className="col-span-12 sm:col-span-8 leading-relaxed text-ink-2">{product.usage}</dd>
                </div>
                <div className="grid grid-cols-12 gap-4 py-5 border-b border-ink/15">
                  <dt className="col-span-12 sm:col-span-4 label text-muted pt-1">{ui.result}</dt>
                  <dd className="col-span-12 sm:col-span-8 leading-relaxed font-medium">{product.result}</dd>
                </div>
              </dl>

              <section className="mt-10">
                <h2 className="text-2xl tracking-tight">{ui.howToBuyTitle}</h2>
                <div className="mt-3 space-y-3 text-[15px] leading-[1.7] text-ink-2">
                  {ui.howToBuy(product.name, priceFrom(lang, formatPrice(product.price))).map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </section>

              <div className="mt-8 bg-mint rounded-2xl p-5 text-[13px] leading-relaxed space-y-1">
                <p>
                  <strong className="font-medium">{ui.official(content.companyName)}</strong> — {ui.original}
                </p>
                <p>
                  {ui.office}: {content.officeAddress} (
                  <a href={SITE_URL} className="underline underline-offset-2 hover:text-clay">cosdox.com.kz</a>).
                </p>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="pb-20 sm:pb-28">
              <div className="flex items-end justify-between gap-4 border-t border-ink/35 pt-6 mb-8">
                <h2 className="text-2xl sm:text-3xl tracking-tight">
                  {ui.more} <span className="accent">«{categoryLabel}»</span>
                </h2>
                <Link href={catalogHref} className="label text-muted hover:text-ink whitespace-nowrap">
                  {ui.allCatalog}
                </Link>
              </div>
              <ul className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
                {relatedProducts.map((item) => (
                  <li key={item.id} className="bg-paper flex flex-col min-w-0">
                    <Link href={localePath(lang, `/catalog/${item.id}`)} className="group flex flex-col flex-1 p-3 sm:p-4">
                      <div className="relative aspect-square bg-white overflow-hidden rounded-2xl">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                          sizes="(min-width: 1024px) 400px, 50vw"
                        />
                      </div>
                      <h3 className="mt-4 text-[15px] sm:text-[17px] leading-snug tracking-tight group-hover:text-clay transition-colors">
                        {item.name}
                      </h3>
                      <div className="mt-auto pt-4 flex items-baseline justify-between">
                        <span className="font-mono text-[13px] sm:text-[15px] tabular-nums">
                          {priceFrom(lang, formatPrice(item.price))}
                        </span>
                        <span className="text-ink/40 group-hover:text-clay transition-colors" aria-hidden>→</span>
                      </div>
                    </Link>
                    <AddToCart id={item.id} name={item.name} lang={lang} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
