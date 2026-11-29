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
};

export default function PrivacyPage() {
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
            Политика конфиденциальности
          </h1>

          <div className="rounded-3xl bg-white border border-sage-100 p-6 sm:p-10 space-y-5 text-sm sm:text-base text-[#171717]/80 font-sans leading-relaxed">
            <p>
              Настоящая Политика конфиденциальности регулирует порядок сбора, хранения и обработки персональных данных пользователей сайта{" "}
              <strong className="text-sage-950">{EXPERT_INFO.companyName}</strong> в соответствии с Законом Республики Казахстан от 21 мая 2013 года № 94-V «О персональных данных и их защите».
            </p>

            <h2 className="text-lg font-serif font-bold text-sage-950 pt-2">
              1. Какие данные собираются
            </h2>
            <p>
              При заполнении формы заявки или обращении через WhatsApp пользователь добровольно предоставляет имя, возраст, город, номер телефона и сведения о состоянии кожи, необходимые для персонального подбора уходовой косметики COSDOX.
            </p>

            <h2 className="text-lg font-serif font-bold text-sage-950 pt-2">
              2. Цели обработки данных
            </h2>
            <p>
              Персональные данные используются исключительно для проведения индивидуальной консультации партнёром бренда ({EXPERT_INFO.name}), оформления заказа, обратной связи и сопровождения клиента. Данные не передаются третьим лицам, за исключением случаев, предусмотренных законодательством РК.
            </p>

            <h2 className="text-lg font-serif font-bold text-sage-950 pt-2">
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
