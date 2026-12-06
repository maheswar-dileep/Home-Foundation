import Image from "next/image";
import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface PageHeroAction {
  label: string;
  href: string;
}

interface PageHeroHighlight {
  icon: LucideIcon;
  title: string;
  text: string;
}

interface PageHeroProps {
  /** Short Style Script eyebrow, also used as the breadcrumb's current page. */
  label: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
    /** CSS object-position, to keep faces in frame. Defaults to center. */
    position?: string;
  };
  primaryAction?: PageHeroAction;
  secondaryAction?: PageHeroAction;
  /** Small floating card over the photo's lower-left corner. */
  highlight?: PageHeroHighlight;
  headingId?: string;
  className?: string;
}

/**
 * Shared inner-page header (About, Services, Contact).
 *
 * Calm split layout: breadcrumb, eyebrow, Lora title and intro in dark
 * forest on a soft cream ground (high contrast, no text over photos), beside
 * an organic leaf-cornered photograph with an optional floating highlight.
 */
export function PageHero({
  label,
  title,
  description,
  image,
  primaryAction,
  secondaryAction,
  highlight,
  headingId = "page-heading",
  className,
}: PageHeroProps) {
  const HighlightIcon = highlight?.icon;

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "bg-cream relative overflow-hidden pt-20 pb-14 md:pb-20 lg:pb-24",
        className
      )}
    >
      {/* Soft botanical glow + leaf accent */}
      <div
        className="bg-sage-light pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full opacity-70 blur-3xl"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 140 320"
        fill="none"
        aria-hidden="true"
        className="text-sage/15 pointer-events-none absolute bottom-0 left-0 hidden h-64 w-auto lg:block"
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

      {/* Breadcrumb bar directly under the fixed navbar */}
      <div className="border-border relative z-10 border-b">
        <Container size="wide" className="py-3">
          <nav aria-label="Breadcrumb">
            <ol className="font-body text-text-muted flex items-center gap-1.5 text-sm font-medium">
              <li>
                <Link href="/" className="hover:text-forest transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-forest font-semibold">
                {label}
              </li>
            </ol>
          </nav>
        </Container>
      </div>

      <Container size="wide" className="relative z-10 pt-10 sm:pt-12 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Copy */}
          <div className="animate-hero-rise lg:col-span-6">
            <p className="typo-label mb-3">{label}</p>
            <h1 id={headingId} className="typo-hero max-w-xl">
              {title}
            </h1>
            <p className="typo-body mt-5 max-w-lg">{description}</p>

            {(primaryAction || secondaryAction) && (
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {primaryAction && (
                  <ButtonLink href={primaryAction.href} size="lg">
                    {primaryAction.label}
                  </ButtonLink>
                )}
                {secondaryAction && (
                  <ButtonLink
                    href={secondaryAction.href}
                    variant="outline"
                    size="lg"
                    className="text-forest"
                  >
                    {secondaryAction.label}
                  </ButtonLink>
                )}
              </div>
            )}
          </div>

          {/* Photo */}
          <div
            className="animate-hero-rise relative lg:col-span-6"
            style={{ animationDelay: "120ms" }}
          >
            <div className="bg-beige relative aspect-[4/3] w-full overflow-hidden rounded-[28px] shadow-md sm:aspect-[16/11] lg:aspect-[5/4] lg:rounded-tl-[140px]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                style={{ objectPosition: image.position ?? "center" }}
              />
            </div>

            {highlight && HighlightIcon && (
              <div className="border-border-light mt-4 flex items-center gap-3.5 rounded-2xl border bg-white p-4 shadow-md sm:absolute sm:bottom-6 sm:left-6 sm:mt-0 sm:max-w-[290px] lg:-left-10">
                <span
                  className="bg-forest text-text-on-dark flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  aria-hidden="true"
                >
                  <HighlightIcon className="h-5 w-5 stroke-[1.8]" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-forest text-lg leading-tight font-semibold">
                    {highlight.title}
                  </p>
                  <p className="font-body text-text-secondary mt-0.5 text-sm leading-snug">
                    {highlight.text}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
