import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

/**
 * Root Layout
 *
 * Typography system is centralized in src/lib/fonts.ts:
 * - Style Script (--font-script): decorative section labels
 * - Fraunces (--font-heading): main headings and highlighted statements
 * - Plus Jakarta Sans (--font-body): body copy, navigation, buttons, cards, footer
 */

export const metadata: Metadata = {
  title:
    "HOME Foundation — Empowering Adaptive Thinkers & Inclusive Communities",
  description:
    "HOME Foundation (Hope • Opportunity • Mindfulness • Empowerment) in Kerala, India supports senior citizens (HOME Lifeplus) and children with diverse abilities (HOME Young) through compassionate care, counselling, and community engagement.",
  keywords: [
    "HOME Foundation",
    "HOME Young",
    "HOME Lifeplus",
    "charitable foundation Kerala",
    "elderly care",
    "children with special needs",
    "adaptive thinkers",
    "community support",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} min-h-full antialiased`}>
      <body className="bg-cream font-body text-text-primary flex min-h-full flex-col">
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
