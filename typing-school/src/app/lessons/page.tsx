import type { Metadata } from "next";
import { LessonCard } from "@/components/lesson-card";
import { LESSONS } from "@/data/lessons";
import { LESSONS_FA } from "@/data/lessons-fa";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "درس‌ها",
  description: "دورهٔ فارسی و دورهٔ انگلیسی تایپ ده‌انگشتی، از ردیف خانه تا ردیف اعداد.",
};

export default async function LessonsPage() {
  const locale = await getLocale();
  const t = getDict(locale);

  return (
    <div className="mx-auto max-w-[1192px] px-5 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
        {t.lessonsEyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{t.lessonsTitle}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{t.lessonsIntro}</p>

      <section id="fa-course" className="mt-10 scroll-mt-24">
        <h2 className="text-xl font-semibold">{t.lessonsFaTitle}</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LESSONS_FA.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} locale={locale} />
          ))}
        </div>
      </section>

      <section id="en-course" className="mt-12 scroll-mt-24 border-t border-line pt-10">
        <h2 className="text-xl font-semibold">{t.lessonsEnTitle}</h2>
        <p className="mt-1 text-sm">{t.lessonsEnNote}</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LESSONS.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
