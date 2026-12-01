import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { EXPERT_INFO, SITE_URL } from "@/config";

export const metadata: Metadata = {
  title: "Публичная оферта",
  description: `Публичная оферта и условия приобретения косметической продукции COSDOX у ${EXPERT_INFO.companyName}.`,
  alternates: {
    canonical: "/offer",
  },
  openGraph: {
    title: "Публичная оферта — COSDOX Казахстан",
    url: `${SITE_URL}/offer`,
    siteName: "COSDOX Казахстан",
    locale: "ru_KZ",
    type: "website",
    images: [{ url: "/images/og-cosdox.jpg", width: 1200, height: 630, alt: "COSDOX Казахстан" }],
  },
};

export default function OfferPage() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-28 pb-24 bg-paper">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/"
            className="inline-block label text-muted hover:text-ink"
          >
            &larr; На главную
          </Link>

          <h1 className="text-4xl sm:text-5xl leading-[1.02] tracking-[-0.015em]">
            Публичная оферта
          </h1>

          <div className="border-t border-ink/35 pt-8 space-y-5 text-[15px] sm:text-base text-ink-2 leading-[1.7]">
            <p>
              Настоящий документ является официальным предложением (публичной офертой){" "}
              <strong className="font-medium text-ink">{EXPERT_INFO.companyName}</strong> для физических лиц по подбору и приобретению оригинальной южнокорейской косметической продукции COSDOX на территории Республики Казахстан.
            </p>

            <h2 className="text-xl text-ink pt-4">
              1. Предмет и порядок заказа
            </h2>
            <p>
              Вся информация о продукции, ценах (в тенге, KZT) и составе, размещённая на сайте, носит ознакомительный характер. Оформление заказа и согласование итоговой схемы ухода, стоимости, наличия и способа доставки осуществляются после обращения через форму заявки или WhatsApp.
            </p>

            <h2 className="text-xl text-ink pt-4">
              2. Качество и оригинальность продукции
            </h2>
            <p>
              {EXPERT_INFO.companyName} реализует оригинальную продукцию бренда COSDOX (линии COSDOX, Skindox, PERRIBLOOM). Косметические средства не являются лекарственными препаратами и предназначены для наружного ухода за кожей в соответствии с рекомендациями производителя.
            </p>

            <h2 className="text-xl text-ink pt-4">
              3. Адреса и реквизиты продавца
            </h2>
            <ul className="space-y-1.5 text-sm">
              <li>
                <strong>Наименование:</strong> {EXPERT_INFO.companyName}
              </li>
              <li>
                <strong>Юридический адрес регистрации:</strong> {EXPERT_INFO.legalAddress}
              </li>
              <li>
                <strong>Офис:</strong> {EXPERT_INFO.officeAddress} (
                <a
                  href={SITE_URL}
                  className="underline underline-offset-2 hover:text-clay"
                >
                  cosdox.com.kz
                </a>
                )
              </li>
              <li>
                <strong>Контактный телефон:</strong> {EXPERT_INFO.phone}
              </li>
              <li>
                <strong>Email:</strong> {EXPERT_INFO.email}
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
