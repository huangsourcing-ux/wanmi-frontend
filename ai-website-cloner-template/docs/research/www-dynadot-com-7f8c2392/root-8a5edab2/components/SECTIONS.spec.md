# Section Specifications (all sections except Hero)

Hero has its own file: `Hero.spec.md`. Every value below is from `getComputedStyle()`
or `getBoundingClientRect()` on the live page at a 1440px viewport.

Shared container idiom across sections: `max-width: 1440px`, `padding: 120px`,
`gap: 60px` at `lg` and up. **The `lg` breakpoint (1024px) is what applies at
1440 — using `2xl` here silently drops the 120px padding and shortens every
section**, which was the largest single source of drift in this clone.

---

## SiteHeader

- **Target file:** `SiteHeader.tsx` · **Interaction model:** static + hover dropdowns
- Announcement bar sits in **normal flow** (page content starts at y=39); only the
  72px navbar is absolutely positioned and overlays the hero.
- Bar: height `39.28px`, background `#3255C3`, padding `0 30px`, text 16px/`21.28px` white, centred, dismiss ✕ at right.
- Navbar: height `72px`, background `rgba(49,68,127,0.2)`, padding `0 45px`, `justify-content: space-between`, `gap: 20px`, `z-index: 1999`, `transition: background-color .3s, color .3s`.
- Logo slot `174.5px` wide; the mark itself is exactly **146×34** at `left: 45`.

### Link row (`.navbar-left > .navbar-left-dropdown`)
- Starts at `left: 239`, total width `563.2`, **`gap: 35px`** between items.
- Each item = link text + **`10px`** + a **13.1×15** chevron (`<i>` glyph at
  `font-size: 15px`), so an item is text + 23.2px.
- Link text: 15px/500, line-height `20px`, `#EBF3FF`.
- Measured text widths: Domains 60.9 · Aftermarket 82 · Tools 36.7 ·
  Resources 73.5 · Support 54.3 → item starts land at
  **239 / 359 / 499 / 594 / 725**. Use these to verify the row.

### Mega-menu panels (`.mega-menu-dropdown`)

Hover-triggered, one panel per nav item. Not pre-rendered — the source mounts
each panel on hover, so the contents only appear in the DOM once the item is
hovered. Note there are five `.mega-menu-dropdown-type` nodes; only the active
one has non-zero width, so read the visible one rather than the first match.

- Panel: `position: absolute`, `top: 111` (banner 39 + navbar 72), full width,
  `background: #031242`, `padding: 45px 0 0`, `z-index: 9999`, height `327`.
- Inner row: `padding: 0 85px`, flex.
- Column: `padding: 0 30px`, `gap: 10px`; width **345px**, or **290px** on the
  six-column panels (Aftermarket, Resources).
- **Column dividers:** the lead column has no border; **every column after it
  carries `border-left: 1px solid rgba(255,255,255,0.2)`**. These vertical
  hairlines are what separate the groups — without them the panel reads as one
  undifferentiated block.
- Lead column heading: **24px/500** white, opacity 1.
- Other column headings: **18px/500** white at **opacity 0.4**.
- Links: **16px/400** white.
- Page scrim: `pointer-events-none fixed inset-0 z-40 bg-[#000E3F]/50
  backdrop-blur-sm`, `opacity 0 → 1`. It stays `pointer-events-none` so leaving
  the nav still fires `mouseleave` and closes the panel.

| Nav item | Columns | Column headings |
|---|---|---|
| Domains | 5 @345 | Search · Transfer · TLDs · Domain Tools |
| Aftermarket | 6 @290 | Explore · Expired Domains · User Listings · Backorder Tools · Brokerage Services |
| Tools | 3 @345 | Tools · Platform Partners (lead column carries the tiny.BIO promo) |
| Resources | 6 @290 | Resources · Payment Methods · Learning · Affiliate · Reseller Program |
| Support | 3 @345 | Help Center · Support Tools |

Implemented in `MegaMenuPanel.tsx`, driven by `openMenu` state in
`SiteHeader.tsx` (`onMouseEnter` per item, `onMouseLeave` on the whole nav).

### Right cluster (`.nav-right`) — 272.5 wide, starts at `left: 1114`
- `gap: 10px`; **every control is `34px` tall** with `padding: 0 10px`,
  `border-radius: 100px`, transparent fill, and
  **`border: 1px solid rgb(235,243,255)`** — the same near-white `#EBF3FF` as
  the nav text, not a muted grey. Read this off the `.navbar-border` element
  itself: the wrapper `div` and the `.dyna-tooltip__trigger` anchor that sit
  around it both report `0px none`, and a nested inactive control reports a
  grey `rgb(117,129,159)`, so it is easy to sample the wrong node.
- The cart control has **no internal divider** — it is just the cart glyph, a
  `6px` gap, and the chevron inside one pill.
- Locale `EN - USD ($)`: 116.4×34, text **14px** (the wrapper reports the
  inherited 16px — sizing the text at 16px makes the pill ~11px too wide).
- `Login`: 74.2×34, 14px, `gap: 5px`, user glyph.
- Cart: fixed **62×34**, `gap: 6px`, cart glyph + chevron.
- **Not sticky.** Verified at scrollY 600: navbar viewport top −561, background unchanged.
- Mobile: link row hidden below `lg`, hamburger reveals a `#031242/95` drawer.

## StatsBar
- **Target file:** `StatsBar.tsx` · **Interaction model:** static
- Section: `margin-top: -20px; padding-top: 20px` (tucks under the hero radius), background `#EBF3FF`, height `130px`.
- Row: `padding: 40px 0`, `gap: 60px`, centred; `grid-cols-2` base → `sm:grid-cols-4` → flex row at `lg`.
- Value: 20px/600, line-height `30px`, `#0F172A`. Label: 16px/500, line-height `24px`. Item gap `4px`, stacked below `md`.
- Trustpilot block: `order-first col-span-2 sm:col-span-4 lg:order-none`, uses `trustpilot-stars.svg`.

## HotAuctions
- **Target file:** `HotAuctions.tsx`
- **INTERACTION MODEL: click-driven carousel (Swiper), not a marquee.** The
  nav buttons carry `swiper-button-disabled`, which is the tell.
- Section height `469px`; background `#EBF3FF` + `radial-gradient(67.24% 100% at 50% 100%, #ACE8FF 0%, rgba(172,232,255,0) 100%)`.
- Section has **three** children: two decorative tiles plus the content column
  `flex w-full max-w-[1440px] flex-col items-center gap-2.5 px-0 pb-14 pt-10`.

### Vertical rhythm (offsets from the section top)
`pt 40` · h2 `64` · gap `30` · card track `200` · gap `30` · CTA `49` · `pb 56` = **469**.
The flex `gap-2.5` supplies 10 of each 30px gap; both blocks add 20 more.

### Card — 170×200
- `border-radius: 20px`, `padding: 20px`, `background: #FFFFFF`, pitch 180 (10px gap)
- time badge: 12px/500 with a 10px alarm-clock glyph, `gap: 3.2px`
- domain: 16px/600, `line-clamp-2 break-all`, `#031242`
- price: 16px/600 · bids: 12px/400 `#031242` at 50% opacity
- `Bid Now` button: `130×30`, `border-radius: 40px`
- **Two colour variants** keyed off a class on the card:
  | variant | badge | price |
  |---|---|---|
  | `.not-ending-soon` | `#0262C7` | `#0262C7` |
  | `.ending-soon` | `#0072BC` | `#AE1DF9` |

### Nav + CTA + decoration
- Prev/next: `50×50`, `border-radius: 999px`, `background: rgba(255,255,255,.5)`, centred on the track at `left/right: 120px`.
- Section CTA `Visit Our Domain Auction`: `351×49`, radius `60px`.
- Two decorative tiles, `pointer-events-none absolute`, `199×199`, `rounded-2xl`,
  bottom corners, rotated `-25deg` (left, white) and `25deg` (right, `#2DADFF`),
  each holding an inline SVG glyph.
- **Data is server-generated** — snapshotted into `site-data.ts`.

## Spotlight
- **Target file:** `Spotlight.tsx` · **Interaction model:** static, layered art
- Section: `padding: 80px 0 125px`, `gap: 20px`, height `327px`.
- Background: `linear-gradient(180deg, rgba(235,243,255,0) 0%, #EBF3FF 21.51%, rgba(223,248,255,.89) 49.05%, rgba(80,214,255,.4) 101.66%)`.
- h2 spans the **full container width on one line** (height 53) — do not clamp its max-width or it wraps and the section grows.
- `Premium Domain` inside the h2 is gradient-filled:
  `linear-gradient(90deg,#00D5D5 20.19%,#008B90 55.29%,#003B45 100%)` + `bg-clip-text`.
  The surrounding words stay `#031242`.

### Layout order — heading, button, then the card strip
| Element | Top (from section) | Size |
|---|---|---|
| h2 | 80 | full width × 53 |
| CTA `Visit Our Premium Marketplace` | 153 | 420 × 49 |
| `spotlight-bg.webp` card strip | 212 | **804 × 115** |

**`spotlight-bg.webp` is an in-flow element at 804×115, not a full-bleed
background plate.** The intrinsic file is 1608×230 (2x); rendering it as an
absolutely-positioned backdrop puts the CTA on top of the tilted domain cards.
Its bottom edge *is* the section bottom (212 + 115 = 327), so it sits 10px under
the button and cancels the 125px bottom padding.

- `spotlight-left.webp` (358×326) and `spotlight-right.webp` (394×326) are
  bottom-anchored and bleed past the container edges (`left: -12`, `right: -12`).
- `spotlight-bg-tablet.webp` swaps in below `lg`.

## BuyAndRegister
- **Target file:** `BuyAndRegister.tsx` · **Interaction model:** static
- Section height `1176px`; inner container padding `120px`, gap `60px`, max-width `1440px`.
- h2 at offset `136`, height `53`, 48px/700 Swansea, `#031242`.
- **Two side-by-side cards, not alternating rows.** `.buy-domain-card`: `581×714`, padding `60px 0 50px`, image (`878×557` source, rendered `581×374`) stacked above title → body → outline CTA.
- Cards: `domain-entry-buy.webp` / `domain-entry-transfer.webp`.
- Section CTA below the grid: `Discover Your Next Domain`.

## Aftermarket
- **Target file:** `Aftermarket.tsx` · **Interaction model:** static + time-driven ticker
- Section height `1369px`; background `linear-gradient(180deg,#0F172A,#1D4ED8,#EEF2FF)`.
- Inner container padding `120px`, gap `60px`; three children: heading block `102px` → card stack `859px` → CTA `49px`.
- Heading block is **left-aligned** (`items-start`), gap `20px`.
- Card stack: three **full-width** cards (1192px), gap `20px` at `lg` (`15px` at `md`, `40px` base), heights `290 / 218 / 311`.
- The first card carries a `73px` auction ticker strip pinned to its bottom edge, clipped by `rounded-bl-[20px] rounded-br-[20px]`; the track measures 10844px wide (duplicated for the loop).
- Ticker chip: `240×34`, `rounded-[50px]`, `padding: 0 10px`, `gap: 8px`, with a 20px gold gradient dot (`linear-gradient(232.48deg,#f9d571 12.57%,#f9dcc1 46%,#f9d571 100%)`) and a 24px price badge.
- Icons: `expired-domain-left-icon.png`, `domain-backorders-left-icon.png`, `user-listings-left-icon.png` (all 38–40px).

## BuildOnDomains
- **Target file:** `BuildOnDomains.tsx`
- **INTERACTION MODEL: hover-driven horizontal accordion** (xl and up). This is
  not a bento and not a static grid — building it as one is wrong twice over.
- Section height `1160px`, background `#EBF3FF`, inner padding `120px`, gap `60px`.
- Heading block is **left-aligned** (`items-start`), gap `20px`, height 102.

### Track
- `inline-flex w-full flex-col gap-10` → `md:grid md:grid-cols-2 md:gap-x-5`
  → `xl:inline-flex xl:w-[1185px] xl:flex-row xl:gap-5`.
- Four portrait cards: `h-[500px] xl:h-[650px]`, `rounded-2xl` (`20px` at xl),
  `padding: 32px 0` (`48px 0` at xl).
- Hovered card `w-[450px]`, the other three `w-[225px]`.
  450 + 3×225 + 3×20 = **1185px**.
- `transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1)`.
- Hover does **not** reset — the last hovered card stays open.

### The two states swap the card's internal order
| | Expanded | Collapsed |
|---|---|---|
| top | image plate, `h-72` (288px) | title, `w-44`, 30px/700 Swansea, `leading-9` |
| bottom | copy block (title 32px/700 Swansea `leading-[42.56px]`, body, CTA) | image plate `h-60` (240px) at `opacity: .7` |

One DOM order — title, image, copy — yields both states by hiding the title when
expanded and the copy block when collapsed. The image plate needs `shrink-0`, or
the copy block squeezes it from 288 to ~240 in the expanded card.

### Card gradients (verbatim computed `background-image`)
```css
/* blue — website builder */
radial-gradient(158.64% 140.35% at 0.11% 0px, #0096F7 14.22%, #34AFFF 42.51%, #FFFFFF 80%);
/* purple — email (two stacked layers) */
radial-gradient(188.95% 141.42% at 0px 0px, #D36EFF 16.89%, #E099FF 52.38%, #FFFFFF 73%),
radial-gradient(143.21% 141.42% at 0px 0px, #D36EFF 0px, rgba(211,110,255,.5));
/* yellow — logo builder */
radial-gradient(201.15% 141.42% at 0px 0px, #FFCA2B 23.63%, #FFD351 50.14%, #FFFFFF 73%);
/* dark — manage on the go (collapsed title is white on this one) */
radial-gradient(201.03% 137.95% at 4.89% 0.08%, #031242 14.89%, #355BD3 37.89%, #CBD4F3 57.48%, #FFFFFF 68%);
```

- Images: `website-builder.webp` (339×284), `professional-email.webp` (256×224), `logo-builder-icon.webp` (360×238), `manage-on-go-icon.webp` (225×240).
- Each card carries its own body copy and CTA, only visible while expanded —
  extract all four by hovering each card, not just the one open on load.

## WhyDynadot
- **Target file:** `WhyDynadot.tsx` · **Interaction model:** static
- Section: `padding: 120px` (`80px 30px` base, `90px 58px` md), background `#EEF2FF`, height `1718px`.
- h2 at offset `150`, height `64`, line-height `63.84px`.
- **Asymmetric 2×2 card bento.** `.card-shadow` cards are `570px` tall with `40px` padding; each row pairs a `505px` card with a `650px` card and the widths swap between rows (505 + 650 + 45 gap = 1200 = 1440 − 240 padding).
- Card content: title → body → outline CTA → image pinned to the bottom.
- Two decorative overlays, `pointer-events-none`: `why-dynadot-pointer-star.svg` (72×72, upper right), `why-dynadot-pointer-arrow.svg` (28×28, mid left).

## GrowWithUs
- **Target file:** `GrowWithUs.tsx` · **Interaction model:** static
- Section: `padding: 120px` at `xl`, `gap: 60px`, background `#EEF2FF`, height `938px`.
- h2 at offset `150`, height `53`; intro paragraph below, gap `20px`.
- Three cards in a row, ≈`446px` tall, each opening with a `64×64` rounded icon plate.
- Icons are inline SVGs (help files / blog / forum), not downloaded raster assets.

## ContactCta
- **Target file:** `ContactCta.tsx` · **Interaction model:** static
- Height `245px`; background `radial-gradient(48.77% 100% at 50% 0%, #C5DDFF 0%, #EBF3FF 100%)`.
- Inner container: `padding: 80px 120px`, **`gap: 300px`**, max-width `1440px` — the wide gap is what spreads the sentence and the button apart.

## FaqSection
- **Target file:** `FaqSection.tsx` · **Interaction model:** click accordion
- Height `1118px`; background `#031242` base, `radial-gradient(100% 100% at 50% 0%, #031242 22%, #002086 75%, #093698 99%)` at `md`.

### LAYOUT: two columns, not a centred stack
| | Position | Size |
|---|---|---|
| h2 | `absolute left: 120, top: 200` | `max-width: 325px`, height 128 (wraps to 2 lines) |
| accordion list | `left: 712` | `600px` wide |

- h2 is **left-aligned**, 48px/700 Swansea, `line-height: 63.84px`, `#FFFFFF`,
  `xl:min-w-[325px] xl:max-w-[325px]`. Centring it is wrong.
- A decorative disc sits behind the heading:
  `absolute left-[-122px] top-[-125px] h-[307px] w-[307px] rounded-full`
  `bg-[radial-gradient(66.78%_63.2%_at_81.44%_91.96%,#98CFFF_0%,#0076DD_43.38%,#031242_100%)]`,
  scaling to `left-[-556px] top-[-419px] h-[1180px] w-[1180px]` at `xl`.
- Row: `border-bottom: 1px solid rgba(238,242,255,0.2)`, `padding: 20px 0`.
- Toggle glyph is `fa-regular fa-circle-plus`, **20px, `#EEF2FF`** — a circled
  plus, not a bare plus.
- List starts 80px below the section top; a 32px tail closes the 1118px.
- 14 items, each row ≈`56px`: trigger `inline-flex cursor-pointer items-center justify-between gap-2 self-stretch`, `padding: 16px 0`.
- Question `h3`: 18px/600 Switzer, line-height `24px`, `#EEF2FF`. Chevron/plus at the right rotates 45° when open.
- **All panels are closed on load** (verified: panel height 0 for all 14, first included) and **each item toggles independently** — this is not a single-open group.
- Panel expansion uses a `grid-template-rows: 0fr → 1fr` transition (300ms ease-out).
- Question text is verbatim; answer bodies are written for this clone at comparable length rather than copied from the source.

## SiteFooter
- **Target file:** `SiteFooter.tsx` · **Interaction model:** static
- Background `#EBF3FF`, height `931px`; inner `max-w-1440`, `padding: 96px 28px` (`md:56px`, `2xl:120px` horizontal).
- `.footer-content`: column below `lg`, row at `lg`.

### Left rail — 315px wide
Logo → `EN` / `USD ($)` pills → newsletter card → social row → app links.
- Newsletter card `.footer-newsletter`: **315×220**, `border-radius: 16px`
  (`rounded-2xl` is 18px in Tailwind v4 — use `rounded-[16px]`),
  `padding: 28px 20px`, `gap: 16px`,
  `background: linear-gradient(to right top,#DAE8FF 68%,#EEBFFF 96%,#F3ACFF 100%)`.
  It contains an inline email field (**174×48**, `border-radius: 32px`,
  placeholder `Enter your email`) with the `Join Now` pill inside it.
- Social row: five 16px glyphs at a 30px pitch.

### Link columns
- `.submenu`: `padding: 16px 28px`, `gap: 20px`, and **each column carries
  `border-left: 1px solid #D4DCEC`** — these vertical rules separate the groups.
- Heading 16px/600 `#031242`.
- **Links are `#0072BC`, not navy** (16px/400). Using the heading colour for
  links flattens the whole footer.
- Columns: `Domain` 15 links, `Aftermarket` 10, `Support` 9, `Dynadot` 7.

### Bottom bar
`padding-top: 56px`, then a **single `justify-between` row** (`.other`, 1320×37)
holding the copyright, the four legal links, and three partner marks on the
right. Stacking the copyright above the links is wrong.

## ChatbotBubble
- **Target file:** `ChatbotBubble.tsx` · Fixed bottom-right overlay, `chatbot-bubble.webp` (140×128 source).
