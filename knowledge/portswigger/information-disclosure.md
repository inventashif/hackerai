# Information Disclosure

Reference only. This file distills PortSwigger Web Security Academy learning
material into reusable test cases. It never grants authorization for any
target. Test only systems you own or are explicitly authorized to test. Treat
anything you find as sensitive: do not retain, share, or act on real secrets
or real personal data — record only that a disclosure exists and what class
of data it exposes, then report it.

## Sources — official topic page URL(s) + date read (2026-11-14)

- https://portswigger.net/web-security/information-disclosure — "Information
  disclosure vulnerabilities" (definition, examples, how disclosures arise,
  impact/severity assessment, prevention). Fetched in full 2026-11-14.
- Lab inventory (5 labs, names + levels) per the distillation brief,
  corroborated by multiple secondary lab listings and walkthrough summaries
  surfaced via web search on 2026-11-14, which agree unanimously on all five
  labs and their levels. Individual lab pages were not fetched; lab steps
  below are test procedures derived from the official theory page plus
  corroborated lab descriptions.
- Supporting official detail: the TRACE/header behaviour behind lab 4 and
  the `.git`/version-history behaviour behind lab 5 are described
  consistently across the corroborating listings; the underlying mechanisms
  (verbose errors, debug pages, backup files, robots/directory listings)
  are all named on the official theory page itself.

## When and where to test — features/flows/contexts, when each test applies

Test for disclosure on every surface, not just "sensitive" pages. Leaks are
most valuable when they supply the missing parameter for the next attack
(a version, a secret, a path, a header name, a password), so treat every
unexpected response detail as a lead.

- Error paths: every parameter, with invalid types, out-of-range values,
  and malformed input. Verbose errors leak frameworks, versions, paths,
  queries, and internal logic.
- Debug/diagnostic surfaces: `/cgi-bin/`, `phpinfo`, health/status/debug
  endpoints, error pages, stack traces, profiling pages, actuator/debug
  routes left enabled in production.
- Source and config exposure: HTML comments, JS files, source maps,
  `robots.txt`, directory listings, backup files (`~`, `.bak`, `.old`,
  `.swp`, timestamped copies), hidden directories, exposed version-control
  metadata (`.git/`, `.svn/`, `.hg/`).
- Response metadata: headers (server/version, internal IPs, custom headers
  added by proxies/front-ends), cookies, verbose API error bodies, GraphQL
  errors, differences between error responses (enumeration via distinct
  messages/timing).
- Behavioural leaks: login/registration/password-reset responses that differ
  for valid vs invalid users; resource-exists vs not-exists differences;
  timing differences.
- Cross-user data: any endpoint that returns data about other users, or
  returns more fields than the UI displays (over-exposed API responses).

Apply the error-message tests everywhere input is processed. Apply the
debug/backup/VCS tests during recon on every host. Apply the TRACE/header
test wherever an admin or internal function is gated by network/header
checks. Severity rule from the official page: technical detail alone is
usually low severity unless you can show what an attacker does with it —
except when the leaked data is itself sensitive (credentials, keys, personal
or financial data), which warrants attention on its own.

## Detection probes — ordered minimal-to-deep probes with expected signals

1. Read what is already public. Fetch the homepage and key pages; view
   source; read HTML comments, hidden fields, JS files, and source maps.
   Signal: internal URLs, debug-page references, credentials, API keys,
   internal hostnames.
2. Read `robots.txt`, `sitemap.xml`, and well-known paths. Request
   `/robots.txt`, `/.well-known/`, and common metadata paths. Signal:
   disallowed paths that name hidden directories or admin areas.
3. Trigger errors deliberately. Send a non-numeric value to a numeric
   parameter, an overlong string, a malformed JSON body, a bad content type.
   Signal: stack traces, framework/version strings, SQL fragments, file
   paths, internal hostnames.
4. Probe debug surfaces. Request common debug/diagnostic paths and any URL
   found in comments or JS (e.g. `phpinfo`-style pages under `/cgi-bin/`).
   Signal: environment variables, config values, secret keys.
5. Probe backup files. For each discovered path, try backup suffixes and
   prefixes (`.bak`, `~`, `.old`, `.swp`, `.save`, timestamped copies) and
   the `/backup` directory. Signal: source code, credentials, config.
6. Probe version control. Request `/.git/HEAD`, `/.git/config`,
   `/.git/logs/HEAD` (read-only, header/status checks first). Signal: 200
   responses or directory listings indicate an exposed repository; history
   may contain removed secrets.
7. Probe HTTP methods. Send `OPTIONS` and `TRACE` to key endpoints
   (especially admin/internal ones). Signal: `TRACE` echoes the request as
   received, revealing headers added by front-ends/proxies (e.g. custom
   authorization headers) — the missing parameter for a bypass.
8. Compare error behaviour. For login, registration, reset, and resource
   lookup, compare responses for valid vs invalid inputs (status, body,
   timing, headers). Signal: distinct responses enable enumeration.
9. Compare authenticated vs unauthenticated responses. Request the same
   resources with and without a session, and as different test users.
   Signal: data about other users, extra fields, or internal data in
   responses the UI never shows.
10. Chain the leak. For each disclosure, ask: does it name a version with a
    known vulnerability, a secret that unlocks another function, a header
    that gates an admin panel, or a password for an account? Only pursue
    the chain on authorized test systems, with test accounts.

## Test cases — one numbered entry per lab

### 1. Information disclosure in error messages — Apprentice

- Technique taught: verbose errors reveal the framework and version.
- Steps: (1) Browse to a product page with a numeric `productId` parameter.
  (2) Replace the value with a non-numeric string (e.g. `productId=abc`).
  (3) Read the error response: a full stack trace names the framework and
  version (in the lab, an Apache Struts 2 version). (4) Record the exact
  version string; that is the finding's payload. In real testing, check
  whether the disclosed version has known vulnerabilities before claiming
  severity.
- Key probe: type confusion on any numeric parameter; malformed input on
  any typed field. Expected signal: stack trace / framework banner in the
  error body.

### 2. Information disclosure on debug page — Apprentice

- Technique taught: a debug page left accessible discloses environment
  variables including secrets.
- Steps: (1) View the homepage source (or crawl with a proxy) and look for
  comments or links naming a debug page. (2) Visit the debug page (in the
  lab, a `phpinfo`-style page under `/cgi-bin/`). (3) Search the page for
  environment variables; note the secret key variable (`SECRET_KEY`).
  (4) Record the variable name and the fact of exposure; do not reuse or
  retain real secret values found on live systems.
- Key probe: HTML comments → debug URL → environment dump. Generalize to
  any `/debug`, `/status`, `/health`, `/info`, actuator, or profiling
  endpoint reachable without authorization.

### 3. Source code disclosure via backup files — Apprentice

- Technique taught: backup files in a hidden directory expose source code
  containing hard-coded credentials.
- Steps: (1) Read `/robots.txt`; note the disallowed `/backup` directory.
  (2) Request the directory listing (or guess/derive the backup filename
  from the application's file naming). (3) Download the backup file and
  read the source: a database password is hard-coded in it. (4) Record the
  file path and the class of secret exposed; do not use real credentials
  found this way on live systems.
- Key probes: `/robots.txt` → `/backup/` → backup filename variants
  (`*.bak`, `*~`, `*.old`, `*.swp`). Also try appending backup suffixes to
  known source/config filenames.

### 4. Authentication bypass via information disclosure — Apprentice

- Technique taught: the `TRACE` method echoes the request including headers
  added by the front-end, revealing a custom header that gates the admin
  interface; forging that header bypasses the check.
- Steps: (1) Attempt to access the admin panel directly; note it is
  blocked. (2) Send `TRACE /admin` and inspect the echoed request: a
  front-end-added header (in the lab, `X-Custom-IP-Authorization`) appears,
  carrying the client's IP as seen by the back-end. (3) Replay the admin
  request with that header forged to a trusted value (loopback, e.g.
  `127.0.0.1`). (4) Confirm admin access with your test account and perform
  the authorized test action (in the lab, deleting the test user `carlos`).
- Key request shapes:
  - `TRACE /admin HTTP/1.1` → response echoes headers including the custom
    header name and format.
  - `GET /admin` with `X-Custom-IP-Authorization: 127.0.0.1` (header name
    and trusted value as revealed by the TRACE echo on the target).

### 5. Information disclosure in version control history — Practitioner

- Technique taught: an exposed `.git` directory lets an attacker read
  version history, including secrets removed from the current code.
- Steps: (1) Confirm `.git` exposure: request `/.git/HEAD` and
  `/.git/config` (read-only). (2) Retrieve the repository metadata and
  reconstruct history (e.g. with a git-dumper style tool against the
  authorized test target, or manual object retrieval). (3) Inspect commit
  history and diffs for credentials: an administrator password present in
  an older commit but removed later. (4) Use the recovered credential only
  on the authorized test system (in the lab, log in as administrator and
  delete the test user `carlos`). On live systems, report the exposure and
  the class of secret; do not retain or reuse real credentials.
- Key probes: `/.git/HEAD`, `/.git/config`, `/.git/logs/HEAD`,
  `/.git/index`; then history/diff review. Also check `.svn/` and `.hg/`
  equivalents.

## Bypass library — grouped by defense

Information disclosure is usually the enabler rather than the bypass
itself; the "bypasses" here are the ways a leak defeats a downstream
control:

- Header-gated admin functions: `TRACE` echo reveals the front-end header
  name/format; forge it with a trusted value (loopback IP). Also test
  `X-Forwarded-For` and similar proxy headers where the back-end trusts
  them — only on authorized targets, and only with values the disclosure
  itself revealed.
- Version-gated exploitability: a disclosed framework/version with a known
  CVE converts a "low" leak into a working exploit path. Always verify the
  version is actually vulnerable before claiming this.
- Credential reuse from history/backups: passwords/keys found in `.git`
  history or backup files may still be valid. On test systems, verify by
  logging in as the test account; on live systems, report without using.
- Hidden-path discovery: `robots.txt`, directory listings, JS files, and
  comments name paths the UI hides. Enumerate from those sources before
  brute-forcing.
- Enumeration via distinct responses: different error messages, statuses,
  or timings for valid vs invalid users/resources let an attacker build a
  valid-user list for credential attacks. Test by comparing paired
  responses; report the differential, not harvested usernames.

## Payloads — grouped functional payload strings/request shapes

Error elicitation:

```
GET /product?productId=abc          (non-numeric into numeric field)
GET /product?productId=99999999999  (out of range)
POST /api/item  {"id": <malformed JSON>}   (parser error)
Content-Type: text/plain with JSON body    (content-type error)
```

Discovery paths (read-only GETs):

```
/robots.txt
/sitemap.xml
/backup/
/.cgi-bin/phpinfo.php        (and any debug URL found in comments/JS)
/.git/HEAD  /.git/config  /.git/logs/HEAD  /.git/index
/.svn/entries  /.hg/hgrc
<known-file>.bak  <known-file>~  <known-file>.old  <known-file>.swp
```

Method/header probes:

```
OPTIONS /admin
TRACE /admin
GET /admin  +  X-Custom-IP-Authorization: 127.0.0.1   (name/value from TRACE echo)
```

## Impact notes — what a confirmed finding proves

A confirmed disclosure proves the application hands an attacker information
it should not have. Direct impact applies when the data itself is sensitive
(credentials, keys, personal/financial data, source code with secrets).
Indirect impact applies when technical detail enables the next attack
(version → known exploit; header name → admin bypass; history password →
account access). The official guidance is explicit: focus on impact and
exploitability, not the mere presence of a leak — demonstrate the chain or
state plainly that the data is sensitive in its own right. A version string
for a fully patched framework is a weak finding; the same string for a
vulnerable version, or a live secret, is strong.

## Safe-testing notes — own test accounts/flows only, no real-money manipulation, no destructive agent actions on live systems, race tests bounded (no DoS-scale concurrency), no real PII exfiltration

- Do not retain, share, publish, or reuse real secrets, credentials, keys,
  or personal data found during testing. Record the location and class of
  data only, redact values in notes/reports, and notify the owner through
  the authorized channel.
- Version-control retrieval: only reconstruct repositories on authorized
  test systems. On live systems, confirm exposure minimally (status/headers
  of well-known metadata paths) and report; do not bulk-download history.
- Do not use recovered credentials to access real accounts or admin
  functions beyond what the authorization explicitly permits; prefer
  reporting the exposure and letting the owner rotate the secret.
- Keep discovery probing rate-limited and targeted; do not run aggressive
  directory brute-force against production.
- No destructive actions: do not delete users, data, or configuration as
  "proof" on live systems. Lab-style proof actions (deleting a test user)
  belong only in lab/test environments.

## Coverage — labs enumerated (count), pages fetched, gaps

- Labs enumerated: 5 (4 Apprentice, 1 Practitioner), matching the brief and
  unanimous across all corroborating listings. No additions, removals, or
  renames found.
- Pages fetched (official, 2026-11-14): the information-disclosure main
  topic page in full.
- Gaps (recorded, not invented): individual lab pages and the "Exploiting
  information disclosure" sub-page were not fetched (rate limiting on
  further page opens during this run). Lab steps are test procedures
  grounded in the official theory page and unanimous corroborating lab
  descriptions. Exact lab-internal values (framework version string,
  header name, file paths) are as reported across the corroborating
  listings and should be re-confirmed against the live lab page before
  use. No lab was attempted or solved; no PortSwigger account was created.
