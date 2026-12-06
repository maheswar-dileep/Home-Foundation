"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { NavbarMobileMenu } from "@/components/layout/NavbarMobileMenu";

const SCROLL_THRESHOLD_PX = 24;

/**
 * Top Navigation Bar
 *
 * Fixed at the top of the viewport: starts transparent over page top heroes
 * with light foreground text, then transitions smoothly to a white surface on
 * scroll.
 */
export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const useLightBar = isScrolled;

  const primaryLinks = siteConfig.navigation.filter(
    (item) => item.label !== "Get Involved" && item.label !== "Contact"
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        useLightBar
          ? "border-border bg-white/95 shadow-sm backdrop-blur-md"
          : "border-white/15 bg-transparent"
      )}
    >
      <Container size="wide">
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Left: Brand Logo + Divider + Desktop Links */}
          <div className="flex items-center gap-7">
            <Link
              href="/"
              className="group flex items-center gap-2.5 focus-visible:rounded-md"
              aria-label={`${siteConfig.name} home`}
            >
              {/* Placeholder brand emblem until official vector logo is added to public/logos/ */}
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                  useLightBar
                    ? "bg-forest text-text-on-dark group-hover:bg-forest-dark"
                    : "text-text-on-dark bg-white/15 ring-1 ring-white/30 backdrop-blur-sm group-hover:bg-white/25"
                )}
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4.5 w-4.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 10.5L12 3l9 7.5" />
                  <path d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9" />
                  <path d="M12 16c-1.8-1.4-3-2.6-3-4a1.8 1.8 0 0 1 3-1.3A1.8 1.8 0 0 1 15 12c0 1.4-1.2 2.6-3 4z" />
                </svg>
              </span>
              <span className="flex flex-col">
                <span
                  className={cn(
                    "font-heading text-lg leading-none font-semibold tracking-tight transition-colors",
                    useLightBar ? "text-text-primary" : "text-text-on-dark"
                  )}
                >
                  HOME{" "}
                  <span
                    className={cn(
                      "font-normal transition-colors",
                      useLightBar
                        ? "text-text-secondary"
                        : "text-text-on-dark/80"
                    )}
                  >
                    Foundation
                  </span>
                </span>
              </span>
            </Link>

            <span
              className={cn(
                "hidden h-6 w-px transition-colors lg:block",
                useLightBar ? "bg-border" : "bg-white/25"
              )}
              aria-hidden="true"
            />

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 lg:flex"
            >
              {primaryLinks.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname === item.href;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "font-body text-sm font-medium transition-colors",
                      useLightBar
                        ? isActive
                          ? "text-forest font-semibold"
                          : "text-text-secondary hover:text-forest"
                        : isActive
                          ? "text-text-on-dark font-semibold"
                          : "text-text-on-dark/85 hover:text-text-on-dark"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Secondary Link + Primary Pill CTA + Mobile Toggle */}
          <div className="flex items-center gap-6">
            <Link
              href="/#get-involved"
              className={cn(
                "font-body hidden items-center gap-2 text-sm font-medium transition-colors lg:inline-flex",
                useLightBar
                  ? "text-text-primary hover:text-forest"
                  : "text-text-on-dark hover:text-accent-soft"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full transition-colors",
                  useLightBar ? "bg-forest" : "bg-accent-soft"
                )}
                aria-hidden="true"
              />
              <span>Get Involved</span>
            </Link>

            <ButtonLink
              href="#contact"
              variant="primary"
              size="md"
              className="hidden sm:inline-flex"
            >
              Contact Us
            </ButtonLink>

            <NavbarMobileMenu
              items={siteConfig.navigation}
              isScrolled={useLightBar}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
