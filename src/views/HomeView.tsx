import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustPanel from "@/components/TrustPanel";
import About from "@/components/About";
import Science from "@/components/Science";
import Production from "@/components/Production";
import Certificates from "@/components/Certificates";
import ProductCatalog from "@/components/ProductCatalog";
import ConsultationSteps from "@/components/ConsultationSteps";
import FAQ from "@/components/FAQ";
import LeadForm from "@/components/LeadForm";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/config";
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/seo";
import { HTML_LANG, localePath, type Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";

export default function HomeView({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  const homeUrl = `${SITE_URL}${localePath(lang, "/")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(lang),
      websiteSchema(),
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
      <JsonLd data={jsonLd} />

      <Header lang={lang} />

      <main className="flex-grow">
        <Hero lang={lang} />
        <About lang={lang} />
        <TrustPanel lang={lang} />
        <Science lang={lang} />
        <Production lang={lang} />
        <Certificates lang={lang} />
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
