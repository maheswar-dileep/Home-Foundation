import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";

const RESPECT_PILLARS = [
  {
    text: "Care with warmth, respect, and kindness",
    icon: Heart,
  },
  {
    text: "Empowering adaptive thinkers and seniors alike",
    icon: ShieldCheck,
  },
  {
    text: "Enriching lives with meaningful experiences",
    icon: Sparkles,
  },
] as const;

/**
 * About Page — Section 2: Respect & Compassion Split Section
 */
export function AboutRespectSection() {
  return (
    <section
      aria-labelledby="respect-heading"
      className="bg-white py-20 md:py-28"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Content Block */}
          <MotionFade className="lg:col-span-6">
            <h2 id="respect-heading" className="typo-heading">
              Providing care with respect and compassion
            </h2>
            <p className="typo-body mt-4 max-w-xl">
              At HOME Foundation, we help children with diverse abilities and
              senior citizens thrive with dignity, providing person-centred
              support and true community belonging.
            </p>

            <ul className="mt-8 space-y-4">
              {RESPECT_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.text} className="flex items-center gap-3.5">
                    <span
                      className="bg-sage-light text-forest flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                      aria-hidden="true"
                    >
                      <Icon className="h-4.5 w-4.5 stroke-[1.7]" />
                    </span>
                    <span className="font-body text-forest text-sm font-semibold sm:text-base">
                      {item.text}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-9">
              <Link
                href="/#services"
                className="group bg-sage-light font-body text-forest hover:bg-sage/35 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors sm:text-base"
              >
                <span>Explore our programmes</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </MotionFade>

          {/* Right Tall Image + Floating Verified Impact Badge */}
          <MotionFade delay={0.1} className="relative lg:col-span-6">
            <div className="border-border-light bg-beige relative aspect-[4/4.3] w-full overflow-hidden rounded-[24px] border shadow-sm">
              <Image
                src="/images/why-choose-joyful.jpg"
                alt="Smiling older woman and caregiver walking in a sunlit garden courtyard"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Verified community impact overlay card */}
            <div className="border-border-light mt-4 rounded-2xl border bg-white p-5 shadow-md sm:absolute sm:right-6 sm:bottom-6 sm:mt-0 sm:max-w-xs">
              <p className="font-heading text-forest text-2xl font-semibold">
                500+ Lives Empowered
              </p>
              <p className="font-body text-text-secondary mt-1 text-xs leading-relaxed font-medium">
                100% person-centred care across 50+ workshops, counselling, and
                community programmes.
              </p>
            </div>
          </MotionFade>
        </div>
      </Container>
    </section>
  );
}
