import type { Locale } from "./i18n";

/**
 * The site is Persian-only. This stays a function (not a constant) so the
 * layout can await it and the call sites keep their shape if a second language
 * is ever reintroduced.
 */
export async function getLocale(): Promise<Locale> {
  return "fa";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "fa" ? "en" : "fa";
}
