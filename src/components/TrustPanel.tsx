import React from "react";
import { TRUST_CARDS } from "@/config";
import SectionHead from "@/components/SectionHead";

export default function TrustPanel() {
  return (
    <section className="bg-card py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead
          index="02"
          label="Почему доверяют"
          title={
            <>
              Медицинский опыт и корейские <span className="accent">нанотехнологии</span> в одном подходе
            </>
          }
        />

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink/15">
          {TRUST_CARDS.map((card, idx) => (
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
