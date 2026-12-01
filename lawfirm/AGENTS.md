> **Picking this up mid-stream? Read `PROGRESS.md` first.** It holds the current
> state, what is verified vs untested, and the next steps. This file holds the
> rules that do not change.

# lawfirm — دفتر وکلای حق‌ستان

Bilingual (Persian RTL + English LTR) marketing site for a **fictional** law
office, built as a portfolio sample. **Front-end only:** no backend, no SMS, no
database. Auth, bookings and the client portal are simulated in `localStorage`.

## Stack & commands

Next.js **16.4.6** (App Router) · React **19.3** · TypeScript 5 · Tailwind **v4**
(via `@tailwindcss/turbopack`, no `postcss.config`, no `tailwind.config`).

Run everything **inside this folder**:

```powershell
npm install
npm run dev          # http://localhost:3000
npx tsc --noEmit     # types (run after a build so PageProps/LayoutProps exist)
npm run build        # the real gate
npm run lint         # currently clean — keep it that way
```

## Visual source of truth

`../mockups/lawfirm/dark.html` (chosen style) and `dark-panel.html` (portal).
The `light.html` / `minimal.html` mockups were **rejected** — do not copy them.

- Palette: background `#08080a`, panel `#101014`, ink `#f3efe7`, gold `#c9a227`
  (bright `#e2c47a`), muted `#a09a90`, hairlines `rgba(243,239,231,.13)`.
- Type: **Noto Naskh Arabic** for display headings, **Vazirmatn** for UI/body.
  Persian numerals in the fa UI; `.ltr` class for phone/email/IDs.
- Tokens live **only** in `src/app/globals.css` (`:root`). Do not hard-code hex
  values in components.

## Architecture

```
copy            src/content/fa.ts, en.ts   (one Dict shape in types.ts)
photos          src/content/images.ts      (remote Unsplash URLs)
language        src/lib/lang.tsx           (localStorage + useSyncExternalStore)
app state       src/lib/store.ts           (user, profile, appointments)
formatting      src/lib/format.ts          (Persian digits, Jalali dates)
UI              src/components, src/app
```

- **One dictionary type.** `src/content/types.ts` defines `Dict`; `fa.ts` and
  `en.ts` must both satisfy it, so adding a string means touching all three.
  Never branch on language inside a component for copy — read it from the dict.
- **Language is client state**, stored under `haghsetan.lang.v1` (default `fa`).
  `LanguageProvider` also sets `<html lang/dir>`; both locales share one route.
- **Forms and auth are demo-only.** `signIn(phone)` accepts any phone and code
  `1234`; there is no server call, no session cookie, no password.
- **Bookings are slot keys:** `{ lawyer, date (iso), time }`. A slot is taken
  when the visitor already holds it, or when the deterministic demo schedule
  says so (`isSlotTaken`). Cancelling frees the slot again.
- **First sign-in seeds one appointment** so the portal is not empty. This is
  deliberate demo behaviour, not a bug.
- **Case data in the portal is static** (`dict.panel.demoCases`) and per-locale.

## Routes

| Route | Kind | Notes |
| --- | --- | --- |
| `/` | client | hero, stats, booking widget, areas, about, team, cases, quote, contact |
| `/specialties` | client | six areas |
| `/specialties/[slug]` | server + client view | slug checked against `fa`, then `notFound()` |
| `/team` | client | bios, per-lawyer CTA |
| `/cases` | client | all case results |
| `/cases/[slug]` | server + client view | detail |
| `/about` | client | story, stats, four-step process |
| `/contact` | client | details + form (client-side only) |
| `/booking` | client | full booking flow (login required to confirm) |
| `/panel` | client | summary, appointments, cases, profile |

## Invariants

1. **Persian digits in fa**, Latin digits in en — always via `num()`/`faDigits()`.
2. **Dates are Jalali in fa** (`fa-IR-u-ca-persian`) and Gregorian in en; format
   through `dayParts()` / `longDate()`, never hand-built month names.
3. **Timezone-safe ISO keys.** Use `isoDate(date)`; never `.toISOString()` for a
   booking day (Tehran midnight would slip a day).
4. **No SSR reads of `localStorage`.** `getServerSnapshot` returns empty state;
   the store swaps after hydration through `useSyncExternalStore`.
5. **One appointment = one lawyer + one slot.** Confirm is disabled without a
   selected time; taken slots stay disabled and struck through.
6. **Persian copy uses نیم‌فاصله** (‌) where words need it; keep it consistent.
7. **Images are remote** (`images.unsplash.com`) and `unoptimized`; replace with
   licensed assets before any real launch.

## Gotchas

- Next 16: `params` is a **Promise**; use generated `PageProps<...>` types.
- `npx tsc --noEmit` needs the generated `.next/types` from a build first.
- `useSyncExternalStore` snapshots must be **stable objects**; the two stores
  cache and replace them, never build them inline per render.
- React Compiler lint: avoid `setState` inside effects and JSX inside
  `try/catch`. Class toggling (see `Reveal`) is the escape hatch used here.
- `next/image` is intentionally unused: remote demo photos would need
  `remotePatterns`. The lint rule is off in `eslint.config.mjs`.

## Verify

```powershell
npm run build
npx tsc --noEmit
npm run lint
```

Smoke routes (dev server): `/`, `/specialties`, `/specialties/corporate`,
`/team`, `/cases`, `/cases/custody`, `/about`, `/contact`, `/booking`, `/panel`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
