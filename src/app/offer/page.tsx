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
};

export default function OfferPage() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-28 pb-20 bg-[#fafaf6]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/"
            className="inline-block text-xs font-semibold uppercase tracking-wider text-emerald-700 hover:underline"
          >
            &larr; На главную
          </Link>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-sage-950">
            Публичная оферта
          </h1>

          <div className="rounded-3xl bg-white border border-sage-100 p-6 sm:p-10 space-y-5 text-sm sm:text-base text-[#171717]/80 font-sans leading-relaxed">
            <p>
              Настоящий документ является официальным предложением (публичной офертой){" "}
              <strong className="text-sage-950">{EXPERT_INFO.companyName}</strong> для физических лиц по подбору и приобретению оригинальной южнокорейской косметической продукции COSDOX на территории Республики Казахстан.
            </p>

            <h2 className="text-lg font-serif font-bold text-sage-950 pt-2">
              1. Предмет и порядок заказа
            </h2>
            <p>
              Вся информация о продукции, ценах (в тенге, KZT) и составе, размещённая на сайте, носит ознакомительный характер. Оформление заказа и согласование итоговой схемы ухода, стоимости, наличия и способа доставки осуществляются после обращения через форму заявки или WhatsApp.
            </p>

            <h2 className="text-lg font-serif font-bold text-sage-950 pt-2">
              2. Качество и оригинальность продукции
            </h2>
            <p>
              {EXPERT_INFO.companyName} реализует оригинальную продукцию бренда COSDOX (линии COSDOX, Skindox, PERRIBLOOM). Косметические средства не являются лекарственными препаратами и предназначены для наружного ухода за кожей в соответствии с рекомендациями производителя.
            </p>

            <h2 className="text-lg font-serif font-bold text-sage-950 pt-2">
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
                <strong>Офис партнёра:</strong> Адрес: {EXPERT_INFO.officeAddress} (
                <a
                  href={SITE_URL}
                  className="text-emerald-700 underline hover:text-emerald-500 transition-colors"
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
