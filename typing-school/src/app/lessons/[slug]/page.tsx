import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TypingSession } from "@/components/typing-session";
import { LESSONS, getLesson, lessonText } from "@/data/lessons";

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ slug: lesson.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/lessons/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return { title: "Lesson not found" };
  return {
    title: `Lesson ${lesson.number}: ${lesson.title}`,
    description: `${lesson.focus}. Part ${lesson.number} of ${LESSONS.length} in the touch-typing course.`,
  };
}

export default async function LessonPage({ params }: PageProps<"/lessons/[slug]">) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-muted">
        <Link href="/lessons" className="hover:text-teal-dark">
          Lessons
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink">Lesson {lesson.number}</span>
      </nav>

      <TypingSession
        mode="lesson"
        lessonId={lesson.id}
        title={`${lesson.number}. ${lesson.title}`}
        subtitle={lesson.focus}
        text={lessonText(lesson)}
        targetWpm={lesson.targetWpm}
        targetAccuracy={lesson.targetAccuracy}
      />
    </div>
  );
}
