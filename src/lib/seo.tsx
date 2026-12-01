import type { Metadata } from "next";
import { EXPERT_INFO, MAP_LINKS, OFFICE_GEO, OPENING_HOURS, SITE_URL } from "@/config";
import { HTML_LANG, type Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Spellings people type when they look for the brand. */
export const BRAND_ALIASES = ["COSDOX", "Косдокс", "Cosdocs", "Skindox", "Скиндокс"];

/**
 * Search-console ownership codes. They are public (they end up in the page
 * HTML), so they live here; an env var of the same name overrides them.
 */
export const siteVerification: Metadata["verification"] = {
  google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  yandex: process.env.YANDEX_VERIFICATION || "e960933c01f57c48",
};

export function organizationSchema(lang: Lang) {
  const content = getContent(lang);
  const office = lang === "kk" ? "Гоголь к-сі, 86, «Казжол» БО, 614 кабинет" : "ул. Гоголя, 86, БЦ «Казжол», кабинет 614";

  return {
    "@type": "HealthAndBeautyBusiness",
    "@id": ORGANIZATION_ID,
    name: lang === "kk" ? "COSDOX Қазақстан" : "COSDOX Казахстан",
    legalName: EXPERT_INFO.companyName,
    alternateName: ["COSDOX Kazakhstan", "Косдокс Казахстан", "COSDOX.KZ", "cosdox.com.kz"],
    description:
      lang === "kk"
        ? "COSDOX корей липосомалық нанокосметикасының Қазақстандағы ресми серіктесі. Алматыда сату, кеңес беру және күтімді жеке таңдау."
        : "Официальный партнёр корейской липосомальной нанокосметики COSDOX (Косдокс) в Казахстане. Продажа в Алматы, консультации и персональный подбор ухода.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-cosdox.png`,
    image: [`${SITE_URL}/images/og-cosdox.jpg`, `${SITE_URL}/images/shnarai_president.webp`],
    telephone: EXPERT_INFO.phone,
    email: EXPERT_INFO.email,
    priceRange: "13 200 ₸ – 39 600 ₸",
    currenciesAccepted: "KZT",
    address: {
      "@type": "PostalAddress",
      streetAddress: office,
      addressLocality: "Алматы",
      addressCountry: "KZ",
    },
    geo: { "@type": "GeoCoordinates", ...OFFICE_GEO },
    hasMap: MAP_LINKS.googleMaps,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: OPENING_HOURS.opens,
      closes: OPENING_HOURS.closes,
    },
    areaServed: { "@type": "Country", name: "Kazakhstan" },
    knowsLanguage: ["ru", "kk"],
    brand: { "@type": "Brand", name: "COSDOX", alternateName: ["Косдокс", "Skindox", "Скиндокс", "PERRIBLOOM"] },
    founder: { "@type": "Person", name: EXPERT_INFO.name, jobTitle: content.companyName },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: EXPERT_INFO.phone,
      contactType: "customer service",
      areaServed: "KZ",
      availableLanguage: ["Russian", "Kazakh"],
    },
    sameAs: [
      EXPERT_INFO.instagram,
      EXPERT_INFO.tiktok,
      MAP_LINKS.twoGis,
      MAP_LINKS.yandexMaps,
      MAP_LINKS.googleMaps,
    ],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "COSDOX Казахстан",
    alternateName: ["Косдокс Казахстан", "COSDOX Kazakhstan", "cosdox.com.kz"],
    inLanguage: [HTML_LANG.ru, HTML_LANG.kk],
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
