import type { Metadata } from "next";
import { LessonCard } from "@/components/lesson-card";
import { LESSONS } from "@/data/lessons";

export const metadata: Metadata = {
  title: "Lessons",
  description: "All twenty-five lessons, from the home row to the number row.",
};

export default function LessonsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">The course</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Twenty-five lessons</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">
        Work through them in order. Each lesson introduces two keys, drills them in short lines, and
        passes at {LESSONS[0].targetAccuracy}% accuracy or better — so mistakes get fixed before
        speed arrives.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LESSONS.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}
