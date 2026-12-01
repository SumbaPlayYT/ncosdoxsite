export type Lang = "ru" | "kk";

export const LANGS: Lang[] = ["ru", "kk"];

/** URL prefix of each language. Russian stays at the site root. */
export const LANG_PREFIX: Record<Lang, string> = {
  ru: "",
  kk: "/kz",
};

/** Value for <html lang> and hreflang. */
export const HTML_LANG: Record<Lang, string> = {
  ru: "ru",
  kk: "kk",
};

export const OG_LOCALE: Record<Lang, string> = {
  ru: "ru_KZ",
  kk: "kk_KZ",
};

/**
 * Turns a site path into the same path for the given language.
 * Legal pages (/privacy, /offer) exist only in Russian.
 */
export function localePath(lang: Lang, path: string): string {
  const prefix = LANG_PREFIX[lang];
  if (!prefix) return path;
  if (path === "/") return prefix;
  if (path.startsWith("/#")) return `${prefix}${path.slice(1)}`;
  if (path.startsWith("/catalog")) return `${prefix}${path}`;
  return path;
}

/** Path of the current page in the other language (used by the switcher). */
export function switchLangPath(pathname: string, to: Lang): string {
  const kk = LANG_PREFIX.kk;
  const isKk = pathname === kk || pathname.startsWith(`${kk}/`);
  const base = isKk ? pathname.slice(kk.length) || "/" : pathname;
  if (to === "ru") return base;
  if (base === "/" || base.startsWith("/catalog")) return localePath("kk", base);
  return LANG_PREFIX.kk; // pages without a Kazakh version go to the Kazakh home
}

/** "от 15 600 ₸" / "15 600 ₸-ден бастап" */
export function priceFrom(lang: Lang, formatted: string): string {
  return lang === "kk" ? `${formatted} ₸-ден бастап` : `от ${formatted} ₸`;
}
