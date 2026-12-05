"use client";

import Link from "next/link";
import { getDict, num, type Locale } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import type { Lesson } from "@/data/lessons";

export function LessonCard({ lesson, locale }: { lesson: Lesson; locale: Locale }) {
  const t = getDict(locale);
  const progress = useProgress();
  const record = progress.lessons[lesson.id];
  const done = record?.completed ?? false;
  const isFa = locale === "fa";

  return (
    <Link
      href={`/lessons/${lesson.id}`}
      className="group flex flex-col rounded-xl border border-line bg-white p-4 transition-colors hover:border-teal/60 hover:bg-surface"
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          {isFa ? `درس ${num(lesson.number, locale)}` : `Lesson ${lesson.number}`}
        </span>
        {done ? (
          <span className="rounded-full bg-teal-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-teal-dark">
            {t.progressDone}
          </span>
        ) : record ? (
          <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
            {t.progressInProgress}
          </span>
        ) : null}
      </div>

      <h3 className="mt-2 text-[15px] font-semibold leading-snug group-hover:text-teal-dark">
        {lesson.title}
      </h3>
      <p className="mt-1 text-[13px] leading-relaxed">{lesson.focus}</p>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {lesson.newKeys.map((key) => (
          <kbd
            key={key}
            className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[11px] text-ink"
          >
            {key}
          </kbd>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between pt-3 text-[11px] text-muted">
        <span>{isFa ? `هدف ${num(lesson.targetWpm, locale)} کلمه/دقیقه` : `${lesson.targetWpm} WPM target`}</span>
        <span className="font-mono">
          {record ? `${num(record.bestWpm, locale)} ${isFa ? "بهترین" : "best"}` : "—"}
        </span>
      </div>
    </Link>
  );
}
