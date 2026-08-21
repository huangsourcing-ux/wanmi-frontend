# Artifact Manifest — www.dynadot.com/

## Assets downloaded (28/28 succeeded)

Destination root: `public/sites/www-dynadot-com-7f8c2392/root-8a5edab2/`
Download script: `scripts/download-assets-www-dynadot-com-7f8c2392-root-8a5edab2.mjs`

### Fonts (2)
| File | Bytes |
|---|---|
| `fonts/Switzer-Variable.woff2` | 43,220 |
| `fonts/SwanseaBold-D0ox.woff` | 25,348 |

### SEO (4)
`seo/favicon.ico` · `seo/favicon.svg` · `seo/favicon-96x96.png` · `seo/apple-touch-icon.png`

### Images (22)
`hero-bg.webp` · `spotlight-bg.webp` · `spotlight-bg-tablet.webp` · `spotlight-left.webp` ·
`spotlight-right.webp` · `domain-entry-buy.webp` · `domain-entry-transfer.webp` ·
`expired-domain-left-icon.png` · `domain-backorders-left-icon.png` · `user-listings-left-icon.png` ·
`website-builder.webp` · `professional-email.webp` · `logo-builder-icon.webp` · `manage-on-go-icon.webp` ·
`why-dynadot-pointer-icon.webp` · `why-dynadot-people-icon.webp` · `why-dynadot-pie-icon.webp` ·
`why-dynadot-security-icon.webp` · `why-dynadot-pointer-star.svg` · `why-dynadot-pointer-arrow.svg` ·
`chatbot-bubble.webp` · `trustpilot-stars.svg`

The Atlas Cloud generated-asset fallback was **not** used — every original asset
was recovered directly.

## Deliberate deviations from a pure 1:1 copy

1. **Wordmark.** The navbar logo on the source is a trademarked inline SVG
   (`viewBox="0 0 445.53 103.44"`). The clone renders the downloaded
   `favicon.svg` mark alongside a wordmark set in the site's own display face,
   occupying the same `146×34` slot, rather than hand-copying the trademark
   vector paths. See `LogoIcon` in the site-shared icon module.

2. **FAQ answer bodies.** The 14 question strings are verbatim (short functional
   labels). The answer prose is written for this clone at comparable length so
   the accordion panels lay out like the original, instead of copying the source
   site's long-form editorial content.

3. **Auction listings.** Live, server-generated data (domain, current bid, bid
   count, countdown) — snapshotted into `site-data.ts` as static mock data, as
   the skill allows for per-session server content.

4. ~~**Mega-menu panels.**~~ **Resolved.** All five hover panels are now built
   from live extraction (see the Mega-menu section of `components/SECTIONS.spec.md`).

## Content note

Logos, brand assets, and original copy belong to Dynadot Inc. This clone is a
local design/code reference. It must not be deployed publicly in a way that
impersonates Dynadot.
