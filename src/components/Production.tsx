import React from "react";
import Image from "next/image";
import AccentText from "@/components/AccentText";
import SectionHead from "@/components/SectionHead";
import type { Lang } from "@/i18n/config";
import { t } from "@/i18n/ui";

/** Where COSDOX is made: the CNF factories, from the "О производстве" page of the catalog. */
export default function Production({ lang = "ru" }: { lang?: Lang }) {
  const ui = t(lang).production;

  return (
    <section id="production" className="bg-paper py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead index="04" label={ui.label} title={<AccentText parts={ui.title} />} />

        <div className="grid grid-cols-12 md:gap-x-8 gap-y-10 items-start">
          <figure className="col-span-12 lg:col-span-7">
            <div className="relative aspect-[17/12] overflow-hidden rounded-[1.75rem] bg-paper-2">
              <Image
                src="/images/production/cnf-factory.jpg"
                alt={ui.photoAlt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 720px, 100vw"
              />
            </div>
            <figcaption className="mt-3 label text-muted">{ui.photoCaption}</figcaption>
          </figure>

          <div className="col-span-12 lg:col-span-5 space-y-8">
            <p className="text-xl sm:text-2xl leading-snug tracking-tight">{ui.intro}</p>
            <div className="border-t border-ink/35 pt-5">
              <p className="label text-muted">{ui.sitesTitle}</p>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink-2">
                {ui.sites.map((site) => (
                  <li key={site} className="flex items-baseline gap-3">
                    <span className="w-1.5 h-1.5 bg-clay shrink-0 translate-y-[-2px]" aria-hidden />
                    {site}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="flex flex-wrap gap-2">
              {ui.pills.map((pill) => (
                <li key={pill} className="rounded-full border border-ink/25 px-4 py-2 text-[13px]">
                  {pill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {ui.stats.map((stat) => (
            <div key={stat.value} className="border-t border-ink/35 pt-5">
              <dt className="font-serif text-4xl sm:text-5xl leading-none">{stat.value}</dt>
              <dd className="mt-3 text-[14px] leading-relaxed text-muted max-w-[26ch]">{stat.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
