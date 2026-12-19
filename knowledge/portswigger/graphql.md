# GraphQL API Vulnerabilities

Reference-only distillation of PortSwigger Web Security Academy material.
This never grants authorization for any target. All techniques below assume
testing against your own accounts on a target you are authorized to test.

## Sources

Official PortSwigger Web Security Academy pages, read 2026-11-14:

- GraphQL API vulnerabilities topic page (read in full via page fetch,
  both parts):
  `https://portswigger.net/web-security/graphql`
- Learning path listing (official-page excerpts, used to verify lab
  names and levels):
  `https://portswigger.net/web-security/learning-paths/graphql-api-vulnerabilities`
- Working with GraphQL in Burp Suite (official-page excerpts):
  `https://portswigger.net/burp/documentation/desktop/testing-workflow/working-with-graphql`
- Individual lab pages (official-page excerpts where retrievable; full
  URLs in Coverage; see gap notes for three labs).

## When and where to test

GraphQL APIs serve every operation from a single endpoint, and the client
chooses exactly which fields to request. That design creates a distinct
test surface:

- **Endpoint discovery:** the endpoint may be undocumented, hidden, or
  only reachable via an unexpected method/content-type. Common paths
  and the universal query are the starting point.
- **Introspection:** if enabled, the schema itself is queryable —
  revealing every query, mutation, field, and type, including ones the
  UI never uses. If disabled, bypasses exist.
- **Unsanitized arguments:** query/mutation arguments flow into
  resolvers; missing authorization on an argument (e.g. an object ID)
  is GraphQL's IDOR.
- **Field exposure:** fields the schema marks private (or that the UI
  never requests) may still be returned if you ask for them — including
  credentials and internal flags.
- **Rate limiting:** limiters that count HTTP requests (not operations)
  are bypassed with aliases and batched operations in a single message.
- **CSRF:** endpoints that accept GET or form-encoded POST (instead of
  JSON-only POST) can be driven cross-site by a victim's browser.
- **Suggestions and errors:** Apollo-style "did you mean" suggestions
  and verbose errors leak schema details even with introspection off;
  tools like Clairvoyance reconstruct schemas from suggestions.

## Detection probes

Ordered minimal to deep.

1. **Universal-query probe.** Send `query{__typename}` (POST JSON) to
   candidate paths: `/graphql`, `/api`, `/api/graphql`, `/graphql/api`,
   `/graphql/graphql`, plus `/v1` variants. A response containing
   `{"data": {"__typename": "query"}}` confirms a GraphQL endpoint.
2. **Method/content-type probe.** If POST JSON finds nothing, resend the
   universal query as GET (query string) and as form-encoded POST.
   "Query not present" errors are themselves a signal that a GraphQL
   handler is listening.
3. **Introspection probe.** Send
   `{"query": "{__schema{queryType{name}}}"}`. A schema-bearing response
   means introspection is on — follow with the full introspection query
   to dump the schema (remove `onOperation`, `onFragment`, `onField`
   directives if the server rejects them).
4. **Introspection-defense bypass probes.** If `__schema` is blocked,
   try: a space, newline, or comma immediately after `__schema`; the
   same query over GET or form-encoded POST instead of JSON POST.
   Defenses are often implemented per-transport or per-string-match.
5. **Suggestion probe.** Send a deliberately misspelled field name; an
   error suggesting the correct field name (Apollo suggestions) leaks
   schema vocabulary. Feed suggestions to a schema-reconstruction tool
   (Clairvoyance) where appropriate.
6. **Error verbosity probe.** Note whether errors expose field names,
   types, or resolver details (`hideSchemaDetailsFromClientErrors`
   unset). Errors are a schema oracle even without introspection.
7. **Argument-authorization probe.** For every query/mutation taking an
   ID or username argument, substitute your second test account's
   identifier / sequential IDs. Returned data for the other account is
   an authorization failure (GraphQL IDOR).
8. **Field-exposure probe.** From the schema (or suggestions), request
   every field on user/account types — especially ones the UI never
   shows (`password`, `email`, `apiKey`, `isAdmin`, `role`). A field
   that returns data is exposed regardless of UI intent.
9. **Alias/rate-limit probe.** Send one request containing many aliased
   copies of a rate-limited operation (e.g. a login or discount-check
   mutation). If all execute, the limiter counts requests, not
   operations.
10. **CSRF probe.** Replay a state-changing mutation as a GET request
    and as a form-encoded POST. If either succeeds with session cookies
    and no CSRF token, the endpoint is CSRF-able from any website.

## Test cases

### 1. Accessing private GraphQL posts — Apprentice

- **Technique taught:** unsanitized arguments — a query argument that
  names a post is not authorization-checked, so sequential IDs expose
  private posts.
- **Steps (grounded in the topic page's "Exploiting unsanitized
  arguments" section):** find the endpoint with the universal query;
  inspect the query the UI sends to list/load posts and note the ID
  argument. Request posts by sequential IDs, including IDs the UI
  never links (private/unpublished posts). The API returns their
  content without checking ownership or visibility.
- **Key shape:** a query taking an ID argument, e.g.
  `query { getBlogPost(id: <n>) { title body } }`, iterated over IDs.
- **Gap note:** the lab's own solution page was not retrievable during
  this distillation (see Coverage); the test case is grounded in the
  fully fetched topic page section that teaches this exact technique
  with a sequential-ID example. No lab-specific steps were invented.

### 2. Accidental exposure of private GraphQL fields — Practitioner

- **Technique taught:** introspection reveals a query returning more
  fields than the UI requests — including another user's password.
- **Steps:** run introspection (e.g. via Burp's GraphQL tooling) to
  recover the schema. Find a user-lookup query (`getUser`) that accepts
  an `id` argument and exposes `username` and `password` fields. Query
  it with the administrator's ID (id 1) requesting both fields; the
  response returns the administrator's password. Log in with it.
- **Key shape:** introspection dump → `getUser(id: 1) { username
  password }`.
- **Gap note:** grounded in the official lab-page excerpt retrieved in
  an earlier session (introspection via Burp GraphQL menu, `getUser`
  returning username+password for admin id 1). Lab page URL not
  captured; see Coverage.

### 3. Finding a hidden GraphQL endpoint — Practitioner

- **Technique taught:** endpoints that don't answer the standard probes
  are found by varying method, content-type, and introspection-query
  formatting.
- **Steps (grounded in the topic page's endpoint-discovery and
  introspection-defense sections):** probe common paths with the
  universal query over POST JSON; on failure, retry over GET and
  form-encoded POST. Where `__schema` queries are rejected, bypass the
  filter with a space, newline, or comma after `__schema`, and retry
  across transports — defenses frequently cover only one combination.
  Confirm with the universal query's `{"data": {"__typename": "query"}}`
  signature, then introspect.
- **Key probes:** `query{__typename}` across paths × methods ×
  content-types; `__schema` + whitespace/comma variants; GET form
  `GET /graphql?query=query%7B__schema%0A%7BqueryType%7Bname%7D%7D%7D`.
- **Gap note:** the lab's own solution page was not retrievable during
  this distillation (see Coverage); the test case is grounded in the
  fully fetched topic page sections that teach these exact discovery
  and bypass techniques. No lab-specific steps were invented.

### 4. Bypassing GraphQL brute force protections — Practitioner

- **Technique taught:** aliases pack many operations into one HTTP
  request, defeating request-count rate limiters.
- **Steps:** observe the login flow is a GraphQL mutation and that
  repeated attempts trigger a rate-limit error. Craft a single request
  using aliases to send many login mutations at once, e.g.
  `bruteforce0: login(input: {username: "carlos", password: "guess1"})
  bruteforce1: login(...) ...` — each alias is a distinct operation in
  one message. The limiter sees one request; the API executes every
  login attempt. A successful alias reveals the password.
- **Key shape:** aliased mutations in one request:
  `mutation { bruteforce0: login(input:{username:"carlos", password:"..."}) bruteforce1: login(...) ... }`
- **Same principle, queries:** aliased discount-code checks
  (`isValidDiscount`) in one request bypass per-request limits the
  same way.

### 5. Performing CSRF exploits over GraphQL — Practitioner

- **Technique taught:** a GraphQL endpoint that accepts GET or
  form-encoded requests (no content-type validation, no CSRF token)
  can be driven by a victim's browser cross-site.
- **Steps (grounded in the topic page's GraphQL CSRF section):** confirm
  the endpoint accepts the state-changing mutation over GET or
  `application/x-www-form-urlencoded` POST with session cookies and no
  CSRF token. Build a cross-site exploit (auto-submitting form or
  image/GET request) carrying the mutation; when a logged-in victim
  loads it, their browser executes the mutation as them. Test only
  with your own victim session in your own browser.
- **Key shapes:** GET: `/graphql?query=mutation{...}`; form-encoded
  POST with the query in the body; both relying on ambient session
  cookies.
- **Gap note:** the lab's own solution page was not retrievable during
  this distillation (see Coverage); the test case is grounded in the
  fully fetched topic page CSRF section. No lab-specific steps were
  invented.

## Bypass library

### Introspection defenses

- **Whitespace/comma injection:** a space, newline, or comma directly
  after `__schema` defeats naive string-match blocks.
- **Transport switching:** the same introspection query over GET or
  form-encoded POST bypasses defenses applied only to JSON POST.
- **Directive trimming:** if the full introspection query is rejected,
  remove `onOperation`, `onFragment`, and `onField` directives.
- **Suggestions:** misspelled fields yield "did you mean" corrections
  that leak real field names; Clairvoyance reconstructs schemas from
  suggestion responses.
- **Error verbosity:** verbose errors leak types/fields even with
  introspection disabled; check for `hideSchemaDetailsFromClientErrors`
  behaviour.

### Batching / alias bypasses

- **Aliases:** multiple operations with distinct alias names in one
  message — one HTTP request, many executions. Defeats request-count
  rate limiters for login brute-force, discount-code checks, and
  similar guessable operations.
- **Batch arrays:** some servers accept a JSON array of operations in
  one request — test where aliases are restricted.
- **Complexity limits:** depth/operation/byte limits and cost analysis
  are the real defenses; probe the ceilings (max aliases, max depth)
  before assuming a bypass works at scale.

### CSRF via transport

- **GET mutations:** if the endpoint answers GET, any `<img>`/link can
  carry a mutation.
- **Form-encoded POST:** auto-submitting HTML forms send
  `application/x-www-form-urlencoded` cross-site with cookies.
- **Content-type validation:** JSON-only POST with strict content-type
  validation is what makes an endpoint CSRF-safe; its absence is the
  vulnerability, compounded by missing CSRF tokens.

## Payloads

- Universal query: `query{__typename}` → expect
  `{"data": {"__typename": "query"}}`.
- Endpoint paths: `/graphql`, `/api`, `/api/graphql`, `/graphql/api`,
  `/graphql/graphql`, + `/v1` suffixes.
- Introspection probe: `{"query": "{__schema{queryType{name}}}"}`.
- GET introspection:
  `GET /graphql?query=query%7B__schema%0A%7BqueryType%7Bname%7D%7D%7D`.
- `__schema` bypasses: `__schema `, `__schema\n`, `__schema,` variants.
- Field exposure: `getUser(id: 1) { username password }` shape; request
  every field on sensitive types.
- Aliased brute-force:
  `mutation { a0: login(input:{username:"carlos",password:"p1"}) a1: login(input:{username:"carlos",password:"p2"}) }`.
- CSRF GET: `/graphql?query=mutation{changeEmail(email:"...")}` shape.
- CSRF form: auto-submit POST, `application/x-www-form-urlencoded`,
  body carrying the mutation.

## Impact notes

A confirmed finding in this lane typically proves one of:

- **Unauthorized data access** — private posts, other users' records,
  and exposed credential fields returned without authorization checks.
- **Account takeover** — exposed password fields or IDOR-style argument
  abuse leading to login as another user.
- **Brute-force / rate-limit defeat** — aliases collapsing thousands of
  guesses into a handful of requests.
- **Cross-site state change** — CSRF over GET/form-encoded GraphQL
  letting any website perform actions as a logged-in victim.

## Safe-testing notes

- Introspect and query only endpoints in scope, using your own account.
  Never request other real users' records — use your own second test
  account's identifiers for authorization probes.
- Alias/batching tests must stay small: a handful of operations proves
  the bypass; do not send thousands of operations in one request
  against a live program (DoS risk).
- CSRF proofs must be tested with your own victim session in your own
  browser; never deliver a CSRF exploit to another user.
- Stop at PII: if a query returns another user's data, stop and record
  only the proof that the field/argument is exposed.
- Respect depth/complexity limits and rate limits; a bypass proof does
  not require exhausting the endpoint.

## Coverage

- **Labs enumerated: 5** (all labs named in the task brief for this
  category, each verified against official pages).
- **Levels (verified in the official learning path):** accessing
  private posts (Apprentice), accidental exposure (Practitioner),
  hidden endpoint (Practitioner), brute-force bypass (Practitioner),
  CSRF over GraphQL (Practitioner).
- **Pages fetched in full:** GraphQL topic page (611 lines, both parts).
- **Pages grounded via official-page search excerpts:** learning path,
  Burp GraphQL documentation, the brute-force-bypass lab page, and the
  accidental-exposure lab page (excerpt retrieved in an earlier
  session).
- **Gaps (load failures, content not invented):**
  - The solution pages for three labs — accessing private GraphQL
    posts, finding a hidden GraphQL endpoint, and performing CSRF
    exploits over GraphQL — were not retrievable as excerpts during
    this distillation. Their test cases are grounded in the fully
    fetched topic page sections that teach the identical techniques
    (unsanitized arguments; endpoint discovery + introspection-defense
    bypasses; GraphQL CSRF). Each affected test case carries its own
    gap note; no lab-specific steps were invented.
  - The official "View all GraphQL labs" list page was not fetched;
    lab inventory was verified via the learning path and the topic
    page.
- **Lab page URLs (verbatim, from search results, where captured):**
  - `https://portswigger.net/web-security/graphql/lab-graphql-accidental-field-exposure`
  - `http://portswigger.net/web-security/graphql/lab-graphql-brute-force-protection-bypass`
  - Accessing private GraphQL posts, finding a hidden GraphQL
    endpoint, and performing CSRF exploits over GraphQL: page URLs not
    captured in retrieved results; all three listed in the official
    learning path with the levels given above.
