import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ArrowRight } from "@/components/icons";
import { copy } from "@/content/copy";
import { defaultLocale, isLocale } from "@/lib/i18n";
import { displayTracking, focusRing, shell } from "@/lib/styles";

export async function generateMetadata(): Promise<Metadata> {
  const current = (await headers()).get("x-locale");
  const locale = isLocale(current) ? current : defaultLocale;

  return {
    title: locale === "fa" ? "صفحه پیدا نشد" : "Page not found",
    robots: { index: false, follow: false },
  };
}

export default async function LocaleNotFound() {
  // not-found.tsx gets no params; the proxy passes the locale on the request.
  const current = (await headers()).get("x-locale");
  const locale = isLocale(current) ? current : defaultLocale;
  const text = copy[locale];

  return (
    <div className={`${shell} relative overflow-hidden py-24 sm:py-32`}>
      <BrandMark
        size={320}
        className="pointer-events-none absolute -end-16 top-10 opacity-20"
      />
      <p className="font-mono text-[10px] tracking-[0.18em] text-muted">
        {text.notFound.code}
      </p>
      <h1
        className={`mt-4 max-w-[16ch] font-display text-display font-semibold leading-[1.05] ${displayTracking(locale)}`}
      >
        {text.notFound.title}
      </h1>
      <p className="mt-4 max-w-md text-sm leading-7 text-muted">
        {text.notFound.body}
      </p>
      <Link
        href={`/${locale}`}
        className={`mt-8 inline-flex h-11 items-center gap-3 rounded-full bg-accent px-5 text-[13px] font-medium text-on-accent ${focusRing}`}
      >
        {text.notFound.action}
        <ArrowRight size={15} className="rtl:-scale-x-100" />
      </Link>
    </div>
  );
}
