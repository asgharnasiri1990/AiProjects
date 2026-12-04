import { LESSONS } from "./lessons";
import { LESSONS_FA } from "./lessons-fa";
import type { Lesson } from "./lessons";
import type { Locale } from "@/lib/i18n";

/** All courses live side by side; ids are unique (`lesson-1` vs `fa-1`). */
export function courseFor(locale: Locale): Lesson[] {
  return locale === "fa" ? LESSONS_FA : LESSONS;
}

export const ALL_LESSONS: Lesson[] = [...LESSONS, ...LESSONS_FA];

export function findLesson(id: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export function localeOfLesson(id: string): Locale {
  return id.startsWith("fa-") ? "fa" : "en";
}

export function nextLessonIn(lesson: Lesson): string | null {
  const course = localeOfLesson(lesson.id) === "fa" ? LESSONS_FA : LESSONS;
  const index = course.findIndex((item) => item.id === lesson.id);
  if (index === -1 || index === course.length - 1) return null;
  return course[index + 1].id;
}
