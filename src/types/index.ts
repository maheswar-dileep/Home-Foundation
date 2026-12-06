/**
 * Shared TypeScript Types
 *
 * Centralized type definitions used across the application.
 * Component-specific types should live with their components.
 * Only types shared across multiple modules belong here.
 */

/** Navigation link item */
export interface NavItem {
  label: string;
  href: string;
}

/** Social media link */
export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

/** Section component common props */
export interface SectionProps {
  id?: string;
  className?: string;
}

/** Image with metadata */
export interface ImageData {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/** Testimonial entry */
export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
  image?: ImageData;
}

/** Service/program card data */
export interface ServiceCard {
  title: string;
  description: string;
  icon?: string;
  image?: ImageData;
  href?: string;
}

/** Contact form data */
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
