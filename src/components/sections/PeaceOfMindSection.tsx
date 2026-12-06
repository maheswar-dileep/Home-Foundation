"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { SectionProps } from "@/types";

const CTA_CONTENT = {
  heading: "Experience peace of mind today",
  description:
    "Trusted care, compassionate support, and daily guidance for your loved ones — nurturing dignity, growth, and peace of mind every day.",
  primaryLabel: "Get Involved",
  primaryHref: "/contact",
  secondaryLabel: "Explore Services",
  secondaryHref: "#services",
} as const;

const FLOATING_IMAGES = [
  {
    src: "/images/service-elderly-care.jpg",
    alt: "Caregiver laughing with a senior resident over a photo album",
    targetX: -320,
    targetY: -195,
  },
  {
    src: "/images/service-children-care.jpg",
    alt: "Educator guiding a child in a bright learning space",
    targetX: 330,
    targetY: -200,
  },
  {
    src: "/images/about-care-placeholder.jpg",
    alt: "Caregiver sitting warmly with community elders",
    targetX: -410,
    targetY: 10,
  },
  {
    src: "/images/service-wellbeing.jpg",
    alt: "Supportive one-on-one counselling conversation",
    targetX: 410,
    targetY: 0,
  },
  {
    src: "/images/hero-care-placeholder.jpg",
    alt: "Caregiver walking hand-in-hand with an elderly woman and a child",
    targetX: -310,
    targetY: 205,
  },
  {
    src: "/images/why-choose-joyful.jpg",
    alt: "Smiling older woman and caregiver in a sunlit garden",
    targetX: 320,
    targetY: 200,
  },
] as const;

/**
 * Experience Peace of Mind Today — Scroll-Driven CTA Section
 *
 * Uses deterministic bounding-rect scroll progress with spring smoothing so
 * the central block reaches full opacity before pinning and all six peripheral
 * care photographs bloom outward from the center at compact framing with full
 * opacity when scrolled.
 */
export function PeaceOfMindSection({
  id = "get-involved",
  className,
}: SectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.35,
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      rawProgress.set(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      const element = sectionRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const totalTravel = Math.max(rect.height - viewportHeight * 0.25, 1);
      const traveled = viewportHeight * 0.85 - rect.top;
      const next = Math.min(1, Math.max(0, traveled / totalTravel));

      rawProgress.set(next);
    };

    const handleScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [prefersReducedMotion, rawProgress]);

  const textScale = useTransform(smoothProgress, [0, 0.35], [0.92, 1]);
  const textOpacity = useTransform(smoothProgress, [0, 0.3], [0.35, 1]);

  const cardScale = useTransform(smoothProgress, [0.15, 0.82], [0.6, 1]);
  const cardOpacity = useTransform(smoothProgress, [0.15, 0.62], [0, 1]);
  const spreadFactor = useTransform(smoothProgress, [0.15, 0.82], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby="peace-of-mind-heading"
      className={cn("relative scroll-mt-20 bg-white lg:h-[180vh]", className)}
    >
      {/* Sticky viewport stage on desktop; static flow on mobile/tablet */}
      <div className="relative overflow-hidden py-20 md:py-28 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:justify-center lg:py-0">
        {/* Subtle decorative left/right leaf silhouettes */}
        <svg
          viewBox="0 0 140 320"
          fill="none"
          aria-hidden="true"
          className="text-sage/20 pointer-events-none absolute top-1/2 left-0 hidden h-72 w-auto -translate-y-1/2 lg:block"
        >
          <path
            d="M0 300C68 250 110 175 118 85C72 110 34 156 16 218C8 245 4 274 0 300Z"
            fill="currentColor"
          />
          <path
            d="M0 185C45 148 75 95 82 28C45 48 18 85 6 135C2 152 0 168 0 185Z"
            fill="currentColor"
            opacity="0.65"
          />
        </svg>

        <svg
          viewBox="0 0 140 320"
          fill="none"
          aria-hidden="true"
          className="text-sage/20 pointer-events-none absolute top-1/2 right-0 hidden h-72 w-auto -translate-y-1/2 lg:block"
        >
          <path
            d="M140 300C72 250 30 175 22 85C68 110 106 156 124 218C132 245 136 274 140 300Z"
            fill="currentColor"
          />
          <path
            d="M140 185C95 148 65 95 58 28C95 48 122 85 134 135C138 152 140 168 140 185Z"
            fill="currentColor"
            opacity="0.65"
          />
        </svg>

        {/* Desktop floating scroll-bloom photos */}
        {!prefersReducedMotion && (
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            aria-hidden="true"
          >
            <div className="relative mx-auto h-full max-w-[1360px]">
              {FLOATING_IMAGES.map((item) => (
                <FloatingPhotoCard
                  key={item.src}
                  item={item}
                  spreadFactor={spreadFactor}
                  scale={cardScale}
                  opacity={cardOpacity}
                />
              ))}
            </div>
          </div>
        )}

        {/* Center Text Block */}
        <Container size="wide" className="relative z-20">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { scale: textScale, opacity: textOpacity }
            }
            className="mx-auto max-w-[540px] text-center"
          >
            <p className="typo-label mb-3">Get Involved</p>
            <h2 id="peace-of-mind-heading" className="typo-heading">
              {CTA_CONTENT.heading}
            </h2>
            <p className="typo-body mt-4">{CTA_CONTENT.description}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <ButtonLink
                href={CTA_CONTENT.primaryHref}
                variant="primary"
                size="lg"
              >
                {CTA_CONTENT.primaryLabel}
              </ButtonLink>
              <ButtonLink
                href={CTA_CONTENT.secondaryHref}
                variant="secondary"
                size="lg"
                className="bg-sage/25 text-forest hover:bg-sage/40"
              >
                {CTA_CONTENT.secondaryLabel}
              </ButtonLink>
            </div>
          </motion.div>

          {/* Mobile & tablet photo grid (and reduced-motion desktop fallback) */}
          <div
            className={cn(
              "mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3",
              prefersReducedMotion ? "lg:mt-14 lg:grid-cols-6" : "lg:hidden"
            )}
          >
            {FLOATING_IMAGES.map((item) => (
              <div
                key={item.src}
                className="border-border-light bg-beige relative aspect-square overflow-hidden rounded-xl border shadow-sm"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}

interface FloatingPhotoCardProps {
  item: (typeof FLOATING_IMAGES)[number];
  spreadFactor: ReturnType<typeof useTransform<number, number>>;
  scale: ReturnType<typeof useTransform<number, number>>;
  opacity: ReturnType<typeof useTransform<number, number>>;
}

function FloatingPhotoCard({
  item,
  spreadFactor,
  scale,
  opacity,
}: FloatingPhotoCardProps) {
  const x = useTransform(spreadFactor, (value) => value * item.targetX);
  const y = useTransform(spreadFactor, (value) => value * item.targetY);

  return (
    <motion.div
      style={{ x, y, scale, opacity }}
      className="bg-beige absolute top-1/2 left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[20px] border-4 border-white shadow-md xl:h-44 xl:w-44"
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="176px"
        className="object-cover"
      />
    </motion.div>
  );
}
