# coffeMenu

Single-page digital menu for a coffeeshop. Persian (RTL) primary with English
sublabels, Persian numerals and Toman prices. Front-end only: the menu is a
typed module, there is no backend and no CMS.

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

## Visual source of truth

`../mockups/03-dark-luxe.html` — the chosen direction ("Dark & luxe").
The other three mockups in `../mockups/` were the rejected options.

- Palette: canvas `#14100e`, surface `#1d1814`, ink `#f2ebe0`, muted `#9a8873`,
  gold `#c8a165`, gold-soft `#e8d6b6`, line `#2e2620`.
- Tokens live **only** in `src/app/globals.css` (`@theme`). Do not hard-code hex
  values in components.
- Display type is Playfair (wordmark + section headings); body is Vazirmatn.
  Both are loaded from CDN in `layout.tsx` — self-host before launch.
- Prices use `faNumber()` from `src/data/menu.ts`; never call `toLocaleString`
  so output stays identical across environments.

## Layout rules that matter

- Items are **cards** in a responsive grid — 2 columns by default, 3 at `md` —
  with a 4:3 photo on top, name + English label, description, price and the
  add-to-cart control. The first version used rows with small circular thumbs
  and dotted leaders; that was replaced on request, so
  `mockups/03-dark-luxe.html` no longer matches.
- The category strip is sticky and sets `scroll-mt-[70px]` on sections; change
  one and you must change the other.
- Hero and card photos use `next/image` with `fill`; `images.unoptimized` is on,
  so files are served as-is and must be pre-sized. The hero also has
  `loading="eager"` because it is the LCP element.
- The page carries `pb-20 sm:pb-24` so the fixed order bar never covers the
  footer.

## Cart

```
src/lib/cart.tsx            provider + module store (useSyncExternalStore)
src/components/add-to-cart.tsx   "+" / stepper on each card
src/components/cart-bar.tsx      fixed total bar + bottom sheet + receipt
```

- State lives in `localStorage` under `coffeemenu.cart.v1` as `{ "coffee:latte": 2 }`.
  Ids come from `makeId(category, en)` — rename an English label and its cart
  line stops resolving, so bump the storage key if you rename in production.
- **Do not** hydrate with `useState` + `useEffect`: that trips the React
  Compiler lint rule about `setState` in an effect. The store uses
  `useSyncExternalStore` with an empty server snapshot instead.
- Orders are **not sent anywhere**. Confirming shows an itemised receipt to hand
  to a waiter and clears the cart. A real kitchen flow needs a backend.

## Content

```
src/data/menu.ts     categories + 22 items + faNumber()
public/photos/       placeholder photography (see ../mockups/PHOTO-CREDITS.md)
```

Photos are CC-licensed placeholders from Wikimedia Commons, chosen by eye.
They are **not** the shop's own — replace them (same filenames work) before
launch. Every item keeps its photo path, so swapping files needs no code change.

## Not built yet

- Hero photo is still a placeholder crop of a latte shot.
- No shop info (address, hours, Instagram) — the client asked for the menu plus
  a hero only.
- No QR landing behaviour (e.g. table number) and no analytics.
- Orders stay on the device; there is no backend, no table number, and no way
  for staff to receive them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
