"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "@/components/Icons";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Cart from "@/components/Cart";
import { EXPERT_INFO } from "@/config";
import { localePath, type Lang } from "@/i18n/config";
import { t } from "@/i18n/ui";

const OFFICIAL_SITE = "https://www.cosdox.co.kr/ru/main/?setLang=kz";

export default function Header({ lang = "ru" }: { lang?: Lang }) {
  const ui = t(lang).header;
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const home = localePath(lang, "/");

  const navLinks = (["hero", "about", "science", "catalog", "articles", "faq", "contacts"] as const).map((id) => ({
    id,
    label: ui.nav[id],
    href: localePath(lang, id === "articles" ? "/stati" : `/#${id}`),
  }));
  const leadHref = localePath(lang, "/#lead-form");

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1 && pathname === home) {
      e.preventDefault();
      document.querySelector(href.slice(hashIndex))?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paper border-b border-ink/15">
      <div className="max-w-[1320px] mx-auto px-3 sm:px-8">
        <div className="flex items-center justify-between h-16 gap-0 sm:gap-3">
          {/* Wordmark */}
          <Link href={home} className="flex items-center leading-none" aria-label={ui.homeAria}>
            <span className="font-serif text-[16px] sm:text-[19px] font-semibold tracking-[0.08em] text-ink whitespace-nowrap">
              COSDOX{" "}
              <span className="block mt-1 sm:inline sm:mt-0 font-sans text-[9px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-clay align-middle">
                {ui.country}
              </span>
            </span>
          </Link>

          <nav className="flex items-center gap-2 min-[375px]:gap-3 sm:gap-6 xl:gap-3 text-[12px] min-[375px]:text-[13px] sm:text-[14px]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`link whitespace-nowrap text-ink/80 hover:text-ink ${
                  link.id === "articles" || link.id === "faq" ? "py-3" : "hidden xl:inline"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={OFFICIAL_SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="link hidden xl:inline whitespace-nowrap text-ink/80 hover:text-ink"
            >
              cosdox.co.kr ↗
            </a>
          </nav>

          <Cart lang={lang} />
          <div className="hidden xl:flex items-center gap-3">
            <LanguageSwitcher lang={lang} />
            <a
              href={`tel:${EXPERT_INFO.phone.replace(/\s/g, "")}`}
              className="hidden min-[1320px]:inline font-mono text-[13px] text-ink/80 hover:text-clay transition-colors whitespace-nowrap"
            >
              {EXPERT_INFO.phone}
            </a>
            <Link
              href={leadHref}
              onClick={(e) => handleLinkClick(e, leadHref)}
              className="btn btn-ink !py-3 !px-5"
              id="header-cta-btn"
            >
              {ui.cta}
            </Link>
          </div>

          {/* Mobile: language + menu toggle */}
          <div className="xl:hidden flex items-center gap-2">
            <LanguageSwitcher lang={lang} className="max-sm:hidden" />
            <button
              onClick={() => setIsOpen((v) => !v)}
              className="-mr-2 p-2 text-ink"
              aria-expanded={isOpen}
              aria-label={isOpen ? ui.closeMenu : ui.openMenu}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu: full screen sheet */}
      {isOpen && (
        <div className="xl:hidden fixed inset-x-0 top-16 bottom-0 bg-paper animate-fade-in flex flex-col px-5 sm:px-8 pb-8 overflow-y-auto">
          <LanguageSwitcher lang={lang} className="sm:hidden self-start my-3" />
          <nav className="flex flex-col border-t border-ink/15">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex items-baseline gap-4 py-4 border-b border-ink/15 text-[28px] font-medium tracking-tight text-ink"
              >
                <span className="label text-muted w-6">{String(i + 1).padStart(2, "0")}</span>
                {link.label}
              </Link>
            ))}
            <a
              href={OFFICIAL_SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-baseline gap-4 py-4 border-b border-ink/15 text-[20px] text-muted"
            >
              <span className="label w-6">↗</span>
              {ui.officialSiteMobile}
            </a>
          </nav>
          <div className="mt-auto pt-8 space-y-3">
            <a href={`tel:${EXPERT_INFO.phone.replace(/\s/g, "")}`} className="block font-mono text-lg text-ink">
              {EXPERT_INFO.phone}
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a href={EXPERT_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                WhatsApp
              </a>
              <Link href={leadHref} onClick={(e) => handleLinkClick(e, leadHref)} className="btn btn-ink">
                {ui.cta}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
