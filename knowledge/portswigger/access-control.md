# Access Control Vulnerabilities

Reference-only distillation of PortSwigger Web Security Academy material.
This never grants authorization for any target. All techniques below assume
testing against your own accounts on a target you are authorized to test.

## Sources

Official PortSwigger Web Security Academy pages, read 2026-11-14:

- Access control topic page (read in full via page fetch):
  `https://portswigger.net/web-security/access-control/`
- Testing for IDORs (Burp documentation, official-page excerpts):
  `https://portswigger.net/burp/documentation/desktop/testing-workflow/vulnerabilities/access-controls/testing-for-idors`
- Testing for privilege escalation (Burp documentation, official-page
  excerpts):
  `https://portswigger.net/burp/documentation/desktop/testing-workflow/vulnerabilities/access-controls/privilege-escalation`
- Testing for parameter-based access control (Burp documentation,
  official-page excerpts):
  `https://portswigger.net/burp/documentation/desktop/testing-workflow/vulnerabilities/access-controls/param-based-access-control`
- Learning path listing (official-page excerpts, used to verify lab names
  and levels):
  `https://portswigger.net/web-security/learning-paths/server-side-vulnerabilities-apprentice`
- Individual lab pages (official-page excerpts; full URLs in Coverage).

## When and where to test

Access control decides *what an authenticated user may do*. Three shapes:

- **Vertical privilege escalation:** a low-privileged user reaches
  admin-only functionality (admin panels, user management, role changes).
  Test every admin URL, admin API endpoint, and privileged action with a
  low-privileged session.
- **Horizontal privilege escalation:** one user reaches another user's
  data or actions at the same privilege level (account pages, orders,
  documents, API keys, chat transcripts). Test every request that names
  a user or object ID.
- **Context-dependent controls:** multi-step flows, method-specific rules,
  Referer checks, location checks — controls applied to *some* steps,
  methods, or entry points but not others.

Where to look:

- URLs and parameters naming users/objects: `?id=`, `/my-account`,
  `/users/<id>`, order/document/message IDs, GUIDs, filenames with
  incrementing numbers.
- Cookies, hidden fields, and headers carrying role/privilege state
  (`Admin=false`, `roleid`, `role=1`, `admin=true`).
- Admin functionality disclosed in `robots.txt`, JavaScript, sitemaps,
  error messages, or HTML comments.
- Multi-step processes (wizards, confirmations, role-change flows) where
  each step must be checked individually.
- Front-end/back-end splits: WAFs, reverse proxies, or frameworks that
  apply URL rules in one layer and route in another.

**Two-account differential testing is the core method for this lane.**
You need a high-privileged account and a low-privileged account (both
yours). Capture the privileged request, replay it with the low-privileged
session, and compare. PortSwigger's own guidance is exactly this: log in
as each account in turn, replay the same request, and check whether the
low-privileged user gets the data or the action succeeds. For horizontal
testing you need two same-level accounts: capture account A's request,
swap in account B's identifiers, and see whether A's session can read or
change B's data. Never test with a real user's identifiers — only your
own two accounts.

## Detection probes

Ordered minimal to deep.

1. **Direct URL probe.** Request admin/panel URLs unauthenticated and as
   a low-privileged user (`/admin`, `/administrator-panel`, paths from
   `robots.txt`). Note status codes and whether the *body* differs from
   the denial page.
2. **Disclosure probe.** Read `robots.txt`, page source, and all loaded
   JavaScript for admin URLs, API paths, and internal endpoints. Unpredictable
   URLs are only secret until disclosed once.
3. **Parameter probe.** On your own account page, find every parameter
   that names you (`id`, `user`, `username`, `accountId`). Change it to
   your second test account's identifier. A 200 with the other account's
   data is horizontal escalation; check redirect responses too — the
   sensitive body may ride inside a 302.
4. **Role-parameter probe.** Inspect cookies, hidden fields, and JSON
   responses for role state (`Admin`, `roleid`, `role`, `isAdmin`).
   Flip boolean/enum values and replay; add role fields to profile-update
   requests (e.g. `"roleid":2` in a JSON email-change body) and see
   whether the stored role changes.
5. **Unpredictable-ID probe.** When IDs are GUIDs/UUIDs, hunt for the
   other account's ID in public places: author links on blog posts,
   comments, reviews, profile pages, messages. An unguessable ID that is
   published anywhere is not a control.
6. **Method probe.** For a denied privileged action, replay the request
   with a different method (POST → GET, or a nonsense method like
   `POSTX`). If the control is method-scoped, another method may skip it
   while the handler still runs.
7. **Header-override probe.** If a front-end blocks a path, try
   `X-Original-URL: /admin` and `X-Rewrite-URL: /admin` with a permitted
   request-line path (`GET /`). A back-end framework that honours the
   header will route to the blocked path.
8. **URL-normalization probe.** Try path variants the front-end may not
   match but the back-end resolves identically: capitalization
   (`/ADMIN`), trailing slash (`/admin/`), suffixes (`/admin.json`,
   Spring suffix-pattern matching), encoded characters, double slashes.
9. **Multi-step probe.** Walk a privileged multi-step flow as the admin,
   capturing each step. Replay each step's request individually with the
   low-privileged session, skipping earlier steps. A step with no check
   of its own is exploitable in isolation.
10. **Referer probe.** If an action seems to depend on navigation flow,
    replay it with a forged `Referer` header pointing at the admin page,
    and with the header absent. A Referer-only control is trivially
    forged.
11. **Static-file probe.** For user content served from static URLs
    (transcripts, exports, uploads), test sequential/predictable
    filenames directly. If `transcript-2.txt` is yours, `transcript-1.txt`
    may be another user's.

## Test cases

### 1. Unprotected admin functionality — Apprentice

- **Technique taught:** admin panels with no access check at all,
  disclosed by `robots.txt`.
- **Steps:** fetch `/robots.txt`; the `Disallow` line names the admin
  panel path (`/administrator-panel`). Browse to it unauthenticated and
  use the delete-user function directly.
- **Key signal:** `Disallow` entries naming sensitive paths; admin
  functionality reachable with no session.

### 2. Unprotected admin functionality with unpredictable URL — Apprentice

- **Technique taught:** security by obscurity fails when the "secret" URL
  is disclosed in client-side code.
- **Steps:** review the home page source / JavaScript; a script discloses
  the admin panel URL. Load it directly and use it — no authentication
  is required.
- **Key signal:** admin URLs in JS bundles, HTML comments, or sitemaps.

### 3. User role controlled by request parameter — Apprentice

- **Technique taught:** privilege decided by a forgeable cookie.
- **Steps:** browse to `/admin` (denied). Log in with interception on
  responses enabled; the login response sets `Admin=false`. Change the
  cookie to `Admin=true` and reload the admin panel — access is granted.
- **Key payload:** `Cookie: Admin=true` (was `Admin=false`).

### 4. User role can be modified in user profile — Apprentice

- **Technique taught:** mass-assignment-style role change via a profile
  update request.
- **Steps:** log in, update your email address, and observe the response
  contains your `roleid`. Replay the email-update request with
  `"roleid":2` added to the JSON body; the response shows the role
  changed to admin (2). Browse to `/admin`.
- **Key payload:** add `"roleid":2` to the profile-update JSON body.

### 5. User ID controlled by request parameter — Apprentice

- **Technique taught:** the account page renders whichever user's data the
  `id` parameter names — classic horizontal escalation / IDOR.
- **Steps:** log in; the account URL is `GET /my-account?id=wiener`.
  Change `id` to another username (`carlos`, `administrator`); the page
  returns that user's data (including their API key) with a 200.
- **Key payload:** `GET /my-account?id=<other-username>`.

### 6. User ID controlled by request parameter, with unpredictable user IDs — Apprentice

- **Technique taught:** GUID user IDs do not help when the GUID is
  published on the site.
- **Steps:** find a blog post authored by the target user; clicking the
  author name puts their GUID in the URL — note it. Log in, open your
  account page, replace the `id` parameter with the harvested GUID, and
  read the target's API key.
- **Key signal:** GUIDs/UUIDs exposed in author links, comments, reviews,
  or other public content.

### 7. User ID controlled by request parameter with data leakage in redirect — Apprentice

- **Technique taught:** a redirect is not a denial — the sensitive body
  may still be served inside the redirect response.
- **Steps:** log in, send the account request to Repeater, change `id`
  to the target user. The response is a redirect to the home page, but
  its body still contains the target's API key. Read the body, not the
  status code.
- **Key signal:** 302/redirect responses carrying the requested user's
  data in the body.

### 8. User ID controlled by request parameter with password disclosure — Apprentice

- **Technique taught:** horizontal escalation chained into vertical: the
  account page pre-fills the current password, so reading the admin's
  page leaks the admin's password.
- **Steps:** log in, change the `id` parameter to `administrator`, and
  inspect the response in the proxy: it contains the administrator's
  password (masked in the browser input, plaintext in the response).
  Log in as administrator.
- **Key signal:** password values (or other secrets) present in HTML
  source / API responses for other users' pages.

### 9. Insecure direct object references — Apprentice

- **Technique taught:** user content stored at predictable static URLs
  with no per-object check.
- **Steps:** use the live-chat feature, send a message, view the
  transcript: transcripts are text files with incrementing numbers.
  Change the filename to an earlier number (`1.txt`); the transcript
  contains another user's password. Log in with it.
- **Key payload:** sequential filename traversal on static file URLs
  (`/transcripts/1.txt`, `/files/...`).

### 10. URL-based access control can be circumvented — Practitioner

- **Technique taught:** a front-end blocks `/admin`, but the back-end
  framework honours `X-Original-URL`, so the front-end sees a permitted
  path while the back-end routes to the blocked one.
- **Steps:** loading `/admin` is blocked by a plain front-end response.
  In Repeater, change the request line to `GET /` and add
  `X-Original-URL: /invalid` — the application errors on the invalid
  path, proving the back-end reads the header. Set
  `X-Original-URL: /admin` to load the panel; to delete a user, put
  `?username=carlos` on the real query string and set the header to
  `/admin/delete`.
- **Key payloads:** `X-Original-URL: /admin`; `X-Rewrite-URL: /admin`
  (framework-dependent variant).

### 11. Method-based access control can be circumvented — Practitioner

- **Technique taught:** access rules bound to one HTTP method; the handler
  accepts others.
- **Steps:** as admin, capture the promote-user request. Replay it with
  the low-privileged session cookie — denied. Change the method from
  `POST` to a nonsense method (`POSTX`): the denial message changes,
  showing the control is method-scoped. Convert the request to `GET`
  (parameters in the query string); the action now executes as the
  low-privileged user.
- **Key payloads:** method swap `POST` → `GET`; probe method `POSTX` to
  reveal method-scoped handling.

### 12. Multi-step process with no access control on one step — Practitioner

- **Technique taught:** a privileged flow whose checks exist on some steps
  but not the final, state-changing one.
- **Steps:** as admin, walk the role-change flow and capture the
  *confirmation* request. Log in as the low-privileged user, copy that
  user's session cookie into the captured confirmation request, change
  the username to your own, and replay it alone — the promotion
  succeeds because the confirmation step performs no check of its own.
- **Key signal:** any step in a privileged flow that succeeds when
  replayed standalone with a low-privileged session.

### 13. Referer-based access control — Practitioner

- **Technique taught:** admin functionality gated only on the `Referer`
  header, which the client fully controls.
- **Steps:** as admin, capture the promote-user request
  (`/admin-roles?username=carlos&action=upgrade`). As the low-privileged
  user, requesting the URL directly is unauthorized (no Referer). Copy
  the low-privileged session cookie into the captured admin request —
  which carries the admin page as its Referer — change the username to
  your own, and replay: the promotion succeeds.
- **Key payload:** `Referer: <admin-page-URL>` on the privileged request
  with a low-privileged session cookie.

## Bypass library

### Disclosure-based discovery

- `robots.txt` `Disallow` lines, sitemaps, JavaScript bundles, HTML
  comments, error messages, and API documentation all routinely leak
  admin/internal paths. Unpredictable URLs are not access control.

### Parameter-based circumvention

- **Role cookies/fields:** flip `Admin=false` → `true`, `role=1`,
  `roleid` values, `isAdmin` flags in cookies, hidden fields, query
  strings, and JSON bodies.
- **Mass assignment:** add privileged fields (`roleid`, `isAdmin`,
  `admin`) to profile-update / registration requests; the response often
  echoes the stored role, confirming the write.
- **ID swapping:** `id`, `userId`, `accountId`, `username` in URLs, bodies,
  and cookies — swap in your second test account's identifiers on every
  data-bearing request.

### Unpredictable-ID discovery

- GUIDs/UUIDs and random IDs are only safe while unpublished. Harvest
  them from author links, comments, reviews, messages, shared links,
  and API responses that name other users.

### Method override

- Convert POST → GET (query-string parameters); try nonsense methods
  (`POSTX`) to detect method-scoped controls; try `X-HTTP-Method-Override`
  headers where frameworks honour them.

### URL normalization / front-end bypass

- `X-Original-URL` / `X-Rewrite-URL` header overrides.
- Case variants (`/ADMIN`), trailing slash (`/admin/`), suffix tricks
  (`/admin.json`, Spring `useSuffixPatternMatch`), encoded characters,
  double slashes, semicolons — any form the front-end fails to match
  but the back-end normalizes to the protected path.

### Referer forgery

- Replay privileged requests with a forged `Referer` naming the admin
  page; compare absent vs present vs arbitrary Referer values.

### Redirect-body inspection

- Never trust a redirect: read the body of 302/301 responses for the
  data the redirect was supposed to withhold.

### Parameter pollution (context)

- Where a front-end and back-end parse duplicate parameters differently,
  a polluted parameter can smuggle a privileged value past the control
  layer. (Pollution mechanics are covered in depth in `api-testing.md`.)

## Payloads

- `GET /robots.txt`, `/sitemap.xml` — path disclosure.
- `Cookie: Admin=true` / `role=1` / `roleid=2` role flips.
- `"roleid":2` injected into profile-update JSON.
- `GET /my-account?id=<other-user>` / `?id=<harvested-GUID>`.
- `X-Original-URL: /admin`, `X-Rewrite-URL: /admin` with `GET /`.
- Method swaps: `POST` → `GET`; probe `POSTX`.
- `Referer: https://target/admin` forged on privileged requests.
- Path variants: `/ADMIN`, `/admin/`, `/admin.json`, `//admin`,
  `/admin%2f`, `/.;/admin` (framework-dependent — test, don't assume).
- Sequential static files: `1.txt`, `2.txt`, … on transcript/export URLs.

## Impact notes

A confirmed finding in this lane typically proves one of:

- **Vertical privilege escalation** — a low-privileged user performs
  admin actions (user deletion, role promotion, configuration changes).
- **Horizontal privilege escalation / cross-user data access** — one
  user's data (API keys, passwords, documents, messages) readable or
  modifiable by another user.
- **Chained escalation** — horizontal read of an admin credential or
  secret becomes full administrative control (case 8 pattern).

## Safe-testing notes

- Use only your own two accounts (one high-privilege, one
  low-privilege, or two same-level accounts) for every differential
  test. Never substitute a real user's ID, GUID, or username.
- Never delete, modify, or promote real users. In labs the target is a
  fictional `carlos`; on real programs, perform state-changing actions
  only on your own test accounts and objects.
- Stop at PII: if a probe returns another user's data, stop, record the
  minimum needed to prove the flaw, and do not read, copy, or use it.
- Prefer read-only proofs (can you *see* the admin page / the other
  account's data?) over state-changing ones; where a write is needed to
  prove the flaw, write only to your own objects.
- Respect rate limits and do not wordlist-brute-force admin URLs at
  volume on live programs.

## Coverage

- **Labs enumerated: 13** (all labs named in the task brief for this
  category, each verified against official pages).
- **Levels:** verified in retrieved official excerpts for: unpredictable
  URL (Apprentice), role controlled by request parameter (Apprentice),
  unpredictable user IDs (Apprentice), data leakage in redirect
  (Apprentice), password disclosure (Apprentice), method-based
  (Practitioner), multi-step (Practitioner), Referer-based
  (Practitioner). Levels for unprotected admin functionality, role
  modified in profile, user ID controlled by request parameter, IDOR,
  and URL-based access control are taken from the task brief / Academy
  structure (the four context-dependent labs are Practitioner in the
  Academy's structure) and were not captured in the retrieved excerpts.
- **Pages fetched in full:** access control topic page.
- **Pages grounded via official-page search excerpts:** all 13 lab
  pages, the IDOR/privilege-escalation/parameter-based testing docs,
  and the learning path.
- **Gaps (load failures, content not invented):**
  - `browser.open` of the access-control IDOR sub-page failed with an
    upstream 429 rate-limit error; that exact request was not repeated.
    Equivalent grounding was obtained from the official "Testing for
    IDORs" documentation and the topic page.
  - The official "View all access control labs" list page was not
    fetched; lab inventory was verified via the learning path and
    individual lab pages instead.
- **Lab page URLs (verbatim, from search results):**
  - `http://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality/`
  - `https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality-with-unpredictable-url`
  - `https://portswigger.net/web-security/access-control/lab-user-role-controlled-by-request-parameter/`
  - `https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile`
  - User ID controlled by request parameter: lab page URL not captured
    in retrieved results; technique verified via the official "Testing
    for IDORs" documentation, which uses this lab as its worked example
    (`GET /my-account?id=wiener`).
  - `https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-unpredictable-user-ids/`
  - `https://PortSwigger.Net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-data-leakage-in-redirect`
  - `http://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-password-disclosure?ref=learnhacking.io`
  - `https://portswigger.net/web-security/access-control/lab-insecure-direct-object-references`
  - `https://portswigger.net/web-security/access-control/lab-url-based-access-control-can-be-circumvented`
  - `https://portswigger.net/web-security/access-control/lab-method-based-access-control-can-be-circumvented`
  - `http://portswigger.net/web-security/access-control/lab-multi-step-process-with-no-access-control-on-one-step?ref=tevora-threat.ghost.io`
  - `https://portswigger.net/web-security/access-control/lab-referer-based-access-control`
