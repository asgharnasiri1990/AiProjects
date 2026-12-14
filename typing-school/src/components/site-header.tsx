"use client";

import Link from "next/link";
import { Suspense } from "react";
import { CourseSwitcher } from "@/components/course-switcher";
import { DesktopNav, MobileNav } from "@/components/site-nav";
import type { DictKey, Locale } from "@/lib/i18n";

type HeaderProps = {
  locale: Locale;
  t: Record<DictKey, string>;
};

export function SiteHeader({ locale, t }: HeaderProps) {
  const startHref = locale === "fa" ? "/lessons/fa-1" : "/lessons/lesson-1";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="app-header-inner mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-5">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[11px] font-bold text-teal-dark"
          >
            ts
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-ink">{t.brand}</span>
        </Link>

        <Suspense fallback={<div className="hidden sm:block" aria-hidden />}>
          <DesktopNav />
        </Suspense>

        <div className="flex shrink-0 items-center gap-2">
          <CourseSwitcher label={t.courseSwitchLabel} />
          <Link
            href={startHref}
            className="hidden rounded-md bg-teal px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-dark sm:block"
          >
            {t.startLesson1}
          </Link>
        </div>
      </div>

      <Suspense fallback={null}>
        <MobileNav />
      </Suspense>
    </header>
  );
}
