import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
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
  title: "COSDOX Kazakhstan | Индивидуальный подбор ухода и здоровья",
  description: "Инновационная липосомальная косметика COSDOX. Персональные консультации от партнера Шнарай Байболовой с опытом более 20 лет.",
  keywords: "корейская косметика cosdox, skindox, Шнарай, индивидуальный подбор ухода, здоровье кожи, липосомный уход, косметология",
  authors: [{ name: "Шнарай Байболова" }],
  openGraph: {
    title: "COSDOX Kazakhstan | Липосомальный уход & Омоложение",
    description: "Медицинский подход к красоте и здоровью кожи. Получите персональную схему ухода и сопровождение от партнера с медицинским образованием.",
    url: "https://skindoxcosdox.kz/",
    type: "website",
    images: [
      {
        url: "/images/shnarai1.jpg",
        width: 1200,
        height: 630,
        alt: "Шнарай — Партнер по уходу за кожей",
      },
    ],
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
