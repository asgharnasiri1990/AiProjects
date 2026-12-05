import type { Metadata } from "next";
import { LessonCard } from "@/components/lesson-card";
import { courseFor } from "@/data/course";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Lessons",
  description: "Every lesson, in English and Persian, from the home row to the number row.",
};

export default async function LessonsPage() {
  const locale = await getLocale();
  const t = getDict(locale);
  const course = courseFor(locale);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
        {t.lessonsEyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{t.lessonsTitle}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{t.lessonsIntro}</p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {course.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} locale={locale} />
        ))}
      </div>
    </div>
  );
}
