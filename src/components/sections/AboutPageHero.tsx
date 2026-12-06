import {
  Compass,
  HeartHandshake,
  ShieldCheck,
  SunMedium,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";

const HERO_PILLARS = [
  {
    title: "Person-Centred Care",
    description:
      "We deliver compassionate support that enriches and uplifts every life with dignity.",
    icon: "heart",
  },
  {
    title: "Joyful Daily Living",
    description:
      "Enriching lives with companionship and truly meaningful community experiences.",
    icon: "sun",
  },
  {
    title: "Flexible Programmes",
    description:
      "Tailored care and growth options designed around individual strengths and comfort.",
    icon: "compass",
  },
  {
    title: "Stronger Support",
    description:
      "Qualified professionals provide reliable guidance, counselling, and care every day.",
    icon: "shield",
  },
] as const;

function PillarIcon({ icon }: { icon: (typeof HERO_PILLARS)[number]["icon"] }) {
  const iconClass = "h-5 w-5 text-forest stroke-[1.7]";
  switch (icon) {
    case "heart":
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case "sun":
      return <SunMedium className={iconClass} aria-hidden="true" />;
    case "compass":
      return <Compass className={iconClass} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
}

/**
 * About Page — Section 1: Shared PageHero + 4-Card Pillar Grid
 *
 * Uses the shared split PageHero (copy on cream, framed photo) followed by
 * the four pillar cards on white.
 */
export function AboutPageHero() {
  return (
    <>
      <PageHero
        label="About Us"
        headingId="about-page-heading"
        title="Where care feels like family"
        description="Supporting children with diverse abilities and senior citizens with warmth, compassion, and professionalism."
        image={{
          src: "/images/about/about-elderly-care.jpg",
          alt: "A smiling caregiver chatting with an elderly woman in a saree and an elderly man in a warm, sunlit living room",
        }}
        primaryAction={{ label: "Our services", href: "/services" }}
        secondaryAction={{ label: "Contact us", href: "/contact" }}
        highlight={{
          icon: Users,
          title: "500+ lives empowered",
          text: "Through 50+ workshops, counselling sessions & community programmes",
        }}
      />

      <section
        aria-label="What guides our care"
        className="bg-white pt-16 md:pt-20"
      >
        <Container size="wide">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {HERO_PILLARS.map((pillar, index) => (
              <MotionFade
                key={pillar.title}
                delay={index * 0.06}
                className="border-border-light bg-cream flex flex-col rounded-[20px] border p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
                  <PillarIcon icon={pillar.icon} />
                </span>
                <h2 className="font-heading text-forest mt-5 text-xl font-semibold">
                  {pillar.title}
                </h2>
                <p className="font-body text-text-secondary mt-2.5 text-base leading-relaxed">
                  {pillar.description}
                </p>
              </MotionFade>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
