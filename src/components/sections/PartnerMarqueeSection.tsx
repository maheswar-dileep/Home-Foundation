import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import type { SectionProps } from "@/types";

/**
 * Placeholder partner items until official partner logos are supplied
 * in public/logos/. Do not fabricate real organization names.
 */
const PLACEHOLDER_PARTNERS = [
  { id: "partner-1", label: "Partner Logo", variant: "circle" },
  { id: "partner-2", label: "Partner Logo", variant: "leaf" },
  { id: "partner-3", label: "Partner Logo", variant: "spark" },
  { id: "partner-4", label: "Partner Logo", variant: "badge" },
  { id: "partner-5", label: "Partner Logo", variant: "ring" },
  { id: "partner-6", label: "Partner Logo", variant: "circle" },
] as const;

function PartnerPlaceholderMark({
  variant,
}: {
  variant: (typeof PLACEHOLDER_PARTNERS)[number]["variant"];
}) {
  switch (variant) {
    case "circle":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none">
          <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.22" />
          <circle cx="12" cy="8.5" r="2" fill="currentColor" />
          <circle cx="8.5" cy="12" r="2" fill="currentColor" />
          <circle cx="15.5" cy="12" r="2" fill="currentColor" />
          <circle cx="12" cy="15.5" r="2" fill="currentColor" />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none">
          <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.22" />
          <path
            d="M12 6.5L14.5 11H11.5L12.5 17.5L9.5 12.5H12.5L12 6.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="6"
            fill="currentColor"
            opacity="0.22"
          />
          <path
            d="M12 7V17M7 12H17"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "badge":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none">
          <path
            d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
            fill="currentColor"
            opacity="0.22"
          />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none">
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.35"
          />
          <circle
            cx="12"
            cy="12"
            r="4.5"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
  }
}

function PartnerList({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16"
      aria-hidden={hidden || undefined}
    >
      {PLACEHOLDER_PARTNERS.map((partner) => (
        <div
          key={`${hidden ? "dup-" : ""}${partner.id}`}
          className="text-warm-gray-light flex items-center gap-2.5 select-none"
        >
          <PartnerPlaceholderMark variant={partner.variant} />
          <span className="font-body text-base font-semibold tracking-tight whitespace-nowrap">
            {partner.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Partner Marquee Section
 *
 * Compact horizontal trust & partner strip placed directly below the Hero.
 * Left label anchored by a subtle vertical hairline, paired with an infinite
 * fading marquee of partner logo placeholders.
 */
export function PartnerMarqueeSection({
  id = "partners",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label="Community partners"
      className={cn(
        "border-border-light border-b bg-white py-7 md:py-9",
        className
      )}
    >
      <Container size="wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          {/* Left label with hairline accent */}
          <div className="border-border shrink-0 border-l pl-4 md:pl-5">
            <p className="font-body text-text-primary text-sm leading-snug font-medium md:text-base">
              Trusted by families,
              <br />
              locally present.
            </p>
          </div>

          {/* Right fading continuous marquee */}
          <div className="marquee-mask min-w-0 flex-1 overflow-hidden">
            <div className="marquee-track">
              <PartnerList />
              <PartnerList hidden />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
