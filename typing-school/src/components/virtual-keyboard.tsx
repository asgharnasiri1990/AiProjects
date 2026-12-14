import {
  FINGER_COLOR,
  KEY_ROWS,
  hintFromRows,
  type KeyDef,
  type Finger,
} from "@/data/keyboard";

/** A compact, synthetic keyboard used on the home page. */
export function KeyboardPreview({ rows = KEY_ROWS }: { rows?: KeyDef[][] }) {
  return (
    <div
      aria-hidden
      className="rounded-xl border border-line bg-white p-3 shadow-[0_18px_40px_-28px_rgba(31,36,36,0.45)]"
    >
      <div className="flex flex-col gap-1.5">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1.5">
            {row.map((key) => (
              <div
                key={key.id}
                className="flex h-8 items-center justify-center rounded-[5px] border border-line-strong bg-surface text-[10px] font-medium text-body"
                style={{ flexGrow: key.w ?? 1, flexBasis: 0 }}
              >
                {key.wide ? "" : key.label.toUpperCase()}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

type KeyboardProps = {
  /** The next character the learner must type. */
  nextChar?: string;
  /** The character of the most recent keystroke, for a short press flash. */
  lastChar?: string;
  compact?: boolean;
  /** Layout; defaults to English QWERTY. */
  rows?: KeyDef[][];
  /** When provided, keys become tappable (touch practice). */
  onKey?: (key: KeyDef) => void;
};

export function VirtualKeyboard({
  nextChar,
  lastChar,
  compact = false,
  rows = KEY_ROWS,
  onKey,
}: KeyboardProps) {
  const hint = hintFromRows(rows, nextChar);
  const last = hintFromRows(rows, lastChar);

  return (
    <div className="w-full overflow-x-auto no-bar" dir="ltr">
      <div className="flex min-w-[560px] flex-col gap-1.5 sm:min-w-0">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1.5">
            {row.map((key) => (
              <Key
                key={key.id}
                def={key}
                active={hint.key?.id === key.id || (hint.shift && key.label === "Shift")}
                pressed={last.key?.id === key.id}
                compact={compact}
                onKey={onKey}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Key({
  def,
  active,
  pressed,
  compact,
  onKey,
}: {
  def: KeyDef;
  active: boolean;
  pressed: boolean;
  compact: boolean;
  onKey?: (key: KeyDef) => void;
}) {
  const finger: Finger = def.finger;

  return (
    <button
      type="button"
      aria-label={def.wide ? def.label : def.label}
      onClick={() => onKey?.(def)}
      className={[
        "relative flex items-center justify-center rounded-[6px] border text-[11px] font-medium transition-colors",
        compact ? "h-8" : "h-10 sm:h-11",
        onKey ? "cursor-pointer active:scale-[0.97]" : "cursor-default",
        active
          ? "border-teal bg-teal text-white shadow-[0_2px_10px_-4px_rgba(0,150,136,0.7)]"
          : pressed
            ? "border-line-strong bg-surface-2 text-ink"
            : "border-line-strong bg-white text-body",
      ].join(" ")}
      style={{ flexGrow: def.w ?? 1, flexBasis: 0 }}
    >
      <span className={def.wide ? "text-[9px] uppercase tracking-wide" : ""}>
        {def.wide ? def.label : def.label.toUpperCase()}
      </span>
      {!def.wide && (
        <span
          aria-hidden
          className="absolute inset-x-1.5 bottom-1 h-[2px] rounded-full opacity-70"
          style={{ backgroundColor: active ? "rgba(255,255,255,0.55)" : FINGER_COLOR[finger] }}
        />
      )}
    </button>
  );
}
