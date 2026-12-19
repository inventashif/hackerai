# Web Cache Deception

## Sources
- Topic page (read in full): https://portswigger.net/web-security/web-cache-deception
- PortSwigger research: "Gotta Cache 'em all" (Black Hat USA 2024), referenced from the topic page.
- Read 2026-11-14. Lab count verified: 5 labs (1 Apprentice, 3 Practitioner, 1 Expert).

## When and where to test
- Sites behind a CDN/cache with authenticated dynamic content: profile/account pages, order history, settings, API responses served over GET.
- Test where cache rules match URL patterns: static extensions (`.css`, `.js`, `.ico`, `.exe`), static directory prefixes (`/static`, `/assets`, `/scripts`, `/images`), exact file names (`robots.txt`, `index.html`, `favicon.ico`).
- Deception differs from poisoning: poisoning injects harmful content into the cache for others; deception tricks the cache into storing a victim's private dynamic response so the attacker can fetch it. Both need a cache/origin parsing discrepancy.

## Detection probes
1. Pick a sensitive GET endpoint (own account). Confirm it returns private data and is not cached plainly (`X-Cache: miss/dynamic`, `Cache-Control` private/no-store).
2. Cache-buster discipline: add a unique query string to every probe so you never read another probe's cached response (Param Miner "Add dynamic cachebuster" or manual `?cb=<random>`).
3. Detect caching: watch `X-Cache` (hit/miss/dynamic/refresh), `Cache-Control` (`public`, `max-age`), `Age`, and response-time drops on repeat requests.
4. Path-mapping probe: append an arbitrary segment (`/api/orders/123/foo`). Same private data back = origin ignores the extra segment.
5. Extension probe: append a static extension (`/api/orders/123/foo.js`). Cached response = cache sees the full path + extension rule matched.
6. Delimiter probe: baseline `/settings/users/listaaa` (reference response), then `/settings/users/list;aaa` per candidate delimiter. Base response = delimiter truncates at origin. Then add an extension and check caching.
7. Normalization probes: `/aaa/..%2fprofile` (origin normalization), `/assets/..%2fjs/stockCheck.js` and `/assets/aaa` (cache rule + normalization), encoded traversal variants.

## Test cases
1. **Exploiting path mapping for web cache deception (Apprentice).** REST-style origin ignores trailing path segments while the cache maps the full path. Payload shape: `/user/123/profile/wcd.css` — origin returns profile data, cache stores it under the `.css` rule. Technique: segment-append test, then extension test.
2. **Exploiting path delimiters for web cache deception (Practitioner).** A character the origin treats as a delimiter (`;` in Spring matrix variables, `.` format delimiter in Rails, `%00` in OpenLiteSpeed) truncates the path at the origin but not at the cache. Payload shapes: `/profile;foo.css`, `/profile.ico` (unrecognized extension falls back to HTML formatter), `/profile%00foo.js`. Test all ASCII delimiters + encoded forms (`%23`, `%3f`, `%00`, `%0A`, `%09`); disable Intruder payload encoding when fuzzing delimiters. Note: browsers encode `{`, `}`, `<`, `>` and truncate at `#`, so some delimiters only work encoded.
3. **Exploiting origin server normalization for web cache deception (Practitioner).** Origin decodes slashes and resolves dot-segments; cache does not. Payload: `/<static-prefix>/..%2f<dynamic-path>` (e.g. `/assets/..%2fprofile`). Encode the traversal so the browser does not resolve it first; start by encoding only the second slash, then try full-sequence or dot encoding variants.
4. **Exploiting cache server normalization for web cache deception (Practitioner).** Cache resolves encoded dot-segments; origin does not. Payload: `/<dynamic-path>%2f%2e%2e%2f<static-prefix>` plus an origin delimiter after the dynamic path (e.g. `/profile;%2f%2e%2e%2fstatic`): cache normalizes to `/static`, origin truncates at `;` to `/profile`. Requires finding both the normalization gap and a usable delimiter.
5. **Exploiting exact-match cache rules for web cache deception (Expert).** Cache rules match exact file names (`robots.txt`, `index.html`, `favicon.ico`). Only the cache-normalizes variant is exploitable: `/profile%2f%2e%2e%2findex.html` — cache normalizes to the file name, origin serves the dynamic path (with delimiter if needed). Technique: confirm the file-name rule first (GET the file, check cached), then the normalization differential.

## Bypass library
- **Extension set:** `.css`, `.js`, `.ico`, `.exe`, plus any extension the target's cache rules match. Try each; rules differ per CDN/site.
- **Delimiter set:** `;`, `.`, `%00`, `%23` (`#`), `%3f` (`?`), `%0A`, `%09`, and full ASCII sweep via Intruder with encoding off.
- **Decoding differentials:** encoded delimiter decoded by origin only (`/profile%23wcd.css`), or cache applies rules to the encoded path then decodes before forwarding (`/myaccount%3fwcd.css` → origin sees `/myaccount?wcd.css`).
- **Normalization variants:** encode second slash only, full sequence, or the dot; `..%2f`, `%2e%2e%2f`, `%2f%2e%2e%2f`.
- **Static prefixes:** `/static`, `/assets`, `/scripts`, `/images` — confirm the rule with `/assets/aaa` (still cached = prefix rule).

## Payloads
- `/api/orders/123/foo`, `/api/orders/123/foo.js`, `/user/123/profile/wcd.css`
- `/profile;foo.css`, `/profile.ico`, `/profile%00foo.js`, `/profile%23wcd.css`, `/myaccount%3fwcd.css`
- `/assets/..%2fprofile`, `/aaa/..%2fprofile`, `/profile%2f%2e%2e%2fstatic`, `/profile;%2f%2e%2e%2fstatic`, `/profile%2f%2e%2e%2findex.html`
- Cache-buster: `?cb=<unique-random>` on every probe.

## Impact notes
- Stored private responses (profile, orders, settings, tokens in page bodies) retrievable unauthenticated by requesting the crafted URL after a victim visits it. Impact scales with the sensitivity of the cached endpoint.

## Safe-testing notes
- Own session data only, always with cache busters. Never craft URLs for real users to visit; prove the discrepancy with your own authenticated session and an unauthenticated fetch of the same crafted URL.
- Do not leave private responses cached under predictable URLs; use unique cache busters and, where possible, purge/test on non-production or lab targets.

## Coverage
- Labs enumerated: 5/5. Topic page read in full (468 lines). No gaps.
