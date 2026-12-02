import React from "react";
import { EXPERT_INFO, SITE_URL } from "@/config";
import AccentText from "@/components/AccentText";
import SectionHead from "@/components/SectionHead";
import type { Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { t } from "@/i18n/ui";

const OFFICIAL_SITE = "https://www.cosdox.co.kr/ru/main/?setLang=kz";

export default function Contacts({ lang = "ru" }: { lang?: Lang }) {
  const ui = t(lang).contacts;
  const content = getContent(lang);

  const rows = [
    { name: "WhatsApp", value: ui.writePartner, href: EXPERT_INFO.whatsappLink, external: true },
    { name: "Instagram", value: "@cosdox.com.kz", href: EXPERT_INFO.instagram, external: true },
    { name: "TikTok", value: "@cosdox.com.kz", href: EXPERT_INFO.tiktok, external: true },
    { name: "Email", value: EXPERT_INFO.email, href: `mailto:${EXPERT_INFO.email}`, external: false },
    { name: "COSDOX Korea", value: ui.officialSite, href: OFFICIAL_SITE, external: true },
  ];

  return (
    <section id="contacts" className="bg-paper py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead index="10" label={ui.label} title={<AccentText parts={ui.title} />} />

        <div className="grid grid-cols-12 md:gap-x-8 gap-y-12">
          {/* Phone + addresses */}
          <div className="col-span-12 lg:col-span-5 space-y-10">
            <div>
              <p className="label text-muted">{ui.phone}</p>
              <a
                href={`tel:${EXPERT_INFO.phone.replace(/\s/g, "")}`}
                className="mt-2 block text-[2.2rem] sm:text-5xl font-light tracking-[-0.015em] hover:text-clay transition-colors"
              >
                {EXPERT_INFO.phone}
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-8">
              <div>
                <p className="label text-muted">{ui.office}</p>
                <p className="mt-2 text-[15px] leading-relaxed">
                  {content.officeAddress}
                  <br />
                  <a href={SITE_URL} className="underline underline-offset-2 hover:text-clay">cosdox.com.kz</a>
                </p>
              </div>
              <div>
                <p className="label text-muted">{ui.hours}</p>
                <p className="mt-2 text-[15px] leading-relaxed">
                  {ui.hoursValue}
                  <br />
                  <span className="text-clay">{ui.free}</span>
                </p>
              </div>
              <div>
                <p className="label text-muted">{ui.legal} · {content.companyName}</p>
                <p className="mt-2 text-[15px] leading-relaxed">{content.legalAddress}</p>
              </div>
            </div>
          </div>

          {/* Channels list */}
          <ul className="col-span-12 lg:col-span-7 border-t border-ink/35">
            {rows.map((row) => (
              <li key={row.name}>
                <a
                  href={row.href}
                  target={row.external ? "_blank" : undefined}
                  rel={row.external ? "noopener noreferrer" : undefined}
                  className="group grid grid-cols-[7.5rem_1fr_auto] sm:grid-cols-[10rem_1fr_auto] items-baseline gap-4 py-5 border-b border-ink/15"
                >
                  <span className="label text-muted">{row.name}</span>
                  <span className="text-[17px] sm:text-xl tracking-tight break-all group-hover:text-clay transition-colors">
                    {row.value}
                  </span>
                  <span className="text-ink/40 group-hover:text-clay group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" aria-hidden>
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
