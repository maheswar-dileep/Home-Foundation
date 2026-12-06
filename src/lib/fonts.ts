import { Fraunces, Plus_Jakarta_Sans, Style_Script } from "next/font/google";

/**
 * Centralized Font Configuration
 *
 * Approved Typography System:
 * 1. Style Script — Decorative section labels / eyebrow headings only
 * 2. Fraunces — Main headings, hero headlines, highlighted statements
 * 3. Plus Jakarta Sans — Body paragraphs, navigation, buttons, cards, footer
 *
 * Do NOT introduce additional font families without project approval.
 */

export const styleScript = Style_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script-var",
  display: "swap",
});

export const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading-var",
  display: "swap",
});

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body-var",
  display: "swap",
});

/**
 * Combined CSS variable classes applied on <html> in RootLayout.
 */
export const fontVariables = `${styleScript.variable} ${fraunces.variable} ${plusJakartaSans.variable}`;
