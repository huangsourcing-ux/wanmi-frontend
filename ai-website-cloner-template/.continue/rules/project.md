<!-- AUTO-GENERATED from AGENTS.md — do not edit directly.
     Run `bash scripts/sync-agent-rules.sh` to regenerate. -->

---
description: Project conventions for AI Website Clone Template
alwaysApply: true
---
<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Website Reverse-Engineer Template

## What This Is
A reusable template for reverse-engineering any website into a clean, modern Next.js codebase using AI coding agents. The Next.js + shadcn/ui + Tailwind v4 base is pre-scaffolded — just run `/clone-website <url1> [<url2> ...]`.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **UI:** shadcn/ui (Radix primitives, Tailwind CSS v4, `cn()` utility)
- **Icons:** Lucide React (default — will be replaced/supplemented by extracted SVGs)
- **Styling:** Tailwind CSS v4 with oklch design tokens
- **Deployment:** Vercel

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utility classes, no inline styles
- 2-space indentation
- Responsive: mobile-first

## Design Principles
- **Pixel-perfect emulation** — match the target's spacing, colors, typography exactly
- **No personal aesthetic changes during emulation phase** — match 1:1 first, customize later
- **Real content** — use actual text and assets from the target site, not placeholders
- **Beauty-first** — every pixel matters

## Project Structure
```
src/
  app/              # Next.js routes
  components/       # React components
    ui/             # shadcn/ui primitives
    icons.tsx       # Extracted SVG icons as React components
  lib/
    utils.ts        # cn() utility (shadcn)
  types/            # TypeScript interfaces
  hooks/            # Custom React hooks
public/
  images/           # Downloaded images from target site
  videos/           # Downloaded videos from target site
  seo/              # Favicons, OG images, webmanifest
docs/
  research/         # Inspection output (design tokens, components, layout)
  design-references/ # Screenshots and visual references
scripts/            # Asset download scripts
```

## MOST IMPORTANT NOTES
- When launching Claude Code agent teams, ALWAYS have each teammate work in their own worktree branch and merge everyone's work at the end, resolving any merge conflicts smartly since you are basically serving the orchestrator role and have full context to our goals, work given, work achieved, and desired outcomes.
- After editing `AGENTS.md`, run `bash scripts/sync-agent-rules.sh` to regenerate platform-specific instruction files.
- After editing `.claude/skills/clone-website/SKILL.md`, run `node scripts/sync-skills.mjs` to regenerate the skill for all platforms.

## Active clone target: www.dynadot.com

The homepage (`/`) is already cloned and verified. Before touching any further
Dynadot page, read the cloning guide below — it holds the namespace convention,
the components already built for reuse, and the measurement traps that produced
wrong results on this site (synthetic hover events, the `cssRules` recursion bug,
Tailwind v4 scale differences, the custom 1450px breakpoint).

# Website Inspection Guide

## How to Reverse-Engineer Any Website

This guide outlines what to capture when inspecting a target website via Chrome MCP or browser DevTools.

## Phase 1: Visual Audit

### Screenshots to Capture
- [ ] Every distinct page — desktop, tablet, mobile
- [ ] Dark mode variants (if applicable)
- [ ] Light mode variants (if applicable)
- [ ] Key interaction states (hover, active, open menus, modals)
- [ ] Loading/skeleton states
- [ ] Empty states
- [ ] Error states

### Design Tokens to Extract
- [ ] **Colors** — background, text (primary/secondary/muted), accent, border, hover, error, success, warning
- [ ] **Typography** — font family, sizes (h1-h6, body, caption, label), weights, line heights, letter spacing
- [ ] **Spacing** — padding/margin patterns (look for a scale: 4px, 8px, 12px, 16px, 24px, 32px, etc.)
- [ ] **Border radius** — buttons, cards, avatars, inputs
- [ ] **Shadows/elevation** — card shadows, dropdown shadows, modal overlay
- [ ] **Breakpoints** — when does the layout shift? (inspect with DevTools responsive mode)
- [ ] **Icons** — which icon library? custom SVGs? sizes?
- [ ] **Avatars** — sizes, shapes, fallback behavior
- [ ] **Buttons** — all variants (primary, secondary, ghost, icon-only, danger)
- [ ] **Inputs** — text fields, textareas, selects, checkboxes, toggles

## Phase 2: Component Inventory

For each distinct UI component, document:
1. **Name** — what would you call this component?
2. **Structure** — what HTML elements / child components does it contain?
3. **Variants** — does it have different sizes, colors, or states?
4. **States** — default, hover, active, disabled, loading, error, empty
5. **Responsive behavior** — how does it change at different breakpoints?
6. **Interactions** — click, hover, focus, keyboard navigation
7. **Animations** — transitions, entrance/exit animations, micro-interactions

### Common Components to Look For
- Navigation (top bar, sidebar, bottom bar)
- Cards / list items
- Buttons and links
- Forms and inputs
- Modals and dialogs
- Dropdowns and menus
- Tabs and segmented controls
- Avatars and user badges
- Loading skeletons
- Toast notifications
- Tooltips and popovers

## Phase 3: Layout Architecture

- [ ] **Grid system** — CSS Grid? Flexbox? Fixed widths?
- [ ] **Column layout** — how many columns at each breakpoint?
- [ ] **Max-width** — main content area max-width
- [ ] **Sticky elements** — header, sidebar, floating buttons
- [ ] **Z-index layers** — navigation, modals, tooltips, overlays
- [ ] **Scroll behavior** — infinite scroll, pagination, virtual scrolling

## Phase 4: Technical Stack Analysis

- [ ] **Framework** — React? Vue? Angular? Check `__NEXT_DATA__`, `__NUXT__`, `ng-version`
- [ ] **CSS approach** — Tailwind (utility classes), CSS Modules, Styled Components, Emotion, vanilla CSS
- [ ] **State management** — Redux (check DevTools), React Query, Zustand, Pinia
- [ ] **API patterns** — REST, GraphQL (check network tab for `/graphql` requests)
- [ ] **Font loading** — Google Fonts, self-hosted, system fonts
- [ ] **Image strategy** — CDN, lazy loading, srcset, WebP/AVIF
- [ ] **Animation library** — Framer Motion, GSAP, CSS transitions only

## Phase 5: Documentation Output

After inspection, create these files in `docs/research/`:
1. `DESIGN_TOKENS.md` — All extracted colors, typography, spacing
2. `COMPONENT_INVENTORY.md` — Every component with structure notes
3. `LAYOUT_ARCHITECTURE.md` — Page layouts, grid system, responsive behavior
4. `INTERACTION_PATTERNS.md` — Animations, transitions, hover states
5. `TECH_STACK_ANALYSIS.md` — What the site uses and our chosen equivalents


# Dynadot Cloning Guide

Read this before cloning any further page of `www.dynadot.com`. It records the
conventions already established by the homepage clone and — more importantly —
the measurement traps that cost real rework. Every trap below produced a wrong
result that survived several rounds before being caught.

The homepage (`/`) is complete. Its artifacts live in
`docs/research/www-dynadot-com-7f8c2392/root-8a5edab2/`:
`PAGE_TOPOLOGY.md`, `DESIGN_TOKENS.md`, `BEHAVIORS.md`, `ARTIFACT_MANIFEST.md`,
and `components/` (`Hero.spec.md`, `SECTIONS.spec.md`).

---

## 1. Namespacing — do not break it

Every target gets a `<site-key>` and `<page-key>` (see the `clone-website`
skill). The homepage resolved to:

| | |
|---|---|
| site-key | `www-dynadot-com-7f8c2392` |
| page-key | `root-8a5edab2` |
| components | `src/components/sites/<site-key>/<page-key>/` |
| shared (same site) | `src/components/sites/<site-key>/shared/` |
| assets | `public/sites/<site-key>/<page-key>/` |
| research | `docs/research/<site-key>/<page-key>/` |

A new page gets its **own** `<page-key>` and its own asset/component/research
roots. Never write into `root-8a5edab2/`. Compute the key rather than inventing
one:

```bash
node -e "const c=require('crypto');const sh=s=>c.createHash('sha256').update(s).digest('hex').slice(0,8);console.log('page-key: '+sh('/YOUR/PATH'))"
```

Preserve the source pathname as the App Router route. `/` is already taken by
the homepage — do not replace `src/app/page.tsx`.

---

## 2. Already built and reusable — check before writing anything

These live under `src/components/sites/www-dynadot-com-7f8c2392/shared/` and are
measured against the real site. Reuse them; do not re-derive.

| Module | What it gives you |
|---|---|
| `icons.tsx` | `LogoIcon` (146×34 slot), chevrons, `AngleRightIcon`, `CirclePlusIcon`, `AlarmClockIcon`, cart/user, socials |
| `PillButton.tsx` | The site's **two** CTA treatments — see §4 |
| `OverlayScrim.tsx` | `OverlayProvider` + `useOverlay()` — the shared page dimming scrim |

Page-level pieces that are almost certainly identical on other pages and should
be lifted from `root-8a5edab2/` rather than rebuilt: `SiteHeader.tsx`,
`MegaMenuPanel.tsx`, `SiteFooter.tsx`, `ChatbotBubble.tsx`, and the
`MEGA_PANELS` / `FOOTER_COLUMNS` / `FOOTER_LEGAL` data in `site-data.ts`.

Global foundations in `src/app/globals.css` are already correct and shared:
fonts (`Switzer` variable, `Swansea` 700), the `--color-dyna-*` palette,
`.dyna-gradient-border`, `.dyna-search-card`, `.dyna-eyebrow-border`,
`.dyna-cta-gradient`, `.dyna-join-btn`, `.dyna-marquee*`, `.dyna-hero-breathe`.
Add to this file; do not fork it.

---

## 3. Measurement workflow that actually works

**Geometry and computed styles → `javascript_tool`.** This is the authoritative
source. `getComputedStyle` + `getBoundingClientRect` on the live page.

**Hover/focus states → read the CSS, not synthetic events.** See §5.1.

**Screenshots → only for spotting structural surprises**, and the tab must be
fronted (§5.2). Never derive numbers from a screenshot.

Sequence per section:

1. `window.scrollTo` to the section, enumerate `.home-redesign-container > *`
   (or the page's equivalent container) for tops/heights.
2. For each section: dump the inner container's `padding` / `gap` / `max-width`,
   then walk its children for widths, heights, and per-element computed styles.
3. Click/hover every interactive-looking element and **diff** the snapshots.
4. Write the spec file, then build, then re-measure the clone and diff against
   the source numbers. Do not declare a section done without that diff.

---

## 4. Site-wide facts worth not re-deriving

**Two CTA treatments only.** Card-level CTAs are *plain text links*, not pills:

| | Section CTA (`.transform-bg-btn`) | Card CTA |
|---|---|---|
| background | `linear-gradient(90deg,#031242 50%,#1B48D9 100%)`, `background-size: 200% 100%` | none |
| hover | `background-position: 100% 0` | colour `#0096F7 → #006EF5`, `gap: 8px → 2px` |
| padding | `10px 30px` | `0` |
| label | 18px → **24px at lg**, weight 500 | 16px/500 |
| radius | `60px` | n/a |

**Header.** `position: absolute`, **not sticky** — it scrolls away. The
announcement bar (39.28px) is in normal flow; only the 72px navbar overlays.
Right-side controls are all 34px tall, `border: 1px solid #EBF3FF`, radius 100px.

**Custom 1450px breakpoint** on the nav link row: `<1450` → 15px text / 35px gap;
`≥1450` → 18px / 50px, and the logo *slot* widens 176 → 236.9 (the mark stays
146×34), pushing the row from x=241 to x=302. Calibrating only at 1440 lands you
on the wrong side of it.

**Shared scrim.** One `fixed inset-0 z-40 bg-[#000E3F]/50 backdrop-blur-[4px]`
element serves both the nav mega-menu and the hero search focus. It is wired
through `OverlayProvider`. When the search focuses, three things happen together:
the hero **drops its `z-10` to `z-auto`** (dissolving its stacking context so the
card can rise), the card takes `z-50 scale-105`, and the scrim fades in. Omit the
first and the card blurs along with the page.

---

## 5. Traps — each of these produced a wrong answer that survived review

### 5.1 Synthetic pointer events do not trigger CSS `:hover`

Dispatching `mouseover`/`mouseenter` only drives **Vue-state** effects (the
mega-menu, the tools accordion). Every CSS-driven hover reports "no change",
which reads as "this element has no interaction". A whole sweep was invalidated
this way. Read the stylesheet instead, or use a real pointer.

### 5.2 The `cssRules` recursion bug

```js
if (r.selectorText && r.selectorText.includes(':hover')) hits.push(r.cssText);
if (r.cssRules && r.cssRules.length) walk(r.cssRules);   // NOT `if (r.cssRules)`
```

Chrome implements CSS nesting, so **every** `CSSStyleRule` exposes a `cssRules`
property — usually empty, but an empty list is truthy. A bare `if (r.cssRules)`
routes every style rule into the recursion branch and never tests its text. That
bug reported **0** hover rules across 5486; the fixed walk finds **173**, of
which 28 match homepage elements.

### 5.3 The browser pane

- **Screenshots require the tab to be fronted** (`tabs_select`). A backgrounded
  tab returns a blank or shrunken image. Several "the pane is broken" conclusions
  were just this.
- The pane frequently renders the page at a fraction of the viewport in
  screenshots even when `innerWidth` reports 1440. **Never** compute hover/click
  coordinates from the assumed viewport→screenshot scale; take a screenshot and
  read the actual rendered position.
- CSS transitions do not advance while the pane is throttled. To verify an end
  state, inject `*{transition:none !important}` and read the value, or use
  `getAnimations()` to confirm a transition is merely `running`.

### 5.4 Confirm the page is fresh before concluding "not applied"

Twice a change looked broken when the page was simply serving an older bundle.
Before debugging, assert on a **second class from the same edit**. If that class
is absent, the page is stale — reload; the feature is not the problem.

Related: a computed value can coincide across old and new code. `duration-300`
and a hand-written `0.3s cubic-bezier(0.4,0,0.2,1)` compute identically, which
masked a stale page for several rounds.

### 5.5 Tailwind v4 named scales differ from v3 — measure, don't recall

| Utility | v4 value | Source wanted |
|---|---|---|
| `rounded-2xl` | 18px | 16px → `rounded-[16px]` |
| `backdrop-blur-sm` | 8px | 4px → `backdrop-blur-[4px]` |

Also: **`bg-[position:100%_0]` is not emitted by v4.** Arbitrary
`background-position` silently produces no rule. Multi-layer gradients and
`background-position` transitions belong in a real class in `globals.css`
(`.dyna-cta-gradient`, `.dyna-join-btn` are the precedents).

### 5.6 Read from the right DOM layer

Wrappers and nested inactive copies report misleading values.

- Nav button borders: the wrapper `div` and the `.dyna-tooltip__trigger` anchor
  both report `0px none`, and a nested inactive control reports a grey
  `rgb(117,129,159)`. The real value lives on `.navbar-border`: `1px solid #EBF3FF`.
- `.navbar-left` has `gap: 50px` but only one child; the gap that matters is
  `.navbar-left-dropdown`'s `35px`.
- A locale pill reported an inherited `16px` while its text was actually `14px` —
  caught only by reverse-computing from the measured pill width.
- The hero glow plate is a child of the **search box**, not the section. Its
  containing block is what puts the bloom behind the input.
- `.mega-menu-dropdown-type` exists once per nav item; all but the active one are
  zero-width. Filter on `getBoundingClientRect().width > 0` or you will read a
  stale panel.

### 5.7 Measure the parent, not just the element

The nav logo is 146×34 in both breakpoints, but its **slot** grows 176 → 236.9,
which is what shifts the whole link row. If a child's numbers match and the
layout is still off, go up a level.

### 5.8 Never infer structure from a static screenshot

Three sections were built wrong from static reads:

- **BuildOnDomains** looked like a bento grid; it is a hover accordion (active
  card `w-450`, others `w-225`, `transition: width .5s`). Expanded and collapsed
  states also **invert** the internal order.
- **HotAuctions** looked like a marquee; it is a Swiper carousel with nav
  buttons, a section CTA, and two rotated decorative tiles.
- **Aftermarket** looked like a 3-column grid; it is three full-width stacked
  cards, the first carrying a 73px ticker strip on its bottom edge.

Every card that can expand hides content in its collapsed state. On the tools
accordion, three of four cards' body copy and CTA were only reachable by hovering
each one. **Hover/click every element before writing the spec.**

### 5.9 Section padding breakpoints

The site's section containers use `lg:p-[120px]` with `gap: 60px` and
`max-width: 1440px`. Using `2xl:` (1536px) means the padding never applies at
1440 and every section comes up short. This single mistake accounted for most of
the initial height drift.

---

## 6. Content and legal decisions already made — keep them consistent

| Item | Decision |
|---|---|
| Dynadot wordmark | **Not** reproduced as vector. `LogoIcon` renders the downloaded `favicon.svg` mark plus a wordmark in the site's display face, filling the same 146×34 slot. |
| Third-party marks (ICANN, NamePros, Domaining) | **Not** reproduced. Layout slots reserved at measured sizes (46×37, 80×21, 80×21). |
| FAQ answer prose | Written for this clone at comparable length, **not** copied from the source. Question strings are verbatim (short functional labels). |
| Auction listings | Live server data — snapshotted into `site-data.ts` as static mock. |

Apply the same rule on new pages: exact assets get downloaded; trademark vectors
and long-form editorial prose do not get transcribed.

This clone is a local design/code reference. It must not be deployed publicly in
a way that impersonates Dynadot.

---

## 7. Definition of done for a new page

- [ ] `<page-key>` computed; all four roots created; no writes into another page's namespace
- [ ] Assets downloaded via a page-specific `scripts/download-assets-<site-key>-<page-key>.mjs`
- [ ] Every interactive element hovered **and** clicked; `:hover` rules read out of the CSS with the §5.2 walk
- [ ] Spec file written with exact `getComputedStyle` values before any component is built
- [ ] Section heights re-measured on the clone and diffed against the source at 1440 **and** ≥1450
- [ ] Mobile (390) checked for horizontal overflow
- [ ] `npm run check` green
- [ ] Existing routes untouched
