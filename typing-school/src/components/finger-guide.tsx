"use client";

import { useState } from "react";
import { FINGER_COLOR, KEY_ROWS, type Finger } from "@/data/keyboard";
import { FINGER_LABEL_FA, KEY_ROWS_FA } from "@/data/keyboard-fa";
import { num, type DictKey, type Locale } from "@/lib/i18n";

const HOME_IDS = new Set(["Key-a", "Key-s", "Key-d", "Key-f", "Key-j", "Key-k", "Key-l", "Key-;"]);
const FINGERS: Finger[] = [
  "l-pinky",
  "l-ring",
  "l-middle",
  "l-index",
  "r-index",
  "r-middle",
  "r-ring",
  "r-pinky",
];

/**
 * Hand-position primer: a keyboard with the home row coloured by finger, the
 * two index bumps marked, and a legend that highlights a finger's keys on hover.
 * Shown on every lesson, collapsed except on the first one.
 */
export function FingerGuide({
  locale,
  t,
  defaultOpen = false,
  layout,
}: {
  locale: Locale;
  t: Record<DictKey, string>;
  defaultOpen?: boolean;
  /** Keyboard being taught: the lesson's course, not the UI language. */
  layout?: "fa" | "en";
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState<Finger | null>(null);

  const isFa = (layout ?? locale) === "fa";
  // Finger names stay Persian: the UI is Persian even when the lesson is English.
  const labels = FINGER_LABEL_FA;
  const rows = isFa ? KEY_ROWS_FA : KEY_ROWS;
  const home = rows[2].filter((key) => !key.wide && key.label.length === 1);
  const above = rows[1].filter((key) => !key.wide).slice(0, 11);
  const below = rows[3].filter((key) => !key.wide).slice(0, 11);

  const key = 40;
  const gap = 5;
  const pad = 12;
  const width = pad * 2 + 11 * key + 10 * gap;
  const height = 176;

  const rowY = (row: number) => 14 + row * 48;
  const rowWidth = (count: number) => count * key + (count - 1) * gap;
  const startX = (count: number) => (width - rowWidth(count)) / 2;

  return (
    <details
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      className="finger-guide mb-8 rounded-xl border border-line bg-surface"
    >
      <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-4 text-lg font-semibold text-ink">
        {t.guideTitle}
        <span aria-hidden className="text-sm text-muted">
          {open ? "▲" : "▼"}
        </span>
      </summary>

      <div className="border-t border-line px-5 pb-5 pt-4 sm:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div dir="ltr">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label={t.guideTitle}
              className="w-full"
              style={{ direction: "ltr" }}
            >
              {[above, below].map((row, index) => (
                <g key={index} opacity={0.4}>
                  {row.map((k, i) => (
                    <rect
                      key={k.id}
                      x={startX(row.length) + i * (key + gap)}
                      y={rowY(index === 0 ? 0 : 2)}
                      width={key}
                      height={40}
                      rx={5}
                      fill="#ffffff"
                      stroke="var(--color-line-strong)"
                    />
                  ))}
                </g>
              ))}

              {home.map((k, i) => {
                const x = startX(home.length) + i * (key + gap);
                const isHome = HOME_IDS.has(k.id);
                const bump =
                  k.label.toLowerCase() === "f" ||
                  k.label.toLowerCase() === "j" ||
                  k.label === "ب" ||
                  k.label === "ت";
                const lit = active === k.finger;
                const dim = active !== null && !lit;

                return (
                  <g key={k.id} opacity={dim ? 0.35 : 1}>
                    <rect
                      x={x}
                      y={rowY(1)}
                      width={key}
                      height={40}
                      rx={5}
                      fill={lit ? "var(--color-teal)" : isHome ? "var(--color-teal-soft)" : "#ffffff"}
                      stroke={isHome ? "var(--color-teal)" : "var(--color-line-strong)"}
                    />
                    {bump && (
                      <rect
                        x={x + 12}
                        y={rowY(1) + 33}
                        width={16}
                        height={3}
                        rx={1.5}
                        fill={lit ? "#ffffff" : "var(--color-teal-dark)"}
                      />
                    )}
                    <text
                      x={x + key / 2}
                      y={rowY(1) + 25}
                      textAnchor="middle"
                      fontSize={15}
                      fontFamily={isFa ? "Vazirmatn, Tahoma, sans-serif" : "Consolas, monospace"}
                      fill={lit ? "#ffffff" : isHome ? "var(--color-ink)" : "var(--color-muted)"}
                    >
                      {k.label.toUpperCase()}
                    </text>
                    {isHome && (
                      <rect
                        x={x + 6}
                        y={rowY(1) + 43}
                        width={key - 12}
                        height={4}
                        rx={2}
                        fill={FINGER_COLOR[k.finger]}
                      />
                    )}
                  </g>
                );
              })}

              <text x={startX(home.length) + 4} y={height - 6} fontSize={10} fill="var(--color-muted)">
                {t.guideLeft}
              </text>
              <text
                x={startX(home.length) + rowWidth(home.length) - 4}
                y={height - 6}
                textAnchor="end"
                fontSize={10}
                fill="var(--color-muted)"
              >
                {t.guideRight}
              </text>
            </svg>

            <ul className="mt-3 flex flex-wrap justify-center gap-1.5">
              {FINGERS.map((finger) => (
                <li key={finger}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(finger)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(finger)}
                    onBlur={() => setActive(null)}
                    className="flex items-center gap-1.5 rounded-full border border-line-strong bg-white px-2.5 py-1 text-[11px] text-body transition-colors hover:border-teal hover:text-ink"
                  >
                    <span
                      aria-hidden
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: FINGER_COLOR[finger] }}
                    />
                    {labels[finger]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <ol className="space-y-3 text-sm">
            {[t.guideStep1, isFa ? t.guideStep2Fa : t.guideStep2En, t.guideStep3].map((step, index) => (
              <li key={index} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-soft font-mono text-[11px] font-semibold text-teal-dark">
                  {num(index + 1, locale)}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </details>
  );
}
