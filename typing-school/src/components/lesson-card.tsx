"use client";

import Link from "next/link";
import type { Lesson } from "@/data/lessons";
import { useProgress } from "@/lib/progress";
import { faWord, getDict, type Locale } from "@/lib/i18n";

/**
 * Lesson tile matching the reference site: a dark 368×192 card (12px radius,
 * 48/16/29 padding) with the lesson number in 32px bold cyan and the drill
 * letters in 22px white. A very faint oversized letter sits behind.
 */
export function LessonCard({ lesson, locale }: { lesson: Lesson; locale: Locale }) {
  const t = getDict(locale);
  const progress = useProgress();
  const done = progress.lessons[lesson.id]?.completed ?? false;
  const watermark = lesson.newKeys[0] ?? "";

  return (
    <Link
      href={`/lessons/${lesson.id}`}
      className="group relative flex min-h-[192px] flex-col overflow-hidden rounded-xl bg-[linear-gradient(0deg,rgba(0,0,0,0.85),rgba(0,0,0,0.4)),linear-gradient(135deg,#2b3332,#1b2120)] px-4 pb-7 pt-12 transition-[transform,filter] hover:-translate-y-0.5 hover:brightness-110"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-8 start-1 select-none text-[120px] font-bold leading-none text-white/[0.06]"
      >
        {watermark}
      </span>

      {done && (
        <span
          title={t.progressDone}
          aria-label={t.progressDone}
          className="absolute end-4 top-4 text-neon/50 transition-colors group-hover:text-neon"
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

      <h3 className="relative text-[32px] font-bold leading-none">
        <span className="text-neon">
          {t.lessonWord} {faWord(lesson.number)}
        </span>
      </h3>
      <p className="relative mt-3 text-[18px] text-white/65">
        {t.lessonKeys}:{" "}
        <span className="text-[22px] text-white">{lesson.newKeys.join("، ")}</span>
      </p>
    </Link>
  );
}
