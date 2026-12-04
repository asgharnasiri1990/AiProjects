"use client";

import { useState } from "react";
import { TypingSession } from "@/components/typing-session";
import { randomWords, seededWords } from "@/data/words";
import { useProgress } from "@/lib/progress";

// Rendered on the server too, so it must be deterministic.
const INITIAL_TEST = seededWords(20261204, 120);

export function SpeedTestClient() {
  const [running, setRunning] = useState(false);
  const progress = useProgress();
  const best = progress.speedTest?.bestWpm ?? 0;
  const attempts = progress.speedTest?.attempts ?? 0;

  if (running) {
    return (
      <TypingSession
        mode="test"
        title="Speed test"
        subtitle="Sixty seconds on the clock."
        text={INITIAL_TEST}
        timeLimit={60}
        makeText={() => randomWords(120)}
      />
    );
  }

  return (
    <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-md">
          <h2 className="text-xl font-semibold">Ready when you are</h2>
          <p className="mt-2 text-sm leading-relaxed">
            The clock starts on your first keystroke. Backspace is allowed, but every wrong key still
            counts against your accuracy.
          </p>
        </div>

        <dl className="flex gap-2">
          <div className="min-w-[96px] rounded-lg border border-line bg-surface px-4 py-3 text-center">
            <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">Best</dt>
            <dd className="font-mono text-2xl font-semibold text-ink">{best}</dd>
            <dd className="text-[10px] text-muted">WPM</dd>
          </div>
          <div className="min-w-[96px] rounded-lg border border-line bg-surface px-4 py-3 text-center">
            <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">Taken</dt>
            <dd className="font-mono text-2xl font-semibold text-ink">{attempts}</dd>
            <dd className="text-[10px] text-muted">times</dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        onClick={() => setRunning(true)}
        className="mt-6 rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
      >
        Start the 60-second test
      </button>
    </div>
  );
}
