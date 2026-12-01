import { Manrope, Playfair } from "next/font/google";

/**
 * Fonts for the Kazakh pages. Playfair Display has no Kazakh letters
 * (ә ғ қ ң ө ұ ү һ), so these pages use Playfair — the newer family by the
 * same designer, which covers cyrillic-ext. Both fill --font-playfair.
 *
 * preload: false — Turbopack shares one preload list between the two root
 * layouts, so preloading these would make every Russian page download them too.
 */
export const playfairKazakh = Playfair({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  style: ["normal", "italic"],
  preload: false,
});

export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  preload: false,
});
