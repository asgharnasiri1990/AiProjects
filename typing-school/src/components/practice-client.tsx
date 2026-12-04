"use client";

import { useState } from "react";
import { TypingSession } from "@/components/typing-session";
import { KEY_ROWS } from "@/data/keyboard";
import { FINGER_LABEL_FA, KEY_ROWS_FA } from "@/data/keyboard-fa";
import { FINGER_LABEL } from "@/data/keyboard";
import { fill, type DictKey, type Locale } from "@/lib/i18n";

const SAMPLE_EN =
  "The best way to learn to type is to slow down, keep your eyes on the screen, and let your fingers find the keys. Speed comes later, and accuracy comes first.";

const SAMPLE_FA =
  "بهترین راه یادگیری تایپ این است که آرام پیش بروی، چشم از صفحه برنداری و بگذاری انگشت‌ها کلیدها را پیدا کنند. سرعت بعداً می‌آید؛ اول دقت.";

export function PracticeClient({
  locale,
  t,
}: {
  locale: Locale;
  t: Record<DictKey, string>;
}) {
  const isFa = locale === "fa";
  const sample = isFa ? SAMPLE_FA : SAMPLE_EN;
  const [draft, setDraft] = useState(sample);
  const [active, setActive] = useState<string | null>(null);

  if (active !== null) {
    return (
      <div className="space-y-4">
        <TypingSession
          key={active}
          mode="practice"
          title={t.practiceSessionTitle}
          subtitle={fill(t.practiceSessionSub, { n: active.length })}
          text={active}
          dir={isFa ? "rtl" : "ltr"}
          rows={isFa ? KEY_ROWS_FA : KEY_ROWS}
          labels={isFa ? FINGER_LABEL_FA : FINGER_LABEL}
          locale={locale}
          t={t}
        />
        <button
          type="button"
          onClick={() => setActive(null)}
          className="text-sm text-body underline-offset-4 hover:text-teal-dark hover:underline"
        >
          {t.practiceUseDifferent}
        </button>
      </div>
    );
  }

  const trimmed = draft.trim();
  const tooShort = trimmed.length < 20;
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;

  return (
    <div className="rounded-xl border border-line bg-white p-5 sm:p-6">
      <label htmlFor="practice-text" className="text-sm font-medium text-ink">
        {t.practiceLabel}
      </label>
      <p className="mt-1 text-xs text-muted">{t.practiceHint}</p>

      <textarea
        id="practice-text"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        rows={6}
        spellCheck={false}
        dir={isFa ? "rtl" : "ltr"}
        className="mt-3 w-full resize-y rounded-lg border border-line-strong bg-surface p-4 font-mono text-sm text-ink outline-none focus:border-teal focus:bg-white"
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">
          {fill(t.practiceChars, { n: trimmed.length, w: wordCount })}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDraft(sample)}
            className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
          >
            {t.practiceReset}
          </button>
          <button
            type="button"
            disabled={tooShort}
            onClick={() => setActive(draft)}
            className="rounded-md bg-teal px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark disabled:cursor-not-allowed disabled:bg-line-strong"
          >
            {t.practiceStart}
          </button>
        </div>
      </div>
    </div>
  );
}
