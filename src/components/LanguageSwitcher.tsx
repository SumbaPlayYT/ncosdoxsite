"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { LANGS, switchLangPath, type Lang } from "@/i18n/config";
import { t } from "@/i18n/ui";

const SHORT: Record<Lang, string> = { ru: "РУС", kk: "ҚАЗ" };

export default function LanguageSwitcher({ lang, className = "" }: { lang: Lang; className?: string }) {
  const pathname = usePathname() || "/";

  return (
    <nav aria-label={t(lang).header.switchAria} className={`flex items-center rounded-full border border-ink/20 p-0.5 ${className}`}>
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <a
            key={code}
            href={switchLangPath(pathname, code)}
            hrefLang={code}
            lang={code}
            aria-current={active ? "true" : undefined}
            title={t(code).langName}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-[0.08em] transition-colors ${
              active ? "bg-ink text-paper" : "text-ink/70 hover:text-ink"
            }`}
          >
            {SHORT[code]}
          </a>
        );
      })}
    </nav>
  );
}
