# Browser Security (Contexts, postMessage, XS-Leaks, Workers, CSP)

Exploitability that depends on browser state rather than a single injection: origin and
browsing-context relationships, message channels, router decoding, service workers and
caches, cross-origin oracles, navigation history. Pair with XSS/CSRF/OAuth/open-redirect
hunting — this file covers the browser mechanics that make those chains work or fail.

## Where to look

- `postMessage` listeners/senders: embedded widgets, payment/auth iframes, editor and
  preview frames, cross-origin SSO helpers.
- Predictable `window.open()` target names and iframe names shared across flows.
- SPA routers whose path/query/hash params flow into `fetch`/XHR URLs or navigation.
- Service workers with broad scope; Cache API entries holding HTML/JS; writable caches
  a constrained script context can poison.
- Web Workers spawned from user-influenced script/Blob URLs.
- CSP delivered inconsistently across document/API/static/callback/error routes; nonces,
  `strict-dynamic`, `base-uri`, `frame-ancestors`, Trusted Types gaps.
- Cross-origin state oracles: resources whose load/error/timing differs by login or
  object-existence state (XS-Leaks).
- Pages that can be navigated to local-network/loopback services from the browser.

## Test checklist

1. State model first: origins/sites and transitions, context graph (opener/parent/
   frames/named windows), sandbox flags, COOP/COEP/CORP, framing policy, service-worker
   controller+scope, storage reach, activation requirements, browser/version.
2. postMessage: enumerate listeners; record schema, origin check, source check, and the
   sink/action each message can reach. Origin validated after URL parsing, or raw-string
   regex? Try userinfo, numeric-IP, suffix-masquerade sender URLs (you vary the sender
   page; `event.origin` itself cannot be spoofed).
3. Named contexts: reuse a predictable window/iframe name from an attacker page; check
   COOP/`noopener`/randomization actually break the relationship.
4. Client-side path traversal: trace URL -> router accessor -> interpolation -> fetch;
   test path, query, hash separately; find where `%2F`/`%5C`/`%2E`/double-encoding
   decode or re-encode; capture the final request URL. Escalate only via a real sink:
   state-changing API, unsafe HTML rendering, server-side fetch.
5. XS-Leaks: inventory load/error, timing, frame-count, focus, history-length, redirect
   signals; validate oracle with authenticated vs unauthenticated controls and repeated
   randomized trials; check ORB/CORP/COEP/MIME enforcement.
6. Service workers/caches: registration scope, update lifecycle, who can write cache
   entries later served as HTML/JS, persistence across updates. Compare direct
   subresource load vs service-worker-proxied fetch (destination/mode metadata differ).
7. Workers: credentialed same-origin fetch, postMessage gadgets to the main page,
   shared IndexedDB/Cache, Blob/object URLs, import/WebSocket reach. Document exact
   user-gesture requirements instead of calling it zero-click.
8. CSP: policy on the exact response incl. redirects and error/API/static paths;
   trusted script gadgets, allowed schemes, namespace confusion (HTML vs SVG/MathML)
   against sanitizers; nonce disclosure needs a second sink to matter.
9. Navigation: HTTP vs script vs form vs meta-refresh redirects, sandbox inheritance
   into new top-level contexts, history mutation by error pages.
10. Local network: browser build/flags/permission state determine loopback/LAN reach;
    a server-side SSRF success does not prove browser reachability. Test permission
    granted and denied states.

## Key probes

- Message from attacker origin: host a page that frames/opens the target and posts the
  expected message shape with hostile values; watch whether origin/source checks stop
  the action.
- Origin-check bypass shapes: sender on `https://target.example@attacker.example`,
  numeric-IP host, or host ending in the target string as a suffix of an attacker domain.
- Router traversal: route param set to `..%2f..%2fadmin`-style values in path vs query
  vs hash; instrument fetch to log the final URL (own profile only).
- Oracle pair: cross-origin load of a URL that exists only when logged in / object
  exists vs a known-missing control; repeat trials, measure separation vs noise.
- Cache poison check: write a marker response into an app cache from a constrained
  context; reload and see which later context consumes it.
- Worker capability: from worker context, credentialed fetch of a private API endpoint
  and postMessage of a gadget payload to the opener.

Use a controlled profile, synthetic accounts, and redact tokens/cookies/storage from
captures. Restore patched APIs and unregister test workers/caches afterward.

## False-positive guards

- Message reaches a listener but schema/origin/source/state validation blocks any action.
- Router decodes traversal characters but the value never reaches a URL/path sink.
- Load/error differences from network instability, not protected state.
- Worker script execution with no sensitive API, shared state, or main-thread gadget.
- CSP nonce/URL disclosure with no controllable executable sink to reuse it in.
- Named-window collision blocked by COOP, `noopener`, randomized names, origin scoping.
- Browser-specific behavior reported without version/flag/interaction requirements.
- Oversized-URL/header, cookie-inflation, cache-exhaustion tricks: DoS-flavored, lab
  only, usually out of scope.

## Evidence bar (six-criteria gate)

- Reproducible: deterministic state transition across trials; for oracles, quantified
  success/failure separation over randomized runs.
- Working PoC: attacker page + victim browser profile; show the browser-parsed origin
  or final request URL, context graph, and policies in force at exploit time.
- Demonstrably exploitable: data transferred, privileged action taken, cache consumed
  by a later context, protected state leaked — chained to impact, not just a primitive.
- In-scope: target origin/feature in scope; interaction requirements (click, popup
  permission, login state) stated honestly.
- Qualified: browser trust boundary (origin, context, worker, cache) actually crossed.
- Eligible: check rules on clickjacking/XS-Leaks/self-XSS exclusions; frame severity by
  the chained impact and required interaction.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
