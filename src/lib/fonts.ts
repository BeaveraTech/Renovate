import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";

// Fonts are self-hosted by next/font at build time (no manual download needed).
// Their CSS variables are mapped to --font-heading / --font-body in styles/tokens.css.

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-playfair-display",
  display: "swap",
});
