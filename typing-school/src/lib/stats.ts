/** Typing maths. Pure functions so the UI and the store agree on the numbers. */

export type Stats = {
  /** Words per minute, five characters to a word. */
  wpm: number;
  /** Correct keystrokes as a percentage of all keystrokes. */
  accuracy: number;
  /** Characters still to type. */
  remaining: number;
  /** Characters typed correctly so far. */
  correct: number;
  /** True once every character has been typed. */
  done: boolean;
};

export function elapsedMinutes(startedAt: number | null, now: number, pausedMs = 0): number {
  if (!startedAt) return 0;
  return Math.max(0, (now - startedAt - pausedMs) / 60000);
}

/**
 * @param typed  what the user has entered so far
 * @param target the full text they are aiming at
 * @param strokes total keystrokes, including mistakes that were corrected
 * @param errors  keystrokes that did not match the expected character
 */
export function statsFor(
  typed: string,
  target: string,
  strokes: number,
  errors: number,
  startedAt: number | null,
  now: number,
  pausedMs = 0,
): Stats {
  let correct = 0;
  for (let i = 0; i < typed.length; i += 1) {
    if (typed[i] === target[i]) correct += 1;
  }

  const minutes = elapsedMinutes(startedAt, now, pausedMs);
  // A five-character word is the conventional unit, so 200 chars/min ≈ 40 wpm.
  // Clamp: an instant completion (or a pasted-looking burst) must not report a
  // six-figure speed into the progress store.
  const wpm = minutes > 0 ? Math.min(300, Math.round(correct / 5 / minutes)) : 0;
  const accuracy = strokes > 0 ? Math.max(0, Math.round(((strokes - errors) / strokes) * 100)) : 100;

  return {
    wpm,
    accuracy,
    remaining: Math.max(0, target.length - typed.length),
    correct,
    done: typed.length >= target.length,
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * TypingClub-style rating, 1–5. One star for finishing, then accuracy, speed,
 * near-perfect accuracy and well-above-target speed each add one.
 */
export function starsFor(
  wpm: number,
  accuracy: number,
  targetWpm: number,
  targetAccuracy: number,
): number {
  let stars = 1;
  if (accuracy >= targetAccuracy) stars += 1;
  if (wpm >= targetWpm) stars += 1;
  if (accuracy >= 97) stars += 1;
  if (wpm >= Math.round(targetWpm * 1.3)) stars += 1;
  return Math.min(5, stars);
}
