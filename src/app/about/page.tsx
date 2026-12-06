import type { Metadata } from "next";
import { AboutPageHero } from "@/components/sections/AboutPageHero";
import { AboutRespectSection } from "@/components/sections/AboutRespectSection";
import { AboutApproachSection } from "@/components/sections/AboutApproachSection";
import { AboutMissionVisionSection } from "@/components/sections/AboutMissionVisionSection";
import { AboutCoreValuesSection } from "@/components/sections/AboutCoreValuesSection";

export const metadata: Metadata = {
  title: "About Us | HOME Foundation",
  description:
    "Learn about HOME Foundation (Hope • Opportunity • Mindfulness • Empowerment) in Kerala, India — our approach, mission, vision, and core values supporting senior citizens and children with diverse abilities.",
};

/**
 * About Page (/about)
 *
 * Mirrors the structure of eldereelife.framer.website/about adapted to
 * HOME Foundation, excluding the Quick Links and Experience Peace of Mind
 * sections per project specification.
 */
export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col">
      <AboutPageHero />
      <AboutRespectSection />
      <AboutApproachSection />
      <AboutMissionVisionSection />
      <AboutCoreValuesSection />
    </main>
  );
}
