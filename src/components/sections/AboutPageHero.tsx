import Image from "next/image";
import { Compass, HeartHandshake, ShieldCheck, SunMedium } from "lucide-react";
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
 * About Page — Section 1: Top Image Hero + 4-Card Feature Grid
 *
 * Full-bleed photograph sits from y=0 beneath the transparent navbar with
 * top & left forest-green readability scrims, fading smoothly to pure white
 * toward the bottom behind the four pillar cards so it blends seamlessly into
 * the rest of the page.
 */
export function AboutPageHero() {
  return (
    <section
      aria-labelledby="about-page-heading"
      className="relative overflow-hidden bg-white pt-32 pb-16 md:pt-40 md:pb-24"
    >
      {/* Top background photograph starting at y=0 and blending smoothly to white */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[86%] overflow-hidden sm:h-[88%]"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-care-placeholder.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Top scrim for transparent navbar legibility */}
        <div className="from-forest-dark/70 via-forest-dark/30 absolute inset-x-0 top-0 z-10 h-36 bg-gradient-to-b to-transparent" />

        {/* Left forest scrim behind the About Us heading & subtitle */}
        <div className="from-forest-dark/90 via-forest-dark/55 absolute inset-0 z-10 bg-gradient-to-r to-transparent" />

        {/* Smooth white bottom fade melting seamlessly into the white page */}
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-transparent via-white/50 via-60% to-white to-92%" />
      </div>

      <Container size="wide" className="relative z-30">
        <MotionFade viewportReveal={false} className="max-w-2xl text-left">
          <p className="border-accent-soft/75 font-script text-accent-soft mb-3 inline-block border-b pb-0.5 text-[1.625rem] leading-tight md:text-[1.875rem]">
            About Us
          </p>
          <h1
            id="about-page-heading"
            className="font-heading text-text-on-dark text-4xl leading-[1.12] font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem]"
          >
            Where care feels like family
          </h1>
          <p className="font-body text-text-on-dark/90 mt-4 max-w-xl text-base leading-relaxed font-medium sm:text-lg">
            Supporting children with diverse abilities and senior citizens with
            warmth, compassion, and professionalism.
          </p>
        </MotionFade>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-6">
          {HERO_PILLARS.map((pillar, index) => (
            <MotionFade
              key={pillar.title}
              viewportReveal={false}
              delay={0.08 + index * 0.06}
              className="border-border-light flex flex-col justify-between rounded-[20px] border bg-white p-6 shadow-md"
            >
              <div>
                <span className="bg-sage-light inline-flex h-11 w-11 items-center justify-center rounded-xl">
                  <PillarIcon icon={pillar.icon} />
                </span>
                <h2 className="font-heading text-forest mt-5 text-xl font-semibold">
                  {pillar.title}
                </h2>
                <p className="font-body text-text-secondary mt-2.5 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </MotionFade>
          ))}
        </div>
      </Container>
    </section>
  );
}
