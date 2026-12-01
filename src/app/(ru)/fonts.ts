import { Manrope, Playfair_Display } from "next/font/google";

/**
 * Fonts for the Russian pages. Kept apart from the Kazakh ones so that
 * Russian pages do not preload Kazakh glyphs (cyrillic-ext) they never use.
 */
export const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
});

export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});
