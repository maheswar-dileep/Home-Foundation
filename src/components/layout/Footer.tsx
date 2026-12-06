import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { FooterNewsletterForm } from "@/components/layout/FooterNewsletterForm";

const PROGRAMME_LINKS = [
  { label: "HOME Lifeplus (Elderly)", href: "/services#lifeplus" },
  { label: "HOME Young (Children)", href: "/services#young" },
  { label: "Health & Wellbeing", href: "/services#wellbeing" },
  { label: "Personal Growth", href: "/services#personal-growth" },
  {
    label: "Professional Development",
    href: "/services#professional-development",
  },
  { label: "Institutions & Communities", href: "/services#institutions" },
] as const;

/**
 * Site Footer
 *
 * Clean white footer modeled on the uploaded layout:
 * - Left: Heading, short description, and pill email input with forest-green submit circle.
 * - Right: Three structured columns (Quick Links, Our Programmes, Connect).
 * - Bottom: Dashed divider, bold brand wordmark on the left, copyright on the right.
 */
export function Footer() {
  return (
    <footer
      id="contact"
      className="border-sage/30 bg-sage-light scroll-mt-20 border-t pt-16 pb-10 md:pt-20 md:pb-12"
    >
      <Container size="wide">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Newsletter / Updates Block */}
          <div className="max-w-sm lg:col-span-5">
            <h2 className="font-heading text-forest text-2xl leading-[1.2] font-semibold tracking-tight sm:text-[1.75rem]">
              Stay Informed About Care &amp; Community
            </h2>
            <p className="font-body text-text-secondary mt-3 text-sm leading-relaxed">
              Get updates on HOME Lifeplus, HOME Young, community workshops, and
              ways to support families delivered to your inbox.
            </p>

            <FooterNewsletterForm />
          </div>

          {/* Right: 3 Structured Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
            {/* Column 1: Quick Links */}
            <div>
              <h3 className="font-body text-forest text-sm font-semibold">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5">
                {siteConfig.footer.quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-body text-text-secondary hover:text-forest text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Our Programmes */}
            <div>
              <h3 className="font-body text-forest text-sm font-semibold">
                Our Programmes
              </h3>
              <ul className="mt-4 space-y-2.5">
                {PROGRAMME_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="font-body text-text-secondary hover:text-forest text-sm transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Connect */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-body text-forest text-sm font-semibold">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={siteConfig.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-text-secondary hover:text-forest text-sm transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phones[0].replace(/\s+/g, "")}`}
                    className="font-body text-text-secondary hover:text-forest text-sm transition-colors"
                  >
                    {siteConfig.contact.phones[0]}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-body text-text-secondary hover:text-forest text-sm break-all transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="font-body text-text-muted text-sm">
                  {siteConfig.contact.location}
                </li>
                <li className="font-body text-text-muted text-xs">
                  {siteConfig.contact.hours}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Dashed Rule + Brand & Copyright */}
        <div className="border-forest/25 mt-14 flex flex-col justify-between gap-4 border-t border-dashed pt-7 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="font-heading text-forest text-xl font-semibold tracking-tight"
          >
            {siteConfig.name}
          </Link>

          <p className="font-body text-text-muted text-sm">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
