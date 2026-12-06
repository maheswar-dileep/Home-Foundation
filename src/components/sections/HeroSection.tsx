import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MotionFade } from "@/components/ui/MotionFade";
import type { SectionProps } from "@/types";

const HERO_CONTENT = {
  headline: "Where every life feels truly at home.",
  description:
    "We partner with families and communities to nurture children with diverse abilities and support senior citizens with dignity.",
  ctaLabel: "Get Involved",
  ctaHref: "#get-involved",
  scrollLabel: "Scroll To Discover",
  scrollHref: "#about",
  imageSrc: "/images/hero-care-placeholder.jpg",
  imageAlt:
    "A caregiver walking hand-in-hand through a sunlit garden with a smiling elderly woman and a young child",
} as const;

/**
 * Hero Section
 *
 * Full-bleed viewport hero seated under the transparent fixed navbar.
 * Places the editorial Fraunces headline and primary pill CTA in the
 * lower-left shadowed garden region (clear of the central subjects) and
 * balances with the Plus Jakarta Sans mission summary in the bottom-right.
 */
export function HeroSection({ id = "hero", className }: SectionProps) {
  return (
    <section
      id={id}
      aria-label="Welcome to HOME Foundation"
      className={cn(
        "bg-forest-dark relative flex h-svh min-h-[640px] items-stretch overflow-hidden",
        className
      )}
    >
      {/* Full-bleed background photography (placeholder until real foundation photos are added) */}
      <Image
        src={HERO_CONTENT.imageSrc}
        alt={HERO_CONTENT.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Top + edge gradient scrim keeping center subjects bright while ensuring contrast */}
      <div
        className="hero-scrim pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />

      <Container
        size="wide"
        className="relative z-20 flex flex-1 flex-col justify-center gap-10 pt-24 pb-12 sm:pb-14 lg:flex-row lg:items-stretch lg:justify-between lg:pt-20 lg:pb-14"
      >
        {/* Left block: vertically centered inside the darker left garden frame */}
        <MotionFade
          viewportReveal={false}
          className="mx-auto max-w-[440px] text-center lg:mx-0 lg:my-auto lg:text-left"
        >
          <h1 className="font-heading text-text-on-dark text-4xl leading-[1.12] font-medium tracking-tight sm:text-5xl lg:text-[3.5rem]">
            {HERO_CONTENT.headline}
          </h1>

          {/* Mobile & tablet mission summary directly below headline */}
          <p className="font-body text-text-on-dark/90 mx-auto mt-4 max-w-md text-base leading-relaxed lg:hidden">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-7 flex justify-center lg:justify-start">
            <ButtonLink href={HERO_CONTENT.ctaHref} variant="primary" size="lg">
              {HERO_CONTENT.ctaLabel}
            </ButtonLink>
          </div>
        </MotionFade>

        {/* Bottom-right block: desktop mission summary + Scroll To Discover link */}
        <MotionFade
          viewportReveal={false}
          delay={0.12}
          className="flex flex-col items-center text-center lg:mt-auto lg:ml-auto lg:max-w-[350px] lg:items-start lg:text-left"
        >
          <p className="font-body text-text-on-dark/95 hidden text-base leading-relaxed lg:block lg:text-[1.0625rem]">
            {HERO_CONTENT.description}
          </p>

          <Link
            href={HERO_CONTENT.scrollHref}
            className="group border-text-on-dark/85 font-body text-text-on-dark hover:border-accent-soft hover:text-accent-soft mt-5 inline-flex items-center gap-2 border-b pb-1 text-sm font-semibold tracking-tight transition-colors"
          >
            <span>{HERO_CONTENT.scrollLabel}</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </MotionFade>
      </Container>
    </section>
  );
}
