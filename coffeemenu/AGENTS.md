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

Deployed on Vercel: **https://coffee-rest.vercel.app** (project `coffeemenu`,
owner `payamasghar2020-8632`). `vercel --prod` from this folder redeploys; `.vercel/`
is gitignored. The project's Root Directory must stay **empty** — the repo root is
the monorepo, so setting it to `coffeemenu` makes Vercel look for
`coffeemenu/coffeemenu` and fail.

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
  with a 4:3 photo on top, name + English label, description, dietary chips,
  price and the add-to-cart control. The first version used rows with small
  circular thumbs and dotted leaders; that was replaced on request, so
  `mockups/03-dark-luxe.html` no longer matches.
- A filter row sits under the category strip: "همه" plus every tag with its
  item count. Filtering is client-side in `src/components/menu.tsx`; the strip
  and the grid both shrink to the categories that still have matches.
- The category strip is sticky and sets `scroll-mt-[70px]` on sections; change
  one and you must change the other.
- Hero and card photos use `next/image` with `fill`; `images.unoptimized` is on,
  so files are served as-is and must be pre-sized. The hero also has
  `loading="eager"` because it is the LCP element.
- The page carries `pb-20 sm:pb-24` so the fixed order bar never covers the
  footer.

## Options and tags

```
src/data/menu.ts            items, option groups, tags, price maths
src/components/menu.tsx     filter row + grid (client component)
src/components/item-options.tsx  option picker sheet
```

- An item may carry `options: OptionGroup[]`. `single` groups are required and
  fall back to `defaultId` (else the first choice); `multi` groups are
  optional. Choice `delta` is added to the base price.
- `normaliseOptions()` filters unknown choices, fills defaults and orders the
  result by group — so the same selection always yields the same cart key.
- Tags are typed: `diet` tags (`vegan`, `vegetarian`, `gluten-free`,
  `caffeine-free`) render as small chips and drive the filter row; `feature`
  tags (`new`, `best-seller`) render as the corner badge.
- Adding a tag or a group is data-only — no component change needed.

## Cart

```
src/lib/cart.tsx            provider + module store (useSyncExternalStore)
src/components/add-to-cart.tsx   "+" / stepper on each card
src/components/item-options.tsx  option picker (mounted only while open)
src/components/cart-bar.tsx      fixed total bar + bottom sheet + receipt
```

- State lives in `localStorage` under `coffeemenu.cart.v2` as
  `{ "coffee:latte|size:l,milk:oat": { item: "coffee:latte", opts: ["size:l","milk:oat"], qty: 1 } }`.
  The key is `makeLineKey(itemId, opts)`, so one item can sit in the cart as
  several variants.
- Ids come from `makeId(category, en)` — rename an English label and its cart
  line stops resolving, so bump the storage key if you rename in production.
- **Do not** hydrate with `useState` + `useEffect`: that trips the React
  Compiler lint rule about `setState` in an effect. The store uses
  `useSyncExternalStore` with an empty server snapshot instead.
- Card steppers show the total quantity of an item across variants; `dec()`
  removes from the most recently added line. The sheet's steppers act on one
  specific line via `decLine(key)`.
- Orders are **not sent anywhere**. Confirming shows an itemised receipt —
  options included — to hand to a waiter and clears the cart. A real kitchen
  flow needs a backend.

## Content

```
src/data/menu.ts     categories + 38 items + options + tags + faNumber()
public/photos/       placeholder photography (see ../mockups/PHOTO-CREDITS.md)
```

Eight categories: coffee, iced drinks, tea, juice, smoothies, desserts,
breakfast, salads & sandwiches. Photos are CC-licensed placeholders from
Wikimedia Commons, picked by eye. They are **not** the shop's own — replace
them (same filenames work) before launch. Every item keeps its photo path, so
swapping files needs no code change.

## Not built yet

- Hero photo is still a placeholder crop of a latte shot.
- No shop info (address, hours, Instagram) — the client asked for the menu plus
  a hero only.
- No QR landing behaviour (e.g. table number) and no analytics.
- Orders stay on the device; there is no backend, no table number, and no way
  for staff to receive them.
- **Dietary tags are illustrative, not allergen data.** Do not present them as
  a safety guarantee; a real menu needs the kitchen to confirm each one.
- Option prices and the extra categories are invented to show the pattern —
  replace them with the shop's real choices before launch.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
