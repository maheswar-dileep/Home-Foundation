import { HeroSection } from "@/components/sections/HeroSection";
import { PartnerMarqueeSection } from "@/components/sections/PartnerMarqueeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ImpactStatsSection } from "@/components/sections/ImpactStatsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { PeaceOfMindSection } from "@/components/sections/PeaceOfMindSection";

/**
 * Home Page
 *
 * Composes the landing page sections in sequence:
 * 1. HeroSection (full-screen Serenova diagonal hero)
 * 2. PartnerMarqueeSection (continuous horizontal trust strip)
 * 3. AboutSection (editorial belief + founder attribution + photo)
 * 4. ImpactStatsSection (4-column impact numbers bar)
 * 5. ServicesSection ("Our Services — Caring services for all ages")
 * 6. WhyChooseUsSection ("Why choose us — Your trust is earned — not assumed")
 * 7. PeaceOfMindSection ("Experience peace of mind today" sticky scroll-bloom CTA)
 */

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <PartnerMarqueeSection />
      <AboutSection />
      <ImpactStatsSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <PeaceOfMindSection />
    </main>
  );
}
