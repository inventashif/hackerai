# Web Cache Poisoning

## Sources
- Topic page (read in full): https://portswigger.net/web-security/web-cache-poisoning/
- Research: "Practical Web Cache Poisoning" (2018), "Web Cache Entanglement" (2020), referenced from the topic page.
- Read 2026-11-14. Lab count verified: 13 labs (9 Practitioner, 4 Expert). An earlier 13-vs-14 discrepancy was resolved in favour of 13: no 14th lab found.

## When and where to test
- Any site behind a shared cache/CDN where responses reflect request input: headers, cookies, query params, and URL handling that feed into the response body, redirects, or resource URLs.
- Construction is always three steps: (1) identify unkeyed inputs, (2) elicit a harmful response from the back end, (3) get that response cached. Test in that order.
- Cache keys typically contain the request line + Host; everything else is "unkeyed" and ignored by the cache when matching — unkeyed inputs that change the response are the attack surface.

## Detection probes
1. Cache-buster discipline FIRST: every probe gets a unique cache key (unique query param) so your probes never poison real users or pollute each other. Param Miner can add dynamic cache busters automatically.
2. Detect caching: `X-Cache` / `Age` / `Cache-Control` headers, repeat-request timing, and cache-status headers per CDN. Confirm a URL is cacheable before testing it.
3. Unkeyed-input discovery: send a header/cookie/param with a unique marker value twice (once with, once without); compare responses (Burp Comparer). Reflection or behavior change = candidate unkeyed input. Automate with Param Miner "Guess headers" / "Guess cookies" / "Guess params".
4. For each candidate input: test reflection contexts (body, headers, redirect Location, resource URLs, meta/link tags) with an inert marker, then with a context-appropriate inert payload (e.g. `"><ht>` in HTML, `javascript:`-free URL shapes in href/src).
5. Confirm cacheability of the poisoned response: re-request with the same key (no buster) and check for a cache HIT serving your marker. Use a unique key per confirmation so only you can fetch it.

## Test cases
1. **Web cache poisoning with an unkeyed header (Practitioner).** An unkeyed header (e.g. `X-Forwarded-Host`) is reflected into the response (resource URLs, canonical links). Poison: header value carrying an inert marker, then a harmful payload; cached response serves it to all matching keys.
2. **Web cache poisoning with an unkeyed cookie (Practitioner).** Same pattern via a cookie the cache ignores but the app reflects (e.g. tracking/analytics cookies feeding page content).
3. **Web cache poisoning with multiple headers (Practitioner).** The harmful response needs two unkeyed inputs combined (e.g. one controls the host, another the path/scheme). Test inputs in combination, not only singly.
4. **Targeted web cache poisoning using an unknown header (Practitioner).** The unkeyed header is non-obvious; discovery via Param Miner header guessing is the core skill. Then standard reflection + caching.
5. **Web cache poisoning via an unkeyed query string (Practitioner).** The cache ignores the query string (or part of it) when keying, while the app reflects query input. Poison via query param; key stays constant.
6. **Web cache poisoning via an unkeyed query parameter (Practitioner).** Specific parameters (e.g. `utm_*`) are excluded from the cache key but reflected. Identify excluded params by key-behavior testing, then reflect through them.
7. **Parameter cloaking (Practitioner).** Cache and application parse parameters differently (separators such as `;` and `#`, duplicate params): a parameter the cache treats as part of another value (or ignores) is parsed separately by the app and reflected. Technique: separator/duplicate-param differentials between cache key computation and app parsing.
8. **Web cache poisoning via a fat GET request (Practitioner).** The cache ignores GET bodies; the back end reads them. A GET with a body carrying the payload produces a poisoned response cached under the plain GET key. Note: some stacks reject fat GETs — the test itself is the differential.
9. **URL normalization (Practitioner).** Cache and origin normalize URLs differently (encoding, dot-segments, trailing slashes), so a URL that hits a reflective endpoint at the origin matches a cacheable key at the cache. Technique: normalization-differential URL variants.
10. **Web cache poisoning to exploit a DOM vulnerability via a cache with strict cacheability criteria (Expert).** The cache only stores responses meeting strict criteria (status, headers, content type); the poison must both satisfy the criteria and reach a DOM sink. Technique: combine cacheability shaping with DOM-payload delivery.
11. **Combining web cache poisoning vulnerabilities (Expert).** Two poisoning primitives chained (e.g. one to inject, one to make it cacheable/reachable). Technique: compose primitives from the earlier labs.
12. **Cache key injection (Expert).** Inject cache-key separators/values via an unkeyed input so the attacker's key collides with (or overwrites) a victim key, or splits keys to isolate the poison. Technique: header/param values containing key delimiters the cache interprets.
13. **Internal cache poisoning (Expert).** Poison a cache layer that sits behind the edge (internal/Varnish-style cache) by exploiting how the edge forwards requests; the poison persists inside the infrastructure even when edge behavior looks safe. Technique: layered-cache differentials.

## Bypass library
- **Unkeyed-input families:** `X-Forwarded-Host`, `X-Forwarded-Scheme`, `X-Original-URL`, `X-Rewrite-URL`, `X-Host`, `Forwarded`, tracking cookies, `utm_*` params, `Accept`, `Accept-Language`, `User-Agent`, custom app headers.
- **Reflection contexts:** resource URLs (`src`/`href`), canonical/OG tags, redirects (`Location`), error pages, JSON endpoints consumed by JS, meta refresh.
- **Cacheability shaping:** status codes, `Cache-Control` response directives, file extensions in path, content types, methods (GET vs HEAD), query presence.
- **Parsing differentials:** `;` / `#` separators, duplicate params, fat GET bodies, encoded slashes/dots, trailing-slash handling, absolute-form URLs.
- **Key manipulation:** values containing key delimiters, header injection into key computation, Vary-header interactions.

## Payloads
- Marker probes: `X-Forwarded-Host: htmarker.example`, `?utm_content=htmarker123`, cookie `tracking=htmarker123`.
- Reflection-to-XSS shapes (inert first): `"><svg onload=alert(1)>` in reflected HTML contexts; `javascript:alert(1)` in href contexts (lab only); `//evil.example/x.js` in script-src contexts.
- Redirect/OG shapes: `X-Forwarded-Host: evil.example` where the app builds absolute URLs; `X-Forwarded-Scheme: http` for downgrade checks.
- Fat GET: `GET /path HTTP/1.1` with a body containing the payload parameter.
- Cloaking shapes: `?a=1;injected=2`, `?a=1#injected=2`, duplicate `?x=safe&x=<payload>`.
- Always pair with a unique cache buster: `?cb=<random>`.

## Impact notes
- Poisoned responses served to all users hitting the key: stored XSS distribution, redirect theft, JS injection, credential/session attacks, defacement. Impact depends on payload harm × page traffic; re-poisoning can extend it indefinitely.

## Safe-testing notes
- HIGH-RISK LANE. Cache buster on every probe, harmless markers only, unique keys per test. Never poison a shared cache with a harmful payload on a live target; confirm cacheability with inert markers and report the primitive. Many programs restrict cache-poisoning testing — confirm scope/rules first. Never attempt to serve poisoned content to real users.

## Coverage
- Labs enumerated: 13/13. Topic overview read in full. The exploiting/design-flaws sub-page failed upstream (429, not retried); Expert-lab entries (10–13) describe mechanisms at the level the overview + lab names support and are flagged partial here. No content invented.
