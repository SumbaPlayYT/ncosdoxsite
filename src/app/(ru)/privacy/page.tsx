import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { EXPERT_INFO, SITE_URL } from "@/config";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: `Политика конфиденциальности и обработки персональных данных ${EXPERT_INFO.companyName}.`,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Политика конфиденциальности — COSDOX Казахстан",
    url: `${SITE_URL}/privacy`,
    siteName: "COSDOX Казахстан",
    locale: "ru_KZ",
    type: "website",
    images: [{ url: "/images/og-cosdox.jpg", width: 1200, height: 630, alt: "COSDOX Казахстан" }],
  },
};

export default function PrivacyPage() {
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
            Политика конфиденциальности
          </h1>

          <div className="border-t border-ink/35 pt-8 space-y-5 text-[15px] sm:text-base text-ink-2 leading-[1.7]">
            <p>
              Настоящая Политика конфиденциальности регулирует порядок сбора, хранения и обработки персональных данных пользователей сайта{" "}
              <strong className="font-medium text-ink">{EXPERT_INFO.companyName}</strong> в соответствии с Законом Республики Казахстан от 21 мая 2013 года № 94-V «О персональных данных и их защите».
            </p>

            <h2 className="text-xl text-ink pt-4">
              1. Какие данные собираются
            </h2>
            <p>
              При заполнении формы заявки или обращении через WhatsApp пользователь добровольно предоставляет имя, возраст, город, номер телефона и сведения о состоянии кожи, необходимые для персонального подбора уходовой косметики COSDOX.
            </p>

            <h2 className="text-xl text-ink pt-4">
              2. Цели обработки данных
            </h2>
            <p>
              Персональные данные используются исключительно для проведения индивидуальной консультации партнёром бренда ({EXPERT_INFO.name}), оформления заказа, обратной связи и сопровождения клиента. Данные не передаются третьим лицам, за исключением случаев, предусмотренных законодательством РК.
            </p>

            <h2 className="text-xl text-ink pt-4">
              3. Реквизиты и контакты оператора
            </h2>
            <ul className="space-y-1.5 text-sm">
              <li>
                <strong>Компания:</strong> {EXPERT_INFO.companyName}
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
                <strong>Телефон:</strong> {EXPERT_INFO.phone}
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
