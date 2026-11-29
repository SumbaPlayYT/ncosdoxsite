"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "@/components/Icons";
import { EXPERT_INFO } from "@/config";

const navLinks = [
  { label: "О бренде", href: "/#hero" },
  { label: "Партнёр", href: "/#about" },
  { label: "Технология", href: "/#science" },
  { label: "Каталог", href: "/#catalog" },
  { label: "Вопросы", href: "/#faq" },
  { label: "Контакты", href: "/#contacts" },
];

const OFFICIAL_SITE = "https://www.cosdox.co.kr/ru/main/?setLang=kz";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      document.querySelector(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paper border-b border-ink/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Wordmark */}
          <Link href="/" className="flex items-center leading-none" aria-label="COSDOX Казахстан — на главную">
            <span className="font-serif text-[19px] font-semibold tracking-[0.08em] text-ink whitespace-nowrap">
              COSDOX <span className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-clay align-middle">Казахстан</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-7 text-[14px]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="link whitespace-nowrap text-ink/80 hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={OFFICIAL_SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="link whitespace-nowrap text-ink/80 hover:text-ink"
            >
              cosdox.co.kr ↗
            </a>
          </nav>

          <div className="hidden xl:flex items-center gap-6">
            <a
              href={`tel:${EXPERT_INFO.phone.replace(/\s/g, "")}`}
              className="font-mono text-[13px] text-ink/80 hover:text-clay transition-colors"
            >
              {EXPERT_INFO.phone}
            </a>
            <Link
              href="/#lead-form"
              onClick={(e) => handleLinkClick(e, "/#lead-form")}
              className="btn btn-ink !py-3 !px-5"
              id="header-cta-btn"
            >
              Консультация
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="xl:hidden -mr-2 p-2 text-ink"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu: full screen sheet */}
      {isOpen && (
        <div className="xl:hidden fixed inset-x-0 top-16 bottom-0 bg-paper animate-fade-in flex flex-col px-5 sm:px-8 pb-8 overflow-y-auto">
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
              Официальный сайт COSDOX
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
              <Link href="/#lead-form" onClick={(e) => handleLinkClick(e, "/#lead-form")} className="btn btn-ink">
                Консультация
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
