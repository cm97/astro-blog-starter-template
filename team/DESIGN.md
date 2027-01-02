# Design

Kept by the Design Lead. The other designers and the build team follow it.
These are the tokens and specs as they actually ship in `src/styles/global.css`
and the shared components. If the code and this file disagree, fix the code to
match or update this file in the same PR — never let them drift.

## Brand
- Primary blue: `--accent` `#2337ff`, `--accent-dark` `#000d8a`. White cards on
  light; white text on blue CTAs. (The brand wordmark may use a #2a3bff→#0b148f
  gradient; the UI token is the flat `#2337ff` above.)
- Accent orange (logo wings): `#ffd166` → `#ff7a18`. Use sparingly for highlights.
- Text tokens (RGB triplets): `--black` `15, 18, 25` (near-black `#0f1219`),
  `--gray` `89, 106, 148` (#596a94), `--gray-dark` `34, 41, 57`, `--gray-light` `229, 233, 240`.
  **`--gray` is the muted / secondary text color.** At its new value it clears
  WCAG AA (4.5:1) for normal text on white (5.4:1) *and* on the site's tinted
  surfaces — the body gradient and the `--gray-light` chips/cards (~4.8:1). The
  old `96,115,159` passed on white (4.7:1) but failed on those tints (~4.3:1),
  which is why footer text and the post date had to be patched to `--gray-dark`
  one surface at a time. Darkening the token fixes all ~68 muted-text uses at
  once; the five low-opacity `rgba(var(--gray), …)` shadow uses shift
  imperceptibly. Dark mode overrides `--gray` to `160,170,198` in
  `startpage.css`, so this light-mode change does not touch it. (Shipped 2026-12-28.)
- Font: **Atkinson** (self-hosted, `/fonts/atkinson-*.woff`, `font-display: swap`).
  No new font families — Atkinson is the one typeface. Big, confident headlines;
  calm body text.
- Logo: `public/buzzyfly-logo.svg`. Keep clear space around it.

## Rules
- Respect the CSS variables in the global styles; add new tokens there, not inline.
- Mobile first. Everything must work at 375px with no sideways scrolling.
- Tap targets at least 44px. Visible focus rings (3px `--accent` outline, already
  global). Enough contrast (WCAG AA).
- Buy button always easy to find: price, what you get, refund line, button.
- Subtle motion only, and respect `prefers-reduced-motion` (global reset in place).

## Type scale
- Body: 20px / line-height 1.7 desktop, 18px at ≤720px.
- Default heading scale (global, used where a page sets nothing of its own):
  h1 3.052em, h2 2.441em, h3 1.953em, h4 1.563em (1.25 modular ratio),
  line-height 1.2, `color: --black`.
- **Long-form content (`.prose`, blog + articles):** section headings are fluid
  and have clear space above so each reads as the start of a new section and
  sits a step below the page title:
  - `.prose h2` `clamp(1.7rem, 1.25rem + 2vw, 2.1rem)`, `margin-top: 2.2em`
  - `.prose h3` `clamp(1.35rem, 1.1rem + 1.1vw, 1.6rem)`, `margin-top: 2.2em`
  - `.prose h4` `clamp(1.15rem, 1rem + 0.6vw, 1.3rem)`, `margin-top: 2.2em`
  - first child of `.prose` has `margin-top: 0`.
  Rhythm rule: more space above a heading than below it, so the heading groups
  with the section it introduces. (Shipped 2026-11-02.)
- `/` and `/store` set their own hero/section heading sizes (scoped `clamp()` in
  those files) and are **not** affected by the global or `.prose` scale. Those
  pages belong to the Home & Store designer.

## Links
- Every link has a real hover state: `a:hover` darkens to `--accent-dark`
  (`#000d8a`). Header and footer links set their own hover and are unchanged;
  pill CTAs keep white text. (Fixed 2026-11-16 — the old `a:hover` repeated the
  resting color, so no link gave hover feedback.)
- **Inline links in article running text** (`.prose > p/ul/ol/blockquote a`) are
  underlined, so a link is never signalled by color alone (WCAG 1.4.1), and the
  underline thickens to 2px on hover/focus. Scoped to markdown block children,
  so buttons and cards that also sit inside `.prose` (the product callout, the
  related-reads list, the prev/next nav) keep their own styling. (Shipped 2026-11-16.)

## CTA / buttons (current, for reference)
- Primary CTA on `/` and `/store`: pill (`border-radius: 999px`), `--accent`
  background, white text, `font-weight: 800`, `min-height: 72px` (56px on small
  phones), generous padding. Keep this shape when adding new primary CTAs.
- There is no global `.btn` for public pages yet; each page/component styles its
  own CTA to the spec above. A shared button token set is a future item (see
  BACKLOG / below) — until then, match the pill spec by hand.

## Specs for the other designers
The Design Lead adds page and component specs here.
- **Backlog for the Design Lead (next runs):** extract the repeated primary-CTA
  pill into one shared `.btn-primary` token/class in global styles so `/`,
  `/store` and components stop duplicating it. (The recurring `--gray`-on-tinted
  contrast item is now resolved at the token level — see 2026-12-28 below.)

Reviews:
- 2027-01-02 (Mobile & Access): added `aria-label={brand}` to the brand/home
  link in the shared `Header.astro`. At ≤640px `.brand span` is `display:none`
  and the logo `img` is decorative (`alt=""`), so the home link had no
  accessible name on phones (WCAG 4.1.2 Name, Role, Value / 2.4.4 Link Purpose,
  Level A). The `aria-label` keeps it named at every width with no visual
  change. Affects every page using `Header.astro` (`/store`, `/blog`, posts,
  `/jobs`, audience pages, etc.); the startpage homepage and `/app` use their
  own header and were unaffected.
- 2026-12-28 (Design Lead): darkened the `--gray` text token from `96,115,159`
  to `89,106,148` so muted/secondary text clears WCAG AA on the tinted surfaces,
  not just on white. This resolves the recurring item that Mobile & Access had
  been patching one surface at a time (footer 11-28, post date 12-05). Verified
  color-only: `/`, `/store` and a blog post are pixel-identical in layout at
  375px and 1280px before/after, with the only pixel changes being muted text
  getting slightly darker; dark mode is overridden separately and unaffected.
  Global token change in `src/styles/global.css`.
- 2026-12-26 (Mobile & Access): strengthened the global keyboard focus ring.
  The global `:focus-visible` outline is the accent blue; on the accent-blue
  CTA pills (e.g. the top-chrome "Get the System · $price") the ring was the
  same blue as the button, so the focus indicator barely separated from it
  (WCAG 2.4.11 Focus Appearance). Added `box-shadow: 0 0 0 2px #fff` to the
  global focus rule — a white separator ring that shows the indicator clearly
  on blue backgrounds and is invisible on light ones (other elements unchanged;
  the hero `.btn-primary` keeps its own black-outline focus style). Global
  change in `src/styles/global.css`, flagging for the Design Lead. (The prior
  week's run prepared this fix but its PR never landed, so it shipped here.)
- 2026-12-12 (Mobile & Access): fixed a 320px reflow on `/`. The StartChrome
  top bar (logo + theme toggle + the nowrap "Get the System · $price" pill) was
  4px wider than a 320px viewport, forcing a horizontal page scroll on small
  phones (iPhone SE; WCAG 1.4.10 Reflow). Added a `@media (max-width: 360px)`
  rule in `StartChrome.astro` that tightens the chrome's own padding and flex
  gaps so the cluster fits; the pill, its price and its href are untouched.
  Touches the Home & Store startpage chrome, so flagging here.
- 2026-12-05 (Mobile & Access): blog-post date contrast. `BlogPost.astro`'s
  `.date` (publish / "last updated" date on every post) used `--gray` (#60739f),
  4.43:1 on the post's tinted background — just under WCAG AA 4.5 for normal
  text. Changed it to `--gray-dark` (now 13.7:1); the date stays secondary via
  its size and position. Touches the App &amp; Blog layout, so flagging here.
  (The `--gray`-on-tinted-background pattern keeps turning up — footer last week,
  post date this week — so the Design Lead backlog item to review `--gray`
  usage still stands.)
- 2026-11-28 (Mobile & Access): fixed footer text contrast. `Footer.astro`'s
  base `color` was `--gray` (#60739f), inherited by the refund/guarantee line
  (4.44:1) and the copyright line — below WCAG AA (4.5) for normal text on the
  footer's tinted background. Changed the footer base color to `--gray-dark`
  (the token the footer links already use), so all footer text now passes AA;
  the `.sep` dividers keep their decorative `opacity: 0.5` look. Shared
  component, so flagging here for the Design Lead. (Backlog note about `--gray`
  contrast on tinted backgrounds still stands for other surfaces.)
- 2026-11-02 (Design Lead): reconciled DESIGN.md to the real shipped tokens
  (Atkinson font, `#2337ff` accent) and added the `.prose` type-rhythm spec with
  the shipped change.
- 2026-11-16 (Design Lead): fixed the site-wide `a:hover` no-op and gave inline
  article links an underline affordance (see "Links"). Shared `.btn-primary`
  token still open for a future run.
