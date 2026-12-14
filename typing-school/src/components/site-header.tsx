"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CourseSwitcher } from "@/components/course-switcher";
import type { DictKey, Locale } from "@/lib/i18n";

type HeaderProps = {
  locale: Locale;
  t: Record<DictKey, string>;
};

export function SiteHeader({ locale, t }: HeaderProps) {
  const pathname = usePathname();
  const links = [
    { href: "/lessons", label: t.navLessons },
    { href: "/practice", label: t.navPractice },
    { href: "/speed-test", label: t.navSpeed },
    { href: "/progress", label: t.navProgress },
  ];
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

        <nav aria-label="Main" className="hidden items-center gap-1 sm:flex">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "rounded-md bg-teal-soft px-3 py-2 text-sm font-medium text-teal-dark"
                    : "rounded-md px-3 py-2 text-sm text-body transition-colors hover:bg-surface-2 hover:text-ink"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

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

      <nav aria-label="Main" className="app-header-nav grid grid-cols-4 gap-1 border-t border-line px-2 py-2 sm:hidden">
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                active
                  ? "rounded-md bg-teal-soft px-1 py-1.5 text-center text-[12px] font-medium text-teal-dark"
                  : "rounded-md px-1 py-1.5 text-center text-[12px] text-body"
              }
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
