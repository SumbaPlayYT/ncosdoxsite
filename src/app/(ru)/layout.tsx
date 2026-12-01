import type { Metadata } from "next";
import { SITE_URL } from "@/config";
import { manrope, playfairDisplay } from "./fonts";
import "../globals.css";
import Analytics from "@/components/Analytics";
import { siteVerification } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "COSDOX (Косдокс) Казахстан — купить в Алматы, цены",
    template: "%s | COSDOX Казахстан",
  },
  description:
    "Официальный партнёр COSDOX (Косдокс) в Казахстане. Корейская косметика COSDOX, Skindox и PERRIBLOOM: цены от 13 200 ₸, консультация и подбор ухода в Алматы.",
  keywords: [
    "COSDOX",
    "Косдокс",
    "COSDOX Казахстан",
    "Косдокс Казахстан",
    "купить COSDOX",
    "Косдокс купить",
    "Skindox",
    "Скиндокс",
    "PERRIBLOOM",
    "Косдокс консультация",
    "липосомальная косметика Алматы",
  ],
  authors: [{ name: "Шнарай Байболова" }],
  verification: siteVerification,
  alternates: {
    canonical: "/",
    languages: {
      ru: "/",
      kk: "/kz",
      "x-default": "/",
    },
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
    title: "COSDOX (Косдокс) Казахстан — корейская косметика в Алматы",
    description:
      "Официальный партнёр COSDOX в Казахстане. COSDOX, Skindox и PERRIBLOOM с подбором ухода от Шнарай Байболовой.",
    url: SITE_URL,
    siteName: "COSDOX Казахстан",
    locale: "ru_KZ",
    type: "website",
    images: [
      {
        url: "/images/og-cosdox.jpg",
        width: 1200,
        height: 630,
        alt: "COSDOX Казахстан — официальный партнёр в Алматы",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "COSDOX (Косдокс) Казахстан — корейская косметика в Алматы",
    description:
      "Официальный партнёр COSDOX в Казахстане. COSDOX, Skindox и PERRIBLOOM с подбором ухода.",
    images: ["/images/og-cosdox.jpg"],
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
      className={`${playfairDisplay.variable} ${manrope.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans antialiased overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
