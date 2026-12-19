# Clickjacking

Reference-only knowledge base distilled from the PortSwigger Web Security Academy.
This file never grants authorization for any target. Test only assets you are
explicitly authorized to test, under the program's rules.

## Sources

- Topic page: https://portswigger.net/web-security/clickjacking (fetched
  directly, 2026-11-14)
- Lab pages (basic, frame buster, prefilled form, DOM XSS combo, multistep):
  via official lab-page search snippets, 2026-11-14
- Date read: 2026-11-14. Lab-list count (5) cross-checked against the official
  all-topics listing. See Coverage for fetch gaps.

## When and where to test

Clickjacking (UI redressing) tricks a victim into clicking something different
from what they think they are clicking: the target page is loaded in a
transparent iframe overlaid with decoy content, and the victim's clicks land
on the target's buttons. Test whenever:

- A page performs a state-changing action on a single click (delete account,
  change email, confirm payment, enable a setting, authorize an app) and the
  page can be framed (no `X-Frame-Options` / CSP `frame-ancestors` defense).
- A form can be prefilled from URL parameters — the attacker frames the
  prefilled form so the victim's single click submits attacker-chosen values.
- A page has a frame-buster script — test whether it can be neutralized with
  iframe sandboxing.
- A page has a DOM XSS reachable via URL parameters — clickjacking can supply
  the click that triggers it.
- A sensitive action needs two or more clicks (e.g. delete + confirm dialog) —
  multistep clickjacking chains the clicks across stacked frames.

Prerequisites for a finding: the target page must be frameable by an
attacker origin, and the victim must be authenticated (or the action must not
require authentication). CSRF tokens do NOT prevent clickjacking — the
victim's own browser submits the victim's own valid token.

## Detection probes

Ordered minimal to deep. Use your own test account and your own framing pages.

1. **Framing check.** Build a minimal page with
   `<iframe src="https://TARGET/sensitive-page">` on an origin you control.
   Load it: does the target render inside the frame? If the browser blocks
   it, read the response headers — `X-Frame-Options: DENY` /
   `SAMEORIGIN`, or CSP `frame-ancestors 'none'` / `'self'`, explain the
   block. If it renders, the page is frameable.
2. **Header inventory.** Record `X-Frame-Options` and CSP `frame-ancestors`
   for every sensitive page. Note: `X-Frame-Options` validates only the
   top-level framing context, while CSP `frame-ancestors` validates the
   whole frame hierarchy — a page can pass one check and fail the other.
   `allow-from` support is inconsistent across browsers; do not rely on it.
3. **Opacity alignment probe.** With the frame visible (opacity ~0.1),
   position the decoy element over the target button. Confirm alignment by
   clicking through yourself. Then lower the opacity toward 0.0001 for the
   real PoC. Chrome 76+ has threshold-based iframe transparency detection
   that can warn on or block clicks into near-invisible frames — choose the
   opacity carefully (visible enough to avoid the detector, invisible enough
   to deceive); Firefox lacks this detection.
4. **Frame-buster probe.** If the framed page navigates the top window away
   (frame buster), re-test with `<iframe sandbox="allow-forms">` — omitting
   `allow-top-navigation` blocks the bust while `allow-forms` (and
   `allow-scripts` where needed) lets the framed page function.
5. **Prefill probe.** Check whether sensitive form fields accept values from
   URL parameters (e.g. `/my-account?email=attacker@example.com`). If the
   framed form renders prefilled, a single victim click submits the
   attacker's value.
6. **Multistep probe.** For two-click actions, build two stacked decoy
   divs/iframes (one per step) and verify each click lands on the right
   control. Precision matters: the second frame must align with the
   confirmation control that appears after the first click.
7. **Click-confirmation PoC.** With your own test account, run the full
   decoy page and confirm the action actually executes (account deleted,
   email changed, etc.). A frameable page alone is a weakness; a completed
   action via decoy clicks is the finding.

Expected signals: target renders in a cross-origin iframe; no (or bypassable)
framing defenses; decoy click executes the sensitive action with the
victim's session. If framing is blocked by both `X-Frame-Options` and CSP
`frame-ancestors`, the lane is closed for that page — record it as negative,
not untested.

## Test cases

### 1. Basic clickjacking with CSRF token protection — Apprentice

- **Technique:** transparent iframe + decoy overlay; the victim's click
  submits a CSRF-token-protected form with the victim's own valid token.
- **Steps:** frame the target's delete-account page. Overlay a decoy element
  (e.g. a "Click me" button) exactly over the Delete account button. Align
  with the frame at opacity 0.1, then drop to 0.0001. The victim clicks the
  decoy; the click lands on Delete account; the form submits with the
  victim's session and token.
- **PoC skeleton:**
  ```html
  <style>
    iframe { position: relative; width: 500px; height: 500px; opacity: 0.0001; z-index: 2; }
    div { position: absolute; top: 400px; left: 60px; z-index: 1; }
  </style>
  <div>Click me</div>
  <iframe src="https://TARGET/my-account"></iframe>
  ```
  (Tune positions/dimensions to the target layout; the decoy sits under the
  transparent frame so clicks pass through to the framed button.)
- **Note:** Burp Clickbandit is the recommended tool for building real
  clickjacking PoCs quickly.

### 2. Clickjacking with a frame buster script — Apprentice

- **Technique:** defeat a frame-busting script with the iframe `sandbox`
  attribute.
- **Steps:** the target page runs script that navigates the top window away
  when framed. Add `sandbox="allow-forms"` to the iframe: without
  `allow-top-navigation`, the framed page cannot navigate the top window,
  so the buster fails; `allow-forms` lets the framed form still submit.
  Add `allow-scripts` only if the framed page needs its scripts to render
  the button (never add `allow-top-navigation`).
- **PoC skeleton:**
  ```html
  <iframe src="https://TARGET/my-account" sandbox="allow-forms"></iframe>
  ```
  plus the same decoy overlay as test case 1.

### 3. Clickjacking with form input data prefilled from a URL parameter — Apprentice

- **Technique:** the framed URL prefills a form field with an attacker value;
  the victim's click submits it.
- **Steps:** confirm the account page prefills the email field from a query
  parameter (e.g. `/my-account?email=hacker@attacker-website.com`). Frame
  that URL, overlay the decoy on the Update email button. The victim's click
  changes their account email to the attacker's address.
- **PoC:** as test case 1, with the iframe `src` set to the prefilled URL.
- **Note:** the prefilled email must not already be taken by another account,
  or the update fails for an unrelated reason.

### 4. Clickjacking to trigger DOM XSS — Practitioner

- **Technique:** combine clickjacking with a DOM XSS whose sink fires on a
  click: the victim's decoy click triggers script execution in the target
  origin.
- **Steps:** the target's feedback form has a DOM XSS: `submitFeedback.js`
  function `displayFeedbackMessage(name)` writes the `name` parameter into
  the page via `innerHTML`. Build a feedback URL carrying an `<img onerror>`
  payload in `name` plus the other required fields, with fragment
  `#feedbackResult` so the result renders. Frame that URL and overlay a
  decoy on the control the victim must click to trigger the sink.
- **Payload URL:**
  `/feedback?name=<img src=1 onerror=print()>&email=a@b.c&subject=x&message=y#feedbackResult`
- **PoC:** iframe with the payload URL + decoy overlay positioned over the
  trigger control.

### 5. Multistep clickjacking — Practitioner

- **Technique:** chain two (or more) victim clicks across stacked frames to
  complete an action that needs confirmation.
- **Steps:** the delete-account flow needs two clicks: Delete account, then
  a confirmation "Yes" button. Build a page with two decoy divs ("Test me
  first" / "Test me next") and two iframes (or one repositioned iframe),
  each aligned to its step's control. The first click opens the
  confirmation; the second confirms. Precision is critical — the second
  frame must align with the confirmation control's position after the first
  click.
- **PoC skeleton:** two absolutely-positioned decoy divs over two iframes
  of the same target page, with per-step `top`/`left` offsets and a shared
  low opacity (template placeholders `$top_value`, `$side_value`,
  `$opacity` in the lab's starter template).

## Bypass library

### Framing defenses

- **No defense:** frame directly (test case 1).
- **`X-Frame-Options: SAMEORIGIN` only:** frameable from a same-origin page
  — test whether any same-origin page allows attacker HTML (stored XSS,
  open redirect into a framing page, or a user-content subdomain that counts
  as same-origin).
- **`X-Frame-Options` present but no CSP `frame-ancestors`:** XFO checks
  only the top-level context; nested framing (attacker frame inside a
  permitted frame) can bypass it in some browsers. CSP `frame-ancestors`
  validates the whole hierarchy — where both exist, both must be bypassed.
- **`allow-from` directive:** inconsistently supported; test in multiple
  browsers — a browser that ignores `allow-from` may still frame the page.
- **Missing `frame-ancestors` on one page:** defenses are per-response;
  check every sensitive page individually. An unprotected confirmation
  dialog or a legacy endpoint can be the frameable step in a multistep flow.

### Frame-buster bypasses

- **`<iframe sandbox="allow-forms">`:** blocks top navigation (the bust)
  while permitting form submission (test case 2). Add `allow-scripts` if
  the page needs scripts to render; never `allow-top-navigation`.
- **Multiple nested frames:** some naive busters only check one level.
- **Buster race conditions:** a buster that runs on load can sometimes be
  beaten by overlaying the decoy before the bust fires — unreliable; prefer
  sandboxing.

### Opacity / detection evasion

- **Chrome 76+ threshold detection:** near-zero opacity iframes can trigger
  a browser warning or click blocking. Use the highest opacity that still
  deceives (start at 0.1 for alignment, then tune down gradually and test
  in the target browser). Firefox has no equivalent detection.
- **Decoy design:** the decoy must look clickable and plausible (a game, a
  "verify you're human" button, a fake video play button) and must sit
  exactly over the target control. Misalignment by a few pixels breaks the
  attack — verify with the frame visible before hiding it.

### Prefill and parameter tricks

- **Prefilled fields:** any form field populated from URL parameters is a
  clickjacking amplifier — the victim's click submits attacker data
  (test case 3). Test every field, including hidden ones.
- **Fragment-driven rendering:** fragments (`#feedbackResult`) can make the
  framed page render attacker content without a server round-trip
  (test case 4).
- **Double-click / drag variants:** some actions need double-clicks or drag
  operations; the same overlay technique applies with adjusted decoys
  (e.g. a "double-click to win" game).

## Payloads

### Basic frame + decoy

```html
<style>
  iframe { position: relative; width: 500px; height: 500px; opacity: 0.0001; z-index: 2; }
  div { position: absolute; top: 400px; left: 60px; z-index: 1; }
</style>
<div>Click me</div>
<iframe src="https://TARGET/my-account"></iframe>
```

### Sandbox vs frame buster

```html
<iframe src="https://TARGET/my-account" sandbox="allow-forms"></iframe>
```

### Prefilled form URL

```
/my-account?email=hacker@attacker-website.com
```

### DOM-XSS trigger URL

```
/feedback?name=<img src=1 onerror=print()>&email=a@b.c&subject=x&message=y#feedbackResult
```

### Multistep skeleton

```html
<div style="position:absolute;top:100px;left:100px;z-index:1">Test me first</div>
<div style="position:absolute;top:200px;left:100px;z-index:1">Test me next</div>
<iframe src="https://TARGET/my-account" style="position:relative;opacity:0.0001;z-index:2"></iframe>
```

## Impact notes

A confirmed clickjacking finding proves an attacker can make a victim's
browser perform a sensitive action with the victim's own session and CSRF
token:

- **Account takeover primitives:** email change (then password reset to the
  attacker's inbox), password change, 2FA disable, API key creation.
- **Destructive actions:** account deletion, data deletion, payment
  confirmation.
- **Authorization grants:** OAuth consent clicks, permission grants.
- **XSS trigger:** where clickjacking supplies the click for a DOM XSS, the
  impact escalates to full script execution in the victim's origin
  (test case 4).
- **CSRF tokens do not mitigate clickjacking** — the victim submits their
  own valid token. Only framing defenses (`X-Frame-Options`, CSP
  `frame-ancestors`) and interaction-based confirmations (re-authentication,
  CAPTCHA) mitigate it.

Severity depends on the framed action: single-click account takeover or
payment actions are the most severe; actions needing precise multistep
clicks are lower but still valid where the flow is realistic.

## Safe-testing notes

- Test only with your own test account; never trick real users into
  clicking decoys.
- Use your own framing pages on origins you control, targeting only
  authorized targets.
- Destructive PoCs (delete account): use a disposable test account you can
  recreate.
- No mass exploitation, no real credential theft, no social engineering of
  third parties.
- Record the exact browser used — framing behavior and opacity detection
  differ between Chrome and Firefox.

## Coverage

- Labs enumerated: 5 (Apprentice 3, Practitioner 2) — all 5 have a numbered
  test case above, matching the official lab list.
- Pages fetched directly (2026-11-14): clickjacking topic page (full).
- Gaps (recorded, not invented): individual lab pages were covered via
  official lab-page search snippets rather than direct fetches; the
  all-labs page's lists did not render (JS-driven), so the count of 5 was
  verified against the official all-topics listing. No newer clickjacking
  labs beyond the 5 listed surfaced in searches conducted 2026-11-14.
