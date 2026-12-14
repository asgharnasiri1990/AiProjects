"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

const COUNTS = { fa: 20, en: 25 } as const;

type Lang = keyof typeof COUNTS;

function current(pathname: string): { lang: Lang; number: number } | null {
  const fa = pathname.match(/^\/lessons\/fa-(\d+)/);
  if (fa) return { lang: "fa", number: Number(fa[1]) };
  const en = pathname.match(/^\/lessons\/lesson-(\d+)/);
  if (en) return { lang: "en", number: Number(en[1]) };
  return null;
}

/**
 * Course switch that keeps your place: on a lesson it jumps to the same lesson
 * number in the other course, on the lessons index it scrolls to that course,
 * everywhere else it opens the first lesson. The UI language never changes.
 */
export function CourseSwitcher({ label }: { label: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const here = current(pathname);
  const active: Lang = here?.lang ?? "fa";

  // The menus now carry the course choice; the header switch only matters where
  // a lesson is open, so it stays out of the way on the other pages.
  if (!pathname.startsWith("/lessons")) return null;

  function go(lang: Lang) {
    if (lang === active && here) return;

    if (here) {
      const number = Math.min(here.number, COUNTS[lang]);
      const id = lang === "fa" ? `fa-${number}` : `lesson-${number}`;
      startTransition(() => router.push(`/lessons/${id}`));
      return;
    }

    if (pathname === "/lessons") {
      document.getElementById(`${lang}-course`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    startTransition(() => router.push(lang === "fa" ? "/lessons/fa-1" : "/lessons/lesson-1"));
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="flex overflow-hidden rounded-md border border-line-strong text-[11px] font-medium"
    >
      {(["fa", "en"] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => go(lang)}
          disabled={pending}
          aria-pressed={active === lang && Boolean(here)}
          className={
            active === lang && here
              ? "bg-teal px-2.5 py-1.5 text-white"
              : "px-2.5 py-1.5 text-body transition-colors hover:bg-surface-2 hover:text-ink disabled:opacity-60"
          }
        >
          {lang === "fa" ? "فارسی" : "EN"}
        </button>
      ))}
    </div>
  );
}
