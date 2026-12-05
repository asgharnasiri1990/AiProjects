import { FINGER_COLOR, KEY_ROWS } from "@/data/keyboard";
import { KEY_ROWS_FA } from "@/data/keyboard-fa";
import { num, type DictKey, type Locale } from "@/lib/i18n";

const HOME_IDS = new Set(["Key-a", "Key-s", "Key-d", "Key-f", "Key-j", "Key-k", "Key-l", "Key-;"]);

/**
 * Hand-position primer shown at the top of the first lesson, in the spirit of
 * the reference site's F/J diagram: a keyboard with the home row coloured by
 * finger and the two index bumps marked. Drawn here, not copied.
 */
export function FingerGuide({
  locale,
  t,
}: {
  locale: Locale;
  t: Record<DictKey, string>;
}) {
  const isFa = locale === "fa";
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
    <section className="mb-8 rounded-xl border border-line bg-surface p-5 sm:p-6">
      <h2 className="text-lg font-semibold">{t.guideTitle}</h2>

      <div className="mt-4 grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div dir="ltr">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={t.guideTitle}
            className="w-full"
            style={{ direction: "ltr" }}
          >
            {/* Rows above and below, faint, for context. */}
            {[above, below].map((row, index) => (
              <g key={index} opacity={0.45}>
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

            {/* Home row: the eight keys, coloured by the finger that owns them.
                G, H and ' are shown faint — they are index reaches, not home. */}
            {home.map((k, i) => {
              const x = startX(home.length) + i * (key + gap);
              const isHome = HOME_IDS.has(k.id);
              const bump = k.label.toLowerCase() === "f" || k.label.toLowerCase() === "j" || k.label === "ب" || k.label === "ت";
              return (
                <g key={k.id}>
                  <rect
                    x={x}
                    y={rowY(1)}
                    width={key}
                    height={40}
                    rx={5}
                    fill={isHome ? "var(--color-teal-soft)" : "#ffffff"}
                    stroke={isHome ? "var(--color-teal)" : "var(--color-line-strong)"}
                  />
                  {bump && (
                    <rect x={x + 12} y={rowY(1) + 33} width={16} height={3} rx={1.5} fill="var(--color-teal-dark)" />
                  )}
                  <text
                    x={x + key / 2}
                    y={rowY(1) + 25}
                    textAnchor="middle"
                    fontSize={15}
                    fontFamily={isFa ? "Vazirmatn, Tahoma, sans-serif" : "Consolas, monospace"}
                    fill={isHome ? "var(--color-ink)" : "var(--color-muted)"}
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
        </div>

        <ol className="space-y-3 text-sm">
          {[t.guideStep1, t.guideStep2, t.guideStep3].map((step, index) => (
            <li key={index} className="flex gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-soft font-mono text-[11px] font-semibold text-teal-dark">
                {num(index + 1, locale)}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
