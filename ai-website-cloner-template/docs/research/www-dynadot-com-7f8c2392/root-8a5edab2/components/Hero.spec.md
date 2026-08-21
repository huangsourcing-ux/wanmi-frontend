# Hero Specification

## Overview
- **Target file:** `src/components/sites/www-dynadot-com-7f8c2392/root-8a5edab2/Hero.tsx`
- **Interaction model:** click-driven (tab switch). Scroll and hover change nothing.
- **Section box:** 1432×672 at 1440 viewport, top 39 (below the in-flow announcement bar)

## DOM Structure
```
section.hero  (gradient surface, overflow-hidden, radius 0 0 30px 30px, pt 96px)
└─ div (z-10, flex column, centred, text-white, pb 140px)
   ├─ div.eyebrow-pill    (gradient fill + gradient-clipped label)
   ├─ h1                  ("Empower Your" + gradient-clipped <span>Domains</span>)
   └─ div.hero-search-box (relative, min-h 183px)
      ├─ div.hero-bg      (glow plate — child of the search box, not the section)
      ├─ div.search-tabs  (4-col grid + absolutely positioned sliding pill)
      └─ div > input + submit button
```

## Computed Styles (exact, from getComputedStyle)

### Section
- background-image: `linear-gradient(225deg, #000f3e 48.66%, #082ea8 100%)`
- padding: `96px 0 0`
- border-radius: `0 0 30px 30px` (mobile `20px`)
- overflow: `hidden`; position: `relative`; z-index: `10`
- height: `672.391px`

### Vertical rhythm (offsets relative to the section top)
| Element | Top | Height |
|---|---|---|
| eyebrow pill | 156 | 39 |
| h1 | 235 | 66 |
| search box | 349 | 183 |
| section bottom | 672 | — |

Derived gaps: content top 60 · pill→h1 40 · h1→box 48 · box→bottom 140.

### h1
- font-family: `Swansea`; font-size: `60px`; weight `700`
- line-height: `66px`; letter-spacing: `-0.72px`; color `#FFFFFF`
- gradient span: `linear-gradient(90deg,#63C2FF 0%,#F098FF 50%,#FFF75F 100%)` + `bg-clip-text`, `capitalize`

### Eyebrow pill (`.gradient-border`) — 404.5×39
- background: `linear-gradient(to right, rgba(14,165,233,.2), rgba(232,121,249,.2), rgba(250,204,21,.2))`
- border-radius: `90px`; padding `6px 30px`
- label: same 3-stop gradient, `bg-clip-text`, **18px/500, line-height 27px**
  (not 16px — measured label width is 345px, and 27 + 12px padding is what
  yields the 39px pill height)
- `::after` hairline border, `padding: 1px`, radius `90px`,
  `linear-gradient(90deg, rgba(214,206,255,.5), rgba(214,206,255,.1))`,
  masked with `mask-composite: exclude`

### Search card (`.box-gradient-border.hero-search-box`) — 840×183
This is a **visible glass card**, not a bare layout wrapper — it is the panel
that frames the tabs and the input.
- background-color: `rgba(130, 195, 255, 0.2)`
- border-radius: `20px`; padding: `18px 20px`; `gap: 16px`; flex column, centred
- box-shadow: `inset 0 -4px 10px 0 rgba(255,255,255,0.5)`
- declared border is transparent (`0.5px solid rgba(175,213,235,0)`); the
  visible edge is the `::after` hairline:
  - `padding: 0.5px`, radius `20px`, `mask-composite: exclude`
  - three stacked gradients:
    `linear-gradient(90deg, rgba(175,213,235,0), rgba(175,213,235,.5), rgba(175,213,235,.5), rgba(175,213,235,0))`,
    `linear-gradient(135deg, rgba(175,213,235,0), rgba(175,213,235,.5), rgba(175,213,235,0), rgba(175,213,235,.3))`,
    `linear-gradient(315deg, rgba(175,213,235,0), rgba(175,213,235,.5), rgba(175,213,235,0), rgba(175,213,235,.3))`

### Glow plate (`.hero-bg.hero-breathe`)
**Critical:** this is a child of the search box, not of the section. Its containing block starts at section-relative y≈349, which is why it reads as a bloom behind the input rather than behind the headline.
- position `absolute`; `left: 50%`; `top: 78px` (md+), `76px` base
- transform: `translate(-50%, -50%)` — must be preserved inside the keyframes
- width `760px` → `md:1181px` → `lg:1476px`; height `644px`
- background: `url(hero-bg.webp)`, `background-size: cover`, `position: 50% 50%`
- animation: `4s ease-in-out infinite`

### Search tabs — 526.5×50.4
- container: `display: grid` 4 cols, `border-radius: 9.6px`, `padding: 3.2px`
- **no fill** — the edge is `outline: 1px solid rgba(255,255,255,.3)` at
  `outline-offset: -1px`
- widths: `max-w-[315px]` base → `md:w-auto md:max-w-[520px]` → `lg:max-w-[600px]`;
  it sizes to content at `md+` and is left-aligned against the card padding
- cell: `130×44` (4 × 130 + 6.4 padding = 526.4), `cursor: pointer`
- label: 18px/500, `line-height: 18px`, `#FFFFFF` in **both** states
- sliding pill: `position: absolute; inset-block: 4px`, `border-radius: 10px`,
  `background: #031242`, `box-shadow: 0 0 10px 0 #FFF` (opaque white, not 25%)

### Search input
- height `80px` (mobile 64), `border-radius: 50px`, background `#141764`
- font-size `24px`, line-height `28.8px`, padding `8px 36px`, color `#FFFFFF`
- box-shadow: `inset 0 -4px 15px 0 rgba(22,138,255,.3), inset 0 4px 15px 0 rgba(22,138,255,.3)`
- placeholder: `Find your next domain`
- submit button: `64×64`, absolute `right: 8px`, `top: 50%`, `translateY(-50%)`

## States & Behaviors

### Tab switch
- **Trigger:** click on a tab cell
- **State A → B:** the pill's `transform: translateX()` moves by one cell width; labels do not change colour
- **Transition:** 300ms ease-out on `transform`
- **Implementation:** React `useState` index + `translateX(index * 100%)`

### Glow breathing
- **Trigger:** none (time-driven, autoplay)
- **A → B:** `scale(1)`/opacity .88 → `scale(1.045)`/opacity 1 and back
- **Transition:** `4s ease-in-out infinite`; disabled under `prefers-reduced-motion`

### Hover
- Submit button: background `transparent → rgba(255,255,255,.1)`, icon `scale(1.1)`

## Assets
- `public/sites/www-dynadot-com-7f8c2392/root-8a5edab2/images/hero-bg.webp` (1476×644)
- Icons: `SearchIcon` from the site-shared icon module

## Text Content (verbatim)
- Eyebrow: `Your Super-Powered Domain Marketplace`
- Headline: `Empower Your Domains` (last word gradient-filled)
- Tabs: `Register` · `Transfer` · `AI Search` · `Bulk Search`
- Placeholder: `Find your next domain`

## Responsive Behavior
- **Desktop (1440):** h1 60px; tab group up to 600px; input 80px tall; radius 30px
- **Tablet (768):** glow narrows to 1181px; tab labels drop to `text-base`
- **Mobile (390):** h1 40px; tab group clamps to `max-w-[315px]`; input 64px; radius 20px
- **Breakpoint:** `md` (768px) drives the type, radius, and glow-width changes

## Verification (clone vs source, 1440px)

| Element | Clone | Source |
|---|---|---|
| Section height | 672 | 672 |
| Eyebrow pill | 405×39 @195 | 404.5×39 @195 |
| h1 top | 274 | 274 |
| Search card | 840×183 @388 | 840×183 @388 |
| Tab group | 527×50 | 526.5×50.4 |
| Input | 800×80 @473 | 799×80 @473 |
