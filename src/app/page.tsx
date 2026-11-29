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
import { EXPERT_INFO, FAQ_ITEMS, PRODUCTS, SITE_URL } from "@/config";

export default function Home() {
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
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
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
        "@id": `${SITE_URL}/#catalog`,
        name: "Каталог продукции COSDOX",
        itemListElement: PRODUCTS.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/catalog/${product.id}`,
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

      {/* Premium Header Sticky Nav */}
      <Header />

      <main className="flex-grow">
        {/* Modern Split-Layout Hero */}
        <Hero />

        {/* In-depth Medical Story Bio */}
        <About />

        {/* Core Clinical Trust Badges */}
        <TrustPanel />

        {/* Advanced Liposomal & Factory Science Section */}
        <Science />

        {/* Filterable Products Grid Catalog */}
        <ProductCatalog />

        {/* Steps Chronological Path Timeline */}
        <ConsultationSteps />

        {/* Animated Framer Accordion FAQ */}
        <FAQ />

        {/* Dual Column WhatsApp Lead Capture */}
        <LeadForm />

        {/* Premium Contacts Section */}
        <Contacts />
      </main>

      {/* Premium Dark Forest-Green Footer */}
      <Footer />
    </>
  );
}
