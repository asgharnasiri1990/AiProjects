# typing-school

A touch-typing course in **English and Persian**. Learn the keyboard two keys at
a time, drill real words, and watch speed and accuracy update live. The design
language follows the reference site it was modelled on (light surface, grey copy,
teal accent) without copying its layout or assets.

Front-end only: lessons are typed data, progress lives in `localStorage`, there
is no backend and no signup.

## Stack & commands

Next.js **16.4.x** (App Router) · React **19.3** · TypeScript 5 · Tailwind **v4**
(via `@tailwindcss/turbopack`, no `postcss.config`, no `tailwind.config`).

Run everything **inside this folder**:

```powershell
npm install
npm run dev          # http://localhost:3000
npx tsc --noEmit     # types
npm run build        # the real gate
```

## Visual language

- Palette: canvas `#fefefe`, surface `#f7f9f9`, ink `#1f2424`, body `#616161`,
  teal `#009688`, teal-dark `#00695c`, teal-soft `#e6f4f2`, error `#c2410c`,
  line `#e4e8e8`.
- Tokens live **only** in `src/app/globals.css` (`@theme`). Do not hard-code hex
  values in components.
- UI type is Inter, the typing stream is JetBrains Mono. Both load from a CDN in
  `layout.tsx` — self-host before launch.
- Teal is the only accent. It marks correct progress, the active key and primary
  actions; errors use the single warm red.

## Where things live

```
src/data/keyboard.ts        English rows, finger map, hintFromRows()
src/data/keyboard-fa.ts     Persian rows, آ on Shift+h, finger labels
src/data/lessons.ts         25 English lessons (text + targets)
src/data/lessons-fa.ts      20 Persian lessons (حروف + اعداد)
src/data/course.ts          courseFor(locale), findLesson(), nextLessonIn()
src/data/words.ts           English word list, seeded + random runs
src/data/words-fa.ts        Persian word list
src/data/texts.ts           curated speed-test passages (en + fa)
src/lib/i18n.ts             en/fa dictionary, fill(), num() numerals
src/lib/locale.ts           getLocale() from the ts-locale cookie
src/lib/stats.ts            WPM / accuracy maths (pure)
src/lib/progress.ts         localStorage store + useProgress()
src/components/typing-session.tsx   the player (keyboard capture, timer, result)
src/components/virtual-keyboard.tsx on-screen keys, finger colours
src/app/lessons/[slug]      one lesson, driven by the player
```

## Language

- **The site is Persian-only.** `getLocale()` returns `"fa"`; there is no
  language switcher and `<html>` is always `lang="fa" dir="rtl"`. The English
  dictionary and the `ts-locale` cookie stay in `i18n.ts` as unused scaffolding —
  do not add a switcher back unless the owner asks.
- **Two courses share one Persian UI.** Persian ids are `fa-1`…`fa-20`, English
  ids `lesson-1`…`lesson-25`; the lessons page lists both, and each lesson renders
  its own direction and keyboard (English lessons stay LTR inside the Persian
  page).
- Persian UI uses **Persian numerals** via `num(value, locale)`. Do not call
  `toLocaleString` — output must be identical everywhere.
- The home page offers both courses as cards, the lessons page lists both, and the
  speed test has its own فارسی/English switch: the course choice is per page, not
  a site language.
- The header carries a **course switch** (`course-switcher.tsx`): on a lesson it
  opens the same lesson number in the other course, on `/lessons` it scrolls to
  that course, elsewhere it opens the first lesson. It never changes the UI
  language. It renders **only on `/lessons…`** because the menus now carry the
  course choice.
- **Navigation mirrors utype**: two groups with submenus (دورههای آموزش تایپ →
  فارسی/انگلیسی، تست سرعت تایپ → فارسی/انگلیسی) plus تمرین and پیشرفت.
  `site-nav.tsx` holds the copy; the speed-test deep links carry `?lang=`, and the
  active check compares that query too (both submenu entries share a pathname).
  It reads `useSearchParams`, so both navs are wrapped in `<Suspense>` in the
  header — keep that boundary.
- `FingerGuide` takes a `layout` prop from the lesson's course, not the UI
  language: an English lesson shows A S D F… with Persian instructions.
- **The player takes `dir`, `rows`, `labels` and `locale`**; it never assumes a
  language.
- **Practice parity with the reference site** (utype.ir): a stopwatch (`mm:ss`),
  a pause that freezes the clock and blocks input, and an on-screen keyboard that
  is **hidden by default** behind a toggle. Keep those three: they are what makes
  the session feel like the original. `pause` is a reducer action, not a flag, so
  paused time is subtracted from WPM instead of inflating the clock.
- The result panel reports **most-missed keys** from `state.missed`; it is
  populated only by wrong keystrokes, so an empty list means a clean run.
- **Input is locked, like the reference site.** A wrong key does not advance the
  caret: it counts as a stroke and an error, increments `missed[expected]`, sets
  `errorAt` for the red flash, and the same character is requested again. Never
  "helpfully" append the wrong character — the reference asks for the character
  until it is right, and the drill depends on that.

## Rules that matter

- **Curriculum order is deliberate.** Keys are introduced in finger pairs —
  `j f`, `k d`, `u r`, `i e`, `l s`, `o w`, `a ;`, `g h`, `q p`, `t y`, `m v`,
  `c ,`, `b n`, `x .`, `z '` — then Shift, punctuation, and the number row. Do not
  reorder lessons without re-authoring the drills: every line uses only keys
  unlocked up to that lesson.
- **All 25 lessons are unlocked.** There is no paywall; the reference site gates
  content, this one deliberately does not.
- **Progress is written once per attempt**, in an effect guarded by a ref, and
  only through `src/lib/progress.ts`. Never call `localStorage` directly from a
  component.
- **Do not hydrate with `useState` + `useEffect`.** The store uses
  `useSyncExternalStore` with an empty server snapshot — the same reason as in
  `coffeemenu`: the React Compiler lint rejects `setState` inside an effect.
- **The speed test text must be deterministic on first render**
  (`seededWords`). Randomising during render breaks hydration; `randomWords` is
  only called from an event handler.
- **Typing input goes to `window`**, not to an `<input>`. That keeps focus off
  form fields and lets Backspace correct mistakes. Keyboard shortcuts with
  Ctrl/Meta/Alt are ignored so browser shortcuts still work.
- **WPM uses five characters to a word** (`correct / 5 / minutes`); accuracy is
  `(strokes − errors) / strokes`. Persian reports the same unit, labelled
  کلمه/دقیقه; do not switch to a CPM variant without changing the data.
- **The on-screen keyboard must stay LTR.** Its wrapper carries `dir="ltr"` on
  purpose: a physical keyboard never mirrors, even when the page is RTL. Removing
  it flips Tab to the right-hand side and puts ۰ next to the Tab key.
- Docs live in `src/data/docs.ts` (title, excerpt, minutes, sections) and render
  at `/docs` and `/docs/[slug]`, statically. Persian copy is written for this
  project — do not paste text from other sites, and keep the byline-less tone.
- Anything inside `src/data/docs.ts` needs no dict entries except the shared
  `docMinutes` / `docsCta` labels.
- **Stars follow TypingClub.** `starsFor()` in `src/lib/stats.ts` gives 1–5: one
  for finishing, then accuracy ≥ target, speed ≥ target, accuracy ≥ 97 and speed
  ≥ 1.3× target. The best rating is stored in the progress record and is what the
  lesson card and `/progress` show; never recompute it from `lastWpm`.
- **Sounds are synthesised, not files.** `src/lib/sound.ts` builds a filtered
  noise burst plus a low thock with Web Audio; the on/off preference lives in
  `localStorage` (`typing-school.sound.v1`) behind `useSyncExternalStore`. Never
  ship audio files for this — nothing to load, nothing to licence.
- **Keys are tappable.** `VirtualKeyboard` takes `onKey`; the player passes
  `handleKey`, which sends the expected character when the tapped key matches it
  case-insensitively. That is what makes touch practice work, so keep the keys
  as `<button>`s and keep `onKey` wired.
- **`HandGuide` mirrors the hint, it does not compute it.** It receives the same
  `finger`/`shift` the keyboard uses: Shift lights the opposite pinky, a space
  lights the right thumb, and the player's text names the thumb. It is decorative
  (`aria-hidden`) so the accessible path stays the hint line.
- **Badges are derived, never stored.** `src/lib/badges.ts` computes every badge
  from the progress records (`badgeStats`), so they cannot drift; Persian copy
  lives with them because the site is Persian-only.
- **Landscape phones are a supported layout**, not an afterthought: a
  `max-height: 560px` media query hides the title/stats, breadcrumb, finger guide
  and progress bar, shrinks the stream, and drops key height to 1.75rem so the
  stream and the full keyboard fit in one screen.

## Photos

`public/photos/*.jpg` are CC-licensed placeholders from Wikimedia Commons; see
`public/photos/CREDITS.md`. Replace them (same filenames work) before launch.

## Not built yet

- Persian should eventually cover all 32 letters in a longer course; it currently
  stops at 20 lessons (alphabet complete, plus digits).
- Accounts and cross-device progress. Everything is local to one browser.
- Lesson locking, certificates, leaderboards, a blog.
- Mobile: the window-level key listener assumes a physical keyboard; there is no
  on-screen input for touch devices.
- Sound feedback and a "focus mode" that dims the chrome.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
