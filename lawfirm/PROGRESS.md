# PROGRESS — lawfirm

Last updated: 2026-11-27

## State: v1 built and building clean

Bilingual site for the fictional **دفتر وکلای حق‌ستان**, built from the approved
`mockups/lawfirm/dark.html` design. Front-end only; the client portal, auth and
booking flow are simulated in `localStorage`.

### Verified

- `npm run build` — passes, 11 routes (two dynamic detail routes).
- `npx tsc --noEmit` — clean (after a build generates `.next/types`).
- `npm run lint` — **0 problems** (the `<img>` and custom-font rules are
  switched off deliberately in `eslint.config.mjs`).
- Browser smoke test (dev, `:3100`):
  - home, specialties + detail, team, cases + detail, about, contact — render.
  - login modal: phone → code `1234` → welcome → portal.
  - booking: pick lawyer/day/slot → confirm and redirect to the portal.
  - panel: summary, appointments (upcoming/past, cancel), cases, profile save.
  - language toggle switches every page between fa/RTL and en/LTR.
  - chat widget: quick replies, typing indicator, canned replies.
  - mobile menu (≤1024px) opens with all nav items.

> Dev-only note: Chromium logs a hydration mismatch for `cz-shortcut-listen`
> on `<body>` — that attribute is injected by a browser extension, not by this
> app. Also use `http://localhost:3100`, not `127.0.0.1`: Next blocks HMR and
> dev-only assets for unknown origins (`allowedDevOrigins`).

### Demo behaviour to know about

- Any 10-digit phone signs in; code `1234` is accepted for anything.
- A new account is seeded with **one confirmed appointment** and three cases,
  so the portal is never empty.
- Availability is a deterministic pseudo-random schedule plus the visitor's own
  bookings; it is **not** shared between devices.
- The contact form does not send anything; the success message is local.
- Everything resets when `localStorage` is cleared
  (`haghsetan.state.v1`, `haghsetan.lang.v1`).

## Deliberate omissions for v1

- No real backend, SMS provider, payments or document upload.
- Team/member photos are Unsplash placeholders.
- No blog/articles section (the approved scope had none).
- No English URL slug variant; both languages share the same paths.

## Next steps (if this sample grows)

1. Add a `/articles` section (legal notes) with a couple of long-form samples.
2. Real availability: POST booking + server-side slot validation.
3. Self-host Vazirmatn + Noto Naskh in `/public/fonts` instead of the CDN link.
4. Replace Unsplash photos with licensed/owned photography.
5. Optional: per-lawyer booking deep link (`/booking?lawyer=slug`).
