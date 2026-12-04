"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, useState } from "react";
import { VirtualKeyboard } from "@/components/virtual-keyboard";
import { FINGER_LABEL, KEY_ROWS, hintFromRows, type Finger, type KeyDef } from "@/data/keyboard";
import { findLesson, nextLessonIn } from "@/data/course";
import { recordLesson, recordSpeedTest } from "@/lib/progress";
import { fill, num, type DictKey, type Locale } from "@/lib/i18n";
import { statsFor } from "@/lib/stats";

type Mode = "lesson" | "practice" | "test";

type SessionProps = {
  /** Text to type. */
  text: string;
  mode: Mode;
  lessonId?: string;
  targetWpm?: number;
  targetAccuracy?: number;
  /** Countdown length in seconds (test mode only). */
  timeLimit?: number;
  /** Produces a fresh stream on restart (test mode). */
  makeText?: () => string;
  title?: string;
  subtitle?: string;
  /** Stream direction and layout. */
  dir?: "ltr" | "rtl";
  rows?: KeyDef[][];
  labels?: Record<string, string>;
  /** UI language, for numerals. Defaults to English. */
  locale?: Locale;
  t: Record<DictKey, string>;
};

type State = {
  target: string;
  typed: string;
  strokes: number;
  errors: number;
  startedAt: number | null;
  finishedAt: number | null;
};

type Action =
  | { type: "char"; char: string; at: number }
  | { type: "backspace" }
  | { type: "finish"; at: number }
  | { type: "reset"; target: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "char": {
      if (state.finishedAt || state.typed.length >= state.target.length) return state;

      const expected = state.target[state.typed.length];
      const typed = state.typed + action.char;
      const done = typed.length >= state.target.length;

      return {
        ...state,
        typed,
        strokes: state.strokes + 1,
        errors: state.errors + (action.char === expected ? 0 : 1),
        startedAt: state.startedAt ?? action.at,
        finishedAt: done ? action.at : null,
      };
    }

    case "backspace": {
      if (state.finishedAt || state.typed.length === 0) return state;
      return { ...state, typed: state.typed.slice(0, -1) };
    }

    case "finish": {
      if (state.finishedAt) return state;
      return { ...state, finishedAt: action.at };
    }

    case "reset":
      return {
        target: action.target,
        typed: "",
        strokes: 0,
        errors: 0,
        startedAt: null,
        finishedAt: null,
      };
  }
}

export function TypingSession({
  text,
  mode,
  lessonId,
  targetWpm = 0,
  targetAccuracy = 0,
  timeLimit,
  makeText,
  title,
  subtitle,
  dir = "ltr",
  rows = KEY_ROWS,
  labels = FINGER_LABEL,
  locale = "en",
  t,
}: SessionProps) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    target: text,
    typed: "",
    strokes: 0,
    errors: 0,
    startedAt: null,
    finishedAt: null,
  }));
  const [now, setNow] = useState(() => Date.now());
  const recorded = useRef(false);

  const finished = state.finishedAt !== null;
  const stats = statsFor(
    state.typed,
    state.target,
    state.strokes,
    state.errors,
    state.startedAt,
    state.finishedAt ?? now,
  );
  const nextChar = state.target[state.typed.length];
  const hint = hintFromRows(rows, nextChar);
  const fingerLabel = hint.finger ? (labels[hint.finger] ?? FINGER_LABEL[hint.finger as Finger]) : "";

  const passed = stats.wpm >= targetWpm && stats.accuracy >= targetAccuracy;
  const progress = Math.min(100, Math.round((state.typed.length / state.target.length) * 100));
  const secondsLeft =
    mode === "test" && timeLimit && state.startedAt
      ? Math.max(0, Math.ceil(timeLimit - (now - state.startedAt) / 1000))
      : null;

  // Keyboard input goes to the window, so the learner never has to click a field.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Backspace") {
        event.preventDefault();
        dispatch({ type: "backspace" });
        return;
      }
      if (event.key.length !== 1) return; // Tab, Enter, arrows, Escape…
      event.preventDefault();
      dispatch({ type: "char", char: event.key, at: Date.now() });
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Live clock while a session is running.
  useEffect(() => {
    if (!state.startedAt || finished) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [state.startedAt, finished]);

  // The 60-second test ends on the clock, not on the text.
  useEffect(() => {
    if (mode !== "test" || !timeLimit || !state.startedAt || finished) return;
    const startedAt = state.startedAt;
    const id = window.setInterval(() => {
      const tick = Date.now();
      setNow(tick);
      if (tick - startedAt >= timeLimit * 1000) {
        dispatch({ type: "finish", at: startedAt + timeLimit * 1000 });
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [mode, timeLimit, state.startedAt, finished]);

  // Persist exactly once per attempt.
  useEffect(() => {
    if (!finished || recorded.current) return;
    recorded.current = true;

    if (mode === "lesson" && lessonId) {
      recordLesson(lessonId, {
        wpm: stats.wpm,
        accuracy: stats.accuracy,
        passed: stats.wpm >= targetWpm && stats.accuracy >= targetAccuracy,
      });
    } else if (mode === "test") {
      recordSpeedTest(stats.wpm);
    }
  }, [finished, mode, lessonId, stats.wpm, stats.accuracy, targetWpm, targetAccuracy]);

  function restart() {
    recorded.current = false;
    setNow(Date.now());
    dispatch({ type: "reset", target: makeText ? makeText() : text });
  }

  const current = lessonId ? findLesson(lessonId) : undefined;
  const next = current ? nextLessonIn(current) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          {title && <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>}
          {subtitle && <p className="mt-1 text-sm">{subtitle}</p>}
        </div>

        <dl className="flex items-center gap-2">
          <Stat label={t.sessionWpm} value={num(stats.wpm, locale)} />
          <Stat label={t.sessionAccuracy} value={`${num(stats.accuracy, locale)}%`} />
          {secondsLeft !== null ? (
            <Stat
              label={t.sessionTime}
              value={locale === "fa" ? `${num(secondsLeft, locale)} ثانیه` : `${secondsLeft}s`}
              accent
            />
          ) : (
            <Stat label={t.sessionDone} value={`${num(progress, locale)}%`} />
          )}
        </dl>
      </div>

      <div className="h-1 w-full overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full rounded-full bg-teal transition-[width] duration-150"
          style={{
            width: `${
              mode === "test"
                ? Math.max(0, 100 - (secondsLeft ?? 0) * (100 / (timeLimit ?? 60)))
                : progress
            }%`,
          }}
        />
      </div>

      <div className="rounded-xl border border-line bg-white p-6 shadow-[0_20px_50px_-40px_rgba(31,36,36,0.5)] sm:p-8">
        {!state.startedAt && !finished && (
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-teal-dark">
            {t.sessionStartTyping}
          </p>
        )}

        <p
          className={dir === "rtl" ? "stream stream-fa select-none" : "stream select-none"}
          dir={dir}
          data-testid="stream"
        >
          {[...state.target].map((char, index) => {
            let className = "todo";
            if (index < state.typed.length) {
              className = state.typed[index] === char ? "done" : "wrong";
            } else if (index === state.typed.length) {
              className = "current";
            }
            return (
              <span key={index} className={className}>
                {char}
              </span>
            );
          })}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">
          {hint.finger ? (
            <>
              {t.sessionNext}{" "}
              <span className="font-mono font-semibold text-ink">
                {nextChar === " " ? "space" : nextChar}
              </span>{" "}
              — <span className="text-ink">{fingerLabel}</span>
              {hint.shift && <span className="text-muted"> + Shift</span>}
            </>
          ) : (
            t.sessionWellDone
          )}
        </p>
        <button
          type="button"
          onClick={restart}
          className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
        >
          {mode === "test" ? t.sessionNewTest : t.sessionRestart}
        </button>
      </div>

      <VirtualKeyboard nextChar={nextChar} rows={rows} />

      {finished && (
        <div className="rounded-xl border border-teal/30 bg-teal-soft/60 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-teal-dark">
                {mode === "lesson"
                  ? passed
                    ? t.sessionPassed
                    : t.sessionKeep
                  : mode === "test"
                    ? t.sessionTestComplete
                    : t.sessionComplete}
              </p>
              <p className="mt-2 text-4xl font-semibold text-ink">
                {locale === "fa"
                  ? `${num(stats.wpm, locale)} کلمه/دقیقه`
                  : `${num(stats.wpm, locale)} WPM`}
              </p>
              <p className="mt-1 text-sm">
                {num(stats.accuracy, locale)}% ·{" "}
                {fill(t.sessionErrors, { n: num(state.errors, locale) })} ·{" "}
                {fill(t.sessionKeystrokes, { n: num(state.strokes, locale) })}
              </p>
              {mode === "lesson" && (
                <p className="mt-2 text-xs text-muted">
                  {fill(t.sessionTarget, {
                    wpm: num(targetWpm, locale),
                    acc: num(targetAccuracy, locale),
                  })}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={restart}
                className="rounded-md border border-line-strong bg-white px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
              >
                {t.sessionTryAgain}
              </button>
              {next && (
                <Link
                  href={`/lessons/${next}`}
                  className="rounded-md bg-teal px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
                >
                  {t.sessionNextLesson}
                </Link>
              )}
              <Link
                href={mode === "practice" ? "/practice" : mode === "test" ? "/speed-test" : "/lessons"}
                className="rounded-md px-4 py-2 text-sm text-body transition-colors hover:text-teal-dark"
              >
                {mode === "practice"
                  ? t.sessionChangeText
                  : mode === "test"
                    ? t.sessionSpeedHome
                    : t.sessionAllLessons}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="min-w-[74px] rounded-lg border border-line bg-surface px-3 py-1.5 text-center">
      <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">{label}</dt>
      <dd className={`font-mono text-base font-semibold ${accent ? "text-teal-dark" : "text-ink"}`}>
        {value}
      </dd>
    </div>
  );
}
