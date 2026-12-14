# Team site mockups

Four **independent design directions** for the ARTA CODE team site. They share
the same six-member subset of the real roster (the full seven-person content
lives in `team/`), but each has its own layout, typography, palette and mood.
Open `index.html` to compare them side by side.

| # | Direction | File | Mood |
| --- | --- | --- | --- |
| 01 | کاغذ و مرکب / Editorial | `designs/editorial.html` | Print magazine, collage cards, row-based team index |
| 02 | شبکه و نئون / Terminal | `designs/neon.html` | Dark, code window, syntax colors, editor cards |
| 03 | برش رنگی / Neo-brutalist | `designs/brutalist.html` | Color blocks, 3px borders, hard shadows, trading cards |
| 04 | سطح نرم / Bento | `designs/bento.html` | Rounded tiles, pastel gradients, modern SaaS |

Each design page is a complete standalone HTML file (RTL Persian, local
Vazirmatn/Archivo fonts in `designs/fonts/`, no build step). Open the file
directly in a browser, or serve the folder.

`shots/` contains the hero and team-section screenshots used by the gallery.
`palettes/` is the older color study — the same layout with four palettes
(Signal, Paper, Violet, Cobalt). It is kept separate on purpose: that was a color
comparison, not a design-direction comparison.

### Hero concepts

- `hero-saa-s.html` — a centered hero mockup inspired by the SAA-S / 21st.dev
  template: floating glass nav, announcement pill, one-line headline, amber CTA
  and a bordered preview of the live work section. The preview asset is
  `hero-saa-s/preview.png`. This is a standalone experiment, not wired into
  `team/`.

To turn one direction into the real app, port its layout into `team/` and keep
the content in `team/src/content/team.ts`. Do not copy the mockup HTML wholesale;
the app owns its bilingual copy, metadata, routing and accessibility.
