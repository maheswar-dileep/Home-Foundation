import Image from "next/image";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { ContactForm } from "@/components/sections/ContactForm";
import type { SectionProps } from "@/types";

/**
 * Contact Page — Section 2: Drop Us a Message
 *
 * EldereeLife split layout: soft rounded form card on the left and a
 * full-height rounded care photograph stretching alongside it on desktop.
 */
export function ContactFormSection({
  id = "message",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="contact-form-heading"
      className={cn("scroll-mt-20 bg-white pb-20 md:pb-28", className)}
    >
      <Container size="wide">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:justify-between">
          <MotionFade className="border-border-light bg-cream w-full rounded-[24px] border p-6 sm:p-10 lg:w-[52%] lg:p-12">
            <p className="typo-label mb-3">Write to us</p>
            <h2 id="contact-form-heading" className="typo-heading">
              Send us a message
            </h2>
            <p className="typo-body mt-3">
              Share a few details and our team will get back to you personally.
            </p>

            <ContactForm />
          </MotionFade>

          <MotionFade
            delay={0.1}
            className="relative hidden overflow-hidden rounded-[24px] lg:block lg:w-[46%]"
          >
            <div className="border-border-light bg-beige absolute inset-0 overflow-hidden rounded-[24px] border shadow-sm">
              <Image
                src="/images/service-wellbeing.jpg"
                alt="A counsellor listening warmly during a supportive one-on-one conversation"
                fill
                sizes="46vw"
                className="object-cover object-center"
              />
            </div>
          </MotionFade>
        </div>
      </Container>
    </section>
  );
}
