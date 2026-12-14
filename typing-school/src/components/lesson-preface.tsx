"use client";

import { useEffect, useState, type ReactNode } from "react";
import { LESSON_STARTED_EVENT } from "@/lib/session-events";

/**
 * Wraps the lesson's article and hand guide. On the first keystroke the preface
 * fades away so only the practice remains, like the reference site; it comes
 * back on the next visit, not on restart.
 */
export function LessonPreface({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handler = () => setHidden(true);
    window.addEventListener(LESSON_STARTED_EVENT, handler);
    return () => window.removeEventListener(LESSON_STARTED_EVENT, handler);
  }, []);

  return (
    <div
      className={hidden ? "lesson-preface lesson-preface-hidden" : "lesson-preface"}
      inert={hidden || undefined}
    >
      {children}
    </div>
  );
}
