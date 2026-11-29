import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import { SITE_URL } from "@/config";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "COSDOX Kazakhstan — купить корейскую нанокосметику в Алматы и Казахстане",
    template: "%s | COSDOX Kazakhstan",
  },
  description:
    "Официальное представительство ТОО «COSDOX.KZ» в Алматы. Корейская липосомальная нанокосметика COSDOX, PERRIBLOOM и Skindox с персональным подбором ухода от партнёра Шнарай Байболовой (20+ лет медицинского стажа).",
  keywords: [
    "COSDOX Казахстан",
    "купить COSDOX Алматы",
    "корейская нанокосметика COSDOX",
    "липосомальная косметика Алматы",
    "PERRIBLOOM купить Казахстан",
    "Skindox Казахстан",
    "ТОО Косдокс.кз",
    "Шнарай Байболова COSDOX",
    "индивидуальный подбор ухода за кожей",
  ],
  authors: [{ name: "Шнарай Байболова" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "COSDOX Kazakhstan — корейская нанокосметика в Алматы и Казахстане",
    description:
      "Оригинальная липосомальная косметика COSDOX, PERRIBLOOM и Skindox от ТОО «COSDOX.KZ» в Алматы. Персональный подбор ухода и сопровождение от Шнарай Байболовой.",
    url: SITE_URL,
    siteName: "COSDOX Kazakhstan",
    locale: "ru_KZ",
    type: "website",
    images: [
      {
        url: "/images/shnarai_president.webp",
        width: 1200,
        height: 630,
        alt: "Шнарай Байболова и основатель COSDOX господин Хван Джин Ок",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "COSDOX Kazakhstan — корейская нанокосметика в Алматы",
    description:
      "Официальное представительство ТОО «COSDOX.KZ». Липосомальный уход COSDOX, PERRIBLOOM и Skindox с персональным подбором.",
    images: ["/images/shnarai_president.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${playfair.variable} ${manrope.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#fafaf6] text-[#171717] font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
