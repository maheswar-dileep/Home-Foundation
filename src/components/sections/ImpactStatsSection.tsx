import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import type { SectionProps } from "@/types";

/**
 * Verified impact figures published on https://homefoundation.in/
 */
const IMPACT_STATS = [
  {
    value: "500+",
    label: "Lives Empowered",
  },
  {
    value: "50+",
    label: "Programmes Delivered",
  },
  {
    value: "30+",
    label: "Partner Organisations",
  },
  {
    value: "100%",
    label: "Person-Centred Care",
  },
] as const;

/**
 * Impact Stats / Numbers Section
 *
 * Clean four-column metric bar with hairline vertical dividers on desktop,
 * displaying HOME Foundation's key figures in editorial Fraunces numerals
 * paired with concise Plus Jakarta Sans labels.
 */
export function ImpactStatsSection({ id = "impact", className }: SectionProps) {
  return (
    <section
      id={id}
      aria-label="HOME Foundation impact in numbers"
      className={cn("scroll-mt-20 bg-white pt-4 pb-20 md:pb-28", className)}
    >
      <Container size="wide">
        <div className="divide-border lg:divide-border grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {IMPACT_STATS.map((stat, index) => (
            <MotionFade
              key={stat.label}
              delay={index * 0.06}
              className="py-6 sm:px-6 lg:px-10 lg:py-2 first:lg:pl-0 last:lg:pr-0"
            >
              <p className="font-heading text-forest text-4xl leading-none font-normal tracking-tight sm:text-5xl lg:text-[3.5rem]">
                {stat.value}
              </p>
              <p className="font-body text-text-secondary mt-3 text-sm sm:text-base">
                {stat.label}
              </p>
            </MotionFade>
          ))}
        </div>
      </Container>
    </section>
  );
}
