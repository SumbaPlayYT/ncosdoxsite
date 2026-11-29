import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CATEGORY_LABELS,
  EXPERT_INFO,
  formatPrice,
  PRODUCTS,
  SITE_URL,
} from "@/config";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((item) => item.id === id);

  if (!product) {
    return { title: "Товар не найден" };
  }

  const title = `${product.name} — купить в Алматы и Казахстане`;
  const description = `${product.description} Цена от ${formatPrice(product.price)} ₸. Оригинальная продукция ${EXPERT_INFO.companyName} с персональным подбором ухода от ${EXPERT_INFO.name}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/catalog/${product.id}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/catalog/${product.id}`,
      type: "website",
      images: [
        {
          url: product.image,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = PRODUCTS.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const categoryLabel = CATEGORY_LABELS[product.category];
  const whatsappHref = `${EXPERT_INFO.whatsappLink}?text=${encodeURIComponent(
    `Здравствуйте, Шнарай! Хочу заказать или проконсультироваться по поводу продукта: "${product.name}${product.subname ? ` (${product.subname})` : ""}".`
  )}`;

  const relatedProducts = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  ).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        alternateName: product.subname,
        description: product.description,
        image: product.image.startsWith("http")
          ? product.image
          : `${SITE_URL}${product.image}`,
        brand: {
          "@type": "Brand",
          name: "COSDOX",
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/catalog/${product.id}`,
          priceCurrency: "KZT",
          price: product.price,
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: EXPERT_INFO.companyName,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Главная",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Каталог",
            item: `${SITE_URL}/#catalog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: `${SITE_URL}/catalog/${product.id}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Header />

      <main className="flex-grow pt-16 bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Хлебные крошки"
            className="flex flex-wrap items-center gap-2 py-5 border-b border-ink/15 label text-muted"
          >
            <Link href="/" className="hover:text-ink">Главная</Link>
            <span aria-hidden>/</span>
            <Link href="/#catalog" className="hover:text-ink">Каталог</Link>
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
                  className="object-contain p-10"
                  sizes="(max-width: 1024px) 100vw, 620px"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 label bg-clay text-white px-3 py-1.5 rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>
              <Link href="/#catalog" className="mt-4 inline-flex label text-muted hover:text-ink">
                ← Вернуться в каталог
              </Link>
            </div>

            {/* Details */}
            <div className="col-span-12 lg:col-span-6 flex flex-col">
              <p className="label text-muted flex items-center gap-2">
                <span className="cross" aria-hidden />
                {categoryLabel}
              </p>
              <h1 className="mt-4 text-[2.2rem] sm:text-5xl leading-[1.02] tracking-[-0.015em]">
                {product.name}
              </h1>
              {product.subname && (
                <p className="mt-3 text-lg text-muted">{product.subname}</p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-ink/35 py-5">
                <p className="font-mono text-2xl tabular-nums">от {formatPrice(product.price)} ₸</p>
                <div className="flex flex-wrap gap-3">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                    Заказать в WhatsApp <span aria-hidden>→</span>
                  </a>
                  <Link href="/#lead-form" className="btn btn-line">
                    Подобрать схему
                  </Link>
                </div>
              </div>

              <p className="mt-8 text-[17px] leading-[1.7] text-ink-2">{product.description}</p>

              <dl className="mt-10 border-t border-ink/15">
                <div className="grid grid-cols-12 gap-4 py-5 border-b border-ink/15">
                  <dt className="col-span-12 sm:col-span-4 label text-muted pt-1">Активные компоненты</dt>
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
                  <dt className="col-span-12 sm:col-span-4 label text-muted pt-1">Способ применения</dt>
                  <dd className="col-span-12 sm:col-span-8 leading-relaxed text-ink-2">{product.usage}</dd>
                </div>
                <div className="grid grid-cols-12 gap-4 py-5 border-b border-ink/15">
                  <dt className="col-span-12 sm:col-span-4 label text-muted pt-1">Ожидаемый результат</dt>
                  <dd className="col-span-12 sm:col-span-8 leading-relaxed font-medium">{product.result}</dd>
                </div>
              </dl>

              <div className="mt-8 bg-mint rounded-2xl p-5 text-[13px] leading-relaxed space-y-1">
                <p>
                  <strong className="font-medium">Официальное представительство {EXPERT_INFO.companyName}</strong> — оригинальная продукция из Южной Кореи.
                </p>
                <p>
                  Офис: {EXPERT_INFO.officeAddress} (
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
                  Ещё в категории <span className="accent">«{categoryLabel}»</span>
                </h2>
                <Link href="/#catalog" className="label text-muted hover:text-ink whitespace-nowrap">
                  Весь каталог →
                </Link>
              </div>
              <ul className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
                {relatedProducts.map((item) => (
                  <li key={item.id} className="bg-paper">
                    <Link href={`/catalog/${item.id}`} className="group flex flex-col h-full p-3 sm:p-4">
                      <div className="relative aspect-square bg-white overflow-hidden rounded-2xl">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.04]"
                          sizes="(min-width: 1024px) 400px, 50vw"
                        />
                      </div>
                      <h3 className="mt-4 text-[15px] sm:text-[17px] leading-snug tracking-tight group-hover:text-clay transition-colors">
                        {item.name}
                      </h3>
                      <div className="mt-auto pt-4 flex items-baseline justify-between">
                        <span className="font-mono text-[13px] sm:text-[15px] tabular-nums">от {formatPrice(item.price)} ₸</span>
                        <span className="text-ink/40 group-hover:text-clay transition-colors" aria-hidden>→</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
