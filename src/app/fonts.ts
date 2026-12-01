import { Playfair, Playfair_Display, Manrope } from "next/font/google";

/**
 * Russian pages keep Playfair Display. It has no Kazakh letters
 * (ә ғ қ ң ө ұ ү һ), so Kazakh pages use Playfair — the newer family
 * by the same designer, which covers cyrillic-ext. Both fill --font-playfair.
 */
export const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
});

export const playfairKazakh = Playfair({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  style: ["normal", "italic"],
});

export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});
