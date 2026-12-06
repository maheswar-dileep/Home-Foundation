"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  CircleHelp,
  HandCoins,
  HandHeart,
  HeartHandshake,
  Leaf,
  Mail,
  MessageCircle,
  MessageSquareText,
  Phone,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Select, type SelectOption } from "@/components/ui/Select";

const SERVICE_OPTIONS: readonly SelectOption[] = [
  {
    value: "HOME Lifeplus — Elderly care & support",
    label: "HOME Lifeplus",
    description: "Elderly care, healthy ageing & caregiver guidance",
    icon: HeartHandshake,
  },
  {
    value: "HOME Young — Children with diverse abilities",
    label: "HOME Young",
    description: "Support for children with diverse abilities",
    icon: Sparkles,
  },
  {
    value: "Counselling & wellbeing",
    label: "Counselling & wellbeing",
    description: "Counselling, mindfulness & family support",
    icon: Leaf,
  },
  {
    value: "Volunteering",
    label: "Volunteering",
    description: "Give your time and skills",
    icon: HandHeart,
  },
  {
    value: "Donations & partnerships",
    label: "Donations & partnerships",
    description: "Support our work or partner with us",
    icon: HandCoins,
  },
  {
    value: "Something else",
    label: "Something else",
    description: "Any other question for our team",
    icon: CircleHelp,
  },
];

type DeliveryChannel = "whatsapp" | "email";

interface ContactFieldValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

function readValues(form: HTMLFormElement): ContactFieldValues {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) ?? "").trim();
  return {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    service: get("service"),
    message: get("message"),
  };
}

function composeMessage(values: ContactFieldValues) {
  return [
    `Hello ${siteConfig.name},`,
    "",
    values.message,
    "",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Interested in: ${values.service}`,
  ].join("\n");
}

const inputBaseClass =
  "font-body text-text-primary placeholder:text-warm-gray w-full bg-transparent text-base focus:outline-none";

function Field({
  id,
  label,
  icon,
  children,
  className,
}: {
  id: string;
  label: string;
  icon: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="font-body text-text-primary text-sm font-semibold sm:text-base"
      >
        {label}
        <span className="text-text-muted font-normal"> (required)</span>
      </label>
      <div className="border-border focus-within:border-forest focus-within:ring-forest/15 flex items-start gap-3 rounded-2xl border bg-white px-4 py-3.5 transition-colors focus-within:ring-4">
        <span className="text-warm-gray mt-0.5 shrink-0" aria-hidden="true">
          {icon}
        </span>
        {children}
      </div>
    </div>
  );
}

/**
 * Contact form adapted from EldereeLife's "Drop us a message" card.
 *
 * No mail backend is connected yet, so submissions are handed off honestly:
 * the primary button opens WhatsApp and the secondary opens the visitor's
 * email app, each pre-filled with the composed message.
 */
export function ContactForm() {
  const [handedOff, setHandedOff] = useState<DeliveryChannel | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = readValues(event.currentTarget);
    const text = composeMessage(values);
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const channel: DeliveryChannel =
      submitter?.getAttribute("value") === "email" ? "email" : "whatsapp";

    if (channel === "whatsapp") {
      window.open(
        `${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      const subject = `Enquiry: ${values.service} — ${values.name}`;
      window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(text)}`;
    }

    setHandedOff(channel);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 flex flex-col gap-5"
      aria-describedby="contact-form-note"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          id="contact-name"
          label="Your name"
          icon={<User className="h-5 w-5" />}
        >
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={inputBaseClass}
          />
        </Field>

        <Field
          id="contact-email"
          label="Email address"
          icon={<Mail className="h-5 w-5" />}
        >
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputBaseClass}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          id="contact-phone"
          label="Phone number"
          icon={<Phone className="h-5 w-5" />}
        >
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            className={inputBaseClass}
          />
        </Field>

        <Select
          id="contact-service"
          name="service"
          label="How can we help?"
          placeholder="Choose a programme"
          options={SERVICE_OPTIONS}
          icon={Sparkles}
          required
          errorMessage="Please choose how we can help."
        />
      </div>

      <Field
        id="contact-message"
        label="Message"
        icon={<MessageSquareText className="h-5 w-5" />}
      >
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Tell us a little about what you are looking for"
          className={cn(inputBaseClass, "resize-y")}
        />
      </Field>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          name="channel"
          value="whatsapp"
          className="bg-forest text-text-on-dark hover:bg-forest-dark font-body inline-flex flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-4 text-base font-semibold shadow-sm transition-colors"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Send via WhatsApp
        </button>
        <button
          type="submit"
          name="channel"
          value="email"
          className="border-border text-forest hover:bg-cream font-body inline-flex flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full border bg-white px-7 py-4 text-base font-semibold transition-colors"
        >
          <Send className="h-5 w-5" aria-hidden="true" />
          Send via email
        </button>
      </div>

      <p
        id="contact-form-note"
        className="font-body text-text-muted text-sm leading-relaxed"
      >
        Your message opens in WhatsApp or your email app, ready to send. We
        reply during office hours ({siteConfig.contact.hours}).
      </p>

      <p role="status" className="font-body text-forest text-sm font-medium">
        {handedOff === "whatsapp" &&
          "WhatsApp has opened with your message. Please press send there to reach us."}
        {handedOff === "email" &&
          "Your email app has opened with your message. Please press send there to reach us."}
      </p>
    </form>
  );
}
