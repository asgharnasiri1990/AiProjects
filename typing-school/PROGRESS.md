# typing-school — progress

## Status

v1 scaffolded and building. English course, 25 lessons, front-end only.

## Done

- Next 16.4 / React 19.3 / TS / Tailwind v4 scaffold matching the other apps
  (turbopack CSS loader, no postcss/tailwind config).
- Design tokens in `globals.css`: light surface, grey copy, teal accent,
  eight finger colours.
- Keyboard model (`src/data/keyboard.ts`) with finger mapping and
  `hintFor(char)` for the next-key hint.
- 25-lesson curriculum (`src/data/lessons.ts`), utype's key-pair order, drills
  restricted to unlocked keys.
- Player (`typing-session.tsx`): window-level key capture, per-character
  correct/wrong/current states, live WPM + accuracy, backspace correction,
  restart, result panel with pass/fail and next-lesson link.
- Screens: home, lessons index, lesson player, practice (custom text),
  60-second speed test (seeded first render), progress dashboard.
- Progress store on `localStorage` via `useSyncExternalStore`.
- Placeholder photography with credits.

## Decisions log (from the grilling session)

- Product is both languages; **v1 is English only**, Persian comes later.
- Scope: home, lessons, player, result, practice, speed test, progress.
- No accounts, no payments, no paywall; progress is local.
- Visual direction: *closer to the reference site* — white, grey text, teal,
  photographic course cards, short nav.
- Placement: this repo, `feat/typing-school`, folder `typing-school/`.

## Next

- Verify in the browser at 1440 and 390 widths; check the stream does not jump.
- Self-host the fonts and replace the placeholder photos.
- Persian course: new layout data, RTL stream, Persian numerals, CPM speed.
- Focus mode and keystroke sound (optional, off by default).
