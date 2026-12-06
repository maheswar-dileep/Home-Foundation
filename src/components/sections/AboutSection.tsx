import Image from "next/image";
import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import type { SectionProps } from "@/types";

const ABOUT_CONTENT = {
  label: "About us",
  heading: "Care and connection that feels like family",
  paragraphs: [
    "HOME Foundation was established with a simple yet powerful belief: every person deserves the opportunity to learn, grow, contribute, and live with dignity.",
    "Working alongside children with diverse abilities, senior citizens, families, and communities, we integrate professional expertise, mindfulness, and compassion so every day feels meaningful.",
  ],
  ctaLabel: "Discover Our Services",
  ctaHref: "#services",
  primaryImage: {
    src: "/images/about/about-elderly-care.jpg",
    alt: "A smiling caregiver chatting with an elderly woman in a saree and an elderly man in a warm, sunlit living room",
    /** Portrait arch crop of a wide photo: keep the caregiver and the woman in frame. */
    position: "38% 50%",
  },
  secondaryImage: {
    src: "/images/about/about-children-learning.jpg",
    alt: "A teacher smiling as a young girl builds with wooden blocks in a bright classroom",
    position: "56% 50%",
  },
} as const;

/**
 * About Section
 *
 * Implements EldereeLife's asymmetric editorial About layout adapted to
 * HOME Foundation's theme:
 * - Left: Style Script eyebrow ("About us"), Lora 600 heading, two Plus
 *   Jakarta Sans paragraphs, and soft sage pill CTA.
 * - Right: Tall arch-topped care photo paired with a shorter arch-topped
 *   photo, four-point sparkle motif, and circular "Explore Services" badge.
 */
export function AboutSection({ id = "about", className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="about-heading"
      className={cn(
        "relative scroll-mt-20 overflow-hidden bg-white py-20 md:py-28",
        className
      )}
    >
      {/* Subtle botanical line-art accent on the far left edge */}
      <svg
        viewBox="0 0 120 260"
        fill="none"
        aria-hidden="true"
        className="text-sage/35 pointer-events-none absolute top-16 left-0 hidden h-60 w-auto xl:block"
      >
        <path
          d="M-12 68C14 42 54 44 68 74C78 96 62 126 36 130C12 134 -8 112 -12 68Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M12 128C22 152 20 185 2 214"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M-6 178C14 166 40 174 44 196C48 214 32 232 10 230"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <Container size="wide">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Story + Soft Sage Pill CTA */}
          <MotionFade className="lg:col-span-5">
            <p className="typo-label mb-4">{ABOUT_CONTENT.label}</p>
            <h2
              id="about-heading"
              className="font-heading text-forest text-3xl leading-[1.15] font-semibold tracking-tight sm:text-4xl lg:text-[2.875rem]"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-6 space-y-4">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body text-text-secondary text-base leading-relaxed font-medium"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href={ABOUT_CONTENT.ctaHref}
                className="group bg-sage/25 font-body text-forest hover:bg-sage/40 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors sm:text-base"
              >
                <span>{ABOUT_CONTENT.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </MotionFade>

          {/* Right Column: Dual Arch Photographs + Circular Badge + Sparkle */}
          <MotionFade
            delay={0.1}
            className="grid grid-cols-12 items-end gap-4 sm:gap-6 lg:col-span-7"
          >
            {/* Tall Primary Arch Photo */}
            <div className="col-span-7">
              <div className="border-border-light bg-beige relative aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-2xl border shadow-sm">
                <Image
                  src={ABOUT_CONTENT.primaryImage.src}
                  alt={ABOUT_CONTENT.primaryImage.alt}
                  style={{
                    objectPosition: ABOUT_CONTENT.primaryImage.position,
                  }}
                  fill
                  sizes="(max-width: 1024px) 58vw, 34vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Stack: Circular Explore Services Badge + Sparkle + Shorter Arch */}
            <div className="relative col-span-5 flex flex-col items-center gap-6 sm:gap-8">
              {/* Four-point botanical star accent */}
              <svg
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="text-forest pointer-events-none absolute top-[32%] -left-5 z-10 h-7 w-7 sm:-left-6 sm:h-8 sm:w-8"
              >
                <path
                  d="M16 0C17.2 9.5 22.5 14.8 32 16C22.5 17.2 17.2 22.5 16 32C14.8 22.5 9.5 17.2 0 16C9.5 14.8 14.8 9.5 16 0Z"
                  fill="currentColor"
                />
              </svg>

              {/* Circular "Explore Services" Stamp Badge */}
              <Link
                href="#services"
                aria-label="Explore our services"
                className="group relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28"
              >
                <span
                  className="border-forest/45 absolute inset-0 rounded-full border transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                />
                <span
                  className="border-forest/35 absolute inset-0 translate-x-1 -translate-y-0.5 rounded-full border transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
                  aria-hidden="true"
                />
                <span className="font-body text-forest absolute -top-0.5 right-0 bg-white px-1 text-[11px] leading-tight font-semibold sm:text-xs">
                  Explore
                  <br />
                  Services
                </span>
                <ArrowDownLeft
                  className="text-forest mt-2 mr-2 h-5 w-5 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              {/* Shorter Secondary Arch Photo */}
              <div className="border-border-light bg-beige relative aspect-[4/4.6] w-full overflow-hidden rounded-t-full rounded-b-2xl border shadow-sm">
                <Image
                  src={ABOUT_CONTENT.secondaryImage.src}
                  alt={ABOUT_CONTENT.secondaryImage.alt}
                  style={{
                    objectPosition: ABOUT_CONTENT.secondaryImage.position,
                  }}
                  fill
                  sizes="(max-width: 1024px) 42vw, 24vw"
                  className="object-cover"
                />
              </div>
            </div>
          </MotionFade>
        </div>
      </Container>
    </section>
  );
}
