"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, useState } from "react";
import { VirtualKeyboard } from "@/components/virtual-keyboard";
import { HandGuide } from "@/components/hand-guide";
import { LessonResult } from "@/components/lesson-result";
import { FINGER_LABEL, KEY_ROWS, hintFromRows, type Finger, type KeyDef } from "@/data/keyboard";
import { findLesson, nextLessonIn } from "@/data/course";
import { recordLesson, recordSpeedTest } from "@/lib/progress";
import { playKey, toggleSound, useSoundEnabled } from "@/lib/sound";
import { faWord, fill, num, type DictKey, type Locale } from "@/lib/i18n";
import { LESSON_RESTART_EVENT } from "@/lib/session-events";
import { starsFor, statsFor } from "@/lib/stats";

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
  /** Called instead of the "home" link (test mode with its own picker). */
  onExit?: () => void;
  /** Called on the first keystroke, before any other start feedback. */
  onStart?: () => void;
  /** Lessons start on Space, like the reference site, not on the first letter. */
  startOnSpace?: boolean;
  t: Record<DictKey, string>;
};

type State = {
  target: string;
  typed: string;
  strokes: number;
  errors: number;
  missed: Record<string, number>;
  startedAt: number | null;
  finishedAt: number | null;
  pausedAt: number | null;
  pausedMs: number;
  /** Timestamp of the last wrong key, for the red flash. */
  errorAt: number | null;
  /** The most recent character, for the sound engine. */
  lastChar: string | null;
};

type Action =
  | { type: "char"; char: string; at: number }
  | { type: "start"; at: number }
  | { type: "backspace" }
  | { type: "finish"; at: number }
  | { type: "pause"; at: number }
  | { type: "resume"; at: number }
  | { type: "reset"; target: string };

const BLANK = {
  typed: "",
  strokes: 0,
  errors: 0,
  missed: {},
  startedAt: null,
  finishedAt: null,
  pausedAt: null,
  pausedMs: 0,
  errorAt: null,
  lastChar: null,
} as const;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "start": {
      if (state.startedAt || state.finishedAt) return state;
      return { ...state, startedAt: action.at };
    }

    case "char": {
      if (state.finishedAt || state.pausedAt || state.typed.length >= state.target.length) {
        return state;
      }

      const expected = state.target[state.typed.length];

      // Locked input, like the reference site: a wrong key never advances the
      // caret. It is counted, flashed red, and the same character is asked for
      // again until it is typed correctly.
      if (action.char !== expected) {
        return {
          ...state,
          strokes: state.strokes + 1,
          errors: state.errors + 1,
          missed: {
            ...state.missed,
            [expected]: (state.missed[expected] ?? 0) + 1,
          },
          startedAt: state.startedAt ?? action.at,
          errorAt: action.at,
          lastChar: action.char,
        };
      }

      const typed = state.typed + action.char;
      const done = typed.length >= state.target.length;

      return {
        ...state,
        typed,
        strokes: state.strokes + 1,
        startedAt: state.startedAt ?? action.at,
        finishedAt: done ? action.at : null,
        errorAt: null,
        lastChar: action.char,
      };
    }

    case "backspace": {
      if (state.finishedAt || state.pausedAt || state.typed.length === 0) return state;
      return { ...state, typed: state.typed.slice(0, -1) };
    }

    case "finish": {
      if (state.finishedAt) return state;
      return { ...state, finishedAt: action.at };
    }

    case "pause": {
      if (!state.startedAt || state.finishedAt || state.pausedAt) return state;
      return { ...state, pausedAt: action.at };
    }

    case "resume": {
      if (!state.pausedAt) return state;
      return {
        ...state,
        pausedAt: null,
        pausedMs: state.pausedMs + (action.at - state.pausedAt),
      };
    }

    case "reset":
      return { ...BLANK, target: action.target };
  }
}

function clock(ms: number): string {
  const total = Math.floor(Math.max(0, ms) / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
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
  onExit,
  onStart,
  startOnSpace = false,
  t,
}: SessionProps) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    ...BLANK,
    target: text,
  }));
  const [now, setNow] = useState(() => Date.now());
  // null = follow the default: hidden until a lesson starts, then shown like the
  // reference's practice screen. An explicit toggle wins from then on.
  const [keyboardOverride, setKeyboardOverride] = useState<boolean | null>(null);
  const recorded = useRef(false);
  const soundOn = useSoundEnabled();
  const prevErrors = useRef(0);
  const [sheetDismissed, setSheetDismissed] = useState(false);

  const finished = state.finishedAt !== null;
  const paused = state.pausedAt !== null;
  const running = Boolean(state.startedAt) && !finished && !paused;

  // The clock freezes while paused and stops for good when finished.
  const frozenNow = state.pausedAt ?? state.finishedAt ?? now;
  const showKeyboard = keyboardOverride ?? false;
  const stats = statsFor(
    state.typed,
    state.target,
    state.strokes,
    state.errors,
    state.startedAt,
    frozenNow,
    state.pausedMs,
  );
  const elapsed = state.startedAt ? frozenNow - state.startedAt - state.pausedMs : 0;

  const nextChar = state.target[state.typed.length];
  const hint = hintFromRows(rows, nextChar);
  const fingerLabel = hint.finger ? (labels[hint.finger] ?? FINGER_LABEL[hint.finger as Finger]) : "";

  const passed = stats.wpm >= targetWpm && stats.accuracy >= targetAccuracy;
  const stars = mode === "lesson" ? starsFor(stats.wpm, stats.accuracy, targetWpm, targetAccuracy) : 0;
  const progress = Math.min(100, Math.round((state.typed.length / state.target.length) * 100));
  const secondsLeft =
    mode === "test" && timeLimit && state.startedAt
      ? Math.max(0, Math.ceil(timeLimit - elapsed / 1000))
      : null;

  const missed = Object.entries(state.missed)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Keyboard input goes to the window, so the learner never has to click a field.
  useEffect(() => {
    if (paused || finished) return;

    const waitingForSpace = startOnSpace && state.startedAt === null;

    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      // Lessons wait for Space before the timer starts, like the reference site.
      if (waitingForSpace) {
        if (event.key === " ") {
          event.preventDefault();
          playKey("space");
          dispatch({ type: "start", at: Date.now() });
        } else if (event.key.length === 1 || event.key === "Backspace") {
          event.preventDefault();
        }
        return;
      }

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
  }, [paused, finished, startOnSpace, state.startedAt]);

  // Live clock while a session is running.
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [running]);

  // The 60-second test ends on the clock, not on the text.
  useEffect(() => {
    if (mode !== "test" || !timeLimit || !running || !state.startedAt) return;
    const startedAt = state.startedAt;
    const pausedMs = state.pausedMs;
    const id = window.setInterval(() => {
      const tick = Date.now();
      if (tick - startedAt - pausedMs >= timeLimit * 1000) {
        dispatch({ type: "finish", at: startedAt + pausedMs + timeLimit * 1000 });
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [mode, timeLimit, running, state.startedAt, state.pausedMs]);

  // Mechanical click on every keystroke; a lower, harder knock on a mistake.
  useEffect(() => {
    if (state.strokes === 0) return;
    const wrong = state.errors > prevErrors.current;
    prevErrors.current = state.errors;
    playKey(wrong ? "error" : state.lastChar === " " ? "space" : "key");
  }, [state.strokes, state.errors, state.lastChar]);

  // Tell the page the drill has begun, so the preface can fold away.
  const announcedStart = useRef(false);
  const onStartRef = useRef(onStart);
  useEffect(() => {
    onStartRef.current = onStart;
  });
  useEffect(() => {
    if (!state.startedAt || announcedStart.current) return;
    announcedStart.current = true;
    // Touch devices — or a phone-sized landscape screen — have no physical
    // keyboard to rely on: bring up the tappable one.
    const phoneLandscape = window.innerWidth <= 950 && window.innerHeight <= 560;
    const touch =
      window.matchMedia("(pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0 ||
      phoneLandscape;
    if (touch) setKeyboardOverride(true);
    onStartRef.current?.();
  }, [state.startedAt]);

  // Persist exactly once per attempt.
  useEffect(() => {
    if (!finished || recorded.current) return;
    recorded.current = true;

    if (mode === "lesson" && lessonId) {
      recordLesson(lessonId, {
        wpm: stats.wpm,
        accuracy: stats.accuracy,
        passed: stats.wpm >= targetWpm && stats.accuracy >= targetAccuracy,
        stars,
      });
    } else if (mode === "test") {
      recordSpeedTest(stats.wpm);
    }
  }, [finished, mode, lessonId, stats.wpm, stats.accuracy, targetWpm, targetAccuracy, stars]);

  function restart() {
    recorded.current = false;
    prevErrors.current = 0;
    setSheetDismissed(false);
    setNow(Date.now());
    dispatch({ type: "reset", target: makeText ? makeText() : text });
  }

  const showSheet = mode === "lesson" && finished && !sheetDismissed;

  useEffect(() => {
    if (!showSheet) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSheetDismissed(true);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showSheet]);

  /** Tap on the on-screen keyboard: sends the expected character when it fits. */
  function handleKey(key: KeyDef) {
    if (startOnSpace && state.startedAt === null) {
      if (key.id === "Space") {
        playKey("space");
        dispatch({ type: "start", at: Date.now() });
      }
      return;
    }

    if (key.wide) {
      if (key.id === "Space") dispatch({ type: "char", char: " ", at: Date.now() });
      return;
    }
    const char =
      nextChar && key.label.toLowerCase() === nextChar.toLowerCase() ? nextChar : key.label;
    dispatch({ type: "char", char, at: Date.now() });
  }

  // The lesson toolbar's "از نو" button lives outside the player.
  const restartRef = useRef<() => void>(() => {});
  useEffect(() => {
    restartRef.current = restart;
  });
  useEffect(() => {
    const handler = () => restartRef.current();
    window.addEventListener(LESSON_RESTART_EVENT, handler);
    return () => window.removeEventListener(LESSON_RESTART_EVENT, handler);
  }, []);

  function togglePause() {
    setNow(Date.now());
    dispatch({ type: paused ? "resume" : "pause", at: Date.now() });
  }

  const current = lessonId ? findLesson(lessonId) : undefined;
  const next = current ? nextLessonIn(current) : null;

  return (
    <div className="player space-y-6">
      <div className="session-head flex flex-wrap items-end justify-between gap-4">
        <div>
          {title && <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>}
          {subtitle && <p className="mt-1 text-sm">{subtitle}</p>}
        </div>

        <dl className="flex flex-wrap items-center gap-2">
          <Stat
            label={t.sessionTime}
            value={
              mode === "test" && timeLimit
                ? clock(Math.max(0, timeLimit * 1000 - elapsed))
                : clock(elapsed)
            }
          />
          <Stat label={t.sessionWpm} value={num(stats.wpm, locale)} />
          <Stat label={t.sessionAccuracy} value={`${num(stats.accuracy, locale)}%`} />
          {secondsLeft !== null ? (
            <Stat
              label={t.sessionDone}
              value={`${num(progress, locale)}%`}
              accent
            />
          ) : (
            <Stat label={t.sessionDone} value={`${num(progress, locale)}%`} />
          )}
        </dl>
      </div>

      <div className="session-bar h-1 w-full overflow-hidden rounded-full bg-surface-2">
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

      <div className="player-card relative rounded-xl border border-line bg-white p-6 shadow-[0_20px_50px_-40px_rgba(31,36,36,0.5)] sm:p-8">
        {!state.startedAt && !finished && !startOnSpace && (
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
            const flashing = state.errorAt !== null && frozenNow - state.errorAt < 400;
            let className = "todo";
            if (index < state.typed.length) {
              className = "done";
            } else if (index === state.typed.length) {
              className = flashing ? "wrong flash" : "current";
            }
            return (
              <span key={index} className={className}>
                {char}
              </span>
            );
          })}
        </p>

        {startOnSpace && !state.startedAt && !finished && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-body">
            <span>{t.sessionStartSpaceBefore}</span>
            <button
              type="button"
              onClick={() => {
                playKey("space");
                dispatch({ type: "start", at: Date.now() });
              }}
              className="min-w-[130px] rounded-md border-2 border-teal bg-white px-6 py-2 text-base font-semibold text-ink shadow-sm transition-colors hover:bg-teal-soft"
            >
              {t.sessionSpaceKey}
            </button>
            <span>{t.sessionStartSpaceAfter}</span>
          </div>
        )}

        {paused && (
          <div className="absolute inset-0 grid place-items-center rounded-xl bg-white/85 backdrop-blur-[2px]">
            <div className="text-center">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-teal-dark">
                {t.sessionPause}
              </p>
              <button
                type="button"
                onClick={togglePause}
                className="mt-3 rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
              >
                {t.sessionResume}
              </button>
            </div>
          </div>
        )}
      </div>

      <HandGuide finger={hint.finger} shift={hint.shift} space={nextChar === " "} />

      <div className="session-controls flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">
          {hint.finger ? (
            <>
              {t.sessionNext}{" "}
              <span className="font-mono font-semibold text-ink">
                {nextChar === " " ? "space" : nextChar}
              </span>{" "}
              — <span className="text-ink">{nextChar === " " ? t.sessionThumb : fingerLabel}</span>
              {hint.shift && <span className="text-muted"> + Shift</span>}
            </>
          ) : (
            t.sessionWellDone
          )}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleSound()}
            aria-pressed={soundOn}
            className={
              soundOn
                ? "rounded-md border border-teal/40 bg-teal-soft px-3 py-1.5 text-sm text-teal-dark transition-colors"
                : "rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
            }
          >
            {soundOn ? t.sessionSoundOn : t.sessionSoundOff}
          </button>
          <button
            type="button"
            onClick={() => setKeyboardOverride(!showKeyboard)}
            className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
          >
            {showKeyboard ? t.sessionHideKeyboard : t.sessionShowKeyboard}
          </button>
          <button
            type="button"
            onClick={togglePause}
            disabled={!state.startedAt || finished}
            className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark disabled:opacity-50"
          >
            {paused ? t.sessionResume : t.sessionPause}
          </button>
          {mode !== "lesson" && (
            <button
              type="button"
              onClick={restart}
              className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
            >
              {mode === "test" ? t.sessionNewTest : t.sessionRestart}
            </button>
          )}
          <Link
            href="/progress"
            className="rounded-md px-3 py-1.5 text-sm text-body transition-colors hover:text-teal-dark"
          >
            {t.sessionChart}
          </Link>
        </div>
      </div>

      {showKeyboard && (
        <div className="session-keys">
          <VirtualKeyboard nextChar={nextChar} rows={rows} onKey={handleKey} />
        </div>
      )}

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
                {num(stats.accuracy, locale)}% · {clock(elapsed)} ·{" "}
                {fill(t.sessionErrors, { n: num(state.errors, locale) })} ·{" "}
                {fill(t.sessionKeystrokes, { n: num(state.strokes, locale) })}
              </p>

              {mode === "lesson" && (
                <div className="mt-3">
                  <div
                    className="flex items-center gap-1 text-lg leading-none"
                    aria-label={`${num(stars, locale)} ${t.sessionStars}`}
                  >
                    {[1, 2, 3, 4, 5].map((index) => (
                      <span
                        key={index}
                        aria-hidden
                        className={index <= stars ? "text-teal-dark" : "text-line-strong"}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  {stars < 5 && <p className="mt-1.5 text-xs text-muted">{t.sessionStarsHint}</p>}
                </div>
              )}

              {missed.length > 0 && (
                <div className="mt-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                    {t.sessionMissed}
                  </p>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {missed.map(([char, count]) => (
                      <li
                        key={char}
                        className="rounded border border-line-strong bg-white px-2 py-0.5 font-mono text-[12px] text-ink"
                      >
                        {char === " " ? "␣" : char}
                        <span className="ms-1.5 text-[11px] text-error">
                          ×{num(count, locale)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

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
              {mode === "test" && onExit ? (
                <button
                  type="button"
                  onClick={onExit}
                  className="rounded-md px-4 py-2 text-sm text-body transition-colors hover:text-teal-dark"
                >
                  {t.sessionSpeedHome}
                </button>
              ) : (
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
              )}
            </div>
          </div>
        </div>
      )}

      {showSheet && current && (
        <LessonResult
          title={`${t.lessonWord} ${faWord(current.number)} — ${current.title}`}
          lessonNumber={current.number}
          passed={passed}
          stars={stars}
          wpm={stats.wpm}
          accuracy={stats.accuracy}
          errors={state.errors}
          typedChars={state.typed.length}
          totalChars={state.target.length}
          elapsedMs={elapsed}
          targetWpm={targetWpm}
          targetAccuracy={targetAccuracy}
          nextHref={next ? `/lessons/${next}` : null}
          locale={locale}
          t={t}
          onRestart={restart}
          onClose={() => setSheetDismissed(true)}
        />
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
