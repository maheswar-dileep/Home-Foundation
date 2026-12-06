import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SERVICES, type ServiceDetail } from "@/config/services";
import type { SectionProps } from "@/types";

/** Rotating soft card surfaces, mirroring the reference's three pastel tones. */
const CARD_SURFACES = [
  "bg-accent-soft/45",
  "bg-beige",
  "bg-sage-light",
] as const;

function ServiceCard({
  service,
  index,
}: {
  service: ServiceDetail;
  index: number;
}) {
  const imageOnRight = index % 2 === 1;

  return (
    <article
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className={cn(
        "flex scroll-mt-28 flex-col gap-7 overflow-hidden rounded-[20px] p-5 md:flex-row md:items-stretch md:gap-0 md:p-0",
        CARD_SURFACES[index % CARD_SURFACES.length]
      )}
    >
      <div
        className={cn(
          "relative aspect-[1.4] w-full overflow-hidden rounded-2xl md:aspect-auto md:w-1/2 md:flex-1 md:rounded-none",
          imageOnRight && "md:order-1"
        )}
      >
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>

      <div className="flex w-full flex-col justify-center md:w-1/2 md:flex-1 md:px-10 md:py-14 lg:py-[72px]">
        <div className="flex w-full max-w-[550px] flex-col gap-5 md:gap-8">
          <div className="flex flex-col gap-3">
            <h3
              id={`${service.id}-title`}
              className="font-heading text-forest text-2xl leading-snug font-semibold sm:text-[1.75rem]"
            >
              {service.title}
            </h3>
            <p className="typo-body">{service.description}</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-body text-forest text-base font-bold">
              What&apos;s included:
            </p>
            <ul className="flex flex-col gap-1.5 md:gap-2">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="bg-forest text-text-on-dark mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span className="font-body text-text-primary text-base font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/contact"
            className="group border-forest/60 font-body text-forest hover:border-forest inline-flex items-center gap-1.5 self-start border-b pb-0.5 text-base font-semibold transition-colors"
          >
            <span>Ask about this programme</span>
            <span className="sr-only">: {service.title}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * Services Page — Section 2: Service Card Block
 *
 * EldereeLife stacked full-width split cards: image half and content half
 * (title, description, "What's included" checklist, underlined link), with the
 * image side alternating per card and rotating soft background tones.
 */
export function ServiceCardsSection({
  id = "programmes",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label="Our programmes"
      className={cn(
        "relative z-10 bg-white pt-16 pb-16 md:pt-24 md:pb-20",
        className
      )}
    >
      <Container size="wide">
        <div className="flex flex-col gap-8 md:gap-10 lg:gap-[60px]">
          {SERVICES.map((service, index) => (
            <MotionFade key={service.id}>
              <ServiceCard service={service} index={index} />
            </MotionFade>
          ))}
        </div>
      </Container>
    </section>
  );
}
