import type { Metadata } from "next";
import { SITE_URL } from "@/config";
import { manrope, playfairKazakh } from "../../fonts";
import "../../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "COSDOX Қазақстан — Алматы мен Қазақстанда корей нанокосметикасын сатып алу",
    template: "%s | COSDOX Қазақстан",
  },
  description:
    "«COSDOX.KZ» ЖШС — Алматыдағы ресми өкілдік. Корейдің COSDOX, PERRIBLOOM және Skindox липосомалық нанокосметикасы; күтімді серіктес Шнарай Байболова жеке таңдайды (20 жылдан астам медициналық өтіл).",
  keywords: [
    "COSDOX Қазақстан",
    "COSDOX Алматы сатып алу",
    "корей нанокосметикасы",
    "липосомалық косметика Алматы",
    "PERRIBLOOM Қазақстан",
    "Skindox Қазақстан",
    "Шнарай Байболова COSDOX",
    "тері күтімін жеке таңдау",
  ],
  authors: [{ name: "Шнарай Байболова" }],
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
        url: "/images/shnarai_president.webp",
        width: 1200,
        height: 630,
        alt: "Шнарай Байболова және COSDOX негізін қалаушы Хван Джин Ок мырза",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "COSDOX Қазақстан — Алматыдағы корей нанокосметикасы",
    description:
      "«COSDOX.KZ» ЖШС ресми өкілдігі. COSDOX, PERRIBLOOM және Skindox липосомалық күтімі жеке таңдаумен.",
    images: ["/images/shnarai_president.webp"],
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
      </body>
    </html>
  );
}
