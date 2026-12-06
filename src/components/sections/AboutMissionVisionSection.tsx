import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";

/**
 * About Page — Sections 4 & 5: Our Mission & Our Vision
 *
 * Uses HOME Foundation's verified mission and vision statements from
 * https://homefoundation.in/ in EldereeLife's alternating split layout.
 */
export function AboutMissionVisionSection() {
  return (
    <div className="bg-white">
      {/* Section 4: Our Mission (Photo Left + Copy Right) */}
      <section aria-labelledby="mission-heading" className="py-16 md:py-24">
        <Container size="wide">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <MotionFade className="lg:col-span-6">
              <div className="border-border-light bg-beige relative aspect-[4/3.5] w-full overflow-hidden rounded-[24px] border shadow-sm">
                <Image
                  src="/images/service-elderly-care.jpg"
                  alt="Caregiver and older gentleman sharing a warm laugh over a family photo album"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </MotionFade>

            <MotionFade delay={0.1} className="lg:col-span-6">
              <p className="typo-label mb-3">Our mission</p>
              <h2 id="mission-heading" className="typo-heading">
                Caring for Communities With Heart and Purpose
              </h2>
              <div className="mt-5 space-y-4">
                <p className="typo-body">
                  HOME exists to empower adaptive thinkers and individuals in
                  need by providing person-centred support, mindfulness-based
                  wellbeing programmes, professional training, skill
                  development, counselling, and advocacy.
                </p>
                <p className="typo-body">
                  Every programme is thoughtfully tailored to promote
                  independence, self-confidence, and meaningful participation in
                  society for both children with diverse abilities and senior
                  citizens.
                </p>
              </div>
            </MotionFade>
          </div>
        </Container>
      </section>

      {/* Section 5: Our Vision (Copy Left + Photo Right) */}
      <section
        aria-labelledby="vision-heading"
        className="pt-8 pb-20 md:pt-12 md:pb-28"
      >
        <Container size="wide">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <MotionFade className="order-2 lg:order-1 lg:col-span-6">
              <p className="typo-label mb-3">Our vision</p>
              <h2 id="vision-heading" className="typo-heading">
                Empowering Adaptive Thinkers, Enriching Lives.
              </h2>
              <div className="mt-5 space-y-4">
                <p className="typo-body">
                  To create an inclusive society where every individual has the
                  opportunity to realize their potential, participate fully in
                  community life, and live with confidence, dignity, and
                  purpose.
                </p>
                <p className="typo-body">
                  We envision a world where adaptive thinking is celebrated,
                  diversity is the norm, and no one is left behind.
                </p>
              </div>
            </MotionFade>

            <MotionFade
              delay={0.1}
              className="order-1 lg:order-2 lg:col-span-6"
            >
              <div className="border-border-light bg-beige relative aspect-[4/3.5] w-full overflow-hidden rounded-[24px] border shadow-sm">
                <Image
                  src="/images/service-children-care.jpg"
                  alt="Educator gently guiding a smiling young child with wooden blocks"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </MotionFade>
          </div>
        </Container>
      </section>
    </div>
  );
}
