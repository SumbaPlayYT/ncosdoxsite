import React from "react";
import AccentText from "@/components/AccentText";
import SectionHead from "@/components/SectionHead";
import type { Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { t } from "@/i18n/ui";

export default function TrustPanel({ lang = "ru" }: { lang?: Lang }) {
  const ui = t(lang).trust;
  const { trustCards } = getContent(lang);

  return (
    <section className="bg-card py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead index="02" label={ui.label} title={<AccentText parts={ui.title} />} />

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink/15">
          {trustCards.map((card, idx) => (
            <li
              key={card.title}
              className="group border-r border-b border-ink/15 p-6 sm:p-8 min-h-[220px] flex flex-col justify-between gap-10 hover:bg-paper transition-colors"
            >
              <span className="label text-muted flex items-center justify-between">
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <span className="cross opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
              </span>
              <div className="space-y-2">
                <h3 className="text-xl sm:text-[22px] leading-tight">{card.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{card.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
