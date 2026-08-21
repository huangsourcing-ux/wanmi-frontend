# Behaviors — www.dynadot.com/

Findings from the mandatory scroll / click / hover / responsive sweep.

## Global scroll

- **No smooth-scroll library.** No `.lenis`, no `.locomotive-scroll`, no custom scroll container. The only scroll styling is `html { scroll-behavior: smooth }`.
- **No scroll-snap** on any container.
- Document scrolls natively; `document.documentElement.scrollHeight = 10273` at 1440×900.

## Navigation — NOT sticky

Verified by diffing computed styles at scrollY 0 / 400 / 600:

| Property | scrollY 0 | scrollY 600 |
|---|---|---|
| `nav.light-redesign-nav` `position` | `absolute` | `absolute` (unchanged) |
| `nav` `top` | `0px` | `0px` |
| `.navbar` `background-color` | `rgba(49,68,127,.2)` | `rgba(49,68,127,.2)` |
| `.navbar` viewport top | `39px` | `−561px` |

**Conclusion:** the header is absolutely positioned over the hero and scrolls out of view. There is no shrink, no colour change, no shadow, no backdrop-blur on scroll. `.navbar` does declare `transition: background-color .3s, color .3s`, which serves the hover/dropdown states, not scroll.

## Hero — click-driven tabs

- **INTERACTION MODEL: click-to-switch.** Scrolling changes nothing in this section.
- Tab group `.search-tabs` is a 4-column grid (`Register` · `Transfer` · `AI Search` · `Bulk Search`), each cell `130px × 44px`, `min-height: 44px`, `cursor: pointer`.
- An absolutely-positioned pill (`bottom-1 left-1 top-1`, `bg-slate-950`, `border-radius: 10px`, `box-shadow: 0 0 10px 0 rgba(255,255,255,.25)`) slides behind the active tab. It is a separate element sized/offset to the active cell — animate `transform: translateX()` / `left`, not per-tab background.
- Tab labels stay `#FFFFFF` in both states; the moving pill is the only active indicator.
- Input placeholder is `Find your next domain` in every tab state on load.
- Search submit button: `64×64`, absolute `right-2`, `top: 50%`, `transform: translateY(-50%)`.

## Hero background — continuous animation

- `.hero-bg.hero-breathe` — `1476×644` layer, `position: absolute`, `left: 50%; top: 76px`, `transform: translateX(-50%) translateY(...)`, `pointer-events: none`, `background-image: url(hero-bg.webp)`.
- Class name `hero-breathe` indicates a slow looping scale/opacity "breathing" keyframe. Reproduced as a 6s `ease-in-out` infinite alternate scale 1 → 1.04 with a slight opacity lift.

## Hot Auctions + Aftermarket — horizontal marquee

- Both render a long row of auction cards (`domain · price · N Bids`) that exceeds viewport width and repeats: the aftermarket list re-lists `imki.com / jpav.com / orapay.com …` after the first pass, which is the duplicated track of a CSS marquee.
- **INTERACTION MODEL: time-driven,** infinite horizontal translate. Reproduced with a duplicated track and `@keyframes marquee { to { transform: translateX(-50%) } }`, paused on hover.

## FAQ — click accordion

- 14 questions. **All panels are closed on load** (`panelH = 0` for every item, including the first).
- Trigger row: `inline-flex cursor-pointer items-center justify-between gap-2 self-stretch`, question `h3` 18px/24px 600 Switzer `#EEF2FF`, chevron on the right.
- **INTERACTION MODEL: click-driven,** independent items (not a single-open accordion group — each toggles on its own).

## How to enumerate hover states on this site

Read them out of the CSS — do **not** try to detect them by dispatching
synthetic `mouseover`/`mouseenter`. Synthetic events never trigger the CSS
`:hover` pseudo-class, so a synthetic sweep reports "no interaction" for every
CSS-driven effect on the page. Only Vue-state-driven effects (the mega-menu,
the tools accordion) respond to synthetic events; everything else needs either
a real pointer or a CSS read.

When walking `document.styleSheets`, guard the recursion on **length**:

```js
if (r.selectorText && r.selectorText.includes(':hover')) hits.push(r.cssText);
if (r.cssRules && r.cssRules.length) walk(r.cssRules);   // NOT `if (r.cssRules)`
```

Chrome implements CSS nesting, so every `CSSStyleRule` now exposes a `cssRules`
property — usually an empty list, which is still truthy. A bare `if (r.cssRules)`
sends every style rule down the recursion branch and never tests its text; that
bug reported **0** hover rules across 5486 rules. The corrected walk finds
**173**, of which **28** match live elements on the homepage.

## Hover states — verified from the CSS

| Selector | Effect |
|---|---|
| `.transform-bg-btn:hover` | `background-position: 100% 0` — slides the 200%-wide gradient to its `#1B48D9` end |
| `.hot-auctions-nav-btn:hover` | `background-color: #FFFFFF` (from `rgba(255,255,255,.5)`) |
| `.group:hover .group-hover\:gap-\[2px\]` | `gap: 2px` — the text CTAs **close their 8px gap to 2px**, pulling the chevron toward the label. It is a gap collapse, not an arrow translate. |
| `.group:hover .group-hover\:opacity-100` | `opacity: 1` |
| `.hover\:!text-\[#006EF5\]` | text CTA colour, from `#0096F7` |
| `.group:hover .group-hover\:scale-110` | hero search submit icon |
| `a:hover` | `color: #0072BC` (generic; a no-op for footer links, which already sit at that colour) |
| `.mega-menu-dropdown-link .item:hover i` | `opacity: 1; transform: translateX(5px)` |
| `.footer-newsletter .join-btn:hover` | gradient swap |
| `.dyna-card.dyna-card-hoverable:hover` | `border-color: transparent; box-shadow: 0 8px 30px rgba(3,18,66,.1)` |

**Sections with no hover rule at all:** the Why / Grow / Aftermarket / BuyRegister
cards, and the auction cards. The auction card is **not** `.dyna-card-hoverable`
(verified: `closest('.dyna-card')` is null), so the card-lift rule above does not
reach it. Any lift or shadow added to these is invention, not emulation.

### Auction card resting state
The glow is on the card at rest, not on hover, and it is tinted per variant:

| Variant | `box-shadow` |
|---|---|
| `.not-ending-soon` | `inset 0 0 20px 0 rgba(128,238,255,.5)` |
| `.ending-soon` | `inset 0 0 20px 0 rgba(244,171,255,.5)` |

The `Bid Now` button inside the card is itself a `.transform-bg-btn`: 130×30,
`border-radius: 40px`, `padding: 6px 12px`, white text, same gradient slide.

## Other hover states

| Element | Change |
|---|---|
| Nav links (`Domains`, `Aftermarket`, `Tools`, `Resources`, `Support`) | mega-dropdown opens; a full-viewport `bg-[#000E3F]/50 backdrop-blur-sm` scrim (`z-40`, `opacity-0 → 1`, `pointer-events-none → auto`) fades in behind it |
| Pill buttons (`.transform-bg-btn`) | background/gradient transition, `transition: all` |
| Auction cards | lift + `Bid Now` affordance |
| Footer links | colour shift toward the navy accent |

## Responsive sweep

| Width | What changes |
|---|---|
| **1440 (desktop)** | Full nav row; stats in one flex row `gap: 60px`; feature rows side-by-side; Why section `padding: 120px` |
| **768 (tablet)** | Nav collapses to hamburger; stats become `grid-cols-4` with Trustpilot spanning full width first (`order-first col-span-2 sm:col-span-4`); sections `padding: 90px 58px`; spotlight swaps to `spotlight-bg-tablet.webp` |
| **390 (mobile)** | Stats `grid-cols-2`; hero tab group clamps to `max-w-[315px]`; hero radius drops to `20px`; feature rows stack; sections `padding: 80px 30px`; footer columns stack `w-1/2` |

Hero-specific responsive: tab labels `text-sm` under `md`, `text-base` at `md+` (computed 18px at 1440).

## Content that is server-generated

The auction listings (domain, current bid, bid count, countdown) are live data and change per session. They are snapshotted into `src/components/sites/www-dynadot-com-7f8c2392/root-8a5edab2/auction-data.ts` as static mock data, per the skill's allowance for clearly server-generated content.
