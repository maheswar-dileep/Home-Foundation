"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

/**
 * Pill-shaped email subscription input for the footer.
 * Displays an honest client-side confirmation state until a mailing endpoint
 * is connected.
 */
export function FooterNewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="mt-6">
      <form
        onSubmit={handleSubmit}
        className="border-border focus-within:border-forest flex items-center rounded-full border bg-white p-1.5 shadow-sm transition-colors"
      >
        <label htmlFor="footer-newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="footer-newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="Enter Your Email"
          className="font-body text-text-primary placeholder:text-warm-gray-light min-w-0 flex-1 bg-transparent px-4 py-2 text-sm focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe for updates"
          className="bg-forest text-text-on-dark hover:bg-forest-dark inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors"
        >
          {submitted ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </form>

      {submitted && (
        <p
          role="status"
          className="font-body text-forest mt-2.5 text-xs font-medium"
        >
          Thank you for your interest. Mailing updates will be active once
          connected.
        </p>
      )}
    </div>
  );
}
