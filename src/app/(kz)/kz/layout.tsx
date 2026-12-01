import type { Metadata } from "next";
import { SITE_URL } from "@/config";
import { manrope, playfairKazakh } from "./fonts";
import "../../globals.css";
import Analytics from "@/components/Analytics";
import { siteVerification } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "COSDOX (Косдокс) Қазақстан — Алматыда сатып алу, бағалар",
    template: "%s | COSDOX Қазақстан",
  },
  description:
    "COSDOX (Косдокс) брендінің Қазақстандағы ресми серіктесі. COSDOX, Skindox және PERRIBLOOM корей косметикасы: бағалар, кеңес және Алматыда күтім таңдау.",
  keywords: [
    "COSDOX Қазақстан",
    "COSDOX Алматы сатып алу",
    "корей нанокосметикасы",
    "липосомалық косметика Алматы",
    "PERRIBLOOM Қазақстан",
    "Skindox Қазақстан",
    "Косдокс",
    "Скиндокс",
    "Шнарай Байболова COSDOX",
    "тері күтімін жеке таңдау",
  ],
  authors: [{ name: "Шнарай Байболова" }],
  verification: siteVerification,
  alternates: {
    canonical: "/kz",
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
    title: "COSDOX Қазақстан — Алматы мен Қазақстандағы корей нанокосметикасы",
    description:
      "«COSDOX.KZ» ЖШС ұсынатын түпнұсқа COSDOX, PERRIBLOOM және Skindox липосомалық косметикасы. Шнарай Байболовадан жеке күтім таңдау және сүйемелдеу.",
    url: `${SITE_URL}/kz`,
    siteName: "COSDOX Қазақстан",
    locale: "kk_KZ",
    type: "website",
    images: [
      {
        url: "/images/og-cosdox.jpg",
        width: 1200,
        height: 630,
        alt: "COSDOX Қазақстан — Алматыдағы ресми серіктес",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "COSDOX Қазақстан — Алматыдағы корей нанокосметикасы",
    description:
      "«COSDOX.KZ» ЖШС ресми өкілдігі. COSDOX, PERRIBLOOM және Skindox липосомалық күтімі жеке таңдаумен.",
    images: ["/images/og-cosdox.jpg"],
  },
};

export default function KazakhRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="kk" className={`${playfairKazakh.variable} ${manrope.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans antialiased overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
