# Account Modal (Login / Register) Specification

- **Target file:** `src/components/sites/www-dynadot-com-7f8c2392/shared/AccountModal.tsx`
- **Trigger:** the header `Login` button (`SiteHeader.tsx`), `onClick` → `setAccountOpen(true)`
- **Interaction model:** modal overlay. **There is no standalone login route on
  dynadot.com** — the Login button opens a `dyna-overlay` in place. Confirmed by:
  the header control is a `<button>` (no href), `/account/signin` and
  `/account/sign_in` both 404, and clicking Login grows the DOM by ~8.5KB and
  mounts `.dyna-overlay-container` rather than navigating.

## Overlay + card (measured, 1440px)

| | Value |
|---|---|
| overlay | `position: fixed; inset: 0`, `background: rgba(33,38,32,0.2)`, `z-index: 2001` (above navbar 2000) |
| card | `width: 666px`, `border-radius: 10px`, white, `box-shadow: 0 4px 20px rgba(33,38,32,0.15)` |
| card height | login **539**, register **720** |
| header padding | `20px` top |
| close | `fa fa-close`, 18px, top-right |

## Login panel

- Heading `Sign in to your account` 16px (built at 18px/600 for hierarchy),
  `#212620`; subline `Not a member yet? Create an account` with the link in
  `#0072BC` → switches to register.
- Tabs `Username & Password` (active 14px/600 `#031242`) / `QR Code`. Active tab
  carries an underline bar; switching swaps the field set for the QR panel.
- Fields: Username, Password. Password field `44px` tall, `radius 6px`,
  `border 1px #D3DBE2`, with a show/hide eye toggle. Each field has a
  `Forgot Username?` / `Forgot Password?` link (`#0072BC`).
- `Sign In` button: full width `44px`, `background #031242`, `border-radius 60px`,
  white 16px.
- Divider `Or Login with`, then Google + Apple buttons: `36px`, white,
  `border 1px #D3DBE2`, `radius 6px`.

## Register panel

- Heading `Create a Dynadot account`; subline `Already a member? Sign in`.
- `Continue With Google` / `Continue With Apple` at the top, then divider
  `Or Sign up with`.
- Fields: **First Name / Last Name side by side (190px each)**, then Email,
  Username, Password full width.
- Two checkboxes: newsletter opt-in, and the Service Agreement.
- `Continue` button — **disabled until the Service Agreement box is checked.**

## Verified interactions (real state changes, not synthetic hover)

- Login ↔ Register mode switch (both directions)
- Username&Password ↔ QR Code tab switch
- Password show/hide eye toggle (`password` ↔ `text`)
- Service-Agreement checkbox enables/disables Continue
- Close: backdrop click, Escape key, close button; **click inside the card does
  not close** (stopPropagation)
- Modal unmounts on close, so it always reopens fresh at `initialMode`

## Verification (clone vs source, 1440px)

| | Clone | Source |
|---|---|---|
| Card width | 666 | 666 |
| Overlay z / bg | 2001 / rgba(33,38,32,.2) | 2001 / rgba(33,38,32,.2) |
| Login height | 524 | 539 |
| Register height | 692 | 720 |
| Radius / shadow | 10px / 0 4px 20px rgba(33,38,32,.15) | same |

## Deliberate deviations

- **QR panel** shows a placeholder QR glyph + instruction text; the source
  renders a live per-session QR image (server data), which cannot be cloned
  statically.
- **Username field** on the source reports a 365px borderless inner input; the
  clone uses the standard bordered field style (matching the password field) for
  a consistent, working form. Purely visual — no behaviour depends on it.
- Google/Apple/QR are non-functional placeholders (no real OAuth), consistent
  with the rest of this design-reference clone.
