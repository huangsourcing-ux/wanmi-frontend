# Page Topology — www.dynadot.com/

- **Source URL:** https://www.dynadot.com/
- **site-key:** `www-dynadot-com-7f8c2392`
- **page-key:** `root-8a5edab2`
- **Destination route:** `/` (`src/app/page.tsx`) — first clone into untouched template scaffold
- **Original stack:** Nuxt 3 (`#__nuxt`) + Tailwind, fonts Switzer (body) / Swansea (display)
- **Document height @1440px:** 10273px
- **Page container:** `main > .home-redesign-container` on `#EBF3FF`; no custom scroll container, no smooth-scroll library (`html { scroll-behavior: smooth }` only)

## Section order (top → bottom, measured at 1440px)

| # | Working name | Top | Height | Background | Interaction model |
|---|---|---|---|---|---|
| 0 | `AnnouncementBar` | 0 | 39px | `#3255C3` | static (dismiss ×) |
| 0 | `Navbar` | 39 | 72px | `rgba(49,68,127,.2)` over hero | hover dropdowns |
| 1 | `Hero` | 39 | 672px | `linear-gradient(225deg,#000f3e 48.66%,#082ea8 100%)` + `hero-bg.webp` glow | click-driven tabs |
| 2 | `StatsBar` | 692 | 130px | `#EBF3FF` | static |
| 3 | `HotAuctions` | 822 | 469px | `#EBF3FF` + radial `#ACE8FF` bottom glow | horizontal marquee/scroller |
| 4 | `Spotlight` | 1290 | 327px | vertical gradient `#EBF3FF → rgba(80,214,255,.4)` | static, layered art |
| 5 | `BuyAndRegister` | 1617 | 1176px | `#EBF3FF` | static, 2 stacked feature rows |
| 6 | `Aftermarket` | 2793 | 1369px | `linear-gradient(#0F172A, #1D4ED8, #EEF2FF)` | 3 cards + auction marquee |
| 7 | `BuildOnDomains` | 4162 | 1160px | `#EBF3FF` | static bento grid |
| 8 | `WhyDynadot` | 5322 | 1718px | `#EEF2FF` | static, 4 offset feature blocks |
| 9 | `GrowWithUs` | 7041 | 938px | `#EEF2FF` | static, 3 resource cards |
| 10 | `ContactCta` | 7979 | 245px | `radial-gradient(48.77% 100% at 50% 0%,#C5DDFF,#EBF3FF)` | static |
| 11 | `FaqSection` | 8224 | 1118px | `radial-gradient(100% 100% at 50% 0,#031242 22%,#002086 75%,#093698 99%)` | click accordion, all closed on load |
| 12 | `SiteFooter` | 9342 | 931px | `#EBF3FF` | static |

Floating overlay: chatbot bubble, `position: fixed`, bottom-right, `chatbot-bubble.webp`.

## Layering / z-index

- `nav.light-redesign-nav` — `position: absolute; top: 0; z-index: 2000`. **Not sticky** — it scrolls away with the page (verified at scrollY 600: navbar viewport top = −561).
- `.navbar` — `z-index: 1999`, translucent over the hero gradient.
- `section.hero` — `z-index: 10`, `overflow: hidden`, `border-radius: 0 0 30px 30px`, `padding-top: 96px` (clears the 111px nav).
- `StatsBar` uses `margin-top: -20px; padding-top: 20px` to tuck under the hero's rounded bottom corners.

## Dependencies

- Hero must render *under* the absolutely-positioned nav; nav has no background of its own (the `.navbar` child carries the translucent fill).
- `StatsBar` negative margin depends on the hero's bottom radius being 30px (20px on mobile).
