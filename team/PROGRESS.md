# Progress

## 2026-12-04 — Shipcraft-inspired redesign

- Ported the chosen prototype (`mockups/team/v2/index.html`) into the app:
  near-black/amber palette, fixed glass header, two-column hero with a tilted
  code editor, services → work → team → process order, closing CTA with proof
  stats, and a footer with glass hands + giant `ARTA CODE` wordmark.
- Removed the four-palette switcher; one art direction only.
- Added the coffee-menu project (six projects total); work is a two-column grid
  with no separate case-study pages. Stats are 7 / 9 / 6 / 4.
- Persian hero is «تیمی برای ساختن / ایده‌های بزرگ.»; English is
  “Where Vision / Meets Technology.”
- Contact rows are placeholders (`—`, Ardabil); socials are `#` placeholders.
- Fixed a Turbopack/Tailwind issue: CSS modules produce empty class maps, so
  prototype styles were moved to global `src/app/arta.css` with `arta-` classes.
- Clean `tsc`, `lint`, `build` (build prints the Next 16.4.3 security advisory).

## 2026-12-05 — glass hands

- Restored the original two-hand composition at the footer edges; the centered
  AI render was not the right direction.
- Relit the reference hand cutouts as neutral smoked glass: smoothed height
  field, very transparent body, white specular highlights and a thin warm rim.
  Assets: `public/images/hands-left-prism.png`, `hands-right-prism.png`.
- Removed `hands-custom.png` and the old reference assets from the app.
- Tightened the closing scene: less column padding, a shorter scene on mobile
  and slightly larger hands, so the glass sits closer to the footer text.

## 2026-12-14 — typography cleanup

- Removed gradient text from the hero and contact headlines; emphasis is solid
  accent now.
- Normalized every heading: hero ≈29–40px, profile ≈28–40px, section ≈23–34px,
  CTA ≈26–40px, work card ≈22–26px, card/step H3 18–20px, closing wordmark
  ≈42–96px. Reduced the 800/100 weight extremes, fixed RTL tracking and
  restrained line-heights/max widths so the page reads like normal editorial
  type, not oversized AI display type.
- Joined the hero and contact headings into one flow, removed the `ch`
  max-widths that forced section titles onto two/three lines, and moved the
  process header above its steps as a two-column grid. Desktop headings now run
  on one line; mobile wraps only when the viewport requires it.

## 2026-12-07 — floating nav & type scale

- Rebuilt the header as a floating rounded glass capsule in the reference’s
  style: glass logo tile, nav, globe language pill and an outlined CTA; the
  mobile menu is now a floating glass panel below it.
- Changed the team title to «متخصصین تیم آرتا کد» / “ARTA CODE specialists.”
- Reduced the section-title scale, the contact CTA heading, profile titles and
  the closing `ARTA CODE` wordmark; the hero keeps its larger scale.

## 2026-12-07 — work showcase

- Replaced the two-column work grid with a showcase card inspired by the
  “پیاده سازی و توسعه” panel: a vertical icon project rail, a code/browser
  split preview, previous/next arrows, dots and a 6.5s auto-rotation.
- Hover or keyboard focus pauses rotation; reduced motion disables it. Below
  1024px the rail becomes horizontal; below 768px the code pane is hidden.
- Added a localized `kind` to each project and previous/next copy for the
  controls.
- The card now carries the “پیاده سازی و توسعه” heading and the provided
  implementation copy; the large section header was removed and only the
  `02 — Work` eyebrow remains above the card.
- Replaced the rail numbers with distinct project icons and added two live
  samples (Nab Tesla, Elora Beauty); the project stat is now 8.

## 2026-12-05 — team orbit

- Replaced the three-column member-card grid with the hand-drawn hub-and-spoke
  team map: a central glass ARTA CODE hub, seven portrait nodes on spokes, a
  slow orbit ring and a CTA strip below.
- Mobile uses a connected vertical member tree; five real portraits, monograms
  for Nima and Behnaz.
- Removed the unused `MemberCard` component and the old team copy fields.

## 2026-12-05 — AI glass hands

- Replaced the processed reference cutouts with AI-generated smoked amber glass
  renders (Gemini), cropped to the hand and alpha-masked:
  `public/images/hands-left-amber.png`, `hands-right-amber.png`.
- The new renders keep the two-hand edge composition and read as real glass
  instead of stone.

## 2026-12-05 — contact form

- Shrank the section 05 heading from `clamp(3.4rem,7.4vw,7.4rem)` to
  `clamp(2.5rem,5.2vw,5.2rem)` and moved the stats under the copy.
- Added a glass contact form (name / email / message) in a two-column layout,
  with client-side validation, field errors and a success state.
- Submission is a `mailto:` handoff to `team.contact.email` (the team lead's
  published address). No backend or email provider is wired yet.

## 2026-12-05 — hero team badge

- Doubled the team badge above the hero editor and replaced the initial circles
  with the real profile photos; Nima and Behnaz keep monograms because there is
  no source portrait.
- The badge is now in normal flow above the editor instead of floating over its
  corner, so it never covers the title bar.

## 2026-12-04 — real content

- Replaced the MADAR placeholder roster with the real **ARTA CODE** team:
  Amirreza M. Afzal (team lead), Hadi Nemati, Asghar Nasiri, Mahdieh Kargar,
  Amin Mohammadzadeh, Nima Taghavi, Behnaz Didevar.
- Real roles, portfolios, social links and skills from
  `team-site-mu.vercel.app`; five real portraits.
- Added services (9) and selected work; real process and stats.

## Next

- Fill phone / Telegram / working hours in `copy.ts`; turn social icons into
  real links.
- Add a real OG image and deploy.
- Consider case-study pages only when there is enough real content.
