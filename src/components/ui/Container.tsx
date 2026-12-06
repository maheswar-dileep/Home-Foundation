import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  size?: "default" | "narrow" | "wide";
  className?: string;
}

const sizeClasses: Record<NonNullable<ContainerProps["size"]>, string> = {
  default: "max-w-[1200px]",
  narrow: "max-w-[800px]",
  wide: "max-w-[1360px]",
};

/**
 * Centered layout container enforcing consistent max-width and horizontal padding.
 */
export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 md:px-8",
        sizeClasses[size],
        className
      )}
    >
      {children}
    </div>
  );
}
