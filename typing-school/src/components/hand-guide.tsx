import { FINGER_COLOR, type Finger } from "@/data/keyboard";

/**
 * Two stylised hands that light the finger the next key belongs to. Shift is
 * shown on the opposite hand's pinky, and the space bar lights the right thumb.
 * Decorative: the player already names the finger in text.
 */
export function HandGuide({
  finger,
  shift = false,
  space = false,
}: {
  finger: Finger | null;
  shift?: boolean;
  space?: boolean;
}) {
  const leftKey = finger?.startsWith("l-") ? finger : null;
  const rightKey = finger?.startsWith("r-") ? finger : null;

  const shiftOnLeft = shift && Boolean(rightKey);
  const shiftOnRight = shift && Boolean(leftKey);

  const litLeft = leftKey ?? (shiftOnRight ? "l-pinky" : null);
  const litRight = rightKey ?? (shiftOnLeft ? "r-pinky" : null);

  return (
    <div className="hand-guide flex items-end justify-center gap-8" aria-hidden>
      <Hand side="left" lit={(litLeft as Finger | null) ?? null} thumb={space && !shift} />
      <Hand side="right" lit={(litRight as Finger | null) ?? null} thumb={space && !shift} />
    </div>
  );
}

const FINGER_GEOMETRY = [
  { suffix: "pinky", x: 24, width: 15, y: 42, height: 28 },
  { suffix: "ring", x: 43, width: 17, y: 26, height: 44 },
  { suffix: "middle", x: 64, width: 17, y: 18, height: 52 },
  { suffix: "index", x: 85, width: 17, y: 28, height: 42 },
] as const;

function Hand({ side, lit, thumb }: { side: "left" | "right"; lit: Finger | null; thumb: boolean }) {
  const prefix = side === "left" ? "l" : "r";
  const mirrored = side === "right";

  return (
    <svg
      viewBox="0 0 150 118"
      width="132"
      height="104"
      className="shrink-0"
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* palm */}
      <rect x="22" y="64" width="88" height="40" rx="16" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />

      {/* fingers */}
      {FINGER_GEOMETRY.map((item) => {
        const finger = `${prefix}-${item.suffix}` as Finger;
        const active = lit === finger;
        return (
          <rect
            key={item.suffix}
            x={item.x}
            y={item.y}
            width={item.width}
            height={item.height}
            rx={item.width / 2}
            fill={active ? FINGER_COLOR[finger] : "var(--color-surface-2)"}
            stroke={active ? FINGER_COLOR[finger] : "var(--color-line-strong)"}
            strokeWidth={active ? 2 : 1}
          />
        );
      })}

      {/* thumb */}
      <rect
        x="104"
        y="74"
        width="34"
        height="14"
        rx="7"
        transform="rotate(-28 104 74)"
        fill={thumb ? "var(--color-teal)" : "var(--color-surface-2)"}
        stroke={thumb ? "var(--color-teal)" : "var(--color-line-strong)"}
        strokeWidth={thumb ? 2 : 1}
      />
    </svg>
  );
}
