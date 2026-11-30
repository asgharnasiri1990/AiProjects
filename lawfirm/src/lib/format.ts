import type { Lang } from "@/content";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** Latin digits → Persian digits (UI numbers in the fa locale). */
export function faDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

/** Persian/Arabic digits → Latin digits (form input and storage). */
export function toLatinDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

/** Numbers rendered per locale: Persian digits for fa, grouped Latin for en. */
export function num(value: number | string, lang: Lang): string {
  return lang === "fa" ? faDigits(value) : String(value);
}

export function isoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

/** Iranian weekend is Friday (day 5); bookings skip it. */
export function upcomingDays(count = 5, from: Date = new Date()): Date[] {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const days: Date[] = [];
  let offset = 0;
  while (days.length < count && offset < count + 4) {
    const day = new Date(start);
    day.setDate(start.getDate() + offset);
    if (day.getDay() !== 5) days.push(day);
    offset += 1;
  }
  return days;
}

export type DayParts = { day: string; month: string; weekday: string; iso: string };

export function dayParts(date: Date, lang: Lang): DayParts {
  const locale = lang === "fa" ? "fa-IR-u-ca-persian" : "en-GB";
  const day = new Intl.DateTimeFormat(locale, { day: "numeric" }).format(date);
  const month = new Intl.DateTimeFormat(locale, { month: "long" }).format(date);
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "long" }).format(date);
  return { day, month, weekday, iso: isoDate(date) };
}

export function longDate(date: Date, lang: Lang): string {
  const locale = lang === "fa" ? "fa-IR-u-ca-persian" : "en-GB";
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(date);
}

/** "14:30" → "۱۴:۳۰" in fa. */
export function clock(time: string, lang: Lang): string {
  return lang === "fa" ? faDigits(time) : time;
}

export function formatPhone(value: string, lang: Lang): string {
  const digits = toLatinDigits(value).replace(/\D/g, "").replace(/^98/, "0").slice(0, 11);
  const parts = [digits.slice(0, 4), digits.slice(4, 7), digits.slice(7, 11)].filter(Boolean);
  return num(parts.join(" "), lang);
}
