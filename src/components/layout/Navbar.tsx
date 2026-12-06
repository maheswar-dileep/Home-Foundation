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
const DARK_HERO_ROUTES: readonly string[] = ["/"];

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

  // Only routes that open with a full-bleed dark photo hero get the
  // transparent, light-text bar at the top; every other page starts solid.
  const hasDarkHero = DARK_HERO_ROUTES.includes(pathname);
  const useLightBar = isScrolled || !hasDarkHero;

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
          {/* Left: wordmark + divider + desktop links */}
          <div className="flex items-center gap-7">
            <Link
              href="/"
              aria-label={`${siteConfig.name} home`}
              className={cn(
                "font-heading text-lg leading-none font-semibold tracking-tight whitespace-nowrap transition-colors focus-visible:rounded-md sm:text-xl",
                useLightBar ? "text-text-primary" : "text-text-on-dark"
              )}
            >
              HOME{" "}
              <span
                className={cn(
                  "font-normal transition-colors",
                  useLightBar ? "text-text-secondary" : "text-text-on-dark/80"
                )}
              >
                Foundation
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
              className="hidden items-center gap-8 lg:flex"
            >
              {siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname === item.href;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "font-body text-[0.9375rem] font-medium transition-colors",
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

          {/* Right: primary CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <ButtonLink
              href={siteConfig.headerCta.href}
              variant="primary"
              size="md"
              className="hidden sm:inline-flex"
            >
              {siteConfig.headerCta.label}
            </ButtonLink>

            <NavbarMobileMenu
              items={siteConfig.navigation}
              cta={siteConfig.headerCta}
              isScrolled={useLightBar}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
