"use client";

import { useState } from "react";
import { TypingSession } from "@/components/typing-session";

const SAMPLE =
  "The best way to learn to type is to slow down, keep your eyes on the screen, and let your fingers find the keys. Speed comes later, and accuracy comes first.";

export function PracticeClient() {
  const [draft, setDraft] = useState(SAMPLE);
  const [active, setActive] = useState<string | null>(null);

  if (active !== null) {
    return (
      <div className="space-y-4">
        <TypingSession
          key={active}
          mode="practice"
          title="Practice"
          subtitle={`${active.length} characters`}
          text={active}
        />
        <button
          type="button"
          onClick={() => setActive(null)}
          className="text-sm text-body underline-offset-4 hover:text-teal-dark hover:underline"
        >
          ← Use different text
        </button>
      </div>
    );
  }

  const trimmed = draft.trim();
  const tooShort = trimmed.length < 20;

  return (
    <div className="rounded-xl border border-line bg-white p-5 sm:p-6">
      <label htmlFor="practice-text" className="text-sm font-medium text-ink">
        Your text
      </label>
      <p className="mt-1 text-xs text-muted">
        At least 20 characters. Newlines are kept.
      </p>

      <textarea
        id="practice-text"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        rows={6}
        spellCheck={false}
        className="mt-3 w-full resize-y rounded-lg border border-line-strong bg-surface p-4 font-mono text-sm text-ink outline-none focus:border-teal focus:bg-white"
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">
          {trimmed.length} characters · {trimmed.split(/\s+/).filter(Boolean).length} words
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDraft(SAMPLE)}
            className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
          >
            Reset to sample
          </button>
          <button
            type="button"
            disabled={tooShort}
            onClick={() => setActive(draft)}
            className="rounded-md bg-teal px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark disabled:cursor-not-allowed disabled:bg-line-strong"
          >
            Start practising
          </button>
        </div>
      </div>
    </div>
  );
}
