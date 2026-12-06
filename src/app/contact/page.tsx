import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { ContactInfoSection } from "@/components/sections/ContactInfoSection";
import { ContactFormSection } from "@/components/sections/ContactFormSection";

export const metadata: Metadata = {
  title: "Contact Us | HOME Foundation",
  description:
    "Get in touch with HOME Foundation in Kerala, India — call, WhatsApp, or email our team about HOME Lifeplus elderly care, HOME Young support for children with diverse abilities, volunteering, or partnerships.",
};

/**
 * Contact Page (/contact)
 *
 * Shared PageHero, contact info cards, then the message form split.
 */
export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageHero
        label="Contact Us"
        headingId="contact-page-heading"
        title="We're here to listen and help"
        description="Whether you are looking for support for a loved one, want to volunteer, or wish to partner with us, our team will gladly guide you."
        image={{
          src: "/images/why-choose-joyful.jpg",
          alt: "Smiling older woman and caregiver sharing a warm moment in a sunlit garden",
        }}
        primaryAction={{ label: "Send a message", href: "#message" }}
        secondaryAction={{
          label: "Call us",
          href: `tel:${siteConfig.contact.phones[0].replace(/[^\d+]/g, "")}`,
        }}
        highlight={{
          icon: Clock,
          title: "Mon – Sat",
          text: "9:00 AM – 6:00 PM · Kerala, India",
        }}
      />
      <ContactInfoSection />
      <ContactFormSection />
    </main>
  );
}
