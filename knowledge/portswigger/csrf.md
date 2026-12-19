# Cross-Site Request Forgery (CSRF)

Reference only. This file distills PortSwigger Web Security Academy learning
material into reusable test cases and bypasses. It never grants authorization
for any target. Test only systems you own or are explicitly authorized to test,
with your own accounts, and never deliver a CSRF proof-of-concept against a
real user.

## Sources — official topic page URL(s) + date read (2026-11-14)

- https://portswigger.net/web-security/csrf — "What is CSRF?" (main topic page;
  conditions for CSRF, constructing/delivering exploits, common defences).
- https://portswigger.net/web-security/csrf/bypassing-token-validation —
  "Bypassing CSRF token validation" (token flaws: method, presence, session
  binding, non-session cookie, double submit).
- https://portswigger.net/web-security/csrf/bypassing-samesite-restrictions —
  "Bypassing SameSite cookie restrictions" (site vs origin, Strict/Lax/None,
  GET/method-override bypass, on-site gadgets, sibling domains).
- https://portswigger.net/web-security/csrf/bypassing-referer-based-defenses —
  "Bypassing Referer-based CSRF defenses" (missing-header skip, naive matching,
  Referrer-Policy override).
- https://portswigger.net/web-security/all-labs#cross-site-request-forgery-csrf
  — topic listing (lab grouping only; individual lab rows are JS-rendered and
  did not appear in the text fetch).
- Official lab solution snippets surfaced via web search on 2026-11-14 for:
  "CSRF vulnerability with no defenses", "CSRF where token validation depends
  on token being present", "CSRF with broken Referer validation".
- Removal notice (secondary source, search result 2026-11-14): the "SameSite
  Lax bypass via cookie refresh" lab and its theory section were retired in
  August 2026. The current SameSite page fetched on 2026-11-14 contains no
  cookie-refresh section, which corroborates the removal. The lab is kept
  below marked RETIRED so the technique is not lost; treat it as historical.

## When and where to test — features/flows/contexts, when each test applies

CSRF is possible only when three conditions hold together (official wording,
paraphrased): a relevant state-changing action exists; session handling relies
on cookies (or another credential the browser attaches automatically, e.g. HTTP
Basic auth or client certificates); and the request carries no parameter whose
value the attacker cannot determine or guess.

Test every state-changing function reached from an authenticated session:

- Account management: change email, change password, change address, delete
  account, notification/privacy settings, API-key regeneration, 2FA
  enrolment/removal.
- Money and value: funds transfer, purchases, checkout, coupon/voucher
  application, payout/bank-detail changes, subscription changes.
- Privilege and sharing: role/permission changes, adding users, sharing
  documents, OAuth/SSO linking, connected-app authorization.
- Content actions: posting, commenting, liking, following, deleting content,
  admin actions (user deletion, config changes) when a privileged user might
  visit attacker content.
- Any POST/PUT/DELETE (and any GET that changes state) that accepts
  `application/x-www-form-urlencoded` or multipart bodies, since a plain HTML
  form can reproduce those cross-site. JSON-only endpoints need the extra
  checks in the detection probes (content-type forcing, CORS interplay).

Apply the token-bypass tests whenever a token-like parameter, header, or
cookie is present. Apply the SameSite tests whenever session cookies carry
`SameSite=Lax`, `SameSite=Strict`, or no `SameSite` attribute (Chrome applies
Lax by default). Apply the Referer tests whenever the server rejects requests
whose `Referer`/`Origin` does not match its own domain. Apply the sibling-domain
and gadget tests whenever other subdomains or client-side redirect/URL-parsing
features exist on the same site (same registrable domain + scheme).

## Detection probes — ordered minimal-to-deep probes with expected signals

Work with two of your own accounts (attacker + victim) or one account plus a
second browser profile. Never test against another person's session.

1. Map the action. Capture a normal state-changing request in a proxy.
   Record method, URL, parameters, content type, cookies and their
   `SameSite`/`Secure` attributes, and whether any token parameter/header is
   present. Signal: baseline request to mutate.
2. Drop credentials. Replay the request without cookies. Expected: rejected
   (401/redirect). If it still succeeds, the action may not be session-bound
   at all — a different finding; note it and move on.
3. Drop the token. If a token parameter exists, replay with (a) the token
   value changed, (b) the token parameter removed entirely (name and value),
   (c) the token value emptied but the name kept. Signals: (a) rejected but
   (b) accepted = presence-dependent validation; all accepted = no validation
   or validation on another channel.
4. Swap the token across sessions. Take a valid token from session A and
   replay it with session B's cookies. Signal: accepted = token not tied to
   the session. Also try a token from an unauthenticated session.
5. Swap the token across users. Use your second account's token with the
   first account's session cookie. Signal: accepted = global token pool.
6. Change the method. Replay a POST action as GET with parameters in the
   query string, and vice versa. Also try method-override parameters
   (`_method=POST` on a GET form, framework-specific equivalents). Signal:
   GET accepted, or override honoured, while POST was token-checked = method-
   dependent validation and a SameSite Lax bypass primitive.
7. Inspect the cookie binding. Check whether a second cookie (e.g. a CSRF
   key cookie) accompanies the token. Replay with: token from session A +
   key cookie from session B; token and key cookie both invented but
   mutually equal; token equal to the cookie value you set yourself via any
   cookie-setting feature. Signals distinguish session-bound, non-session-
   cookie-bound, and double-submit designs.
8. Check Referer/Origin handling. Replay with the `Referer` header removed,
   then with a wrong-domain `Referer`, then with `Origin` removed/altered.
   Signals: removed accepted + wrong rejected = presence-dependent Referer
   validation; wrong accepted when it merely contains/starts with the target
   domain = broken matching (see bypass library).
9. Check SameSite posture. Read `Set-Cookie` attributes on the session
   cookie. Then, from a cross-site test page you control, fire (a) a POST
   form, (b) a top-level GET navigation, (c) an image/script subresource GET,
   each against a harmless state-changing endpoint on your own test account,
   and observe in the proxy whether the cookie was attached. Signals map
   directly to Lax vs Strict vs None/default behaviour.
10. Hunt on-site gadgets and sibling domains. Search the target site for
    client-side redirects (JS that reads a URL parameter and sets
    `location`), open-redirect parameters, and any XSS or arbitrary-request
    primitive on any subdomain sharing the site. Signal: a gadget that turns
    a cross-site landing into a same-site secondary request defeats Strict.
11. Build the end-to-end PoC last. Only after a bypass is confirmed in the
    proxy, generate the exploit HTML (Burp CSRF PoC generator or hand-written
    form), host it on a test origin you control, and load it in a browser
    logged in as your own victim test account. Confirm the state change
    happened. This is the proof; proxy-only acceptance is not enough when
    browser cookie rules are part of the defence.

## Test cases — one numbered entry per lab

### 1. CSRF vulnerability with no defenses — Apprentice

- Technique taught: baseline CSRF against an action with no token, no
  SameSite protection, and no Referer check.
- Steps: (1) Log in as your test user and change the account email normally;
  capture `POST /my-account/change-email`. (2) Confirm no token parameter or
  anti-CSRF cookie is involved. (3) Generate a CSRF PoC (auto-submitting
  hidden form posting the new email) and host it on the exploit/test origin.
  (4) Load it in a browser logged in as the victim test account; confirm the
  email changed. Use a fresh email address for the final PoC if you already
  changed your own during testing, since duplicate addresses are rejected.
- Key request shape: plain `POST` form, `email=<attacker-controlled>`, no
  token. Auto-submit with `document.forms[0].submit()`.

### 2. CSRF where token validation depends on request method — Practitioner

- Technique taught: token checked on POST but skipped on GET.
- Steps: (1) Capture the email-change POST including its `csrf` parameter.
  (2) In Repeater, change the method to GET, move parameters to the query
  string, and drop the token. (3) If the GET succeeds, deliver the attack as
  a GET form (or a plain link/image URL) from the cross-site page.
- Key payload shape: `GET /my-account/change-email?email=<attacker>` with no
  `csrf` parameter; or a `<form method="GET">` posting the email field only.

### 3. CSRF where token validation depends on token being present — Practitioner

- Technique taught: validation runs only when the token parameter exists.
- Steps: (1) Capture the POST with `csrf`. (2) Change the token value:
  expect rejection. (3) Delete the `csrf` parameter entirely (not just empty
  it): expect acceptance. (4) Build the PoC form without any token field.
- Key distinction: an empty `csrf=` value is usually still validated and
  rejected; complete omission is the bypass. Test both.

### 4. CSRF where token is not tied to user session — Practitioner

- Technique taught: any valid token from the global pool is accepted for
  any session.
- Steps: (1) Log in as attacker account, load the email-change form, copy
  its `csrf` token. (2) In Repeater, replay the victim session's request
  with the attacker's token: acceptance confirms the flaw. (3) Embed the
  attacker's token as a hidden field in the cross-site PoC form.
- Key payload shape: normal POST form including `csrf=<attacker's valid
  token>` plus the victim-action parameters.

### 5. CSRF where token is tied to non-session cookie — Practitioner

- Technique taught: token is validated against a separate cookie (e.g.
  `csrfKey`) rather than the session cookie, so an attacker who can set that
  cookie in the victim's browser can pair it with their own token.
- Steps: (1) Capture the request and note the token parameter plus the
  accompanying non-session cookie. (2) Confirm the token validates against
  that cookie, not the session: replay with mismatched session/token pairs.
  (3) Find any cookie-setting behaviour on the target or a same-domain
  application (e.g. a search or preference feature that reflects a value
  into `Set-Cookie`, or an OAuth/social-login flow that issues a fresh
  session). (4) Chain: first make the victim's browser set the attacker's
  cookie value (via the cookie-setting feature), then submit the CSRF form
  carrying the matching token.
- Key request shape: `Cookie: session=<victim>; csrfKey=<attacker-chosen>`
  with `csrf=<token matching csrfKey>`.

### 6. CSRF where token is duplicated in cookie — Practitioner

- Technique taught: double-submit defence with no server-side state — the
  server only checks that the token parameter equals the token cookie.
- Steps: (1) Capture the request; note the same value appears as both a
  `csrf` cookie and a `csrf` body parameter. (2) Confirm by inventing a
  fresh value and sending it in both places: acceptance proves no
  server-side record is consulted. (3) Find cookie-setting behaviour to
  plant the invented cookie value in the victim's browser, then submit the
  PoC form with the same invented value as the parameter. (4) If the token
  format is checked, invent a value in the required format.
- Key payload shape: attacker-invented token `T`, planted as cookie
  `csrf=T`, submitted as body parameter `csrf=T`.

### 7. SameSite Lax bypass via method override — Practitioner

- Technique taught: Lax sends cookies on top-level GET navigations, and
  frameworks that honour method-override parameters let a GET form act as a
  POST server-side.
- Steps: (1) Confirm the session cookie is `SameSite=Lax` (explicit or
  browser default) and the action endpoint honours a method override. (2)
  Build a cross-site `<form method="GET">` targeting the action URL with a
  hidden `_method=POST` field (Symfony-style; try framework equivalents such
  as `X-HTTP-Method-Override` style parameters where applicable) plus the
  action parameters. (3) The victim's top-level GET navigation carries the
  cookie; the server routes it as POST and performs the action.
- Key payload shape: GET form with `_method=POST`, `recipient`, `amount`
  (or the target action's parameters). Also test a plain script-driven
  top-level navigation (`document.location = <action URL with query>`) when
  the endpoint accepts GET directly.

### 8. SameSite Strict bypass via client-side redirect — Practitioner

- Technique taught: Strict blocks cookies on cross-site requests, but a
  client-side redirect gadget on the target site produces a same-site
  secondary request that carries all cookies.
- Steps: (1) Find a page on the target site whose JavaScript reads a URL
  parameter and redirects the browser (DOM-based open redirect). (2) Craft
  a URL on the target site whose redirect parameter points at the
  state-changing action URL (with parameters). (3) Deliver the gadget URL
  cross-site; the victim lands on the target site, the script redirects
  same-site, and the action request carries the Strict cookie. Note:
  server-side redirects do NOT work for this — browsers still treat the
  follow-on request as cross-site in origin.
- Key payload shape: `https://target/redirect-page?url=<action URL>` where
  the redirect is performed by client-side script.

### 9. SameSite Strict bypass via sibling domain — Practitioner

- Technique taught: same-site is broader than same-origin; an XSS (or other
  arbitrary-request primitive) on any subdomain of the same site defeats
  Strict for every domain in the site.
- Steps: (1) Enumerate sibling subdomains of the target site. (2) Find an
  XSS or request-forging primitive on a sibling (e.g. reflected input in a
  sibling app). (3) From the sibling origin, issue the state-changing
  request to the target domain: same-site, so Strict cookies attach. (4)
  The same principle applies to cross-site WebSocket hijacking where the
  target supports WebSockets.
- Key payload shape: script executing on `https://sibling.example.com`
  issuing a request to `https://target.example.com/<action>`.

### 10. SameSite Lax bypass via cookie refresh — Practitioner — RETIRED (August 2026)

- Status: removed from the Academy in August 2026 together with its theory
  section ("Bypassing SameSite Lax restrictions with newly issued cookies").
  The SameSite page fetched on 2026-11-14 no longer contains this section.
  Kept here as a historical technique; verify current browser behaviour
  before relying on it.
- Technique taught (historical): Chrome's Lax-by-default behaviour included
  a short grace window (about two minutes) after a cookie was newly issued,
  during which the cookie was sent even on cross-site POSTs, to avoid
  breaking SSO flows. The grace applied to cookies that received Lax by
  default, not to cookies explicitly set `SameSite=Lax`.
- Steps (as historically taught): (1) Find a flow that issues a fresh
  session cookie (e.g. re-running an OAuth/social login while already
  logged in). (2) Trigger that flow for the victim so a new cookie is set.
  (3) Within the grace window, submit the cross-site POST CSRF form; the
  fresh cookie attaches despite Lax. Do not assume this still works in
  current browsers — re-test empirically.

### 11. CSRF where Referer validation depends on header being present — Practitioner

- Technique taught: Referer checked only when present; omitting it skips
  validation.
- Steps: (1) In Repeater, confirm a wrong-domain `Referer` is rejected but
  a request with no `Referer` is accepted. (2) Host the PoC with a meta
  referrer policy that suppresses the header: `<meta name="referrer"
  content="never">` (equivalently `no-referrer`). (3) The victim's browser
  submits the form without a `Referer` header and the action succeeds.
- Key payload: PoC page containing the meta tag plus the normal auto-submit
  form. Alternative suppressions: `rel="noreferrer"` on links, or a
  `Referrer-Policy` response header of `no-referrer` on the exploit page.

### 12. CSRF with broken Referer validation — Practitioner

- Technique taught: naive Referer matching (prefix or substring) can be
  satisfied from an attacker-controlled URL.
- Steps: (1) In Repeater, probe matching behaviour: try a `Referer` of
  `https://target.example.attacker.example/...` (prefix match) and
  `https://attacker.example/?target.example` (substring match) and see
  which is accepted. (2) Host the PoC at the matching URL shape. (3) For
  the query-string variant, browsers strip the query from `Referer` by
  default, so serve the exploit with `Referrer-Policy: unsafe-url` to force
  the full URL (including query) to be sent.
- Key payload shapes: `http://vulnerable-website.com.attacker-website.com/
  csrf-attack` (prefix); `http://attacker-website.com/csrf-attack?
  vulnerable-website.com` (substring) + `Referrer-Policy: unsafe-url`.

## Bypass library — grouped by defense

### CSRF token defences

- Remove the token parameter entirely (presence-dependent validation).
  Empty value usually fails; omission succeeds.
- Switch method POST→GET (method-dependent validation); also try PUT/DELETE
  and other verbs the endpoint may accept without validation.
- Reuse a token from another session or another of your own accounts
  (token not tied to session / global pool).
- Pair your own token with a planted non-session cookie (token tied to
  `csrfKey`-style cookie). Plant via any cookie-setting feature on the same
  domain, including other applications under the same DNS domain with
  suitable cookie scope.
- Double submit: invent a token, plant it as the cookie via cookie-setting
  behaviour, submit the same value as the parameter. Match the expected
  token format if one is enforced.
- Token in a header: check whether the header check can be avoided by
  sending the token as a parameter instead, or vice versa, and whether a
  simple cross-site request can set the header at all (it cannot set
  custom headers without a preflight — but a same-site gadget can).

### SameSite cookie defences

- Lax + GET-accepting endpoint: top-level GET navigation carries the cookie
  (`document.location`, plain link, GET form).
- Lax + method override: GET form with `_method=POST` (or framework
  equivalent) so the server treats the cookie-carrying GET as a POST.
- Strict + client-side redirect gadget: land on the target site, let its
  own script redirect same-site to the action URL. Server-side redirects do
  not achieve this.
- Strict/Lax + sibling domain XSS: execute script on any subdomain of the
  same site; requests to the target domain are same-site.
- `SameSite=None` or missing attribute: no bypass needed for cookie
  attachment (Chrome defaults to Lax, so verify empirically; other browsers
  may still send). Note `SameSite=None` requires `Secure`.
- Scheme matters: `http://` to `https://` (or vice versa) on the same host
  counts as cross-site. Test both schemes where the target serves both.
- Historical: newly-issued-cookie Lax grace window (see lab 10, retired).

### Referer defences

- Suppress the header: `<meta name="referrer" content="never">`,
  `rel="noreferrer"`, or a `no-referrer` policy on the exploit page.
- Prefix match: host the exploit at
  `https://<target-domain>.<attacker-domain>/...`.
- Substring match: host at `https://<attacker-domain>/?<target-domain>` and
  serve with `Referrer-Policy: unsafe-url` so the query survives.
- Also test: `Origin` header variants (some defences check `Origin`
  instead), missing `Origin` on same-origin GETs, and null `Referer` values
  from sandboxed iframes (`<iframe sandbox>` sends `Referer: null` in some
  browsers — test whether the server treats the literal string "null" as
  absent or as a failing value).

## Payloads — grouped functional payload strings/request shapes

Auto-submit POST form (baseline):

```html
<html><body>
<form action="https://TARGET/my-account/change-email" method="POST">
<input type="hidden" name="email" value="attacker@evil.example" />
</form>
<script>document.forms[0].submit();</script>
</body></html>
```

GET self-contained (img / navigation):

```html
<img src="https://TARGET/email/change?email=attacker@evil.example">
<script>document.location='https://TARGET/account/transfer?recipient=x&amount=1';</script>
```

Method override (Lax bypass):

```html
<form action="https://TARGET/account/transfer-payment" method="GET">
<input type="hidden" name="_method" value="POST">
<input type="hidden" name="recipient" value="attacker">
<input type="hidden" name="amount" value="100">
</form>
```

Referer suppression + broken validation:

```html
<meta name="referrer" content="never">
<!-- prefix: https://TARGET.attacker.example/csrf-attack -->
<!-- substring: https://attacker.example/csrf-attack?TARGET -->
<!-- serve exploit with: Referrer-Policy: unsafe-url -->
```

Double-submit / non-session-cookie pairing (request shape):

```
Cookie: session=<victim>; csrf=<invented-T>
Body: csrf=<invented-T>&email=attacker@evil.example
```

## Impact notes — what a confirmed finding proves

A confirmed CSRF proves an attacker can make a victim's browser perform a
state-changing action with the victim's privileges, with no victim interaction
beyond visiting attacker-controlled content (or clicking a link). Email-change
CSRF typically chains to full account takeover via password reset. Privileged-
user CSRF can compromise application data and functionality. SameSite and
Referer bypasses matter because they show the deployed defence does not hold
in real browsers; token flaws matter because the token is the primary defence
and its failure is usually systematic across endpoints. Always confirm with a
real browser PoC against your own victim account, not only proxy replays.

## Safe-testing notes — own test accounts/flows only, no real-money manipulation, no destructive agent actions on live systems, race tests bounded (no DoS-scale concurrency), no real PII exfiltration

- Use only your own attacker and victim test accounts. Never deliver a PoC
  to a real user, employee, or admin.
- Prefer harmless actions for proof (change your own test account's email to
  an address you control, toggle a non-sensitive setting). Do not move real
  money, delete real data, or change real users' credentials.
- Host PoCs only on origins you control (your own test server or the
  authorized lab exploit server). Do not place PoCs on public sites, comment
  sections, or shared pages.
- When testing cookie-setting chains, only set cookies for domains in scope.
- Record the browser, version, and cookie attributes observed; SameSite
  behaviour is browser-dependent and findings must state the tested browser.

## Coverage — labs enumerated (count), pages fetched, gaps

- Labs enumerated: 12 (1 Apprentice, 11 Practitioner), matching the brief
  and corroborated by multiple secondary lab listings. Lab 10 is RETIRED
  (August 2026) and marked as such; 11 labs are current as of 2026-11-14.
- Pages fetched (official, 2026-11-14): CSRF main page, token-validation
  page, SameSite page, Referer page, all-labs listing. Official lab
  solution text was additionally available via search snippets for labs 1,
  3, and 12.
- Gaps (recorded, not invented): individual lab pages for labs 2, 4–9, 11
  were not individually fetched; their steps are distilled from the
  official theory pages (which describe each flaw class and its bypass in
  full) plus corroborating secondary listings. The all-labs page's lab rows
  did not render in the text fetch, so lab levels for labs 3–9 and 11 rest
  on the brief + secondary listings (Practitioner). The cookie-refresh lab
  content is historical; its theory section no longer exists on the official
  site. No lab was attempted or solved; no PortSwigger account was created.
