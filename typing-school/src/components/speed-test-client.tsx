"use client";

import { useState } from "react";
import { TypingSession } from "@/components/typing-session";
import { FINGER_LABEL, KEY_ROWS } from "@/data/keyboard";
import { FINGER_LABEL_FA, KEY_ROWS_FA } from "@/data/keyboard-fa";
import { TEXTS_EN, TEXTS_FA, type SpeedText } from "@/data/texts";
import { WORDS } from "@/data/words";
import { WORDS_FA } from "@/data/words-fa";
import { randomWords, seededWords } from "@/data/words";
import { useProgress } from "@/lib/progress";
import { fill, num, type DictKey, type Locale } from "@/lib/i18n";

type Lang = "fa" | "en";
type Choice =
  | { kind: "random"; lang: Lang }
  | { kind: "text"; text: SpeedText; lang: Lang }
  | null;

export function SpeedTestClient({
  locale,
  t,
  initialLang = "fa",
}: {
  locale: Locale;
  t: Record<DictKey, string>;
  initialLang?: Lang;
}) {
  const progress = useProgress();
  const [lang, setLang] = useState<Lang>(initialLang);
  const [choice, setChoice] = useState<Choice>(null);

  const best = progress.speedTest?.bestWpm ?? 0;
  const attempts = progress.speedTest?.attempts ?? 0;

  const list = lang === "fa" ? WORDS_FA : WORDS;
  const texts = lang === "fa" ? TEXTS_FA : TEXTS_EN;

  if (choice) {
    const text = choice.kind === "random" ? seededWords(20261204, 120, list) : choice.text.body;
    const rtl = choice.lang === "fa";

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setChoice(null)}
          className="text-sm text-body underline-offset-4 hover:text-teal-dark hover:underline"
        >
          ← {t.testChooseTitle}
        </button>

        <TypingSession
          mode="test"
          title={choice.kind === "random" ? t.testRandom : choice.text.title}
          subtitle={t.testSessionSub}
          text={text}
          timeLimit={60}
          makeText={choice.kind === "random" ? () => randomWords(120, list) : undefined}
          dir={rtl ? "rtl" : "ltr"}
          rows={rtl ? KEY_ROWS_FA : KEY_ROWS}
          labels={rtl ? FINGER_LABEL_FA : FINGER_LABEL}
          locale={locale}
          onExit={() => setChoice(null)}
          t={t}
        />
      </div>
    );
  }

  return (
    <>
      <div className="rounded-xl border border-line bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">{t.testChooseTitle}</h2>
            <p className="mt-1 max-w-xl text-sm leading-relaxed">{t.testChooseBody}</p>
          </div>

          <dl className="flex gap-2">
            <div className="min-w-[88px] rounded-lg border border-line bg-surface px-3 py-2 text-center">
              <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                {t.testBest}
              </dt>
              <dd className="font-mono text-xl font-semibold text-ink">{num(best, locale)}</dd>
              <dd className="text-[10px] text-muted">WPM</dd>
            </div>
            <div className="min-w-[88px] rounded-lg border border-line bg-surface px-3 py-2 text-center">
              <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                {t.testTaken}
              </dt>
              <dd className="font-mono text-xl font-semibold text-ink">{num(attempts, locale)}</dd>
              <dd className="text-[10px] text-muted">{locale === "fa" ? "بار" : "times"}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setLang("fa")}
            className={
              lang === "fa"
                ? "rounded-md bg-teal px-4 py-1.5 text-sm font-medium text-white"
                : "rounded-md border border-line-strong px-4 py-1.5 text-sm text-body hover:border-teal hover:text-teal-dark"
            }
          >
            فارسی
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            className={
              lang === "en"
                ? "rounded-md bg-teal px-4 py-1.5 text-sm font-medium text-white"
                : "rounded-md border border-line-strong px-4 py-1.5 text-sm text-body hover:border-teal hover:text-teal-dark"
            }
          >
            English
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setChoice({ kind: "random", lang })}
          className="group flex flex-col rounded-xl border border-dashed border-line-strong bg-surface p-4 text-start transition-colors hover:border-teal hover:bg-white"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-teal-dark">
            {t.testRandom}
          </span>
          <span className="mt-1 text-sm">{t.testRandomBody}</span>
          <span className="mt-auto pt-3 text-[11px] text-muted">ترکیب‌های بی‌شمار</span>
        </button>

        {texts.map((text) => (
          <button
            key={text.id}
            type="button"
            onClick={() => setChoice({ kind: "text", text, lang })}
            className="group flex flex-col rounded-xl border border-line bg-white p-4 text-start transition-colors hover:border-teal/60 hover:bg-surface"
          >
            <span
              className="text-[15px] font-semibold text-ink group-hover:text-teal-dark"
              dir={lang === "fa" ? "rtl" : "ltr"}
            >
              {text.title}
            </span>
            <span
              className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-body"
              dir={lang === "fa" ? "rtl" : "ltr"}
            >
              {text.body}
            </span>
            <span className="mt-auto pt-3 text-[11px] text-muted">
              {fill(t.testChars, { n: num(text.body.length, locale) })}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
