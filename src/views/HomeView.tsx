import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustPanel from "@/components/TrustPanel";
import About from "@/components/About";
import Science from "@/components/Science";
import ProductCatalog from "@/components/ProductCatalog";
import ConsultationSteps from "@/components/ConsultationSteps";
import FAQ from "@/components/FAQ";
import LeadForm from "@/components/LeadForm";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import { EXPERT_INFO, SITE_URL } from "@/config";
import { HTML_LANG, localePath, type Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";

export default function HomeView({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  const homeUrl = `${SITE_URL}${localePath(lang, "/")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HealthAndBeautyBusiness",
        "@id": `${SITE_URL}/#organization`,
        name: "Офис партнёра COSDOX в Казахстане — Шнарай Байболова",
        alternateName: "COSDOX Kazakhstan",
        url: SITE_URL,
        image: `${SITE_URL}/images/shnarai_president.webp`,
        telephone: EXPERT_INFO.phone,
        email: EXPERT_INFO.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "ул. Гоголя, 86, БЦ «Казжол», кабинет 614",
          addressLocality: "Алматы",
          addressCountry: "KZ",
        },
        areaServed: {
          "@type": "Country",
          name: "Kazakhstan",
        },
        sameAs: [
          EXPERT_INFO.instagram,
          EXPERT_INFO.tiktok,
          "https://www.cosdox.co.kr/ru/main/?setLang=kz",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${homeUrl}#faq`,
        inLanguage: HTML_LANG[lang],
        mainEntity: content.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${homeUrl}#catalog`,
        name: lang === "kk" ? "COSDOX өнімдерінің каталогы" : "Каталог продукции COSDOX",
        itemListElement: content.products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}${localePath(lang, `/catalog/${product.id}`)}`,
          name: product.name,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Header lang={lang} />

      <main className="flex-grow">
        <Hero lang={lang} />
        <About lang={lang} />
        <TrustPanel lang={lang} />
        <Science lang={lang} />
        <ProductCatalog lang={lang} />
        <ConsultationSteps lang={lang} />
        <FAQ lang={lang} />
        <LeadForm lang={lang} />
        <Contacts lang={lang} />
      </main>

      <Footer lang={lang} />
    </>
  );
}
