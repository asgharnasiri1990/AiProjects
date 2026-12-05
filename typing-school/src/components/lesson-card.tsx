import Link from "next/link";
import type { Lesson } from "@/data/lessons";
import { faWord, getDict, type Locale } from "@/lib/i18n";

/**
 * Lesson tile in the reference site's shape: the lesson number in large type,
 * the drill letters underneath in medium type. Nothing else.
 */
export function LessonCard({ lesson, locale }: { lesson: Lesson; locale: Locale }) {
  const t = getDict(locale);

  return (
    <Link
      href={`/lessons/${lesson.id}`}
      className="group flex flex-col gap-1.5 rounded-xl border border-line bg-surface px-5 py-5 transition-colors hover:border-teal/60 hover:bg-white"
    >
      <h3 className="text-xl font-semibold text-ink transition-colors group-hover:text-teal-dark sm:text-2xl">
        {t.lessonWord} {faWord(lesson.number)}
      </h3>
      <p className="text-sm text-body sm:text-[15px]">
        {t.lessonKeys}: {lesson.newKeys.join("، ")}
      </p>
    </Link>
  );
}
