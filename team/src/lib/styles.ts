import type { Locale } from "@/lib/i18n";

export const shell = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12";

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

/** Uppercase + tracking only works for Latin; Persian is a connected script. */
export function latinLabel(locale: Locale, tracking = "tracking-[0.18em]") {
  return locale === "en" ? `uppercase ${tracking}` : "";
}

export function displayTracking(locale: Locale) {
  return locale === "en" ? "tracking-[-0.045em]" : "tracking-normal";
}
