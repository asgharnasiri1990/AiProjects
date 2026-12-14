import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TypingSession } from "@/components/typing-session";
import { FingerGuide } from "@/components/finger-guide";
import { courseFor, findLesson, localeOfLesson } from "@/data/course";
import { FINGER_LABEL, KEY_ROWS } from "@/data/keyboard";
import { FINGER_LABEL_FA, KEY_ROWS_FA } from "@/data/keyboard-fa";
import { lessonText } from "@/data/lessons";
import { getLocale } from "@/lib/locale";
import { getDict, faWord } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/lessons/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = findLesson(slug);
  if (!lesson) return { title: "Lesson not found" };
  return {
    title: `${lesson.number}. ${lesson.title}`,
    description: `${lesson.focus}. Part ${lesson.number} of ${courseFor(localeOfLesson(slug)).length}.`,
  };
}

export default async function LessonPage({ params }: PageProps<"/lessons/[slug]">) {
  const { slug } = await params;
  const lesson = findLesson(slug);
  if (!lesson) notFound();

  const locale = await getLocale();
  const t = getDict(locale);
  const isFa = localeOfLesson(lesson.id) === "fa";

  return (
    <div className="lesson-page mx-auto max-w-4xl px-5 py-10">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-muted">
        <Link href="/lessons" className="hover:text-teal-dark">
          {t.lessonBreadcrumb}
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink">{`${t.lessonWord} ${faWord(lesson.number)}`}</span>
      </nav>

      <FingerGuide
        locale={locale}
        t={t}
        defaultOpen={lesson.number === 1}
        layout={isFa ? "fa" : "en"}
      />

      <TypingSession
        mode="lesson"
        lessonId={lesson.id}
        title={`${t.lessonWord} ${faWord(lesson.number)} — ${lesson.title}`}
        subtitle={lesson.focus}
        text={lessonText(lesson)}
        targetWpm={lesson.targetWpm}
        targetAccuracy={lesson.targetAccuracy}
        dir={isFa ? "rtl" : "ltr"}
        rows={isFa ? KEY_ROWS_FA : KEY_ROWS}
        labels={isFa ? FINGER_LABEL_FA : FINGER_LABEL}
        locale={locale}
        t={t}
      />
    </div>
  );
}
