import type { ComponentType, SVGProps } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import type { SectionProps } from "@/types";

const toTelHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

const whatsappDirectionsHref = `${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  "Hello HOME Foundation, could you share directions to your office?"
)}`;

interface ContactCardData {
  title: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  lines: readonly { label: string; href?: string }[];
  action: { label: string; href: string; external?: boolean };
}

const CONTACT_CARDS: readonly ContactCardData[] = [
  {
    title: "Where we are",
    icon: MapPin,
    lines: [
      { label: siteConfig.contact.location },
      { label: siteConfig.contact.hours },
    ],
    action: {
      label: "Ask for directions",
      href: whatsappDirectionsHref,
      external: true,
    },
  },
  {
    title: "Phone number",
    icon: Phone,
    lines: siteConfig.contact.phones.map((phone) => ({
      label: phone,
      href: toTelHref(phone),
    })),
    action: {
      label: "Call us",
      href: toTelHref(siteConfig.contact.phones[0]),
    },
  },
  {
    title: "Email address",
    icon: Mail,
    lines: [
      {
        label: siteConfig.contact.email,
        href: `mailto:${siteConfig.contact.email}`,
      },
      {
        label: siteConfig.contact.officeEmail,
        href: `mailto:${siteConfig.contact.officeEmail}`,
      },
    ],
    action: {
      label: "Email us",
      href: `mailto:${siteConfig.contact.email}`,
    },
  },
];

function ContactCard({
  card,
  className,
}: {
  card: ContactCardData;
  className?: string;
}) {
  const Icon = card.icon;

  return (
    <div
      className={cn(
        "border-border-light bg-cream flex h-full min-h-[280px] flex-col justify-between rounded-[20px] border p-6 sm:p-7",
        className
      )}
    >
      <span
        className="text-forest flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm"
        aria-hidden="true"
      >
        <Icon className="h-7 w-7 stroke-[1.6]" />
      </span>

      <div className="mt-8">
        <h2 className="font-heading text-forest text-xl font-semibold sm:text-2xl">
          {card.title}
        </h2>
        <ul className="mt-3 space-y-1.5">
          {card.lines.map((line) => (
            <li
              key={line.label}
              className="font-body text-text-secondary text-base font-medium break-words"
            >
              {line.href ? (
                <a
                  href={line.href}
                  className="hover:text-forest transition-colors"
                >
                  {line.label}
                </a>
              ) : (
                line.label
              )}
            </li>
          ))}
        </ul>

        <a
          href={card.action.href}
          {...(card.action.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="group border-forest/60 font-body text-forest hover:border-forest mt-6 inline-flex items-center gap-1.5 border-b pb-0.5 text-base font-semibold transition-colors"
        >
          <span>{card.action.label}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          {card.action.external && (
            <span className="sr-only">(opens WhatsApp in a new tab)</span>
          )}
        </a>
      </div>
    </div>
  );
}

/**
 * Contact Page — Section 1: Contact Info Cards
 *
 * Sits below the shared PageHero: three soft cards (location & hours, phone,
 * email), each with an icon, details, and an underlined action link.
 */
export function ContactInfoSection({
  id = "contact-info",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label="Ways to reach us"
      className={cn("bg-white pt-16 pb-16 md:pt-20 md:pb-20", className)}
    >
      <Container size="wide">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CONTACT_CARDS.map((card, index) => (
            <MotionFade key={card.title} delay={index * 0.06}>
              <ContactCard card={card} />
            </MotionFade>
          ))}
        </div>
      </Container>
    </section>
  );
}
