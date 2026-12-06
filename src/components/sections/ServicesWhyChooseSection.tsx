import Image from "next/image";
import { HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MotionFade } from "@/components/ui/MotionFade";
import type { SectionProps } from "@/types";

/** Key differentiators from the live site (docs/FOUNDATION_PROFILE.md §6). */
const REASONS = [
  {
    title: "Person-centred approach",
    description:
      "Every programme is shaped around the individual — their strengths, pace, comfort, and goals.",
    icon: HeartHandshake,
  },
  {
    title: "Qualified professionals",
    description:
      "Counsellors, psychologists, and trainers who bring both expertise and genuine kindness.",
    icon: ShieldCheck,
  },
  {
    title: "Evidence-based & mindful",
    description:
      "Proven practices combined with mindfulness-informed care for lasting wellbeing.",
    icon: Leaf,
  },
] as const;

/**
 * Services Page — Section 3: Why Choose Us
 *
 * EldereeLife layout: left column (eyebrow, heading, three icon reasons) beside
 * a large rounded photograph, followed by a full-width deep forest consultation
 * banner with a white pill CTA.
 */
export function ServicesWhyChooseSection({
  id = "why-home",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="services-why-heading"
      className={cn(
        "relative overflow-hidden bg-white pt-4 pb-16 md:pb-20 lg:pt-20 lg:pb-40",
        className
      )}
    >
      {/* Decorative botanical silhouettes */}
      <svg
        viewBox="0 0 140 320"
        fill="none"
        aria-hidden="true"
        className="text-sage/20 pointer-events-none absolute top-10 left-0 hidden h-72 w-auto xl:block"
      >
        <path
          d="M0 300C68 250 110 175 118 85C72 110 34 156 16 218C8 245 4 274 0 300Z"
          fill="currentColor"
        />
      </svg>
      <svg
        viewBox="0 0 140 320"
        fill="none"
        aria-hidden="true"
        className="text-sage/20 pointer-events-none absolute right-0 bottom-24 hidden h-72 w-auto xl:block"
      >
        <path
          d="M140 300C72 250 30 175 22 85C68 110 106 156 124 218C132 245 136 274 140 300Z"
          fill="currentColor"
        />
      </svg>

      <Container size="wide" className="relative z-10">
        <div className="flex flex-col gap-10 lg:gap-24">
          {/* Top content: reasons + photo */}
          <div className="flex flex-col gap-8 md:flex-row md:items-stretch md:justify-between lg:items-start">
            <MotionFade className="flex w-full flex-col gap-8 md:w-[57%] lg:w-[53%] lg:max-w-[545px] lg:gap-14">
              <div>
                <p className="typo-label mb-3">Why choose us</p>
                <h2 id="services-why-heading" className="typo-heading">
                  Why families choose HOME Foundation
                </h2>
              </div>

              <ul className="flex flex-col gap-5 md:gap-6 lg:gap-8">
                {REASONS.map((reason) => {
                  const Icon = reason.icon;
                  return (
                    <li key={reason.title} className="flex items-start gap-4">
                      <span
                        className="bg-accent-soft/60 text-forest mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full lg:h-12 lg:w-12"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5 stroke-[1.7] lg:h-6 lg:w-6" />
                      </span>
                      <div>
                        <h3 className="font-heading text-forest text-xl font-semibold">
                          {reason.title}
                        </h3>
                        <p className="font-body text-text-secondary mt-1.5 text-base leading-relaxed font-medium">
                          {reason.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </MotionFade>

            <MotionFade
              delay={0.1}
              className="relative aspect-[1.15] w-full overflow-hidden rounded-[20px] md:aspect-auto md:w-[40%] lg:aspect-[1.15] lg:w-1/2"
            >
              <Image
                src="/images/about-care-placeholder.jpg"
                alt="Caregiver sitting warmly with smiling senior community members"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </MotionFade>
          </div>

          {/* Bottom content: consultation banner */}
          <MotionFade className="bg-forest-dark flex flex-col items-start gap-7 rounded-xl p-6 md:flex-row md:items-center md:justify-between md:gap-6 md:rounded-2xl md:p-8 lg:rounded-[20px] lg:p-[60px]">
            <div className="flex w-full max-w-[493px] flex-col gap-4">
              <p className="font-heading text-text-on-dark text-2xl leading-snug font-semibold sm:text-3xl">
                Not sure which programme is right?
              </p>
              <p className="font-body text-text-on-dark/85 text-base leading-relaxed">
                Every person and every family is different. Talk to us for a
                friendly, no-pressure conversation — we&apos;ll help you find
                the right support.
              </p>
            </div>
            <ButtonLink
              href="/contact"
              variant="outline"
              size="lg"
              className="text-forest hover:bg-cream shrink-0 border-transparent bg-white"
            >
              Book a consultation
            </ButtonLink>
          </MotionFade>
        </div>
      </Container>
    </section>
  );
}
