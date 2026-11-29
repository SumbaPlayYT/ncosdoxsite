"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/config";
import SectionHead from "@/components/SectionHead";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="bg-paper py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead
          index="06"
          label="Вопросы"
          title={
            <>
              Что обычно спрашивают <span className="accent">перед первым заказом</span>
            </>
          }
        />

        <div className="grid grid-cols-12 md:gap-x-8">
          <div className="col-span-12 md:col-span-9 md:col-start-4 border-t border-ink/35">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-ink/15">
                  <button
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full grid grid-cols-[2.5rem_1fr_1.5rem] sm:grid-cols-[3.5rem_1fr_2rem] items-baseline gap-2 py-6 text-left group"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-answer`}
                  >
                    <span className="label text-muted">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="text-lg sm:text-[22px] leading-snug tracking-tight group-hover:text-clay transition-colors">
                      {item.question}
                    </span>
                    <span
                      className={`justify-self-end font-mono text-xl leading-none transition-transform duration-300 ${
                        isOpen ? "rotate-45 text-clay" : "text-ink"
                      }`}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={`${item.id}-answer`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-7 pl-[3rem] sm:pl-[4rem] pr-8 text-[15px] sm:text-base leading-[1.7] text-ink-2 max-w-[68ch]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
