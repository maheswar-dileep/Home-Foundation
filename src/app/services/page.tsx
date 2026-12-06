import type { Metadata } from "next";
import { HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCardsSection } from "@/components/sections/ServiceCardsSection";
import { ServicesWhyChooseSection } from "@/components/sections/ServicesWhyChooseSection";

export const metadata: Metadata = {
  title: "Services | HOME Foundation",
  description:
    "Explore HOME Foundation programmes in Kerala, India — HOME Lifeplus elderly care, HOME Young support for children with diverse abilities, counselling & wellbeing, personal growth, professional development, and institutional partnerships.",
};

/**
 * Services Page (/services)
 *
 * Shared PageHero, then alternating programme cards (EldereeLife service
 * layout) and the why-choose + consultation CTA section.
 */
export default function ServicesPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageHero
        label="Services"
        headingId="services-page-heading"
        title="Caring programmes for every stage of life"
        description="Person-centred support for senior citizens, children with diverse abilities, families, and communities — delivered with warmth and professional care."
        image={{
          src: "/images/hero-care-placeholder.jpg",
          alt: "A caregiver walking hand-in-hand with a smiling elderly woman and a young child through a garden",
          position: "50% 35%",
        }}
        primaryAction={{ label: "Explore programmes", href: "#programmes" }}
        secondaryAction={{ label: "Book a consultation", href: "/contact" }}
        highlight={{
          icon: HeartHandshake,
          title: "HOME Lifeplus & HOME Young",
          text: "Care for senior citizens and children with diverse abilities",
        }}
      />
      <ServiceCardsSection />
      <ServicesWhyChooseSection />
    </main>
  );
}
