"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { num, type DictKey, type Locale } from "@/lib/i18n";

type Props = {
  title: string;
  lessonNumber: number;
  passed: boolean;
  stars: number;
  wpm: number;
  accuracy: number;
  errors: number;
  typedChars: number;
  totalChars: number;
  elapsedMs: number;
  targetWpm: number;
  targetAccuracy: number;
  nextHref: string | null;
  locale: Locale;
  t: Record<DictKey, string>;
  onRestart: () => void;
  onClose: () => void;
};

function clock(ms: number): string {
  const total = Math.floor(Math.max(0, ms) / 1000);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function message(stars: number): string {
  if (stars >= 5) return "عالی! درس بعدی منتظر توست.";
  if (stars === 4) return "خوب بود. درس بعدی را شروع کن.";
  if (stars === 3) return "بد نبود. می‌توانی به درس بعد بروی، اما یک بار دیگر هم تمرین کن.";
  return "این درس را بیشتر تمرین کن.";
}

/**
 * The end-of-lesson sheet: slides down from the top, like the reference site's
 * result modal, with accuracy, speed, errors and the lesson's progress.
 */
export function LessonResult(props: Props) {
  const {
    title,
    lessonNumber,
    passed,
    stars,
    wpm,
    accuracy,
    errors,
    typedChars,
    totalChars,
    elapsedMs,
    targetWpm,
    targetAccuracy,
    nextHref,
    locale,
    t,
    onRestart,
    onClose,
  } = props;

  const panel = useRef<HTMLDivElement>(null);
  const progress = totalChars > 0 ? Math.round((typedChars / totalChars) * 100) : 0;

  useEffect(() => {
    panel.current?.focus();
  }, []);

  return (
    <div
      className="result-backdrop fixed inset-0 z-[70] flex items-start justify-center bg-ink/35 px-4 pt-[7vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lesson-result-title"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className="result-sheet relative w-full max-w-3xl rounded-2xl border border-line bg-white p-6 shadow-[0_30px_70px_-30px_rgba(31,36,36,0.55)] outline-none sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute end-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-line-strong text-body transition-colors hover:border-teal hover:text-teal-dark"
        >
          ×
        </button>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
          {passed ? t.sessionPassed : t.sessionKeep}
        </p>
        <h2 id="lesson-result-title" className="mt-2 pe-10 text-2xl font-semibold">
          {title}
        </h2>

        <div className="mt-4 flex items-center gap-1 text-2xl leading-none" aria-label={`${num(stars, locale)} ${t.sessionStars}`}>
          {[1, 2, 3, 4, 5].map((index) => (
            <span key={index} aria-hidden className={index <= stars ? "text-teal" : "text-line-strong"}>
              ★
            </span>
          ))}
          <span className="ms-3 text-sm text-muted">{message(stars)}</span>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-sm leading-7 text-body">
              {num(progress, locale)}٪ تایپ شده ({num(typedChars, locale)} از{" "}
              {num(totalChars, locale)} نویسه)
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-teal" style={{ width: `${progress}%` }} />
            </div>

            <dl className="mt-4 space-y-1 text-[13px] text-muted">
              <div className="flex gap-2">
                <dt>زمان:</dt>
                <dd className="font-mono text-ink">{clock(elapsedMs)}</dd>
              </div>
              <div className="flex gap-2">
                <dt>هدف درس:</dt>
                <dd>
                  {num(targetWpm, locale)} کلمه/دقیقه با دقت {num(targetAccuracy, locale)}٪
                </dd>
              </div>
            </dl>
          </div>

          <table className="w-full self-start text-sm">
            <tbody>
              <tr className="border-b border-line">
                <td className="py-2 text-body">دقت</td>
                <td className="py-2 text-end font-mono text-2xl font-semibold text-ink">
                  {num(accuracy, locale)}٪
                </td>
              </tr>
              <tr className="border-b border-line">
                <td className="py-2 text-body">سرعت</td>
                <td className="py-2 text-end font-mono text-2xl font-semibold text-ink">
                  {num(wpm, locale)}{" "}
                  <span className="text-xs font-normal text-muted">کلمه در دقیقه</span>
                </td>
              </tr>
              <tr>
                <td className="py-2 text-body">خطا</td>
                <td className="py-2 text-end font-mono text-2xl font-semibold text-ink">
                  {errors === 0 ? (
                    <span className="text-teal-dark">هیچ!</span>
                  ) : (
                    <>
                      {num(errors, locale)}{" "}
                      <span className="text-xs font-normal text-muted">نویسه</span>
                    </>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 flex items-start gap-2 rounded-lg border border-line bg-surface p-3 text-[13px] leading-relaxed text-body">
          <span aria-hidden className="mt-0.5 text-teal-dark">
            ⓘ
          </span>
          <span>
            دقت بالای {num(targetAccuracy, locale)}٪ و سرعت بالای {num(targetWpm, locale)} کلمه در
            دقیقه برای رفتن به درس بعد کافی است؛ برای پنج ستاره دقت ۹۷٪ و سرعت ۱٫۳ برابر هدف را
            بگیر.
          </span>
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRestart}
            className="rounded-md border border-line-strong px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
          >
            {t.sessionTryAgain}
          </button>
          {nextHref && (
            <Link
              href={nextHref}
              className="rounded-md bg-teal px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
            >
              {t.sessionNextLesson}
            </Link>
          )}
          <Link
            href="/lessons"
            className="rounded-md px-4 py-2 text-sm text-body transition-colors hover:text-teal-dark"
          >
            {t.sessionAllLessons}
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="ms-auto rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-ink"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
}
