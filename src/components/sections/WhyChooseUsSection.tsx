import Image from "next/image";
import { ClipboardCheck, ShieldCheck, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import type { SectionProps } from "@/types";

/** Differentiators from the live site (docs/FOUNDATION_PROFILE.md §6). */
const REASONS = [
  {
    title: "Qualified, caring professionals",
    description:
      "Counsellors, psychologists, and trainers who bring professional expertise together with genuine kindness and patience.",
    icon: ShieldCheck,
  },
  {
    title: "Person-centred programmes",
    description:
      "Every programme is shaped around the individual — their strengths, needs, pace, and comfort — never a one-size-fits-all plan.",
    icon: ClipboardCheck,
  },
  {
    title: "Families & communities, together",
    description:
      "We work alongside families, caregivers, and local communities so support continues well beyond our sessions.",
    icon: Users,
  },
] as const;

/**
 * Why Choose Us Section
 *
 * Centred eyebrow + two-line Lora heading, then a split layout: a large
 * rounded photograph on the left and a stacked list of reasons on the right,
 * each with a forest icon disc, title, description, and hairline divider.
 */
export function WhyChooseUsSection({
  id = "why-choose-us",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="why-choose-heading"
      className={cn("scroll-mt-20 bg-white py-16 md:py-20 lg:py-16", className)}
    >
      <Container size="wide">
        <MotionFade className="mx-auto max-w-3xl text-center">
          <p className="typo-label mb-3">Why choose us</p>
          <h2
            id="why-choose-heading"
            className="font-heading text-forest text-[1.75rem] leading-[1.2] font-semibold sm:text-[2rem] lg:text-[2.5rem]"
          >
            Because every person deserves care{" "}
            <br className="hidden sm:block" />
            that truly understands them.
          </h2>
        </MotionFade>

        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-12 xl:gap-16">
          {/* Photo: square on desktop; the in-flow spacer sets the shape and
              the photo fills the column, so it stays aligned with the list. */}
          <MotionFade className="w-full lg:col-span-5 lg:h-full">
            <div className="bg-beige relative h-full w-full overflow-hidden rounded-[20px] shadow-sm">
              <div
                className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-square"
                aria-hidden="true"
              />
              <Image
                src="/images/why-choose-us/why-choose-garden.jpg"
                alt="An elderly woman in a saree and a smiling young volunteer potting flowers together in a lush garden"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-[50%_35%]"
              />
            </div>
          </MotionFade>

          {/* Reasons: spread to the photo's height on desktop */}
          <ul className="flex flex-col lg:col-span-7 lg:h-full lg:justify-between">
            {REASONS.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <li
                  key={reason.title}
                  className={cn(
                    "border-border border-b pb-5 lg:pb-4",
                    index > 0 && "pt-5 lg:pt-4"
                  )}
                >
                  <MotionFade delay={index * 0.08}>
                    <span
                      className="bg-forest text-sage-light flex h-10 w-10 items-center justify-center rounded-full"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5 stroke-[1.8]" />
                    </span>
                    <h3 className="font-heading text-forest mt-3 text-xl leading-snug font-medium sm:text-[1.375rem]">
                      {reason.title}
                    </h3>
                    <p className="font-body text-text-secondary mt-1.5 max-w-xl text-[0.9375rem] leading-relaxed sm:text-base">
                      {reason.description}
                    </p>
                  </MotionFade>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
