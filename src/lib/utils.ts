/**
 * Shared Utility Functions
 *
 * Common utilities used across components.
 * Keep this file focused — add utilities here only when
 * they are genuinely reused across multiple components.
 */

import { type ClassValue, clsx } from "clsx";

/**
 * Merge Tailwind CSS class names with conflict resolution.
 * Uses clsx for conditional classes.
 *
 * Note: twMerge will be added when the UI Foundation Agent
 * establishes the component system. For now, clsx is sufficient.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
