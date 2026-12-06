import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { ServicesTabs } from "@/components/sections/ServicesTabs";
import { SERVICES } from "@/config/services";
import type { SectionProps } from "@/types";

/**
 * Our Services Section (home)
 *
 * Centred eyebrow + Lora heading, then a tabbed explorer: "Service 0X" cards
 * switch the split image + "What's included" panel below.
 */
export function ServicesSection({ id = "services", className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="services-heading"
      className={cn("scroll-mt-20 bg-white py-16 md:py-24", className)}
    >
      <Container size="wide">
        <MotionFade className="mx-auto max-w-3xl text-center">
          <p className="typo-label mb-3">Our Services</p>
          <h2
            id="services-heading"
            className="font-heading text-forest text-[1.75rem] leading-[1.2] font-semibold sm:text-[2rem] lg:text-[2.5rem]"
          >
            Caring support for every stage of life
          </h2>
        </MotionFade>

        <MotionFade className="mt-10 md:mt-12">
          <ServicesTabs services={SERVICES} />
        </MotionFade>
      </Container>
    </section>
  );
}
