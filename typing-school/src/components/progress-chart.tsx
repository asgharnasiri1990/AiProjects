"use client";

import type { Lesson } from "@/data/lessons";
import type { LessonRecord } from "@/lib/progress";
import { num, type DictKey, type Locale } from "@/lib/i18n";

type ChartProps = {
  course: Lesson[];
  records: Record<string, LessonRecord>;
  locale: Locale;
  t: Record<DictKey, string>;
  /** Overrides the default heading (used when two courses are shown). */
  title?: string;
};

const W = 720;
const H = 260;
const PAD = { top: 16, right: 12, bottom: 34, left: 44 };

/**
 * Best WPM per lesson as an SVG bar chart, with the course's average target as
 * a dashed baseline. Drawn by hand so the app stays dependency-free, and mirrored
 * for Persian so lesson one sits on the right where the reader starts.
 */
export function ProgressChart({ course, records, locale, t, title }: ChartProps) {
  const isFa = locale === "fa";
  const values = course.map((lesson) => records[lesson.id]?.bestWpm ?? 0);
  const attempted = values.filter((value) => value > 0);

  if (attempted.length === 0) {
    return (
      <div className="mt-8 rounded-xl border border-dashed border-line-strong bg-surface p-8 text-center">
        <p className="text-sm text-body">{t.chartEmpty}</p>
      </div>
    );
  }

  const targets = course.map((lesson) => lesson.targetWpm);
  const averageTarget = Math.round(targets.reduce((sum, value) => sum + value, 0) / targets.length);
  const maxValue = Math.max(10, ...values, averageTarget);
  const ceiling = Math.ceil(maxValue / 10) * 10;

  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const step = plotW / course.length;
  const barW = Math.max(6, step * 0.55);

  const y = (value: number) => PAD.top + plotH - (value / ceiling) * plotH;
  const x = (index: number) =>
    PAD.left + (isFa ? course.length - 1 - index : index) * step + (step - barW) / 2;

  const ticks = [0, ceiling / 2, ceiling];

  return (
    <section className="mt-8 rounded-xl border border-line bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{title ?? t.chartTitle}</h2>
        <p className="text-xs text-muted">{t.chartCaption}</p>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={t.chartTitle}
        className="mt-4 w-full"
        style={{ direction: "ltr" }}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(tick)}
              y2={y(tick)}
              stroke="var(--color-line)"
              strokeWidth={1}
            />
            <text
              x={PAD.left - 8}
              y={y(tick) + 4}
              textAnchor="end"
              fontSize={11}
              fill="var(--color-muted)"
            >
              {num(Math.round(tick), locale)}
            </text>
          </g>
        ))}

        <line
          x1={PAD.left}
          x2={W - PAD.right}
          y1={y(averageTarget)}
          y2={y(averageTarget)}
          stroke="var(--color-teal)"
          strokeWidth={1.5}
          strokeDasharray="6 5"
          opacity={0.55}
        />

        {course.map((lesson, index) => {
          const value = values[index];
          const barH = value > 0 ? Math.max(3, (value / ceiling) * plotH) : 2;
          return (
            <g key={lesson.id}>
              <rect
                x={x(index)}
                y={PAD.top + plotH - barH}
                width={barW}
                height={barH}
                rx={2}
                fill={value > 0 ? "var(--color-teal)" : "var(--color-surface-2)"}
              />
              {value > 0 && (
                <text
                  x={x(index) + barW / 2}
                  y={PAD.top + plotH - barH - 5}
                  textAnchor="middle"
                  fontSize={9}
                  fill="var(--color-teal-dark)"
                >
                  {num(value, locale)}
                </text>
              )}
              {(index + 1) % 5 === 0 || index === 0 ? (
                <text
                  x={x(index) + barW / 2}
                  y={H - 12}
                  textAnchor="middle"
                  fontSize={10}
                  fill="var(--color-muted)"
                >
                  {num(lesson.number, locale)}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </section>
  );
}
