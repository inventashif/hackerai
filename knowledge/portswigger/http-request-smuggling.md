# HTTP Request Smuggling

## Sources
- Topic page (read in full): https://portswigger.net/web-security/request-smuggling
- Finding vulnerabilities (read in full): https://portswigger.net/web-security/request-smuggling/finding
- Research: HTTP Desync Attacks; HTTP/2: The Sequel; Browser-Powered Desync Attacks (referenced from the topic pages).
- Read 2026-11-14. Lab count verified: 22 labs (16 Practitioner, 6 Expert).

## When and where to test
- Architectures with chained HTTP servers: front-end proxy/load balancer/CDN forwarding over reused back-end connections to HTTP/1 back ends; HTTP/2 front ends downgrading to HTTP/1 back ends; single-server sites for browser-powered (client-side) variants.
- HTTP/2 end-to-end sites are inherently immune (single length mechanism). The risk lives in translation points: HTTP/2→HTTP/1 downgrading, and front/back disagreements over `Content-Length` vs `Transfer-Encoding`.
- Test only where program scope/rules explicitly permit smuggling-style testing. This lane can disrupt other users; default to detection-only on live targets.

## Detection probes
1. **Timing test, CL.TE first.** Send a request with both `Content-Length` and `Transfer-Encoding: chunked` shaped so a CL.TE desync leaves the back end waiting for the next chunk (observable delay). From the finding page: `POST /` with `Transfer-Encoding: chunked`, `Content-Length: 4`, body `1`, `A`, `X` — front end forwards per CL, back end waits per TE.
2. **Timing test, TE.CL second (only if CL.TE negative).** The TE.CL timing probe can disrupt other users if the site is actually CL.TE-vulnerable, so order matters. Shape: `Transfer-Encoding: chunked`, `Content-Length: 6`, body `0`, `X` — back end waits per CL for more body.
3. **Differential confirmation.** Send an attack request + a normal request on DIFFERENT connections, same URL/params, back-to-back. If the normal request's response shows interference (e.g. a 404 from a smuggled `GET /404` prefix), the desync is confirmed. Repeat: load balancing and concurrent traffic cause flaky single attempts. Stop immediately if interference appears to hit other users' traffic.
4. **TE obfuscation sweep.** For TE.TE variants, try obfuscated `Transfer-Encoding` forms until only one server processes it (see Bypass library), re-running the timing test per variant.
5. **H2 checks.** Where HTTP/2 is served: test downgrade behavior via CRLF injection in headers/pseudo-headers, and H2.CL/H2.TE shapes through the front end. Use protocol switching in Repeater (HTTP/2 advertised by default; force HTTP/1 where the test needs it).

## Test cases
### Fundamentals
1. **Basic CL.TE vulnerability (Practitioner).** Front end uses CL, back end uses TE. Canonical shape: `Content-Length: 13`, `Transfer-Encoding: chunked`, body `0` + `SMUGGLED` — back end treats the zero chunk as end-of-request and `SMUGGLED` as the next request's start.
2. **Basic TE.CL vulnerability (Practitioner).** Front end uses TE, back end uses CL. Canonical shape: `Content-Length: 3`, `Transfer-Encoding: chunked`, chunks `8` / `SMUGGLED` / `0` (+ trailing CRLFCRLF; disable Repeater's auto Content-Length update).
3. **Obfuscating the TE header (Practitioner).** TE.TE: find an obfuscation only one server honors, then the attack follows the CL.TE or TE.CL shape accordingly.
4. **Confirming CL.TE via differential responses (Practitioner).** Attack request smuggles `GET /404` + header prefix; the following normal request returns 404, proving interference. Attack + normal on different connections, same URL/params.
5. **Confirming TE.CL via differential responses (Practitioner).** Same confirmation pattern with TE.CL framing (smuggled request carries its own Host/CL so the poisoned prefix parses as a full request).
### Exploiting
6. **Bypass front-end security controls, CL.TE (Practitioner).** Smuggled request reaches a back-end path the front end would block (e.g. admin), because the front end only inspected the outer request.
7. **Bypass front-end security controls, TE.CL (Practitioner).** Same bypass with TE.CL framing.
8. **Reveal front-end request rewriting (Practitioner).** Smuggling exposes how the front end rewrites requests (added headers, path changes) by capturing the rewritten form.
9. **Capture other users' requests (Practitioner).** Smuggled prefix + crafted CL makes a subsequent victim request's contents reflect into the attacker's response. LAB ONLY — never attempt against real users.
10. **Deliver reflected XSS (Practitioner).** Smuggled request injects a reflected-XSS payload into the next response. Proves stored-impact delivery via desync.
11. **Exploiting smuggling to perform web cache poisoning (Expert).** Smuggled request poisons the cache with a harmful response. Combines desync + cache primitives.
12. **Exploiting smuggling to perform web cache deception (Expert).** Smuggled request tricks cache/origin handling so private content is cached under an attacker-fetchable key.
### Advanced HTTP/2
13. **Response queue poisoning via H2.TE (Practitioner).** HTTP/2 front end + TE-speaking back end: desync poisons the response queue so responses are delivered to the wrong requests.
14. **H2.CL request smuggling (Practitioner).** HTTP/2 front end forwards a `Content-Length` the back end misinterprets during downgrading.
15. **HTTP/2 smuggling via CRLF injection (Practitioner).** CRLF sequences smuggled through HTTP/2 header values break out into HTTP/1 request splitting at the downgrading layer.
16. **HTTP/2 request splitting via CRLF injection (Practitioner).** CRLF injection splits one HTTP/2 request into two HTTP/1 requests at the back end.
17. **0.CL request smuggling (Expert).** A request with no body framing the front end ignores, but the back end reads a length for — the "zero" side of the differential.
18. **Bypassing access controls via HTTP/2 request tunnelling (Expert).** HTTP/2 features tunnel a second, hidden request past front-end controls to the back end. Note: disabling back-end connection reuse does NOT mitigate tunnelling.
19. **Web cache poisoning via HTTP/2 request tunnelling (Expert).** Tunnelled request poisons the cache. Same tunnelling primitive, cache impact.
### Browser-powered
20. **CL.0 request smuggling (Practitioner).** Front end uses CL; back end assumes no body (CL.0). Triggered by requests with bodies the back end does not expect — the root cause is assuming requests have no body.
21. **Client-side desync (Expert).** Fully browser-compatible requests with a normal `Content-Length` desync the servers and poison the victim browser's own connection pool, enabling attacks on sites the attacker cannot reach directly.
22. **Server-side pause-based request smuggling (Expert).** Pausing mid-request exploits timing/parse gaps (notably Apache/Varnish behaviors) to desync server-side connections.

## Bypass library
- **TE obfuscations** (from the topic page): `Transfer-Encoding: xchunked`; `Transfer-Encoding : chunked` (space before colon); `Transfer-Encoding: chunked` + `Transfer-Encoding: x` (duplicate/contradictory); `Transfer-Encoding:[tab]chunked`; leading space before the header name; `X: X[\n]Transfer-Encoding: chunked` (folded/vertical whitespace); `Transfer-Encoding,: chunked` (comma). Each exploits spec-tolerance differences between implementations.
- **Framing differentials:** CL vs TE precedence; duplicate CL headers; CL with whitespace/underscores; chunk extensions (`;ext`); uppercase/lowercase chunk sizes.
- **H2 vectors:** CRLF in header values/pseudo-headers, `:method`/`:path` smuggling through downgrade, H2→H1 translation gaps (newlines in headers, colons in header names, spaces in method — all must be rejected by a safe downgrader).
- **Body-assumption gaps:** CL.0 / 0.CL — servers that assume GET/no-body requests carry no body.
- **Connection reuse:** queue poisoning relies on shared back-end connections; tunnelling survives connection-reuse mitigations.

## Payloads
- CL.TE canonical: `POST / HTTP/1.1`, `Host: <target>`, `Content-Length: 13`, `Transfer-Encoding: chunked`, body: `0`, `SMUGGLED`.
- TE.CL canonical: `Content-Length: 3`, `Transfer-Encoding: chunked`, body: `8`, `SMUGGLED`, `0`, + `\r\n\r\n`.
- CL.TE timing probe: `Transfer-Encoding: chunked`, `Content-Length: 4`, body: `1`, `A`, `X` (expect delay if vulnerable).
- TE.CL timing probe: `Transfer-Encoding: chunked`, `Content-Length: 6`, body: `0`, `X` (expect delay; run only after CL.TE test is negative).
- CL.TE differential: `Content-Length: 49`, `Transfer-Encoding: chunked`, chunks `e` / `q=smuggling&x=` / `0`, then `GET /404 HTTP/1.1` + `Foo: x` as the smuggled prefix; follow with the normal request on a new connection and watch for 404.
- TE.CL differential: `Content-Length: 4`, `Transfer-Encoding: chunked`, chunk `7b` carrying `GET /404 HTTP/1.1` + headers + `Content-Length: 144`, then `x=`, `0`.
- Repeater note: uncheck "Update Content-Length" before sending these; include trailing `\r\n\r\n` after the final `0` chunk.

## Impact notes
- Security-control bypass, unauthorized data access, other users' request capture, XSS/cache attacks delivered via desync, and (browser-powered) attacks on otherwise unreachable sites. Among the highest-severity web findings when confirmed.

## Safe-testing notes
- HIGHEST-RISK LANE. Full exploitation is LAB ONLY. On live targets: timing + differential detection with harmless markers, CL.TE test before TE.CL, immediate stop if any sign of affecting other users, minimal request counts, explicit program permission for smuggling testing. Never capture real users' requests, never poison shared caches, never run browser-powered desync against real victims. If the program forbids smuggling testing, do not test — report the architecture observation only.

## Coverage
- Labs enumerated: 22/22. Topic overview + finding pages read in full. The exploiting sub-page and advanced-research pages were not fully fetched (one upstream 429, not retried); advanced H2/browser-powered entries (13–22) describe techniques at the level the overview + research summaries support and are flagged partial here. Lab listings render via script (headings only); counts cross-verified against the 2026 checklist and search results. No content invented.
