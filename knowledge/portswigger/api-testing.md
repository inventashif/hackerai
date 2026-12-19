# API Testing Vulnerabilities

Reference-only distillation of PortSwigger Web Security Academy material.
This never grants authorization for any target. All techniques below assume
testing against your own accounts on a target you are authorized to test.

## Sources

Official PortSwigger Web Security Academy pages, read 2026-11-14:

- API testing learning path (official-page excerpts, used to verify the
  topic structure, lab names, and levels — the API topic root and its
  sub-pages were not fetched; see Coverage):
  `https://portswigger.net/web-security/learning-paths/api-testing`
- Individual lab pages (official-page excerpts; full URLs in Coverage).
- Supporting technique grounding: the access-control lab "User role can
  be modified in user profile" (official-page excerpt) for the
  mass-assignment mechanism, and the authentication topic's
  password-reset flow for the server-side parameter pollution context.

## When and where to test

APIs expose the application's real attack surface: endpoints the UI never
shows, parameters the UI never sends, and server-to-server calls the UI
never reveals. Test:

- **API documentation:** interactive docs (Swagger/OpenAPI), machine-
  readable definitions (`openapi.json`, `swagger.json`), and the API
  root itself (`/api`) — docs often expose endpoints and operations
  the UI hides, including destructive ones.
- **Endpoint discovery:** paths observed in proxy history, JavaScript
  bundles, mobile traffic, and error messages; method discovery on
  known endpoints (an endpoint that serves GET may also accept PATCH,
  DELETE, or PUT with no UI ever calling it).
- **Hidden parameters / mass assignment:** update endpoints that
  auto-bind request fields to internal objects — extra fields you add
  may be written straight through (roles, prices, flags, ownership).
- **Server-side parameter pollution (SSPP):** front-end inputs that the
  server embeds unescaped into a server-side API request — query-string
  or REST-path injection that lets you add, override, or truncate the
  internal request's parameters.
- **Versioning:** internal APIs often have multiple versions; an older
  or internal version may expose fields the current one restricts.

## Detection probes

Ordered minimal to deep.

1. **Documentation probe.** Request the API root (`/api`), common
   definition paths (`/openapi.json`, `/swagger.json`, `/api-docs`,
   `/v2/api-docs`, `/v3/api-docs`), and follow links from error
   messages. Interactive docs let you invoke operations directly —
   test only your own objects.
2. **Method probe.** For each known API endpoint, send OPTIONS and read
   the `Allow` header; then try PATCH/PUT/DELETE with your own session.
   An endpoint the UI only GETs may accept state-changing methods.
3. **Content-type probe.** When a method returns a content-type error,
   the error usually names the expected type (e.g.
   `application/json`). Supply it, then an empty body, and read the
   resulting "missing parameter" errors — they enumerate the required
   fields.
4. **Hidden-parameter probe.** On update endpoints, add candidate fields
   (`role`, `roleid`, `isAdmin`, `admin`, `price`, `discount`,
   `userId`, `owner`) to the request body and check whether the
   response (or a subsequent GET) reflects the change. Harvest field
   names from API docs, JS bundles, error messages, and responses that
   echo more fields than the UI shows.
5. **SSPP query-string probe.** In an input that reaches a server-side
   API call (e.g. a username in a forgot-password form), inject a
   URL-encoded `&` (`%26`) with a dummy pair (`%26x=y`). A "parameter
   not supported" error means your input became a separate server-side
   parameter. Then inject a URL-encoded `#` (`%23`): a "field not
   specified" error means the fragment truncated a trailing server-side
   parameter — revealing its existence.
6. **SSPP REST-path probe.** Inject URL-encoded `#` (`%23`) and `?`
   (`%3F`) into a path-embedded input: "invalid route" errors suggest
   the input sits in a server-side URL path and your characters
   truncated it. Try `./` and `../` sequences to confirm path traversal
   within the internal URL.
7. **API-definition recovery (SSPP).** From a confirmed REST-path
   injection, walk `../` sequences outward until the response changes
   (e.g. "not found" = outside the API root), then append definition
   filenames (`openapi.json`) to recover the internal API's endpoint
   map from error messages.
8. **Field brute-force (SSPP).** Once you can inject a server-side
   parameter (e.g. `field`), brute-force its value from a server-side
   variable-name list; 200s vs "invalid field" errors separate valid
   field names. Cross-reference field names found in JavaScript
   (reset-token parameter names, internal field names).
9. **Version probe.** If a field is rejected as unsupported by the
   current API version, traverse to a different version prefix
   (`../../v1/...`) — internal versions may expose it.

## Test cases

### 1. Exploiting an API endpoint using documentation — Apprentice

- **Technique taught:** the API root serves interactive documentation
  that exposes operations the UI never offers — including delete.
- **Steps:** log in, update your email, and find the API request
  (`PATCH /api/user/<you>`). Strip path segments: `/api/user` errors
  (no identifier), but `/api` returns the API documentation. Open it
  in the browser — it is interactive. The docs list a DELETE operation
  taking a username; invoking it with another username deletes that
  user. (On a real target, invoke destructive operations only against
  your own test objects.)
- **Key signals:** `/api` returning documentation; docs exposing
  DELETE/PUT operations absent from the UI.

### 2. Finding and exploiting an unused API endpoint — Practitioner

- **Technique taught:** method discovery on an observed endpoint finds
  an unused, unprotected state-changing operation.
- **Steps:** click a product and note the API request
  (`/api/products/<id>/price`). Send OPTIONS: the response allows GET
  and PATCH. PATCH unauthenticated returns Unauthorized — authenticate
  and retry. A content-type error names `application/json`; send an
  empty JSON object and the error names the missing `price` parameter.
  Send `{"price":0}`: the product price changes to $0, and checkout
  completes at that price.
- **Key payloads:** `OPTIONS` for `Allow`; `PATCH` with
  `Content-Type: application/json` and body `{"price":0}`.

### 3. Exploiting a mass assignment vulnerability — Practitioner

- **Technique taught:** auto-binding of request fields lets you set
  internal object properties the UI never exposes — typically a role
  or privilege flag on a profile-update endpoint.
- **Steps (mechanism, grounded in the Academy's mass-assignment
  sections and the equivalent role-modification lab):** identify an
  update endpoint (profile/email change) and study its request/response
  pair; responses often echo internal fields (e.g. a role ID) that the
  request did not send. Add the privileged field to the request body
  (e.g. `"roleid":2` in the JSON email-change request) and resend; the
  response shows the stored role changed, and the admin panel becomes
  accessible. Where field names are unknown, harvest them from API
  documentation, JavaScript, and error messages, and test candidates
  systematically.
- **Key payload:** extra JSON field in an update request, e.g.
  `{"email":"...","roleid":2}`.
- **Gap note:** the lab's own solution page was not retrievable during
  this distillation (see Coverage). The test case above is grounded in
  the Academy's mass-assignment topic structure (identifying hidden
  parameters; testing mass assignment) and the officially documented
  equivalent technique in the access-control lab "User role can be
  modified in user profile", which uses the identical `"roleid":2`
  mechanism. Lab-specific step wording was not invented.

### 4. Exploiting server-side parameter pollution in a query string — Practitioner

- **Technique taught:** a username embedded unescaped into a server-side
  query string lets you inject extra parameters and truncate the rest.
- **Steps:** trigger a password reset and study `POST /forgot-password`
  plus the related `forgotPassword.js`. Confirm the oracle: an invalid
  username returns `Invalid username`. Inject `&x=y` (URL-encoded):
  `username=administrator%26x=y` returns `Parameter is not supported` —
  your input became a server-side parameter. Inject `#`:
  `username=administrator%23` returns `Field not specified` — the
  fragment truncated a trailing `field` parameter. Inject
  `username=administrator%26field=x%23` → `Invalid field`, confirming
  the parameter name. Brute-force `field` values from the built-in
  server-side variable names list; `username` and `email` return 200.
  Read `forgotPassword.js`: the reset endpoint uses a `reset_token`
  parameter. Set `field=reset_token`:
  `username=administrator%26field=reset_token%23` — the response
  returns the administrator's reset token, which you use at the reset
  endpoint to set a new password.
- **Key payloads:** `administrator%26x=y`, `administrator%23`,
  `administrator%26field=x%23`, `administrator%26field=email%23`,
  `administrator%26field=reset_token%23`.

### 5. Exploiting server-side parameter pollution in a REST URL — Expert

- **Technique taught:** the same pollution, but the input is embedded in
  a server-side URL *path* — traversal plus fragment truncation recovers
  the internal API definition and reaches internal endpoints/versions.
- **Steps:** trigger a reset for `administrator`; study
  `POST /forgot-password` and `forgotPassword.js`. Probe with
  URL-encoded `administrator#` → `Invalid route` (fragment truncated
  trailing path data; the message references an API definition);
  `administrator?` → `Invalid route` (query-string truncation);
  `./administrator` and `../administrator` → `Invalid route` (path
  traversal confirmed). Walk outward with `../` until `../../../../%23`
  returns `Not found` (outside the API root), then request the
  definition: `username=../../../../openapi.json%23` — the error
  reveals the internal endpoint
  `/api/internal/v1/users/{username}/field/{field}`. Inject path
  segments: `username=administrator/field/foo%23` → error (only `email`
  supported); `username=administrator/field/email%23` → works.
  `forgotPassword.js` names the `passwordResetToken` parameter, but
  `field=passwordResetToken` is rejected by the current API version.
  Switch versions via traversal:
  `username=../../v1/users/administrator/field/passwordResetToken%23`
  — the response returns the reset token. Use it at
  `/forgot-password?passwordResetToken=<token>` to reset the password.
- **Key payloads:** `administrator%23`, `administrator%3F`,
  `../administrator`, `../../../../openapi.json%23`,
  `administrator/field/foo%23`, `administrator/field/email%23`,
  `../../v1/users/administrator/field/passwordResetToken%23`.

## Bypass library

### SSPP encodings

- **Query-string injection:** `%26` (`&`) starts a new server-side
  parameter; `%23` (`#`) truncates everything after it; combine as
  `<input>%26<param>=<value>%23` to inject one parameter and drop the
  rest.
- **REST-path injection:** `%23` and `%3F` truncate trailing path data;
  `../` and `./` traverse the internal URL; combine traversal with
  `%23` to land exactly on a chosen internal endpoint.
- **Definition recovery:** traverse outward, then append
  `openapi.json` / `swagger.json` / `api-docs` filenames; error
  messages often leak the internal endpoint map.
- **Version switching:** traverse to a different version prefix
  (`../../v1/...`) when the current version restricts a field.
- **Field discovery:** brute-force injected parameter values from
  server-side variable-name lists; harvest exact field names from
  JavaScript bundles and client-side code.

### Discovery bypasses

- **Method discovery:** OPTIONS `Allow` headers; unauthenticated vs
  authenticated method responses differ (Unauthorized hints the method
  exists but needs a session).
- **Error-driven enumeration:** content-type errors name the expected
  type; missing-parameter errors name required fields; invalid-route
  errors leak endpoint structure. Each error is a map fragment.
- **Documentation at the root:** `/api`, `/api/`, and definition
  filenames often serve docs the UI never links.

### Mass-assignment field guessing

- Harvest from: API docs, JS bundles, responses echoing internal fields,
  error messages. Candidate names: `role`, `roleid`, `role_id`,
  `isAdmin`, `admin`, `is_admin`, `privileges`, `price`, `discount`,
  `balance`, `userId`, `ownerId`, `verified`, `status`.

## Payloads

- `/api`, `/openapi.json`, `/swagger.json`, `/api-docs`, `/v2/api-docs`.
- `OPTIONS` requests; `Allow` header reading.
- `PATCH /api/products/<id>/price` with `{"price":0}`.
- `{"email":"...","roleid":2}` mass-assignment shape.
- SSPP query: `%26x=y`, `%23`, `%26field=<value>%23`.
- SSPP REST: `%23`, `%3F`, `../`, `../../../../openapi.json%23`,
  `<user>/field/<field>%23`, `../../v1/users/<user>/field/<field>%23`.
- JS bundle review: `forgotPassword.js` and equivalents for internal
  parameter names (`reset_token`, `passwordResetToken`).

## Impact notes

A confirmed finding in this lane typically proves one of:

- **Account takeover** — SSPP extraction of another user's password
  reset token (cases 4–5 pattern) ends in full control of the account.
- **Privilege escalation** — mass assignment setting a role/admin flag
  on your own account.
- **Business-logic / financial impact** — unused endpoints changing
  prices, discounts, balances, or order state.
- **Undocumented functionality exposure** — interactive docs or
  definition files exposing destructive operations (delete, admin
  actions) that were never meant to be reachable.

## Safe-testing notes

- Invoke state-changing or destructive API operations only against
  your own test objects and accounts. Never delete or modify real
  users, real products, or real orders.
- SSPP probes must target your own test accounts; if a probe returns
  another user's token or data, stop immediately and record only the
  proof of injection.
- Do not brute-force internal field names at volume on live programs;
  keep wordlists small and targeted, and respect rate limits.
- Price/discount manipulation must be proven on test products in a
  test environment, or by demonstrating the write on your own object
  and reverting it — never complete a real transaction at a
  manipulated price.
- Stop at PII: API responses may echo other users' data; do not read,
  copy, or use it beyond the minimum proof.

## Coverage

- **Labs enumerated: 5** (all labs named in the task brief for this
  category, each verified against official pages).
- **Levels:** verified in the official learning path for: documentation
  endpoint (Apprentice), unused endpoint (Practitioner), mass
  assignment (Practitioner), SSPP query string (Practitioner). The
  SSPP REST URL lab's Expert level is taken from the task brief and
  was not captured in the retrieved excerpts.
- **Pages grounded via official-page search excerpts:** learning path
  and 4 of 5 lab pages (documentation, unused endpoint, SSPP query
  string, SSPP REST URL).
- **Gaps (load failures, content not invented):**
  - The API testing topic root and its sub-pages (API documentation,
    identifying endpoints, mass assignment, SSPP theory) were not
    fetched in this session (upstream 429 rate-limit errors on page
    fetches during this distillation window). Topic-level grounding
    comes from the learning-path structure and the four retrieved lab
    pages, which carry the techniques in full.
  - The mass-assignment lab's own solution page was not retrievable;
    its test case is grounded in the Academy's topic structure and the
    officially documented identical mechanism in the access-control
    lab (see the gap note in test case 3). No lab-specific steps were
    invented.
  - The official "View all API testing labs" list page was not
    fetched; lab inventory was verified via the learning path and
    individual lab pages.
- **Lab page URLs (verbatim, from search results):**
  - `https://portswigger.net/web-security/api-testing/lab-exploiting-api-endpoint-using-documentation`
  - `https://portswigger.net/web-security/api-testing/lab-exploiting-unused-api-endpoint/`
  - Mass assignment lab: page URL not captured in retrieved results;
    listed in the official learning path under "Mass assignment
    vulnerabilities" as "Lab: Exploiting a mass assignment
    vulnerability", Practitioner.
  - `http://portswigger.net/web-security/api-testing/server-side-parameter-pollution/lab-exploiting-server-side-parameter-pollution-in-query-string/`
  - `https://PORTSWIGGER.NET/web-security/api-testing/server-side-parameter-pollution/lab-exploiting-server-side-parameter-pollution-in-rest-url`
