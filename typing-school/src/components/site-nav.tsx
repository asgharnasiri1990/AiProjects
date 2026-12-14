"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Navigation modelled on utype.ir: two groups with submenus (courses → language,
 * speed test → language) plus standalone practice and progress. Persian copy is
 * inline because the site is Persian-only.
 */

type Item = { label: string; href: string };
type Group = { label: string; href: string; items: Item[] };

const GROUPS: Group[] = [
  {
    label: "دوره‌های آموزش تایپ",
    href: "/lessons",
    items: [
      { label: "آموزش تایپ فارسی", href: "/courses/fa" },
      { label: "آموزش تایپ ده‌انگشتی انگلیسی", href: "/courses/en" },
    ],
  },
  {
    label: "تست سرعت تایپ",
    href: "/speed-test",
    items: [
      { label: "تست سرعت تایپ فارسی", href: "/speed-test?lang=fa" },
      { label: "تست سرعت تایپ انگلیسی", href: "/speed-test?lang=en" },
    ],
  },
];

const PLAIN: Item[] = [
  { label: "تمرین", href: "/practice" },
  { label: "پیشرفت", href: "/progress" },
  { label: "پایگاه دانش", href: "/docs" },
];

function isActive(pathname: string, href: string, params: URLSearchParams): boolean {
  const [path, query] = href.split("?");
  if (path === "/") return pathname === "/";

  const pathOk = pathname === path || pathname.startsWith(`${path}/`);
  if (!pathOk) return false;
  if (!query) return true;

  // Deep links (/speed-test?lang=en) must match their query too, otherwise both
  // language entries would highlight at once.
  for (const [key, value] of new URLSearchParams(query)) {
    if (params.get(key) !== value) return false;
  }
  return true;
}

export function DesktopNav() {
  const pathname = usePathname();
  const params = useSearchParams();

  return (
    <nav aria-label="منوی اصلی" className="hidden items-center gap-1 lg:flex">
      {GROUPS.map((group) => {
        const active =
          isActive(pathname, group.href, params) ||
          group.items.some((item) => isActive(pathname, item.href, params));
        return (
          <div key={group.label} className="group relative">
            <Link
              href={group.href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "flex items-center gap-1 rounded-md bg-teal-soft px-3 py-2 text-sm font-medium text-teal-dark"
                  : "flex items-center gap-1 rounded-md px-3 py-2 text-sm text-body transition-colors hover:bg-surface-2 hover:text-ink"
              }
            >
              {group.label}
              <svg
                aria-hidden
                viewBox="0 0 12 12"
                width="10"
                height="10"
                className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
              >
                <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </Link>

            <div className="invisible absolute start-0 top-full z-50 pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <ul className="min-w-[230px] rounded-lg border border-line bg-white p-1.5 shadow-[0_20px_40px_-24px_rgba(31,36,36,0.35)]">
                {group.items.map((item) => {
                  const itemActive = isActive(pathname, item.href, params);
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={itemActive ? "page" : undefined}
                        className={
                          itemActive
                            ? "block rounded-md bg-teal-soft px-3 py-2 text-sm font-medium text-teal-dark"
                            : "block rounded-md px-3 py-2 text-sm text-body transition-colors hover:bg-surface-2 hover:text-ink"
                        }
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        );
      })}

      {PLAIN.map((item) => {
        const active = isActive(pathname, item.href, params);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded-md bg-teal-soft px-3 py-2 text-sm font-medium text-teal-dark"
                : "rounded-md px-3 py-2 text-sm text-body transition-colors hover:bg-surface-2 hover:text-ink"
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const params = useSearchParams();

  return (
    <details className="app-header-nav border-t border-line bg-canvas lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-2.5 text-sm font-medium text-ink">
        منو
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
          <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </summary>

      <div className="border-t border-line px-2 pb-3 pt-2">
        {GROUPS.map((group) => (
          <div key={group.label} className="py-1">
            <Link
              href={group.href}
              className="block rounded-md px-3 py-1.5 text-[13px] font-medium text-ink"
            >
              {group.label}
            </Link>
            <ul className="mt-1 space-y-0.5 border-s border-line ps-3">
              {group.items.map((item) => {
                const active = isActive(pathname, item.href, params);
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={
                        active
                          ? "block rounded-md bg-teal-soft px-3 py-1.5 text-[13px] text-teal-dark"
                          : "block rounded-md px-3 py-1.5 text-[13px] text-body"
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="mt-1 border-t border-line pt-2">
          {PLAIN.map((item) => {
            const active = isActive(pathname, item.href, params);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? "block rounded-md bg-teal-soft px-3 py-1.5 text-[13px] font-medium text-teal-dark"
                    : "block rounded-md px-3 py-1.5 text-[13px] text-body"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </details>
  );
}
