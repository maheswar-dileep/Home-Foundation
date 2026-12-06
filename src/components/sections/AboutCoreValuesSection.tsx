import Image from "next/image";
import { Award, Heart, ShieldCheck, SunMedium } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";

const LEFT_VALUES = [
  {
    title: "Family-First Care",
    description:
      "We treat every individual like family — with warmth, respect, dignity, compassion, and kindness.",
    icon: Heart,
  },
  {
    title: "Trust & Reliability",
    description:
      "Building confidence through qualified professionals, evidence-based practices, and dependable support.",
    icon: ShieldCheck,
  },
] as const;

const RIGHT_VALUES = [
  {
    title: "Joyful Daily Living",
    description:
      "Enriching lives with companionship, mindfulness-informed care, and meaningful community experiences.",
    icon: SunMedium,
  },
  {
    title: "Inclusive Empowerment",
    description:
      "Celebrating adaptive thinking and diverse abilities so every person can participate with confidence.",
    icon: Award,
  },
] as const;

/**
 * About Page — Section 6: Core Values
 *
 * Implements EldereeLife's soft gradient Core Values layout:
 * centered header above two value cards on the left, a central tall
 * care photograph, and two value cards on the right.
 */
export function AboutCoreValuesSection() {
  return (
    <section
      aria-labelledby="values-heading"
      className="from-beige/75 via-cream relative overflow-hidden bg-gradient-to-b to-white py-20 md:py-28"
    >
      {/* Subtle botanical silhouettes on left & right edges */}
      <svg
        viewBox="0 0 120 280"
        fill="none"
        aria-hidden="true"
        className="text-sage/20 pointer-events-none absolute top-24 left-0 hidden h-64 w-auto xl:block"
      >
        <path
          d="M0 260C55 215 92 152 98 75C58 96 28 135 12 188C5 212 2 236 0 260Z"
          fill="currentColor"
        />
      </svg>
      <svg
        viewBox="0 0 120 280"
        fill="none"
        aria-hidden="true"
        className="text-sage/20 pointer-events-none absolute top-24 right-0 hidden h-64 w-auto xl:block"
      >
        <path
          d="M120 260C65 215 28 152 22 75C62 96 92 135 108 188C115 212 118 236 120 260Z"
          fill="currentColor"
        />
      </svg>

      <Container size="wide" className="relative z-10">
        <MotionFade className="mx-auto max-w-2xl text-center">
          <p className="typo-label mb-3">Core values</p>
          <h2 id="values-heading" className="typo-heading">
            The Values That Guide Us
          </h2>
          <p className="typo-body mt-4">
            Our values shape the way we care, ensuring every child, senior
            citizen, and family feels respected, supported, and truly at home.
          </p>
        </MotionFade>

        {/* 2 Cards Left + Central Photo + 2 Cards Right */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:mt-14 lg:grid-cols-12">
          {/* Left Card Column */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            {LEFT_VALUES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionFade
                  key={item.title}
                  delay={idx * 0.08}
                  className="border-border-light flex flex-1 flex-col justify-between rounded-[20px] border bg-white p-6 shadow-sm sm:p-7"
                >
                  <span className="bg-sage-light text-forest inline-flex h-11 w-11 items-center justify-center rounded-xl">
                    <Icon className="h-5 w-5 stroke-[1.7]" aria-hidden="true" />
                  </span>
                  <div className="mt-6">
                    <h3 className="font-heading text-forest text-xl font-semibold">
                      {item.title}
                    </h3>
                    <p className="font-body text-text-secondary mt-2 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </MotionFade>
              );
            })}
          </div>

          {/* Center Care Photo */}
          <MotionFade delay={0.12} className="lg:col-span-4">
            <div className="border-border-light bg-beige relative h-full min-h-[340px] w-full overflow-hidden rounded-[22px] border shadow-sm lg:min-h-[440px]">
              <Image
                src="/images/service-wellbeing.jpg"
                alt="Compassionate counselor having a supportive one-on-one conversation"
                fill
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover object-center"
              />
            </div>
          </MotionFade>

          {/* Right Card Column */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            {RIGHT_VALUES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionFade
                  key={item.title}
                  delay={0.16 + idx * 0.08}
                  className="border-border-light flex flex-1 flex-col justify-between rounded-[20px] border bg-white p-6 shadow-sm sm:p-7"
                >
                  <span className="bg-sage-light text-forest inline-flex h-11 w-11 items-center justify-center rounded-xl">
                    <Icon className="h-5 w-5 stroke-[1.7]" aria-hidden="true" />
                  </span>
                  <div className="mt-6">
                    <h3 className="font-heading text-forest text-xl font-semibold">
                      {item.title}
                    </h3>
                    <p className="font-body text-text-secondary mt-2 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </MotionFade>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
