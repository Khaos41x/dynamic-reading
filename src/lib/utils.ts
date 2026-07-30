import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** Merge conditional Tailwind class names, resolving conflicts predictably. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Clamp a number between an inclusive lower and upper bound. */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}
