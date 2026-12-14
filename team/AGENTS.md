<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Team site (ARTA CODE)

A bilingual, Persian-first site for **آرتا کد / ARTA CODE**, a seven-person web
team in Ardabil. One page (hero, services, work, team, process, closing CTA) and
one profile per member. The design direction is the dark amber
`mockups/team/v2/index.html` prototype: tilted code editor, glass CTA,
smoked-glass hands, giant closing wordmark.

### Architecture

```
/fa or /en                 → app/[locale]/layout.tsx (root layout)
                             page.tsx — Hero, ServicesSection, WorkSection,
                                        TeamSection, ProcessSection, CtaBand
/fa/team/<slug>            → app/[locale]/team/[slug]/page.tsx — profile
```

- Content is data: `src/content/team.ts` (team + roster), `src/content/work.ts`
  (eight projects), `src/content/copy.ts` (UI copy, services, stats, contact
  rows). Add a member/project there and the team orbit, hero, profile,
  next-member link and sitemap follow.
- `src/proxy.ts` redirects locale-less URLs. Persian is the default.
- The root layout is inside `[locale]`; `experimental.globalNotFound` in
  `next.config.ts` is required.

### Design system

- **One palette only**: canvas `#0d0d0d`, surface `#12100d`, ink `#f6f0e6`,
  muted `#adadad`, accent `#f0a24c`, on-accent `#1a0f06`, closing brown
  `#5a3418`. Tokens live in `src/app/globals.css`. There is no palette switcher
  or palette cookie.
- **Do not use CSS modules.** The Turbopack rule in `next.config.ts` processes
  all `*.css` and returns empty CSS-module class maps, so module styles silently
  disappear. Prototype-derived styles live in **global** `src/app/arta.css`
  with `arta-` classes; everything else uses Tailwind. This is the single most
  important gotcha in this app.
- **Header** is a floating rounded glass capsule, not a full-width bar: the
  custom `BrandMark` A + `team.name` sit in a glass tile at the inline start,
  nav links follow, and a language pill + outlined CTA sit at the end. The
  mobile menu opens as a floating glass panel below the bar. Nav order is
  services → work → team → contact.
- **Type scale:** hero H1 ≈29–40px, profile H1 ≈28–40px, section H2 ≈23–34px,
  CTA H2 ≈26–40px, work-card heading ≈22–26px, card/step H3 18–20px, closing
  wordmark ≈42–96px. Headline emphasis is solid accent — never gradient text.
  Keep RTL headings free of letter-spacing; the slight negative tracking is for
  Latin only. Desktop headings should run on one line: avoid `ch` max-widths and
  forced `<br>`s; let mobile wrap naturally. The process section uses a wide
  header + two-column steps for this reason.
- **Hero** is a two-column layout: copy/CTA/stats beside a tilted `EditorPanel`
  (`arta-editor*` classes). A seven-avatar team badge sits above the panel, using
  real portraits where available and monograms for Nima/Behnaz. It is hidden
  below 760px. The panel deliberately shows en-only code to avoid RTL bidi
  issues; the page itself stays Persian.
- **Team:** section 03 is a radial hub-and-spoke map
  (`src/components/home/team-orbit.tsx`): a central glass `ARTA CODE` hub,
  seven portrait nodes on spokes and a slow decorative orbit ring. Below 1024px
  it becomes a connected vertical member tree. Each node links to
  `/team/<slug>`; roster order drives the ring, and the CTA sits below the map.
- **Work:** section 02 is a showcase carousel in the spirit of the reference
  “implementation” panel: a vertical project rail, a code/browser split preview,
  previous/next arrows, dots and a 6.5s auto-rotation. The rail turns horizontal
  below 1024px and the code pane is hidden below 768px. Hover or keyboard focus
  pauses rotation; reduced motion disables it. Projects and their `kind` live in
  `src/content/work.ts`; the component is
  `src/components/home/work-showcase.tsx`. The card intro uses
  `work.showcaseTitle` / `work.showcaseBody`; the section itself only renders the
  `02 — Work` eyebrow, because the card heading is the section heading.
- **Contact/footer:** section 05 is a two-column contact block — a smaller
  heading, proof stats and a glass contact form — followed by the footer with
  placeholder contact rows (`—`, Ardabil), `#` social placeholders, two
  smoked-glass hands and a cropped `ARTA CODE` wordmark. The form is a client
  component (`src/components/contact-form.tsx`) with name / email / message,
  inline validation and a `mailto:` handoff to `team.contact.email`; there is no
  server-side mail provider. `public/images/hands-left-amber.png` and
  `hands-right-amber.png` are AI-generated smoked amber glass renders, cropped
  and alpha-masked to a transparent PNG. Keep them at the left/right edges.
- Motion is restrained: entrance rise, editor tilt, hover glows; reduced motion
  is respected. No scroll-jacking.

### Content rules

- Real roster, roles, portfolios and socials come from
  `team-site-mu.vercel.app`. Keep portfolio links real.
- Footer contact is intentionally incomplete: phone/Telegram/hours are `—`;
  only the location (Ardabil) is filled. Do not invent numbers or handles.
  Social icons are `#` placeholders with `preventDefault`. The contact form is
  the live path: it opens a `mailto:` to the published `team.contact.email`
  rather than posting to a server.
- Eight projects; AndisheArta has no public URL (`href: null`), so its card is
  not clickable and says “coming soon”. The coffee menu is attributed to the
  whole team; the final two (Nab Tesla, Elora Beauty) are additional live
  samples from the wider portfolio.
- Stats must stay truthful: 7 specialists / 9 services / 8 projects /
  4 industries.
- External links use `target="_blank"` + `rel="noopener noreferrer"`; internal
  links keep the locale prefix.

### Gotchas

1. CSS modules break silently (see above). Use Tailwind or `arta.css`.
2. `PageProps` / `LayoutProps` only exist after `npx next typegen`.
3. `next build` prints the Next 16.4.3 security advisory and exits non-zero on
   the first run. Retry once; do not downgrade.
4. Hands are in `public/images/`; the proxy excludes `images/`.
5. The hero/editor classes are global and prefixed; do not rename them without
   updating `editor-panel.tsx` and `hero.tsx`.

### Verify

```powershell
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
```

Smoke test: `/` → 307 `/fa`; `/fa`, `/en`, `/fa/team/amirreza` → 200;
`/fa/nope` → 404.
