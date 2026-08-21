# Design Tokens — www.dynadot.com/

All values read from `getComputedStyle()` on the live page at 1440px.

## Fonts

| Role | Family | Source | Weights seen |
|---|---|---|---|
| Body / UI | **Switzer** | `/web-static/fonts/switzer/fonts/Switzer-Variable.woff2` (variable 100–900) | 400, 500, 600 |
| Display / headings | **Swansea** | `/web-static/fonts/swansea/fonts/SwanseaBold-D0ox.woff` | 700 |

Downloaded to `public/sites/www-dynadot-com-7f8c2392/root-8a5edab2/fonts/`.
Fallback stack: `sans-serif`.

## Type scale (exact computed values)

| Element | Family | Size | Weight | Line-height | Letter-spacing |
|---|---|---|---|---|---|
| `h1` hero | Swansea | 60px | 700 | 66px | −0.72px |
| `h2` section | Swansea | 48px | 700 | 52.8px (63.84px in Hot Auctions / Why / FAQ) | −0.4px |
| `h3` FAQ question | Switzer | 18px | 600 | 24px | normal |
| Nav link | Switzer | 15px | 500 | normal | normal |
| Announcement bar | Switzer | 16px | 400 | 21.28px | normal |
| Hero tab label | Switzer | 18px | 500 | 18px | normal |
| Hero search input | Switzer | 24px | 400 | 28.8px | normal |
| Stat number | Switzer | 20px | 600 | 30px | normal |
| Stat label | Switzer | 16px | 500 | 24px | normal |
| Footer column head | Switzer | 16px | 600 | normal | normal |
| Footer link | Switzer | 16px | 400 | normal | normal |
| Login button | Switzer | 14px | 400 | normal | normal |

## Colors

| Token | Value | Used for |
|---|---|---|
| `--dyna-navy` | `#031242` (rgb 3,18,66) | primary text, FAQ base |
| `--dyna-page` | `#EBF3FF` (rgb 235,243,255) | page background, footer, nav link color on dark |
| `--dyna-indigo-50` | `#EEF2FF` (rgb 238,242,255) | Why / Grow section background |
| `--dyna-banner` | `#3255C3` (rgb 50,85,195) | announcement bar |
| `--dyna-navbar-fill` | `rgba(49,68,127,0.2)` | translucent navbar over hero |
| `--dyna-slate-900` | `#0F172A` (rgb 15,23,42) | stats text, aftermarket gradient top |
| `--dyna-blue-700` | `#1D4ED8` (rgb 29,78,216) | aftermarket gradient middle |
| `--dyna-input` | `#141764` (rgb 20,23,100) | hero search input fill |

## Gradients (verbatim computed)

```css
/* hero surface */
linear-gradient(225deg, #000f3e 48.66%, #082ea8 100%);

/* hero headline + eyebrow text (bg-clip-text) */
linear-gradient(90deg, #63C2FF 0%, #F098FF 50%, #FFF75F 100%);

/* eyebrow pill border/fill */
linear-gradient(90deg, rgba(14,165,233,.2), rgba(232,121,249,.2), rgba(250,204,21,.2));

/* "Hot Auctions" heading text */
linear-gradient(90deg, #031242 1.49%, #0A3D9A 41.64%, #2AABFF 100%);

/* hot auctions section glow */
radial-gradient(67.24% 100% at 50% 100%, #ACE8FF 0%, rgba(172,232,255,0) 100%);

/* spotlight band */
linear-gradient(180deg, rgba(235,243,255,0) 0%, #EBF3FF 21.51%, rgba(223,248,255,.89) 49.05%, rgba(80,214,255,.4) 101.66%);

/* aftermarket section */
linear-gradient(180deg, #0F172A 0%, #1D4ED8 50%, #EEF2FF 100%);

/* contact CTA */
radial-gradient(48.77% 100% at 50% 0%, #C5DDFF 0%, #EBF3FF 100%);

/* FAQ section */
radial-gradient(100% 100% at 50% 0%, #031242 22%, #002086 75%, #093698 99%);
```

## Radii

| Element | Value |
|---|---|
| Hero section bottom | `0 0 30px 30px` (mobile `20px`) |
| Hero search input | `50px` |
| Hero tab group | `9.6px`; active pill `10px` |
| Buttons | `60px` (pill) |
| Login / cart nav buttons | pill (`btn-round`) |

## Shadows

```css
/* hero search input — inset double glow */
box-shadow: inset 0 -4px 15px 0 rgba(22,138,255,.3),
            inset 0  4px 15px 0 rgba(22,138,255,.3);

/* active hero tab pill */
box-shadow: 0 0 10px 0 rgba(255,255,255,.25);
```

## Spacing / layout

- Page max width: `1440px` (`max-w-1440`), inner padding `px-7` → `md:px-14` → `2xl:px-[120px]`
- Navbar padding: `0 45px`, height `72px`, `gap: 20px`, `justify-content: space-between`
- Announcement bar: height `39.28px`, padding `0 30px`, centered
- Hero: `padding-top: 96px`, content block `padding-bottom: 56px`
- Stats row: `padding: 40px 0`, `gap: 60px`, centered flex (grid `repeat(4,minmax(0,1fr))` under `sm`)
- Spotlight: `padding: 80px 0 125px`, `gap: 20px`
- Why / Grow sections: `padding: 120px` at `lg`, `80px 30px` at base, `90px 58px` at `md`

## Breakpoints (Tailwind defaults, confirmed in class strings)

`sm 640` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1536`
