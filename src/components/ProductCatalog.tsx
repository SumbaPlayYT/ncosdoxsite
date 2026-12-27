"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AddToCart } from "@/components/Cart";
import Link from "next/link";
import { formatPrice, type Product } from "@/config";
import AccentText from "@/components/AccentText";
import SectionHead from "@/components/SectionHead";
import { localePath, priceFrom, type Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { t } from "@/i18n/ui";

type CategoryKey = "all" | Product["category"];

const CATEGORY_ORDER: CategoryKey[] = ["all", "cleansing", "creams", "serums-toners", "special"];

export default function ProductCatalog({ lang = "ru" }: { lang?: Lang }) {
  const ui = t(lang).catalog;
  const { products: allProducts, categoryLabels } = getContent(lang);
  const [active, setActive] = useState<CategoryKey>("all");

  const label = (key: CategoryKey) => (key === "all" ? ui.all : categoryLabels[key]);
  const count = (key: CategoryKey) =>
    key === "all" ? allProducts.length : allProducts.filter((p) => p.category === key).length;

  const products = active === "all" ? allProducts : allProducts.filter((p) => p.category === active);

  return (
    <section id="catalog" className="bg-paper py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead index="06" label={ui.label} title={<AccentText parts={ui.title} />} intro={ui.intro} />

        {/* Filters + PDF */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex flex-wrap gap-x-6 gap-y-3" role="tablist" aria-label={ui.tabsAria}>
            {CATEGORY_ORDER.map((key) => {
              const isActive = active === key;
              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(key)}
                  className={`text-[17px] sm:text-xl tracking-tight pb-1 border-b-2 transition-colors ${
                    isActive ? "border-clay text-ink" : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {label(key)}
                  <sup className="label ml-1 text-muted">{count(key)}</sup>
                </button>
              );
            })}
          </div>
          <a
            href="/cosdox-catalog.pdf?v=2026-11"
            download={ui.pdfFileName}
            className="label text-ink flex items-center gap-2 hover:text-clay transition-colors"
          >
            <span aria-hidden>↓</span> {ui.downloadPdf}
          </a>
        </div>

        {/* Grid with hairline gutters */}
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink/15 border border-ink/15">
          {products.map((product) => (
            <li key={product.id} className="bg-paper flex flex-col min-w-0">
              <Link href={localePath(lang, `/catalog/${product.id}`)} className="group flex flex-col flex-1 p-3 sm:p-4">
                <div className="relative aspect-square bg-white overflow-hidden rounded-2xl">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-1 sm:p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(min-width: 1024px) 300px, 50vw"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 label bg-clay text-white px-2.5 py-1 rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="flex-1 flex flex-col pt-4 sm:px-1">
                  <span className="label text-muted">{categoryLabels[product.category]}</span>
                  <h3 className="mt-2 text-[15px] sm:text-[17px] leading-snug tracking-tight group-hover:text-clay transition-colors">
                    {product.name}
                  </h3>
                  {product.subname && (
                    <p className="mt-1 text-[12px] sm:text-[13px] text-muted leading-snug line-clamp-2">{product.subname}</p>
                  )}
                  <div className="mt-auto pt-5 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[13px] sm:text-[15px] tabular-nums whitespace-nowrap">
                      {priceFrom(lang, formatPrice(product.price))}
                    </span>
                    <span className="text-ink/40 group-hover:text-clay group-hover:translate-x-0.5 transition-all" aria-hidden>
                      →
                    </span>
                  </div>
                </div>
              </Link>
              <AddToCart id={product.id} name={product.name} lang={lang} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
