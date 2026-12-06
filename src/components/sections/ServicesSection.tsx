import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Sparkles,
  Sprout,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import type { SectionProps } from "@/types";

interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  features: readonly string[];
  featured?: boolean;
  icon: "elderly" | "children" | "wellbeing";
  href: string;
}

/**
 * Core services grounded in https://homefoundation.in/
 * Presented in a 3-column layout adapted to HOME Foundation's theme palette.
 */
const SERVICE_CARDS: readonly ServiceCardItem[] = [
  {
    id: "elderly-care",
    title: "HOME Lifeplus (Elderly Care)",
    description:
      "Honouring the wisdom and dignity of senior citizens with compassionate programmes that foster connection and purpose.",
    features: [
      "Healthy ageing & wellness workshops",
      "Memory enhancement & community clubs",
      "Elder care & caregiver guidance",
      "Recreational gatherings & home support",
    ],
    icon: "elderly",
    href: "#contact",
  },
  {
    id: "children-care",
    title: "HOME Young (Children's Care)",
    description:
      "A nurturing space for adaptive thinkers and children with diverse abilities to discover strengths and thrive.",
    features: [
      "Individual counselling & psychotherapy",
      "Psychological assessment & behaviour support",
      "Parent guidance & early intervention",
      "Life skills, social skills & school readiness",
    ],
    featured: true,
    icon: "children",
    href: "#contact",
  },
  {
    id: "wellbeing-growth",
    title: "Wellbeing & Skill Growth",
    description:
      "Counselling, mindfulness, and life-skill programmes that nurture emotional resilience, confidence, and independence.",
    features: [
      "Counselling & mental health awareness",
      "Mindfulness & stress management",
      "Communication & life skills development",
      "Family education & employability readiness",
    ],
    icon: "wellbeing",
    href: "#contact",
  },
] as const;

function ServiceIcon({
  type,
  featured,
}: {
  type: ServiceCardItem["icon"];
  featured?: boolean;
}) {
  const wrapperClass = cn(
    "inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105",
    featured
      ? "bg-white/15 text-text-on-dark ring-1 ring-white/25"
      : "border border-border bg-white text-forest shadow-sm"
  );

  switch (type) {
    case "elderly":
      return (
        <span className={wrapperClass} aria-hidden="true">
          <HeartHandshake className="h-7 w-7 stroke-[1.6]" />
        </span>
      );
    case "children":
      return (
        <span className={wrapperClass} aria-hidden="true">
          <Sparkles className="h-7 w-7 stroke-[1.6]" />
        </span>
      );
    case "wellbeing":
      return (
        <span className={wrapperClass} aria-hidden="true">
          <Sprout className="h-7 w-7 stroke-[1.6]" />
        </span>
      );
  }
}

/**
 * Our Services Section
 *
 * Three-column service cards with a highlighted forest-green center card,
 * crisp checkmark lists, and pill "Explore More" CTAs matching the uploaded
 * reference while using HOME Foundation's approved typography and palette.
 */
export function ServicesSection({ id = "services", className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="services-heading"
      className={cn("scroll-mt-20 bg-white py-20 md:py-28", className)}
    >
      <Container size="wide">
        {/* Centered Header */}
        <MotionFade className="mx-auto max-w-2xl text-center">
          <p className="typo-label mb-3">Our Services</p>
          <h2 id="services-heading" className="typo-heading">
            Compassionate support, tailored for all ages
          </h2>
          <p className="typo-body mt-4">
            We provide person-centred care, developmental programmes, and
            wellbeing services designed to nurture comfort, confidence, and
            dignity.
          </p>
        </MotionFade>

        {/* Three-Column Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-14 lg:grid-cols-3 lg:gap-7">
          {SERVICE_CARDS.map((card, index) => {
            const isFeatured = Boolean(card.featured);

            return (
              <MotionFade
                key={card.id}
                delay={index * 0.08}
                className={cn(
                  "group flex flex-col justify-between rounded-[22px] p-7 transition-shadow duration-200 sm:p-8",
                  isFeatured
                    ? "bg-forest text-text-on-dark shadow-lg"
                    : "border-border-light bg-cream text-text-primary border shadow-sm hover:shadow-md"
                )}
              >
                <div>
                  <ServiceIcon type={card.icon} featured={isFeatured} />

                  <h3
                    className={cn(
                      "font-heading mt-6 text-2xl leading-snug font-semibold",
                      isFeatured ? "text-text-on-dark" : "text-forest"
                    )}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={cn(
                      "font-body mt-2.5 text-sm leading-relaxed font-medium",
                      isFeatured
                        ? "text-text-on-dark/85"
                        : "text-text-secondary"
                    )}
                  >
                    {card.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {card.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={cn(
                            "mt-0.5 h-5 w-5 shrink-0",
                            isFeatured ? "text-accent-soft" : "text-accent"
                          )}
                          aria-hidden="true"
                        />
                        <span
                          className={cn(
                            "font-body text-sm font-medium",
                            isFeatured
                              ? "text-text-on-dark/95"
                              : "text-text-primary"
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Explore More Pill CTA */}
                <div className="mt-8">
                  {isFeatured ? (
                    <Link
                      href={card.href}
                      className="font-body text-forest hover:bg-cream inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-6 text-sm font-semibold shadow-sm transition-colors"
                    >
                      <span>Explore More</span>
                      <span
                        className="bg-forest text-text-on-dark flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  ) : (
                    <Link
                      href={card.href}
                      className="border-border font-body text-forest hover:bg-beige/60 inline-flex items-center gap-2.5 rounded-full border bg-white px-6 py-2.5 text-sm font-semibold transition-colors"
                    >
                      <span>Explore More</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              </MotionFade>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
