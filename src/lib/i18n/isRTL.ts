import type { Locale } from "./locales";

/**
 * Check if a locale uses right-to-left (RTL) text direction
 */
export function isRTL(locale: Locale): boolean {
  return locale === "ar";
}

/**
 * Get the text direction for a locale
 */
export function getDirection(locale: Locale): "ltr" | "rtl" {
  return isRTL(locale) ? "rtl" : "ltr";
}
