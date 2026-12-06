"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Asterisk, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceDetail } from "@/config/services";

/** Soft surfaces rotated per service; the active tab shares its panel's tone. */
const SURFACES = ["bg-accent-soft/50", "bg-sage-light", "bg-beige"] as const;

interface ServicesTabsProps {
  services: readonly ServiceDetail[];
}

/**
 * Tabbed service explorer: a scrollable strip of "Service 0X" cards selects
 * which programme is shown in the split image + details panel below.
 * Implements the WAI-ARIA tabs pattern (arrow keys, Home/End).
 */
export function ServicesTabs({ services }: ServicesTabsProps) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });
  const stripRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const updateScrollState = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    setCanScroll({
      left: strip.scrollLeft > 4,
      right: strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const select = (index: number, focus = false) => {
    const next = (index + services.length) % services.length;
    setActive(next);
    const tab = tabRefs.current[next];
    tab?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
    if (focus) tab?.focus({ preventScroll: true });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: services.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key], true);
    }
  };

  const service = services[active];
  const surface = SURFACES[active % SURFACES.length];

  return (
    <div>
      {/* Tab strip */}
      <div className="relative">
        <div
          ref={stripRef}
          role="tablist"
          aria-label="Our services"
          onKeyDown={onKeyDown}
          onScroll={updateScrollState}
          data-lenis-prevent
          className="-mx-1 flex snap-x [scrollbar-width:none] gap-3 overflow-x-auto px-1 py-1 sm:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {services.map((item, index) => {
            const isActive = index === active;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={isActive}
                aria-controls={`${baseId}-panel`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => select(index)}
                className={cn(
                  "font-body shrink-0 snap-start rounded-2xl border px-6 py-4 text-left transition-colors duration-200 sm:px-8 sm:py-5",
                  "focus-visible:outline-forest focus-visible:outline-2 focus-visible:outline-offset-2",
                  isActive
                    ? cn("border-forest", SURFACES[index % SURFACES.length])
                    : "border-border hover:bg-cream bg-white"
                )}
              >
                <span className="text-text-muted block text-sm font-semibold sm:text-[0.9375rem]">
                  Service {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-forest mt-1.5 block text-base font-semibold whitespace-nowrap sm:text-lg">
                  {item.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Edge fades + scroll arrows */}
        {canScroll.left && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex w-20 items-center bg-gradient-to-r from-white via-white/80 to-transparent">
            <button
              type="button"
              aria-label="Previous service"
              onClick={() => select(active - 1)}
              className="bg-forest text-text-on-dark hover:bg-forest-dark pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full shadow-md transition-colors"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
        {canScroll.right && (
          <div className="pointer-events-none absolute inset-y-0 right-0 flex w-24 items-center justify-end bg-gradient-to-l from-white via-white/80 to-transparent">
            <button
              type="button"
              aria-label="Next service"
              onClick={() => select(active + 1)}
              className="bg-forest text-text-on-dark hover:bg-forest-dark pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full shadow-md transition-colors"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Panel */}
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
        className={cn(
          "mt-6 grid grid-cols-1 overflow-hidden rounded-[20px] transition-colors duration-300 sm:mt-8 lg:grid-cols-[47%_1fr]",
          surface
        )}
      >
        <div
          key={`img-${service.id}`}
          className="animate-fade-in relative aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-auto lg:min-h-[480px]"
        >
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 47vw"
            className="object-cover object-center"
          />
        </div>

        {/* Every service's copy is stacked in one grid cell, so the panel is
            always as tall as the longest one and never jumps between tabs.
            Only the active copy is visible and reachable. */}
        <div className="grid px-6 py-8 sm:px-10 sm:py-12 lg:px-16 lg:py-12">
          {services.map((item, index) => {
            const isActive = index === active;
            return (
              <div
                key={item.id}
                aria-hidden={!isActive}
                inert={!isActive}
                className={cn(
                  "flex flex-col justify-center [grid-area:1/1]",
                  isActive ? "animate-fade-in" : "invisible"
                )}
              >
                <h3 className="font-heading text-forest text-2xl leading-snug font-semibold sm:text-[2rem]">
                  {item.title}
                </h3>
                <p className="typo-body mt-3 max-w-xl">{item.description}</p>

                <p className="font-body text-forest mt-7 text-base font-bold sm:text-lg">
                  What&apos;s included:
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {item.included.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Asterisk
                        className="text-forest mt-0.5 h-5 w-5 shrink-0 stroke-[2.25]"
                        aria-hidden="true"
                      />
                      <span className="font-body text-text-primary text-base font-medium">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/services#${item.id}`}
                  className="group font-body text-forest mt-8 inline-flex items-center gap-1.5 self-start text-base font-semibold sm:text-lg"
                >
                  <span className="border-forest/70 group-hover:border-forest border-b pb-0.5 transition-colors">
                    Learn more
                  </span>
                  <span className="sr-only">about {item.shortTitle}</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
