"use client";

import Link from "next/link";
import { LESSON_RESTART_EVENT } from "@/lib/session-events";

/** Small toolbar above a lesson, in the reference site's order. */
export function LessonToolbar({ nextId }: { nextId: string | null }) {
  const items: { href: string; label: string }[] = [
    { href: "/progress", label: "نمودار پیشرفت" },
    { href: "/lessons", label: "فهرست درس‌ها" },
  ];

  if (nextId) items.push({ href: `/lessons/${nextId}`, label: "درس بعدی" });

  return (
    <div className="lesson-toolbar mb-5 flex flex-wrap items-center gap-2">
      {items.slice(0, 1).map((item) => (
        <Link key={item.href} href={item.href} className={styles}>
          {item.label}
        </Link>
      ))}

      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent(LESSON_RESTART_EVENT))}
        className={styles}
      >
        از نو
      </button>

      {items.slice(1).map((item) => (
        <Link key={item.href} href={item.href} className={styles}>
          {item.label}
        </Link>
      ))}
    </div>
  );
}

const styles =
  "rounded-md border border-line-strong bg-white px-3 py-1.5 text-[13px] text-body transition-colors hover:border-teal hover:text-teal-dark";
