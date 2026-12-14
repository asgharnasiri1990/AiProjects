"use client";

import { useState, type ReactNode } from "react";
import { TypingSession } from "@/components/typing-session";
import { FINGER_LABEL, KEY_ROWS } from "@/data/keyboard";
import { FINGER_LABEL_FA, KEY_ROWS_FA } from "@/data/keyboard-fa";
import { lessonText, type Lesson } from "@/data/lessons";
import type { DictKey, Locale } from "@/lib/i18n";

/**
 * Owns the lesson's "has the user started?" state so the preface can fold away
 * on the first keystroke. Kept as one client component (rather than an event
 * between siblings) so a stale player can never miss the signal — and the page
 * keys it by lesson id so navigating between lessons remounts everything.
 */
export function LessonRunner({
  lesson,
  isFa,
  locale,
  t,
  children,
}: {
  lesson: Lesson;
  isFa: boolean;
  locale: Locale;
  t: Record<DictKey, string>;
  children: ReactNode;
}) {
  const [started, setStarted] = useState(false);

  return (
    <>
      <div
        className={started ? "lesson-preface lesson-preface-hidden" : "lesson-preface"}
        inert={started || undefined}
      >
        {children}
      </div>

      <TypingSession
        key={lesson.id}
        mode="lesson"
        lessonId={lesson.id}
        startOnSpace
        text={lessonText(lesson)}
        targetWpm={lesson.targetWpm}
        targetAccuracy={lesson.targetAccuracy}
        dir={isFa ? "rtl" : "ltr"}
        rows={isFa ? KEY_ROWS_FA : KEY_ROWS}
        labels={isFa ? FINGER_LABEL_FA : FINGER_LABEL}
        locale={locale}
        onStart={() => {
          setStarted(true);
          // The preface collapses above the player; bring the drill back under the
          // header once the collapse has started.
          requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
        }}
        t={t}
      />
    </>
  );
}
