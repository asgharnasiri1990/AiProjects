"use client";

import Link from "next/link";
import { LESSONS } from "@/data/lessons";
import { resetProgress, useProgress } from "@/lib/progress";

export default function ProgressPage() {
  const progress = useProgress();

  const records = Object.values(progress.lessons);
  const completed = records.filter((record) => record.completed).length;
  const bestLessonWpm = records.reduce((best, record) => Math.max(best, record.bestWpm), 0);
  const bestAccuracy = records.reduce((best, record) => Math.max(best, record.bestAccuracy), 0);
  const attempted = records.length;
  const nothingYet = attempted === 0 && !progress.speedTest;

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">Progress</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Where you are</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">
        Nothing here leaves this browser. Clearing site data, or opening the app on another device,
        starts from zero.
      </p>

      {nothingYet ? (
        <div className="mt-8 rounded-xl border border-dashed border-line-strong bg-surface p-8 text-center">
          <p className="text-sm text-body">No attempts yet.</p>
          <Link
            href="/lessons/lesson-1"
            className="mt-4 inline-block rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
          >
            Start lesson 1
          </Link>
        </div>
      ) : (
        <>
          <dl className="mt-8 grid gap-3 sm:grid-cols-4">
            <Summary label="Lessons done" value={`${completed}/${LESSONS.length}`} />
            <Summary label="Best lesson WPM" value={String(bestLessonWpm)} />
            <Summary label="Best accuracy" value={`${bestAccuracy}%`} />
            <Summary
              label="Speed test"
              value={progress.speedTest ? `${progress.speedTest.bestWpm} WPM` : "—"}
            />
          </dl>

          <div className="mt-8 overflow-hidden rounded-xl border border-line bg-white">
            <table className="w-full text-right text-sm">
              <thead className="bg-surface text-[11px] uppercase tracking-[0.1em] text-muted">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Lesson</th>
                  <th className="px-4 py-3 font-medium">Best WPM</th>
                  <th className="px-4 py-3 font-medium">Best accuracy</th>
                  <th className="px-4 py-3 font-medium">Attempts</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {LESSONS.map((lesson) => {
                  const record = progress.lessons[lesson.id];
                  return (
                    <tr key={lesson.id} className="border-t border-line">
                      <td className="px-4 py-2.5 text-left">
                        <Link href={`/lessons/${lesson.id}`} className="hover:text-teal-dark">
                          <span className="text-muted">{lesson.number}.</span> {lesson.title}
                        </Link>
                      </td>
                      <td className="px-4 py-2.5 font-mono">{record?.bestWpm ?? "—"}</td>
                      <td className="px-4 py-2.5 font-mono">
                        {record ? `${record.bestAccuracy}%` : "—"}
                      </td>
                      <td className="px-4 py-2.5 font-mono">{record?.attempts ?? 0}</td>
                      <td className="px-4 py-2.5">
                        {record?.completed ? (
                          <span className="text-teal-dark">Done</span>
                        ) : record ? (
                          <span className="text-muted">In progress</span>
                        ) : (
                          <span className="text-muted">Not started</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => resetProgress()}
              className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-body transition-colors hover:border-error hover:text-error"
            >
              Reset all progress
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-white px-4 py-4">
      <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">{label}</dt>
      <dd className="mt-1 font-mono text-2xl font-semibold text-ink">{value}</dd>
    </div>
  );
}
