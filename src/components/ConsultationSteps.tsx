import React from "react";
import { CONSULTATION_STEPS } from "@/config";
import SectionHead from "@/components/SectionHead";

export default function ConsultationSteps() {
  return (
    <section className="bg-card py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead
          index="05"
          label="Как мы работаем"
          title={
            <>
              Пять шагов от заявки до <span className="accent">результата</span>
            </>
          }
          intro="Ведение построено на внимании к деталям, точном подборе и регулярной обратной связи."
        />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-ink/35">
          {CONSULTATION_STEPS.map((step, idx) => (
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
