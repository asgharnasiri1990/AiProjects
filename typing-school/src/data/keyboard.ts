/**
 * The physical keyboard, row by row, with the finger that should press each
 * key. This is the single source of truth for the on-screen keyboard and for
 * the "which finger is next" hint in the lesson player.
 *
 * Layout: US ANSI, 60% (no function row / numpad).
 */

export type Finger =
  | "l-pinky"
  | "l-ring"
  | "l-middle"
  | "l-index"
  | "r-index"
  | "r-middle"
  | "r-ring"
  | "r-pinky";

export type KeyDef = {
  /** Stable id, also used as the React key. */
  id: string;
  /** Printed label: a character, or a name for the wide keys. */
  label: string;
  /** Character produced with Shift held. */
  shift?: string;
  finger: Finger;
  /** Flex width in units of a standard key. */
  w?: number;
  /** A modifier or whitespace key rather than a character key. */
  wide?: boolean;
};

export const FINGER_LABEL: Record<Finger, string> = {
  "l-pinky": "Left pinky",
  "l-ring": "Left ring",
  "l-middle": "Left middle",
  "l-index": "Left index",
  "r-index": "Right index",
  "r-middle": "Right middle",
  "r-ring": "Right ring",
  "r-pinky": "Right pinky",
};

export const FINGER_COLOR: Record<Finger, string> = {
  "l-pinky": "var(--color-f-lp)",
  "l-ring": "var(--color-f-lr)",
  "l-middle": "var(--color-f-lm)",
  "l-index": "var(--color-f-li)",
  "r-index": "var(--color-f-ri)",
  "r-middle": "var(--color-f-rm)",
  "r-ring": "var(--color-f-rr)",
  "r-pinky": "var(--color-f-rp)",
};

const k = (label: string, finger: Finger, shift?: string): KeyDef => ({
  id: `Key-${label}`,
  label,
  finger,
  shift,
});

export const KEY_ROWS: KeyDef[][] = [
  [
    k("`", "l-pinky", "~"),
    k("1", "l-pinky", "!"),
    k("2", "l-ring", "@"),
    k("3", "l-middle", "#"),
    k("4", "l-index", "$"),
    k("5", "l-index", "%"),
    k("6", "r-index", "^"),
    k("7", "r-index", "&"),
    k("8", "r-middle", "*"),
    k("9", "r-ring", "("),
    k("0", "r-pinky", ")"),
    k("-", "r-pinky", "_"),
    k("=", "r-pinky", "+"),
    { id: "Backspace", label: "Backspace", finger: "r-pinky", w: 2, wide: true },
  ],
  [
    { id: "Tab", label: "Tab", finger: "l-pinky", w: 1.5, wide: true },
    k("q", "l-pinky"),
    k("w", "l-ring"),
    k("e", "l-middle"),
    k("r", "l-index"),
    k("t", "l-index"),
    k("y", "r-index"),
    k("u", "r-index"),
    k("i", "r-middle"),
    k("o", "r-ring"),
    k("p", "r-pinky"),
    k("[", "r-pinky", "{"),
    k("]", "r-pinky", "}"),
    { id: "Backslash", label: "\\", shift: "|", finger: "r-pinky", w: 1.5 },
  ],
  [
    { id: "CapsLock", label: "Caps", finger: "l-pinky", w: 1.75, wide: true },
    k("a", "l-pinky"),
    k("s", "l-ring"),
    k("d", "l-middle"),
    k("f", "l-index"),
    k("g", "l-index"),
    k("h", "r-index"),
    k("j", "r-index"),
    k("k", "r-middle"),
    k("l", "r-ring"),
    k(";", "r-pinky", ":"),
    { id: "Quote", label: "'", shift: '"', finger: "r-pinky" },
    { id: "Enter", label: "Enter", finger: "r-pinky", w: 2.25, wide: true },
  ],
  [
    { id: "ShiftLeft", label: "Shift", finger: "l-pinky", w: 2.25, wide: true },
    k("z", "l-pinky"),
    k("x", "l-ring"),
    k("c", "l-middle"),
    k("v", "l-index"),
    k("b", "l-index"),
    k("n", "r-index"),
    k("m", "r-index"),
    k(",", "r-middle", "<"),
    k(".", "r-ring", ">"),
    k("/", "r-pinky", "?"),
    { id: "ShiftRight", label: "Shift", finger: "r-pinky", w: 2.75, wide: true },
  ],
  [{ id: "Space", label: "Space", finger: "r-index", w: 9, wide: true }],
];

/** Every character key, lower and shifted. */
export const CHAR_KEYS: KeyDef[] = KEY_ROWS.flat().filter(
  (key) => !key.wide && key.label.length === 1,
);

export type KeyHint = {
  /** The key to press, if the character maps to one. */
  key: KeyDef | null;
  /** Shift must be held. */
  shift: boolean;
  /** Finger that should press it. */
  finger: Finger | null;
};

/**
 * Resolve the key (and modifier) for the next character in the stream.
 * Uppercase letters and shifted symbols point at the same physical key plus
 * a Shift hint; a space points at the space bar.
 */
export function hintFor(char: string | undefined): KeyHint {
  return hintFromRows(KEY_ROWS, char);
}

/** Same resolution, for any layout (the Persian course supplies its own rows). */
export function hintFromRows(rows: KeyDef[][], char: string | undefined): KeyHint {
  if (!char) return { key: null, shift: false, finger: null };

  const chars = rows.flat().filter((key) => !key.wide && key.label.length === 1);
  const space = rows[rows.length - 1][0];

  if (char === " ") {
    return { key: space, shift: false, finger: space.finger };
  }

  const lower = char.toLowerCase();

  const base = chars.find((key) => key.label === char) ?? chars.find((key) => key.label === lower);
  if (base && (base.label === char || base.label === lower)) {
    const isUpper = base.label !== char;
    return { key: base, shift: isUpper, finger: base.finger };
  }

  // Shifted symbols: "!" lives on "1", "آ" on the Persian "ا", and so on.
  const shifted = chars.find((key) => key.shift === char);
  if (shifted) {
    return { key: shifted, shift: true, finger: shifted.finger };
  }

  return { key: null, shift: false, finger: null };
}
