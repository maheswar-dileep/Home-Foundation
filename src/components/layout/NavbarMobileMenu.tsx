"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { NavItem } from "@/types";

interface NavbarMobileMenuProps {
  items: readonly NavItem[];
  cta: NavItem;
  isScrolled: boolean;
}

/**
 * Interactive mobile navigation drawer toggle and panel.
 */
export function NavbarMobileMenu({
  items,
  cta,
  isScrolled,
}: NavbarMobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors",
          isScrolled || isOpen
            ? "border-border text-text-primary hover:bg-cream bg-white"
            : "text-text-on-dark border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20"
        )}
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-border absolute inset-x-0 top-full border-b bg-white px-6 py-6 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="font-body text-text-primary hover:bg-cream hover:text-forest rounded-lg px-3 py-2.5 text-base font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="border-border-light mt-4 border-t pt-4">
              <ButtonLink
                href={cta.href}
                size="md"
                className="w-full"
                showArrow
              >
                {cta.label}
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
