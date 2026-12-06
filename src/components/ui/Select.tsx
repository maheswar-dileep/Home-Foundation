"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  icon?: LucideIcon;
}

interface SelectProps {
  id: string;
  /** Form field name submitted with the selected value. */
  name: string;
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  required?: boolean;
  /** Icon shown in the trigger when nothing is selected yet. */
  icon?: LucideIcon;
  defaultValue?: string;
  /** Inline message shown when a required selection is missing. */
  errorMessage?: string;
  onChange?: (value: string) => void;
  className?: string;
}

/**
 * Accessible custom select (WAI-ARIA "select-only combobox" pattern).
 *
 * - Large, touch-friendly options with optional icon + description
 * - Full keyboard support: arrows, Home/End, Enter/Space, Escape, Tab,
 *   and type-to-jump by first letter
 * - Participates in native form validation through a visually hidden,
 *   required input, with an inline error message instead of a browser bubble
 * - Respects prefers-reduced-motion
 */
export function Select({
  id,
  name,
  label,
  options,
  placeholder = "Choose an option",
  required = false,
  icon: PlaceholderIcon,
  defaultValue = "",
  errorMessage = "Please choose an option.",
  onChange,
  className,
}: SelectProps) {
  const baseId = useId();
  const labelId = `${baseId}-label`;
  const valueId = `${baseId}-value`;
  const listboxId = `${baseId}-listbox`;
  const errorId = `${baseId}-error`;
  const optionId = (index: number) => `${baseId}-option-${index}`;

  const [value, setValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [showError, setShowError] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;
  const TriggerIcon = selected?.icon ?? PlaceholderIcon;

  const open = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const close = (restoreFocus = true) => {
    setIsOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };

  const choose = (index: number) => {
    const option = options[index];
    if (!option) return;
    setValue(option.value);
    setShowError(false);
    onChange?.(option.value);
    close();
  };

  // Close when clicking or tapping outside
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  // Keep the active option visible while navigating with the keyboard
  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    listboxRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [isOpen, activeIndex]);

  const jumpToLetter = (key: string) => {
    const letter = key.toLowerCase();
    const start = (isOpen ? activeIndex : selectedIndex) + 1;
    for (let offset = 0; offset < options.length; offset += 1) {
      const index = (start + offset) % options.length;
      if (options[index].label.toLowerCase().startsWith(letter)) return index;
    }
    return -1;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;

    if (!isOpen) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        open(event.key === "ArrowUp" && selectedIndex < 0 ? last : undefined);
      } else if (event.key.length === 1 && /\S/.test(event.key)) {
        const match = jumpToLetter(event.key);
        if (match >= 0) open(match);
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, last));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(last);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        choose(activeIndex);
        break;
      case "Escape":
        event.preventDefault();
        close();
        break;
      case "Tab":
        close(false);
        break;
      default:
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const match = jumpToLetter(event.key);
          if (match >= 0) setActiveIndex(match);
        }
    }
  };

  return (
    <div
      ref={rootRef}
      className={cn("relative flex flex-col gap-2", className)}
    >
      <span
        id={labelId}
        className="font-body text-text-primary text-sm font-semibold sm:text-base"
      >
        {label}
        {required && (
          <span className="text-text-muted font-normal"> (required)</span>
        )}
      </span>

      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={`${labelId} ${valueId}`}
        aria-activedescendant={
          isOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined
        }
        aria-required={required || undefined}
        aria-invalid={showError || undefined}
        aria-describedby={showError ? errorId : undefined}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleKeyDown}
        className={cn(
          "group flex w-full cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 py-3.5 text-left transition-colors focus:outline-none focus-visible:ring-4",
          showError
            ? "border-accent focus-visible:ring-accent/20"
            : isOpen
              ? "border-forest ring-forest/15 ring-4"
              : "border-border hover:border-forest/50 focus-visible:border-forest focus-visible:ring-forest/15"
        )}
      >
        {TriggerIcon && (
          <span
            className={cn(
              "shrink-0 transition-colors",
              selected ? "text-forest" : "text-warm-gray"
            )}
            aria-hidden="true"
          >
            <TriggerIcon className="h-5 w-5" />
          </span>
        )}
        <span
          id={valueId}
          className={cn(
            "font-body min-w-0 flex-1 truncate text-base",
            selected ? "text-text-primary font-medium" : "text-warm-gray"
          )}
        >
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            "text-warm-gray h-5 w-5 shrink-0 transition-transform duration-200",
            isOpen && "text-forest rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {/* Hidden input carries the value into FormData and native validation */}
      <input
        tabIndex={-1}
        aria-hidden="true"
        name={name}
        value={value}
        required={required}
        onChange={() => {}}
        onInvalid={(event) => {
          event.preventDefault();
          setShowError(true);
          const form = event.currentTarget.form;
          if (form?.querySelector(":invalid") === event.currentTarget) {
            triggerRef.current?.focus();
          }
        }}
        className="pointer-events-none absolute bottom-0 left-4 h-px w-px opacity-0"
      />

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            ref={listboxRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            data-lenis-prevent
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: -6, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, y: -6, scale: 0.98 }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-border-light absolute inset-x-0 top-full z-40 mt-2 max-h-[22rem] origin-top overflow-y-auto overscroll-contain rounded-2xl border bg-white p-1.5 shadow-lg"
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isActive = index === activeIndex;
              const OptionIcon = option.icon;

              return (
                <li
                  key={option.value}
                  id={optionId(index)}
                  role="option"
                  aria-selected={isSelected}
                  data-index={index}
                  onPointerMove={() => setActiveIndex(index)}
                  onClick={() => choose(index)}
                  className={cn(
                    "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors",
                    isActive ? "bg-sage-light" : "bg-transparent",
                    isSelected && !isActive && "bg-cream"
                  )}
                >
                  {OptionIcon && (
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                        isSelected || isActive
                          ? "bg-forest text-text-on-dark"
                          : "bg-cream text-forest"
                      )}
                      aria-hidden="true"
                    >
                      <OptionIcon className="h-4.5 w-4.5 stroke-[1.8]" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="font-body text-text-primary block text-base leading-snug font-semibold">
                      {option.label}
                    </span>
                    {option.description && (
                      <span className="font-body text-text-muted mt-0.5 block text-sm leading-snug">
                        {option.description}
                      </span>
                    )}
                  </span>
                  <Check
                    className={cn(
                      "text-forest h-5 w-5 shrink-0 stroke-[2.5] transition-opacity",
                      isSelected ? "opacity-100" : "opacity-0"
                    )}
                    aria-hidden="true"
                  />
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {showError && (
        <p
          id={errorId}
          role="alert"
          className="font-body text-text-primary flex items-center gap-1.5 text-sm font-medium"
        >
          <span
            className="bg-accent inline-block h-1.5 w-1.5 rounded-full"
            aria-hidden="true"
          />
          {errorMessage}
        </p>
      )}
    </div>
  );
}
