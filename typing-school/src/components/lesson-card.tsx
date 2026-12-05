"use client";

import Link from "next/link";
import type { Lesson } from "@/data/lessons";
import { useProgress } from "@/lib/progress";
import { faWord, getDict, type Locale } from "@/lib/i18n";

/**
 * Lesson tile in the reference site's shape: the lesson number in large type,
 * the drill letters underneath. A quiet check marks a finished lesson.
 */
export function LessonCard({ lesson, locale }: { lesson: Lesson; locale: Locale }) {
  const t = getDict(locale);
  const progress = useProgress();
  const done = progress.lessons[lesson.id]?.completed ?? false;

  return (
    <Link
      href={`/lessons/${lesson.id}`}
      className="group relative flex flex-col gap-1.5 rounded-xl border border-line bg-surface px-5 py-5 transition-colors hover:border-teal/60 hover:bg-white"
    >
      {done && (
        <span
          title={t.progressDone}
          aria-label={t.progressDone}
          className="absolute end-4 top-4 text-teal/55 transition-colors group-hover:text-teal"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
            <path
              d="M2.5 8.5l3.4 3.4L13.5 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}

      <h3 className="text-xl font-semibold text-ink transition-colors group-hover:text-teal-dark sm:text-2xl">
        {t.lessonWord} {faWord(lesson.number)}
      </h3>
      <p className="text-sm text-body sm:text-[15px]">
        {t.lessonKeys}: {lesson.newKeys.join("، ")}
      </p>
    </Link>
  );
}
