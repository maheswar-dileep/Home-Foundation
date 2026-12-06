"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface MotionFadeProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  viewportReveal?: boolean;
  className?: string;
}

/**
 * Smooth entrance reveal modeled after Framer's scroll-triggered transitions.
 * Respects `prefers-reduced-motion` and supports immediate mount or scroll-into-view.
 */
export function MotionFade({
  children,
  delay = 0,
  yOffset = 28,
  viewportReveal = true,
  className,
}: MotionFadeProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (viewportReveal) {
    return (
      <motion.div
        initial={{ opacity: 0, y: yOffset }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: Math.min(yOffset, 18) }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
