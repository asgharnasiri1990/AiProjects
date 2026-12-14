import type { ReactNode } from "react";
import { BADGES, earnedCount, type BadgeIcon, type BadgeStats } from "@/lib/badges";

const ICONS: Record<BadgeIcon, ReactNode> = {
  flag: (
    <>
      <path d="M6 21V4" />
      <path d="M6 5h11l-2.5 3.5L17 12H6" />
    </>
  ),
  book: (
    <>
      <path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z" />
      <path d="M5 18a2 2 0 0 1 2-2h11" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />,
  medal: (
    <>
      <circle cx="12" cy="15" r="5" />
      <path d="M8 4l2 5M16 4l-2 5" />
    </>
  ),
  bolt: <path d="M13 3L5 14h5l-1 7 8-11h-5z" />,
  keyboard: (
    <>
      <rect x="3" y="7" width="18" height="11" rx="2" />
      <path d="M7 11h.01M11 11h.01M15 11h.01M17 14h.01M7 14h6" />
    </>
  ),
};

export function BadgeGrid({ stats }: { stats: BadgeStats }) {
  const count = earnedCount(stats);

  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold">نشان‌ها</h2>
        <p className="text-sm text-muted">
          {count} از {BADGES.length}
        </p>
      </div>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {BADGES.map((badge) => {
          const earned = badge.earned(stats);

          return (
            <li
              key={badge.id}
              className={
                earned
                  ? "flex items-start gap-3 rounded-xl border border-teal/40 bg-teal-soft/50 p-4"
                  : "flex items-start gap-3 rounded-xl border border-line bg-surface p-4"
              }
            >
              <span
                aria-hidden
                className={
                  earned
                    ? "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal text-white"
                    : "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface-2 text-muted"
                }
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {ICONS[badge.icon]}
                </svg>
              </span>

              <div>
                <p className={earned ? "text-[15px] font-semibold text-ink" : "text-[15px] font-semibold text-muted"}>
                  {badge.title}
                </p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-body">{badge.description}</p>
                <p className={earned ? "mt-1 text-[11px] font-medium text-teal-dark" : "mt-1 text-[11px] text-muted"}>
                  {earned ? "گرفته شد" : "هنوز نه"}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
