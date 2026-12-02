"use client";

import React from "react";
import Link from "next/link";
import { EXPERT_INFO, MAP_LINKS, SITE_URL } from "@/config";
import AccentText from "@/components/AccentText";
import { localePath, type Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { t } from "@/i18n/ui";

export default function Footer({ lang = "ru" }: { lang?: Lang }) {
  const all = t(lang);
  const ui = all.footer;
  const content = getContent(lang);

  const nav = (["hero", "about", "science", "catalog", "faq", "contacts"] as const).map((id) => ({
    label: all.header.nav[id],
    href: localePath(lang, `/#${id}`),
  }));

  /** Russian-only pages: brand landings and articles. */
  const useful = [
    { label: "Skindox (Скиндокс)", href: "/skindox" },
    { label: "PERRIBLOOM", href: "/perribloom" },
    { label: "Консультация", href: "/konsultaciya" },
    { label: "Как купить", href: "/kak-kupit" },
    { label: "Статьи об уходе", href: "/stati" },
  ];

  return (
    <footer className="bg-ink text-paper">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20">
        <div className="grid grid-cols-12 md:gap-x-8 gap-y-12 pb-14">
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <p className="text-2xl sm:text-3xl leading-tight tracking-tight max-w-sm">
              <AccentText parts={ui.tagline} />
            </p>
            <a
              href="/cosdox-catalog.pdf?v=2026-11"
              download={all.catalog.pdfFileName}
              id="footer-download-catalog"
              className="btn btn-paper"
            >
              <span aria-hidden>↓</span> {ui.download}
            </a>
          </div>

          <nav className="col-span-6 md:col-span-4 lg:col-span-2 lg:col-start-6">
            <p className="label text-paper/50 mb-4">{ui.sections}</p>
            <ul className="space-y-2 text-[15px]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link text-paper/85 hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="https://www.cosdox.co.kr/ru/main/?setLang=kz" target="_blank" rel="noopener noreferrer" className="link text-paper/85 hover:text-paper">
                  cosdox.co.kr ↗
                </a>
              </li>
            </ul>
          </nav>

          <nav className="col-span-6 md:col-span-4 lg:col-span-2">
            <p className="label text-paper/50 mb-4">{lang === "kk" ? "Пайдалы (орыс тілінде)" : "Полезное"}</p>
            <ul className="space-y-2 text-[15px]">
              {useful.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link text-paper/85 hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
            <p className="label text-paper/50 mb-4">{ui.contact}</p>
            <ul className="space-y-2 text-[15px]">
              <li>
                <a href={`tel:${EXPERT_INFO.phone.replace(/\s/g, "")}`} className="link font-mono text-[14px]">
                  {EXPERT_INFO.phone}
                </a>
              </li>
              <li><a href={EXPERT_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="link text-paper/85">WhatsApp</a></li>
              <li><a href={EXPERT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="link text-paper/85">Instagram</a></li>
              <li><a href={EXPERT_INFO.tiktok} target="_blank" rel="noopener noreferrer" className="link text-paper/85">TikTok</a></li>
              <li><a href={`mailto:${EXPERT_INFO.email}`} className="link text-paper/85 break-all">{EXPERT_INFO.email}</a></li>
            </ul>
            <p className="label text-paper/50 mt-6 mb-3">{ui.maps}</p>
            <ul className="space-y-2 text-[15px]">
              <li><a href={MAP_LINKS.twoGis} target="_blank" rel="noopener noreferrer" className="link text-paper/85">2GIS ↗</a></li>
              <li><a href={MAP_LINKS.yandexMaps} target="_blank" rel="noopener noreferrer" className="link text-paper/85">{lang === "kk" ? "Яндекс Карталар ↗" : "Яндекс Карты ↗"}</a></li>
              <li><a href={MAP_LINKS.googleMaps} target="_blank" rel="noopener noreferrer" className="link text-paper/85">Google Maps ↗</a></li>
            </ul>
          </div>
        </div>

        <p className="py-6 border-t border-paper/20 text-[13px] leading-relaxed text-paper/70 max-w-[90ch]">{ui.about}</p>

        <div className="grid grid-cols-12 md:gap-x-8 gap-y-3 py-6 border-t border-paper/20 text-[12px] leading-relaxed text-paper/55">
          <p className="col-span-12 md:col-span-6">
            {ui.office}: {content.officeAddress} (
            <a href={SITE_URL} className="underline underline-offset-2 hover:text-paper">cosdox.com.kz</a>)
          </p>
          <p className="col-span-12 md:col-span-6">
            {ui.legal} ({content.companyName}): {content.legalAddress}
          </p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="overflow-hidden border-t border-paper/20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p
            className="flex items-start font-serif font-semibold leading-[0.86] tracking-[-0.015em] text-paper select-none pt-6 pb-[0.06em] text-[19vw] xl:text-[16rem]"
            aria-hidden
          >
            COSDOX
            <span className="cross ml-[0.08em] mt-[0.02em] !w-[0.38em] !h-[0.38em]" />
          </p>
        </div>
      </div>

      <div className="bg-ink border-t border-paper/20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row gap-3 justify-between label text-paper/50">
          <span>© {new Date().getFullYear()} {ui.copyright}</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-paper">{ui.privacy}</Link>
            <Link href="/offer" className="hover:text-paper">{ui.offer}</Link>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} id="scroll-to-top-btn" className="hover:text-paper">
              {ui.toTop}
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
