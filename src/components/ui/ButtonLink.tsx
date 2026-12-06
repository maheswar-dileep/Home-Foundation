import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "md" | "lg";
  showArrow?: boolean;
  className?: string;
}

const variantClasses: Record<
  NonNullable<ButtonLinkProps["variant"]>,
  string
> = {
  primary:
    "bg-forest text-text-on-dark hover:bg-forest-dark shadow-sm border border-transparent",
  secondary:
    "bg-beige text-text-primary hover:bg-beige-dark border border-transparent",
  outline: "bg-white text-text-primary border border-border hover:bg-cream",
};

const sizeClasses: Record<NonNullable<ButtonLinkProps["size"]>, string> = {
  md: "px-6 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

/**
 * Pill-shaped CTA link component following the approved design system.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "lg",
  showArrow = true,
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group font-body inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-tight transition-colors duration-200",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
