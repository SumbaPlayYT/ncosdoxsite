"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import AccentText from "@/components/AccentText";
import SectionHead from "@/components/SectionHead";
import type { Lang } from "@/i18n/config";
import { t } from "@/i18n/ui";

const src = (id: string) => `/images/certificates/eaes-${id}.jpg`;

/** EAEU declarations of conformity, with a click-to-enlarge viewer. */
export default function Certificates({ lang = "ru" }: { lang?: Lang }) {
  const ui = t(lang).certificates;
  const [openId, setOpenId] = useState<string | null>(null);
  const open = ui.items.find((item) => item.id === openId);

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openId]);

  return (
    <section id="certificates" className="bg-paper-2 py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead index="05" label={ui.label} title={<AccentText parts={ui.title} />} intro={ui.intro} />

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-8 gap-y-10">
          {ui.items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(item.id)}
                className="group block w-full text-left"
                aria-label={`${ui.open}: ${ui.docType} ${ui.number} ${item.id}`}
              >
                <div className="relative aspect-[520/593] overflow-hidden rounded-xl bg-white shadow-[0_1px_0_rgba(42,58,50,0.08),0_12px_32px_-16px_rgba(42,58,50,0.35)] transition-transform duration-300 group-hover:-translate-y-1">
                  <Image
                    src={src(item.id)}
                    alt={`${ui.docType} ${ui.number} ${item.id}: ${item.products.join(", ")}`}
                    fill
                    className="object-cover object-top"
                    sizes="(min-width: 1024px) 300px, 50vw"
                  />
                  <span className="absolute bottom-3 right-3 label bg-ink text-paper px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    {ui.open} ↗
                  </span>
                </div>
                <p className="mt-4 label text-muted">{ui.docType}</p>
                <p className="mt-1 font-mono text-[15px] tabular-nums">
                  {ui.number} {item.id} · {ui.regulation}
                </p>
                <ul className="mt-2 space-y-0.5 text-[14px] leading-snug text-ink-2">
                  {item.products.map((product) => (
                    <li key={product}>{product}</li>
                  ))}
                </ul>
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-[13px] text-muted">{ui.hint}</p>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${ui.docType} ${ui.number} ${open.id}`}
          className="fixed inset-0 z-[60] bg-ink/85 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setOpenId(null)}
        >
          <div className="relative max-h-full" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src(open.id)}
              alt={`${ui.docType} ${ui.number} ${open.id}`}
              className="max-h-[86vh] w-auto rounded-lg bg-white shadow-2xl"
            />
            <p className="mt-3 text-center label text-paper/80">
              {ui.docType} {ui.number} {open.id} · {open.products.join(", ")}
            </p>
            <button
              type="button"
              onClick={() => setOpenId(null)}
              className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-paper text-ink text-xl leading-none shadow"
              aria-label={ui.close}
              autoFocus
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
