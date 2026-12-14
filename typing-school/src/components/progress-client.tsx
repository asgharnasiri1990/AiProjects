"use client";

import Link from "next/link";
import { LESSONS } from "@/data/lessons";
import { LESSONS_FA } from "@/data/lessons-fa";
import { resetProgress, useProgress } from "@/lib/progress";
import { ProgressChart } from "@/components/progress-chart";
import { BadgeGrid } from "@/components/badge-grid";
import { badgeStats } from "@/lib/badges";
import { num, type DictKey, type Locale } from "@/lib/i18n";

export function ProgressClient({
  locale,
  t,
}: {
  locale: Locale;
  t: Record<DictKey, string>;
}) {
  const progress = useProgress();

  const groups = [
    { key: "fa", title: t.lessonsFaTitle, course: LESSONS_FA },
    { key: "en", title: t.lessonsEnTitle, course: LESSONS },
  ];

  const allRecords = groups.flatMap(({ course }) =>
    course
      .map((lesson) => progress.lessons[lesson.id])
      .filter((record): record is NonNullable<typeof record> => record !== undefined),
  );

  const completed = allRecords.filter((record) => record.completed).length;
  const bestLessonWpm = allRecords.reduce((best, record) => Math.max(best, record.bestWpm), 0);
  const bestAccuracy = allRecords.reduce((best, record) => Math.max(best, record.bestAccuracy), 0);
  const totalStars = allRecords.reduce((sum, record) => sum + (record.bestStars ?? 0), 0);
  const maxStars = (LESSONS_FA.length + LESSONS.length) * 5;
  const nothingYet = allRecords.length === 0 && !progress.speedTest;

  if (nothingYet) {
    return (
      <>
        <div className="mt-8 rounded-xl border border-dashed border-line-strong bg-surface p-8 text-center">
          <p className="text-sm text-body">{t.progressEmpty}</p>
          <Link
            href="/lessons/fa-1"
            className="mt-4 inline-block rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
          >
            {t.progressStartCta}
          </Link>
        </div>

        <BadgeGrid stats={badgeStats(progress)} />
      </>
    );
  }

  return (
    <>
      <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Summary label={t.progressLessonsDone} value={num(completed, locale)} />
        <Summary label={t.progressBestWpm} value={num(bestLessonWpm, locale)} />
        <Summary label={t.progressBestAcc} value={`${num(bestAccuracy, locale)}%`} />
        <Summary
          label={t.progressStars}
          value={`${num(totalStars, locale)} / ${num(maxStars, locale)}`}
        />
        <Summary
          label={t.progressSpeedTest}
          value={progress.speedTest ? `${num(progress.speedTest.bestWpm, locale)} WPM` : "—"}
        />
      </dl>

      <BadgeGrid stats={badgeStats(progress)} />

      {groups.map(({ key, title, course }) => (
        <section key={key} className="mt-10">
          <h2 className="text-xl font-semibold">{title}</h2>

          <ProgressChart
            course={course}
            records={progress.lessons}
            locale={locale}
            t={t}
            title={t.chartTitle}
          />

          <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-white">
            <table className="w-full min-w-[560px] text-right text-sm">
              <thead className="bg-surface text-[11px] uppercase tracking-[0.1em] text-muted">
                <tr>
                  <th className="px-4 py-3 text-start font-medium">{t.progressColLesson}</th>
                  <th className="px-4 py-3 font-medium">{t.progressColWpm}</th>
                  <th className="px-4 py-3 font-medium">{t.progressColAcc}</th>
                  <th className="px-4 py-3 font-medium">{t.progressColAttempts}</th>
                  <th className="px-4 py-3 font-medium">{t.progressColStatus}</th>
                </tr>
              </thead>
              <tbody>
                {course.map((lesson) => {
                  const record = progress.lessons[lesson.id];
                  return (
                    <tr key={lesson.id} className="border-t border-line">
                      <td className="px-4 py-2.5 text-start">
                        <Link href={`/lessons/${lesson.id}`} className="hover:text-teal-dark">
                          <span className="text-muted">{num(lesson.number, locale)}.</span>{" "}
                          {lesson.title}
                        </Link>
                      </td>
                      <td className="px-4 py-2.5 font-mono">
                        {record ? num(record.bestWpm, locale) : "—"}
                      </td>
                      <td className="px-4 py-2.5 font-mono">
                        {record ? `${num(record.bestAccuracy, locale)}%` : "—"}
                      </td>
                      <td className="px-4 py-2.5 font-mono">
                        {num(record?.attempts ?? 0, locale)}
                      </td>
                      <td className="px-4 py-2.5">
                        {record?.completed ? (
                          <span className="text-teal-dark">{t.progressDone}</span>
                        ) : record ? (
                          <span className="text-muted">{t.progressInProgress}</span>
                        ) : (
                          <span className="text-muted">{t.progressNotStarted}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={() => resetProgress()}
          className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-body transition-colors hover:border-error hover:text-error"
        >
          {t.progressReset}
        </button>
      </div>
    </>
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
