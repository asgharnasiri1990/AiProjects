# typing-school — progress

## Status

v1 shipped in English; the Persian course and UI are in.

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

### Parity pass against utype.ir

- Compared the live practice screen: utype runs a **stopwatch** (counts up from
  00:00), a **pause** control that freezes the session, and an **on-screen
  keyboard hidden by default**, opened from a small button at the bottom.
  Its results screen reports time, speed, accuracy and errors.
- Added all of those: `mm:ss` clock, pause/resume overlay, keyboard toggle,
  elapsed time in the results, and a most-missed-keys list.
- Added a real **progress chart** (`progress-chart.tsx`): best WPM per lesson as
  hand-drawn SVG bars, the course's average target as a dashed baseline, mirrored
  right-to-left for Persian. Linked from the player ("نمودار پیشرفت") and shown on
  `/progress` above the table. No chart library.
- Added a **text picker** to the speed test, matching the reference site's grid of
  topical passages (it ships twelve; we wrote six per language in `texts.ts`),
  with the random word list kept as a seventh card.
- Not copied: the seven `lesson-theme-*` skins (autumn/battle/beach/cafe/dark/
  summer/yalda) — they are set per lesson on the server, not a user option.

### Hand-position guide

- The reference site opens lesson one with an F/J hand diagram
  (`touchtype-e-fj.svg`). Its artwork is theirs, so it is not copied; instead
  `finger-guide.tsx` draws our own keyboard: the eight home keys coloured by
  finger, G/H/' left faint because they are index reaches, and the two bumps
  marked on F and J.
- Shown on **every** lesson as a collapsible panel, open by default on lesson one.
  Hovering or focusing a finger chip lights that finger's home keys and dims the
  rest.

### Lesson cards

- Cards replicate the reference site's measurements: **368×192**, `rounded-xl`
  (12px), `48px 16px 28px` padding, dark `linear-gradient(0deg, rgba(0,0,0,.85),
  rgba(0,0,0,.4))` over a charcoal base, title **32px bold `#00ffe7`**, drill
  letters **22px white** with an 18px `white/65` label.
- The lessons grid is `max-w-[1192px]` with `gap-6` so the three columns resolve
  to exactly 368px. Do not "tidy" it back to `max-w-6xl` or the cards shrink.
- The reference uses photos behind the gradient; ours uses a faint oversized
  first key as the watermark, because its photographs are not ours to use.
- A finished lesson shows a five-star rating in place of the old check: best
  rating persisted per lesson, tiny stars at `neon/75`, quiet on the dark card.

- Cards follow the reference site's shape: **درس یک** in large type and
  **حروف تمرینی: ش، س** in medium type, one letter separator (،). Status badges,
  focus copy, key chips, targets and best scores were removed — progress lives on
  `/progress`, with only a quiet `teal/55` check on a finished lesson.

- The English course is kept; the site is monolingual Persian, but the learner
  picks the course. Home shows two cards, the lessons page lists both, and the
  speed test has a فارسی/English switch for its texts.
- The header has a فارسی/EN course switch that keeps your place: same lesson
  number in the other course, a scroll on `/lessons`, first lesson elsewhere.
- Fixed: the hand guide used the UI language instead of the lesson's course, so
  English lessons showed Persian letters. It now takes `layout` from the course.

### Locked input

- Confirmed on utype: a wrong key does not move the caret — the same character
  is asked for until it is typed correctly. Replaced the Monkeytype-style
  "advance and mark red" model with that: wrong keys are counted, flash the
  current character, and leave `typed` unchanged. Backspace is still allowed
  (utype's own keyboard has one); it only undoes correct progress.

### Sound and touch

- Mechanical click + low thock synthesised in `src/lib/sound.ts` (Web Audio), a
  harder, lower knock on mistakes, with a persisted on/off toggle in the player.
  No audio files.
- On-screen keys are real buttons wired to `onKey`, so a phone can practise
  without a physical keyboard; tapping the highlighted key sends the expected
  character (case-insensitive match).
- Landscape phones (`max-height: 560px`): header nav, breadcrumb, finger guide,
  title/stats and progress bar collapse; the stream shrinks and the full keyboard
  fits above the fold. Verified at 740×360.

### Lesson page layout (utype-style)

- Each lesson opens with a toolbar (نمودار پیشرفت / از نو / فهرست درسها / درس بعدی), then an
  article block (`lesson-intro.tsx`: course eyebrow, big title, what the drill
  teaches, lesson N of M, target speed and accuracy), then the finger guide and
  the player. The player itself no longer prints a title — the article owns the h1.
- «از نو» sits in the toolbar and talks to the player through the
  `typing-school:restart` window event (`src/lib/session-events.ts`); the inline
  restart is hidden in lesson mode and kept for practice/test.
- In short landscape the toolbar and intro are hidden so the keyboard still fits.
- The article and hand guide live in `lesson-runner.tsx` (client): it owns the
  `started` state, wraps the preface in the `.lesson-preface` collapse class and
  passes `onStart` to `TypingSession`, which fires on the first keystroke. The
  page keys the runner by lesson id, so «درس بعدی» remounts with a visible
  preface and a clean player — the earlier window-event version kept a stale
  player instance across client-side navigation and missed the signal after the
  first lesson. Restart does not bring the preface back; a new visit does.
- The compact landscape rules must stay scoped to **phone-sized** screens
  (`max-width: 950px`): an earlier version keyed off height alone and stripped
  the intro/toolbar/guide in any short desktop window (a 1360×551 browser), which
  looked like "everything vanished". Never drop that width guard.
- On touch (or a phone landscape screen) the player reveals the tappable
  keyboard on the first keystroke; desktop keeps it behind the toggle.

### Course pages

- Each language in the menu (and each card on the home page) opens its own
  course page — `/courses/fa` and `/courses/en` — which lists every lesson card
  so the learner picks where to start. `شروع از درس یک` stays as a shortcut on
  that page; the header CTA still starts lesson 1 directly.
- Keeping these as static `courses/[lang]` pages means `/lessons/[slug]` never
  has to disambiguate a language from a lesson id.

### Knowledge base (پایگاه دانش)

- New `/docs` index and `/docs/[slug]` articles, statically generated from
  `src/data/docs.ts`. Five original Persian articles: starting out, posture,
  Persian keyboard, speed/accuracy, and building the habit.
- Linked from the header (desktop and mobile menu) and the footer.

### Starting a lesson and the result sheet

- Lessons now begin on **Space**, like the reference: before that, letters are
  ignored and the card shows «برای شروع، کلید [فاصله] کیبوردتان را فشار دهید» with
  a large فاصله button (tappable on touch). The timer starts on Space; the action
  (`start`) does not type the first character.
- `onStart` (preface collapse, scroll-to-top, touch keyboard) now fires when
  `startedAt` is set, not on the first stroke. Practice and speed-test still start
  on the first character.
- The result sheet adds the reference-style target hint: «دقت بالای X٪ و سرعت
  بالای Y کلمه در دقیقه برای رفتن به درس بعد کافی است؛ برای پنج ستاره …».
- Course pages (`/courses/fa`, `/courses/en`) open with a hero like the
  reference: title, long description (`courseFaLong` / `courseEnLong`), photo,
  start-from-lesson-one and other-course buttons, then the lesson cards.

### End-of-lesson sheet

- Finishing a lesson opens `lesson-result.tsx`: a modal that slides down from
  the top (`result-down` keyframes, disabled under reduced motion) over a faded
  backdrop. It shows the lesson title, stars + a short recommendation, the
  progress line (`X٪ تایپ شده (m از n نویسه)`), time and target, and the
  reference layout's stats table — دقت / سرعت / خطا (with `هیچ!` for a clean run).
- Actions: try again, next lesson, all lessons, close. «بستن», the backdrop and
  Escape dismiss it, leaving the existing inline result panel; restarting resets
  the dismissed flag so the sheet appears again on the next finish.
- Only lesson mode opens the sheet; practice and speed-test keep the inline panel.

### Menus like utype

- Header nav now mirrors the reference: گروه «دورههای آموزش تایپ» with فارسی/انگلیسی
  and «تست سرعت تایپ» with فارسی/انگلیسی, plus تمرین and پیشرفت. Hover/focus opens
  the desktop submenu; mobile gets a collapsible «منو» with the same tree.
- Speed-test submenu links deep-link (`?lang=fa` / `?lang=en`) and the page seeds
  its language tab from the query, so choosing from the menu lands on the right
  text list. Active state compares the query, so only one entry highlights.
- The header course switch is hidden outside `/lessons…` — the menus carry the
  course choice now.

### Hands and badges

- Two stylised hands above the controls light the finger for the next key, the
  opposite pinky for Shift and the right thumb for space; hidden in short
  landscape so the keyboard still fits.
- Twelve badges are derived from the progress records and render on `/progress`,
  locked ones showing their condition. Verified: finishing `fa-2` at 100% /
  5 stars stored `bestStars: 5`, the card showed five stars, and the badge page
  read `0 از 12` before any attempt.

### Persian

- The site is Persian-only: `getLocale()` returns `"fa"`, `<html>` is always
  `lang="fa" dir="rtl"`, Vazirmatn loads unconditionally, and copy comes from
  `src/lib/i18n.ts`.
- Persian keyboard (`keyboard-fa.ts`): standard fa-IR layout, آ on Shift+h,
  Persian digits, finger labels.
- 20 Persian lessons (`lessons-fa.ts`): the 32 letters in keyboard-row order,
  then digits — each drill restricted to letters already taught.
- Player accepts `dir`, `rows`, `labels`, `locale`; RTL stream with Vazirmatn,
  Persian numerals throughout the UI.
- Persian speed-test word list.

## Decisions log (from the grilling session)

- Product is both languages; **v1 shipped English first**, Persian followed.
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
