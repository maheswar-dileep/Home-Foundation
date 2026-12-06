import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";

/**
 * About Page — Section 3: Our Approach Showcase
 */
export function AboutApproachSection() {
  return (
    <section
      aria-labelledby="approach-heading"
      className="bg-cream py-20 md:py-28"
    >
      <Container size="wide">
        <MotionFade className="mx-auto max-w-3xl text-center">
          <p className="typo-label mb-3">Our approach</p>
          <h2 id="approach-heading" className="typo-heading">
            Compassionate care approach for every generation
          </h2>
          <p className="typo-body mt-4">
            At HOME Foundation, care is more than assistance — it is about
            meaningful moments and lasting dignity. Integrating mindfulness,
            evidence-based practices, and compassion, we help individuals live
            confidently and feel valued.
          </p>
        </MotionFade>

        <MotionFade delay={0.1} className="mt-12 md:mt-14">
          <div className="border-border-light bg-beige relative aspect-[16/9] w-full overflow-hidden rounded-[24px] border shadow-sm lg:aspect-[16/7.5]">
            <Image
              src="/images/about-care-placeholder.jpg"
              alt="Compassionate caregiver seated with older community members in a warm sunlit room"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              className="from-forest-dark/30 pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
        </MotionFade>
      </Container>
    </section>
  );
}
