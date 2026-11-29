import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, ChevronLeft, MapPin, ShoppingBag, Sparkles } from "@/components/Icons";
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

      <main className="flex-grow pt-28 pb-20 bg-[#fafaf6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Хлебные крошки"
            className="flex flex-wrap items-center gap-2 text-xs text-sage-800/70 font-sans mb-8"
          >
            <Link href="/" className="hover:text-emerald-600 transition-colors">
              Главная
            </Link>
            <span>/</span>
            <Link href="/#catalog" className="hover:text-emerald-600 transition-colors">
              Каталог
            </Link>
            <span>/</span>
            <span className="text-sage-950 font-medium">{product.name}</span>
          </nav>

          {/* Back link */}
          <Link
            href="/#catalog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 hover:text-emerald-500 transition-colors mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Вернуться в каталог
          </Link>

          {/* Main Product Card */}
          <div className="rounded-3xl bg-white border border-sage-100 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="relative aspect-square rounded-2xl bg-[#fafaf6] border border-sage-100 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  className="object-contain p-8"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-3 h-3 text-gold-400" />
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[#c5a059] font-bold font-sans">
                  {categoryLabel}
                </span>
                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-sage-950 leading-tight">
                  {product.name}
                </h1>
                {product.subname && (
                  <p className="text-xs uppercase tracking-widest text-sage-500 font-sans">
                    {product.subname}
                  </p>
                )}
                <p className="text-2xl font-sans font-semibold text-emerald-700 pt-2 tabular-nums">
                  от {formatPrice(product.price)} ₸
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#171717]/80 leading-relaxed font-sans">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest shadow hover:bg-emerald-600 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Заказать в WhatsApp
                </a>
                <Link
                  href="/#lead-form"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-sage-200 bg-[#fafaf6] text-sage-950 font-bold text-xs uppercase tracking-widest hover:border-emerald-500 hover:text-emerald-700 transition-colors"
                >
                  Подобрать схему ухода
                </Link>
              </div>

              <div className="space-y-5 pt-4 border-t border-sage-100 font-sans text-sm">
                <div className="space-y-2">
                  <h2 className="font-semibold uppercase tracking-wider text-sage-950 text-xs">
                    Активные компоненты
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {product.keyActives.map((active, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500/5 text-emerald-800 border border-emerald-500/10 text-xs font-medium"
                      >
                        {active}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <h2 className="font-semibold uppercase tracking-wider text-sage-950 text-xs">
                    Способ применения
                  </h2>
                  <p className="text-[#171717]/80 leading-relaxed font-light">
                    {product.usage}
                  </p>
                </div>

                <div className="space-y-1">
                  <h2 className="font-semibold uppercase tracking-wider text-sage-950 text-xs">
                    Ожидаемый результат
                  </h2>
                  <p className="text-emerald-700 leading-relaxed font-semibold">
                    {product.result}
                  </p>
                </div>
              </div>

              {/* Office Info Box */}
              <div className="p-5 rounded-2xl bg-[#fafaf6] border border-sage-100 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-sage-800/80 leading-relaxed font-sans space-y-1">
                  <p>
                    <strong className="text-sage-950">
                      Официальное представительство {EXPERT_INFO.companyName}
                    </strong>{" "}
                    — оригинальная продукция из Южной Кореи.
                  </p>
                  <p>
                    <strong className="text-sage-950">Офис партнёра.</strong> Адрес:{" "}
                    {EXPERT_INFO.officeAddress} (
                    <a
                      href={SITE_URL}
                      className="text-emerald-700 underline hover:text-emerald-500 transition-colors"
                    >
                      cosdox.com.kz
                    </a>
                    ).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-serif font-bold text-sage-950 mb-6">
                Другие средства категории «{categoryLabel}»
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((item) => (
                  <Link
                    key={item.id}
                    href={`/catalog/${item.id}`}
                    className="group rounded-2xl bg-white border border-sage-100 p-5 flex flex-col justify-between hover:border-emerald-500/30 hover:shadow-lg transition-all"
                  >
                    <div className="relative aspect-square bg-[#fafaf6] rounded-xl mb-4 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                        sizes="300px"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-serif font-bold text-sage-950 group-hover:text-emerald-700 transition-colors">
                        {item.name}
                      </h3>
                      <div className="mt-3 flex items-center justify-between text-sm">
                        <span className="font-sans font-semibold text-sage-950 tabular-nums">
                          от {formatPrice(item.price)} ₸
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#c5a059]">
                          Подробнее
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
