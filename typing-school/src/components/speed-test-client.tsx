"use client";

import { useState } from "react";
import { TypingSession } from "@/components/typing-session";
import { FINGER_LABEL, KEY_ROWS } from "@/data/keyboard";
import { FINGER_LABEL_FA, KEY_ROWS_FA } from "@/data/keyboard-fa";
import { WORDS } from "@/data/words";
import { WORDS_FA } from "@/data/words-fa";
import { randomWords, seededWords } from "@/data/words";
import { useProgress } from "@/lib/progress";
import type { DictKey, Locale } from "@/lib/i18n";

export function SpeedTestClient({
  locale,
  t,
}: {
  locale: Locale;
  t: Record<DictKey, string>;
}) {
  const isFa = locale === "fa";
  const list = isFa ? WORDS_FA : WORDS;
  // Rendered on the server too, so it must be deterministic.
  const [initial] = useState(() => seededWords(20261204, 120, list));
  const [running, setRunning] = useState(false);
  const progress = useProgress();
  const best = progress.speedTest?.bestWpm ?? 0;
  const attempts = progress.speedTest?.attempts ?? 0;

  if (running) {
    return (
      <TypingSession
        mode="test"
        title={t.navSpeed}
        subtitle={t.testSessionSub}
        text={initial}
        timeLimit={60}
        makeText={() => randomWords(120, list)}
        dir={isFa ? "rtl" : "ltr"}
        rows={isFa ? KEY_ROWS_FA : KEY_ROWS}
        labels={isFa ? FINGER_LABEL_FA : FINGER_LABEL}
        locale={locale}
        t={t}
      />
    );
  }

  return (
    <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-md">
          <h2 className="text-xl font-semibold">{t.testReadyTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed">{t.testReadyBody}</p>
        </div>

        <dl className="flex gap-2">
          <div className="min-w-[96px] rounded-lg border border-line bg-surface px-4 py-3 text-center">
            <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
              {t.testBest}
            </dt>
            <dd className="font-mono text-2xl font-semibold text-ink">{best}</dd>
            <dd className="text-[10px] text-muted">WPM</dd>
          </div>
          <div className="min-w-[96px] rounded-lg border border-line bg-surface px-4 py-3 text-center">
            <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
              {t.testTaken}
            </dt>
            <dd className="font-mono text-2xl font-semibold text-ink">{attempts}</dd>
            <dd className="text-[10px] text-muted">{isFa ? "بار" : "times"}</dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        onClick={() => setRunning(true)}
        className="mt-6 rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
      >
        {t.testStart}
      </button>
    </div>
  );
}
