import React from "react";
import AccentText from "@/components/AccentText";
import SectionHead from "@/components/SectionHead";
import type { Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { t } from "@/i18n/ui";

export default function ConsultationSteps({ lang = "ru" }: { lang?: Lang }) {
  const ui = t(lang).steps;
  const { steps } = getContent(lang);

  return (
    <section className="bg-card py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead index="07" label={ui.label} title={<AccentText parts={ui.title} />} intro={ui.intro} />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-ink/35">
          {steps.map((step, idx) => (
            <li
              key={step.title}
              className="relative pt-6 pb-10 lg:pr-6 lg:[&:not(:first-child)]:pl-6 lg:[&:not(:last-child)]:border-r border-b lg:border-b-0 border-ink/15"
            >
              <span className="block font-serif text-[4.5rem] leading-none tracking-[-0.015em] text-ink/90">
                {idx + 1}
              </span>
              <h3 className="mt-6 text-lg leading-snug">{step.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{step.description}</p>
              {idx === 0 && <span className="cross absolute top-7 right-0 lg:right-6 text-[14px]" aria-hidden />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
