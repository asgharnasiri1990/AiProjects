"use client";

import Link from "next/link";
import { ArrowRight, CloseIcon, MenuIcon } from "@/components/icons";
import { focusRing } from "@/lib/styles";

export function MobileMenu({
  items,
  cta,
  labels,
}: {
  items: { href: string; label: string }[];
  cta: { href: string; label: string };
  labels: {
    menu: string;
    close: string;
  };
}) {
  return (
    <details className="group relative md:hidden">
      <summary
        aria-label={labels.menu}
        className={`grid h-9 w-9 cursor-pointer list-none place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-ink [&::-webkit-details-marker]:hidden ${focusRing}`}
      >
        <MenuIcon className="group-open:hidden" />
        <CloseIcon className="hidden group-open:block" />
      </summary>

      <div className="fixed inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-canvas px-5 pb-6 pt-2">
        <nav
          aria-label={labels.menu}
          className="border-t border-line pt-2"
        >
          <ul>
            {items.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between border-b border-line py-4 text-lg font-medium"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={cta.href}
          className="mt-4 flex h-11 items-center justify-between rounded-full bg-accent px-5 text-sm font-medium text-on-accent"
        >
          {cta.label}
          <ArrowRight size={16} className="rtl:-scale-x-100" />
        </Link>
      </div>
    </details>
  );
}
