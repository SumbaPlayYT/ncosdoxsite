import React from "react";
import Image from "next/image";
import { EXPERT_INFO, SITE_URL } from "@/config";
import AccentText from "@/components/AccentText";
import type { Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { t } from "@/i18n/ui";

export default function Hero({ lang = "ru" }: { lang?: Lang }) {
  const ui = t(lang).hero;
  const content = getContent(lang);

  return (
    <section id="hero" className="relative pt-16 bg-paper">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Meta row */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-5 border-b border-ink/15 label text-muted">
          <span className="flex items-center gap-2 text-ink">
            <span className="cross" aria-hidden />
            {ui.meta}
          </span>
          <span className="hidden sm:inline">{ui.cities}</span>
        </div>

        <div className="grid grid-cols-12 md:gap-x-8 gap-y-10 pt-10 sm:pt-14 pb-14">
          {/* Headline */}
          <div className="col-span-12 lg:col-span-7 flex flex-col">
            <h1 className="text-[3rem] leading-[0.95] sm:text-[4.6rem] xl:text-[6rem] tracking-[-0.015em]">
              <AccentText parts={ui.title} className="text-clay whitespace-nowrap" />
            </h1>

            <div className="mt-10 grid sm:grid-cols-2 gap-8 items-end">
              <p className="text-base sm:text-[17px] leading-relaxed text-ink-2">{ui.lead(EXPERT_INFO.name)}</p>
              <dl className="space-y-3 text-sm">
                <div className="flex gap-3 border-t border-ink/15 pt-3">
                  <dt className="label text-muted w-28 shrink-0 pt-0.5">{ui.categoryLabel}</dt>
                  <dd>{ui.category}</dd>
                </div>
                <div className="flex gap-3 border-t border-ink/15 pt-3">
                  <dt className="label text-muted w-28 shrink-0 pt-0.5">{ui.technologyLabel}</dt>
                  <dd>{ui.technology}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#lead-form" className="btn btn-ink">
                {ui.ctaPrimary} <span aria-hidden>→</span>
              </a>
              <a href="#catalog" className="btn btn-line">
                {ui.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Poster */}
          <figure className="col-span-12 lg:col-span-5">
            <div className="relative aspect-[525/560] w-full bg-paper-2 overflow-hidden rounded-[1.75rem]">
              <Image
                src="/images/hero-cosdox.jpg"
                alt={ui.posterAlt}
                fill
                priority
                className="object-cover saturate-[0.45] sepia-[0.25] contrast-[0.92] brightness-[1.04]"
                sizes="(min-width: 1024px) 520px, 100vw"
              />
            </div>
            <figcaption className="mt-3 flex justify-between label text-muted">
              <span>COSDOX — Design Your Skin</span>
              <span>{ui.posterPlace}</span>
            </figcaption>
          </figure>
        </div>

        {/* Facts strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-ink/35">
          <div className="py-6 sm:pr-6 border-b border-ink/15 lg:border-b-0 sm:border-r space-y-2">
            <p className="label text-muted">{ui.company}</p>
            <p className="text-[15px] font-medium">{content.companyName}</p>
            <p className="text-[13px] leading-relaxed text-muted">
              {ui.legalAddress}: {content.legalAddress}.
            </p>
          </div>
          <div className="py-6 sm:pl-6 lg:px-6 border-b border-ink/15 lg:border-b-0 lg:border-r space-y-2">
            <p className="label text-muted">{ui.office}</p>
            <p className="text-[15px] font-medium leading-snug">{content.officeAddress}</p>
            <p className="text-[13px] leading-relaxed text-muted">
              {ui.partnerInKz} — {EXPERT_INFO.name} ·{" "}
              <a href={SITE_URL} className="text-ink underline underline-offset-2 hover:text-clay">
                cosdox.com.kz
              </a>
            </p>
          </div>
          <div className="py-6 sm:pr-6 lg:px-6 border-b border-ink/15 sm:border-b-0 sm:border-r space-y-2">
            <p className="label text-muted">{ui.hq}</p>
            <p className="text-[15px] font-medium">{ui.hqCity}</p>
            <p className="text-[13px] leading-relaxed text-muted">
              서울특별시 동작구 남부순환로 2053 (사당동), {ui.hqFloor}.
            </p>
          </div>
          <div className="py-6 sm:pl-6 space-y-2">
            <p className="label text-muted">{ui.ceo}</p>
            <p className="text-[15px] font-medium">Hwang Jin Ok</p>
            <p className="text-[13px] leading-relaxed text-muted">{ui.ceoText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
