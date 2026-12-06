/**
 * Site Configuration
 *
 * Centralized configuration for site-wide content.
 * Details populated from the existing website (https://homefoundation.in/).
 * Placeholder markers remain where full details (address, social links,
 * donation details) are pending confirmation from the foundation.
 */

export const siteConfig = {
  /** Official organization name */
  name: "HOME Foundation",

  /** Acronym expansion */
  acronym: "Hope • Opportunity • Mindfulness • Empowerment",

  /** Tagline displayed in hero and metadata */
  tagline: "Empowering Adaptive Thinkers. Enabling Inclusive Communities.",

  /** Short description for SEO and social sharing */
  description:
    "HOME Foundation is dedicated to empowering adaptive thinkers, children with diverse abilities (HOME Young), and senior citizens (HOME Lifeplus) through person-centred care, counselling, wellbeing initiatives, and community support.",

  /** Primary website URL */
  url: "https://homefoundation.in",

  /** Contact information from https://homefoundation.in/contact */
  contact: {
    email: "info@homefoundation.com",
    officeEmail: "office.homefoundation@gmail.com",
    phones: ["+91 977 825 1489", "+91 807 807 1271"],
    /** Canonical wa.me format (digits only, no "+") so ?text= prefill works */
    whatsapp: "https://wa.me/918078071271",
    location: "Kerala, India",
    address: "[Full Street Address — Kerala, India]",
    hours: "Mon – Sat, 9:00 AM – 6:00 PM",
  },

  /** Social media links — pending official URLs from the foundation */
  social: {
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
  },

  /** Navigation items */
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Impact", href: "/#impact" },
    { label: "Services", href: "/#services" },
    { label: "Why Us", href: "/#why-choose-us" },
    { label: "Get Involved", href: "/#get-involved" },
    { label: "Contact", href: "#contact" },
  ],

  /** Footer sections — structured for the footer component */
  footer: {
    description:
      "Empowering adaptive thinkers and enabling inclusive communities through person-centred support, compassionate care, and lifelong wellbeing.",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/#services" },
      { label: "Why Choose Us", href: "/#why-choose-us" },
      { label: "Get Involved", href: "/#get-involved" },
      { label: "Contact", href: "#contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
