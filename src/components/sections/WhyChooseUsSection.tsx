import Image from "next/image";
import { Award, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MotionFade } from "@/components/ui/MotionFade";
import type { SectionProps } from "@/types";

/**
 * Why Choose Us Section
 *
 * Implements EldereeLife's four-column bento layout adapted to HOME Foundation:
 * - Centered Style Script eyebrow ("Why choose us"), Fraunces 600 headline
 *   ("Your trust is earned — not assumed"), and Plus Jakarta Sans intro.
 * - Card 1: Full-bleed portrait photo with deep forest gradient & white CTA.
 * - Card 2: White card highlighting person-centred & evidence-based standards.
 * - Card 3: White card highlighting qualified, compassionate professionals.
 * - Card 4: White card highlighting community care with bottom care visual & CTA.
 */
export function WhyChooseUsSection({
  id = "why-choose-us",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="why-choose-heading"
      className={cn("bg-beige/55 scroll-mt-20 py-20 md:py-28", className)}
    >
      <Container size="wide">
        {/* Centered Header */}
        <MotionFade className="mx-auto max-w-2xl text-center">
          <p className="typo-label mb-3">Why choose us</p>
          <h2 id="why-choose-heading" className="typo-heading">
            Your trust is earned — not assumed
          </h2>
          <p className="typo-body mt-4">
            Choosing care and support for a loved one is never easy — so we make
            it easier by providing safety, dignity, and compassionate guidance
            every day.
          </p>
        </MotionFade>

        {/* Four-Column Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {/* Card 1: Full-bleed Photo Card with Dark Forest Gradient */}
          <MotionFade
            delay={0.04}
            className="bg-forest-dark relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[20px] shadow-sm"
          >
            <Image
              src="/images/why-choose-joyful.jpg"
              alt="Smiling older woman and young caregiver laughing together in a sunlit garden"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center"
            />
            <div
              className="from-forest-dark/10 via-forest-dark/35 to-forest-dark/95 pointer-events-none absolute inset-0 bg-gradient-to-b"
              aria-hidden="true"
            />
            <div className="relative z-10 p-6 sm:p-7">
              <h3 className="font-heading text-text-on-dark text-2xl leading-snug font-semibold">
                Joyful Living Every Single Day
              </h3>
              <div className="mt-5">
                <ButtonLink
                  href="#services"
                  variant="outline"
                  size="md"
                  className="text-forest hover:bg-cream border-transparent bg-white"
                >
                  Our services
                </ButtonLink>
              </div>
            </div>
          </MotionFade>

          {/* Card 2: Trust Meets Excellence (White Card with Laurel Crest Graphic) */}
          <MotionFade
            delay={0.1}
            className="border-border-light flex min-h-[420px] flex-col justify-between rounded-[20px] border bg-white p-6 shadow-sm sm:p-7"
          >
            <h3 className="font-heading text-forest text-2xl leading-snug font-semibold">
              Trust Meets Excellence
            </h3>

            {/* Decorative Botanical Trust Crest */}
            <div
              className="my-6 flex items-center justify-center"
              aria-hidden="true"
            >
              <div className="bg-cream ring-border relative flex h-36 w-36 items-center justify-center rounded-full ring-1">
                <div className="bg-beige text-forest flex h-24 w-24 items-center justify-center rounded-full">
                  <Award className="h-10 w-10 stroke-[1.6]" />
                </div>
                <span className="bg-forest font-body text-text-on-dark absolute -bottom-2 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase">
                  Person-Centred
                </span>
              </div>
            </div>

            <p className="font-body text-text-secondary text-sm leading-relaxed font-medium">
              Guided by evidence-based practices and mindfulness-informed care
              that uphold the highest standards in safety and dignity.
            </p>
          </MotionFade>

          {/* Card 3: Qualified. Compassionate. Supportive. */}
          <MotionFade
            delay={0.16}
            className="border-border-light flex min-h-[420px] flex-col justify-between rounded-[20px] border bg-white p-6 shadow-sm sm:p-7"
          >
            <h3 className="font-heading text-forest text-2xl leading-snug font-semibold">
              Qualified. Compassionate. Supportive.
            </h3>

            {/* Botanical Icon Cluster */}
            <div
              className="my-6 flex items-center justify-center gap-3"
              aria-hidden="true"
            >
              <div className="bg-cream text-forest ring-border flex h-14 w-14 items-center justify-center rounded-2xl ring-1">
                <ShieldCheck className="h-6 w-6 stroke-[1.6]" />
              </div>
              <div className="bg-forest text-text-on-dark flex h-16 w-16 -translate-y-2 items-center justify-center rounded-2xl shadow-sm">
                <HeartHandshake className="h-7 w-7 stroke-[1.6]" />
              </div>
              <div className="bg-beige text-forest ring-border flex h-14 w-14 items-center justify-center rounded-2xl ring-1">
                <Sparkles className="h-6 w-6 stroke-[1.6]" />
              </div>
            </div>

            <p className="font-body text-text-secondary text-sm leading-relaxed font-medium">
              The kind of care that puts families at ease — thoughtful, skilled,
              and delivered from the heart.
            </p>
          </MotionFade>

          {/* Card 4: Inclusive Support & Bottom Photo Strip */}
          <MotionFade
            delay={0.22}
            className="border-border-light flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[20px] border bg-white shadow-sm"
          >
            <div className="p-6 sm:p-7">
              <h3 className="font-heading text-forest text-2xl leading-snug font-semibold">
                All-Age Inclusive Care
              </h3>
              <p className="font-body text-text-secondary mt-3 text-sm leading-relaxed font-medium">
                Supporting senior citizens and children with diverse abilities
                through tailored programmes, so every family feels supported.
              </p>
              <div className="mt-5">
                <ButtonLink
                  href="#contact"
                  variant="outline"
                  size="md"
                  className="text-forest"
                >
                  Partner With Us
                </ButtonLink>
              </div>
            </div>

            <div className="bg-beige relative mx-4 mb-4 h-36 overflow-hidden rounded-2xl">
              <Image
                src="/images/about-care-placeholder.jpg"
                alt="Caregiver engaging warmly with older adults in a bright community space"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center"
              />
            </div>
          </MotionFade>
        </div>
      </Container>
    </section>
  );
}
