import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { SectionProps } from "@/types";

const HERO_CONTENT = {
  headline: "Where every life feels truly at home.",
  ctaLabel: "Get Involved",
  ctaHref: "#get-involved",
  scrollLabel: "Scroll down",
  scrollHref: "#about",
  imageAlt:
    "A smiling caregiver walking arm in arm with an elderly woman in a white saree through a lush Kerala garden",
} as const;

/**
 * Art-directed hero imagery: a separate crop per device shape so the two
 * subjects stay in frame. Only the matching source is downloaded.
 */
const HERO_IMAGES = {
  laptop: { src: "/images/hero/landing-laptop.jpg", width: 2976, height: 1440 },
  tablet: { src: "/images/hero/landing-tablet.jpg", width: 1696, height: 2528 },
  mobile: { src: "/images/hero/landing-mobile.jpg", width: 1408, height: 3040 },
} as const;

function HeroPicture() {
  const common = { alt: HERO_CONTENT.imageAlt, sizes: "100vw" };
  const {
    props: { srcSet: laptopSrcSet },
  } = getImageProps({ ...common, ...HERO_IMAGES.laptop });
  const {
    props: { srcSet: tabletSrcSet },
  } = getImageProps({ ...common, ...HERO_IMAGES.tablet });
  const {
    props: { srcSet: mobileSrcSet, ...imgProps },
  } = getImageProps({ ...common, ...HERO_IMAGES.mobile });

  return (
    <picture>
      {/* Desktops, landscape tablets and landscape phones */}
      <source
        media="(min-width: 1024px), (orientation: landscape)"
        srcSet={laptopSrcSet}
      />
      {/* Portrait tablets */}
      <source media="(min-width: 640px)" srcSet={tabletSrcSet} />
      {/* Portrait phones (fallback) */}
      <img
        {...imgProps}
        srcSet={mobileSrcSet}
        alt={HERO_CONTENT.imageAlt}
        // <picture> only ever fetches the one matching source, so eager +
        // high priority is safe here and speeds up this LCP image.
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[50%_45%] lg:object-[60%_50%]"
      />
    </picture>
  );
}

/**
 * Hero Section
 *
 * Full-bleed viewport hero seated under the transparent fixed navbar.
 * Desktop: Lora headline + CTA on the left, clear of the subjects on the
 * right. Phones/tablets: copy sits at the top over the foliage so faces
 * (around 40% down the portrait crops) stay visible.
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
      {/* Full-bleed, art-directed background photography */}
      <HeroPicture />

      {/* Top + edge gradient scrim keeping center subjects bright while ensuring contrast */}
      <div
        className="hero-scrim pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />

      <Container
        size="wide"
        className="relative z-20 flex flex-1 flex-col justify-start pt-32 pb-28 sm:justify-center sm:pt-24 lg:pt-20 lg:pb-24"
      >
        {/* Headline + CTA: top-centred on phones; vertically centred on the left from tablets up */}
        <div className="animate-hero-rise mx-auto max-w-[440px] text-center sm:mx-0 sm:max-w-[340px] sm:text-left lg:max-w-[440px]">
          <h1 className="font-heading text-text-on-dark text-4xl leading-[1.12] font-medium tracking-tight sm:text-[2.75rem] lg:text-[3.5rem]">
            {HERO_CONTENT.headline}
          </h1>

          <div className="mt-7 flex justify-center sm:justify-start">
            <ButtonLink href={HERO_CONTENT.ctaHref} variant="primary" size="lg">
              {HERO_CONTENT.ctaLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>

      {/* Centre-bottom scroll cue: outlined pill with a periodically bouncing arrow */}
      <div
        className="animate-hero-rise absolute inset-x-0 bottom-8 z-20 flex justify-center sm:bottom-10"
        style={{ animationDelay: "200ms" }}
      >
        <Link
          href={HERO_CONTENT.scrollHref}
          className="group font-body text-text-on-dark hover:border-text-on-dark hover:bg-forest-dark/55 bg-forest-dark/35 inline-flex items-center gap-2 rounded-full border border-white/60 py-1.5 pr-1.5 pl-4 text-[0.8125rem] font-semibold tracking-tight backdrop-blur-md transition-colors"
        >
          <span>{HERO_CONTENT.scrollLabel}</span>
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full border border-white/50 transition-colors group-hover:border-white"
            aria-hidden="true"
          >
            <ArrowDown className="animate-scroll-cue h-3.5 w-3.5" />
          </span>
        </Link>
      </div>
    </section>
  );
}
