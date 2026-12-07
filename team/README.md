# ARTA CODE — team site

A bilingual (Persian-first) site for **آرتا کد / ARTA CODE**, a seven-person web
design and development team in Ardabil. The design direction is the dark,
warm-amber “Shipcraft-inspired” scene from `../mockups/team/v2/index.html`:
a tilted code editor, glass CTAs, smoked-glass hands and a giant closing
wordmark.

Content is real: seven members with their own portfolios, nine services, eight
projects, and a Telegram/social placeholder set.

## Stack

- Next.js 16.4.3 (App Router) · React 19.3 · TypeScript · Tailwind CSS v4
- Self-hosted fonts: Archivo (Latin), Vazirmatn (Persian), JetBrains Mono
- One palette only: near-black `#0d0d0d` + amber `#f0a24c` + brown `#5a3418`

## Run

```powershell
cd team
npm install
npm run dev
```

- `/` redirects to `/fa` (or the locale saved in the `NEXT_LOCALE` cookie).
- `/fa` and `/en` are the homepage.
- `/fa/team/<slug>` and `/en/team/<slug>` are member profiles
  (`amirreza`, `hadi`, `asghar`, `mahdieh`, `amin`, `nima`, `behnaz`).

## Where to edit

| What | Where |
| --- | --- |
| Team name, location, contact fallback | `src/content/team.ts` → `team` |
| Members (name, role, bio, skills, portfolio) | `src/content/team.ts` → `members` |
| Projects (6 cards, no case-study pages) | `src/content/work.ts` |
| UI copy, services, stats, footer contact rows | `src/content/copy.ts` |
| Contact form copy | `src/content/copy.ts` → `cta.form` |
| Contact form recipient | `src/content/team.ts` → `team.contact.email` |
| Palette tokens and global effects | `src/app/globals.css` |
| Prototype-derived hero/editor/footer classes | `src/app/arta.css` |
| Site URL for metadata/sitemap | `.env.local` → `NEXT_PUBLIC_SITE_URL` |

### Members and photos

- Each member's `portfolio` is their own site; keep the links real.
- Section 03 is a radial team map (`src/components/home/team-orbit.tsx`): a
  central ARTA CODE hub, seven portrait nodes and a decorative orbit ring. On
  screens below 1024px it becomes a connected vertical member tree. Roster
  order drives the ring order.
- Five real photos live in `public/images/team/`. Nima and Behnaz have no
  source photo and render a monogram.
- The footer contact block is intentionally **placeholder**:
  phone/Telegram/hours show `—`; location is Ardabil. Fill the values in
  `copy.ts` (`footer.contactRows`) when the team has public numbers.
- Section 05 has a working contact form (name / email / message) with client
  validation. It composes a `mailto:` to `team.contact.email` (the team lead's
  published address) and opens the visitor's email app; there is no server-side
  mail service yet. Swap the submit handler for an API route when a provider is
  available.
- Footer social icons are visual placeholders (`#` + `preventDefault`), as
  requested. Swap `PlaceholderSocials` for real links when accounts exist.

### Projects

Eight projects are in `src/content/work.ts`, with local screenshots in
`public/images/work/`. The final two (Nab Tesla, Elora Beauty) are additional
live samples from the wider portfolio. Section 02 renders them in a showcase carousel
(`src/components/home/work-showcase.tsx`): a vertical project rail, a code and
browser preview, arrows, dots and automatic rotation. The card intro copy lives
in `copy.ts` as `work.showcaseTitle` / `work.showcaseBody`. Each project has a
localized `kind`; add one for every new project. AndisheArta has no public URL
yet (`href: null`), so its preview is marked “coming soon”. The coffee menu
(`coffee-rest.vercel.app`) is attributed to the whole team.

### Design assets

- `public/images/hands-left-amber.png` and `hands-right-amber.png` are the
  closing-scene hands: AI-generated smoked amber glass renders (Gemini), cropped
  to the hand and alpha-masked. Keep the two-hand, side-anchored composition and
  transparent background.
- The giant closing wordmark is Latin `ARTA CODE`; the Persian brand appears in
  the header/footer. It is intentionally cropped at the bottom.
- The four old layout mockups live in `../mockups/team/`; the chosen direction
  is `../mockups/team/v2/index.html` (hero + closing).

### Important: no CSS modules

The Turbopack Tailwind rule in `next.config.ts` processes all `*.css` and does
not produce CSS-module class maps. CSS modules will silently render unstyled.
Use Tailwind utilities or global classes in `src/app/arta.css` (prefixed
`arta-`) instead. `arta.css` is imported once in the locale layout.

## Verify

```powershell
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
```

`next build` prints the Next 16.4.3 security advisory; retry once and it
completes.
