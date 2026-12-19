# Next.js

Next.js apps split trust across two routers, two runtimes (Node and Edge),
middleware, Server Actions, and several cache layers. Bugs usually live in the
seams: auth checked in one layer but not another, or private data entering a
shared cache. High bounty value because the framework is everywhere and its
failure modes are specific enough that generic scanners miss them.

## Fingerprinting

- HTML contains `__NEXT_DATA__` JSON, `/_next/static/` asset paths, or a
  `buildId` in page props.
- Response headers such as `x-powered-by: Next.js` (often removed) or
  `x-nextjs-cache` / `x-middleware-rewrite` on redirects.
- `/_next/static/<buildId>/_buildManifest.js` lists page routes;
  `_ssgManifest.js` lists statically generated paths.
- Chunk filenames under `/_next/static/chunks/` frequently mirror route names,
  including admin or internal pages never linked in the UI.
- App Router pages stream RSC flight data (look for `RSC: 1` request handling
  and `text/x-component` responses); Pages Router pages hydrate from
  `__NEXT_DATA__`. Both routers can coexist in one deployment — map both.
- Determine the deployed version from build artifacts or error pages before
  assuming any framework CVE applies; check current advisories for that branch.

## Test checklist

- Middleware-only auth: if authorization lives only in middleware, test whether
  the destination route re-checks identity itself. Try the historical
  `x-middleware-subrequest` header trick on unpatched builds, plus
  `x-nextjs-data` variations.
- Path normalization differentials: trailing slash, double slash, dot segments,
  and case changes on protected paths — middleware and the route handler may
  disagree on what the path is.
- Duplicate query parameters and array-style params where middleware reads one
  value and the handler uses another.
- Server Actions: collect action IDs from network traffic, hydration data, and
  source maps; replay actions outside the UI flow with other users' object IDs
  (IDOR), alternate content types, and no session at all.
- RSC/flight payloads and `__NEXT_DATA__` props: look for serialized fields the
  page never renders — full user records, internal IDs, tokens, admin flags,
  forwarded upstream API responses.
- Cache boundaries: request a personalized page as user A, then as user B and
  unauthenticated; watch for shared-cache hits, missing `Vary` on cookie/auth,
  and ETag collisions. Check ISR pages for tenant- or user-specific content
  served stale to everyone.
- On-demand revalidation endpoints: weak or guessable secrets, tokens leaked
  via referer, unvalidated host input reaching revalidate calls.
- Draft/preview mode: preview secrets in client bundles or public env vars,
  preview cookies settable from subdomains or open redirects.
- NextAuth: `callbackUrl` open redirect, missing state/PKCE on providers, JWT
  audience/issuer not checked on every route, auth enforced differently between
  App Router handlers and Pages Router API routes.
- Image optimizer (`/_next/image`): broad `remotePatterns`/`domains` allowing
  internal hosts, redirect chains into private addresses, cache poisoning via
  URL normalization. Treat attacker-supplied image bytes and SVG as untrusted
  input to native decoders.
- Client bundles and source maps: grep for API keys, secrets, preview flags,
  hidden route names, server action IDs. Check sitemap/robots for admin or
  preview paths.
- Edge vs Node divergence: a check implemented with Node-only modules may be
  skipped on Edge; header trust (`x-forwarded-*`) can differ per runtime.
- RSC decoder CVEs (e.g. the React2Shell class): only relevant when the App
  Router RSC decoding path is actually reachable in the deployed build —
  confirm version and exposure before claiming anything.

## Key probes

- `GET /_next/static/<buildId>/_buildManifest.js` — route inventory.
- `GET /admin`, `/admin/`, `/admin/.`, `//admin` unauthenticated — compare
  status/body for normalization bypass (redirects alone prove nothing).
- Replay a captured Server Action POST (with its `Next-Action` header) using a
  second account's session and swapped object IDs.
- `GET /_next/image?url=<internal-or-attacker-url>&w=64&q=75` — optimizer SSRF
  and allowlist breadth.
- Fetch the same personalized URL with two sessions and no session; diff bodies
  and cache headers.

## False-positive guards

- `NEXT_PUBLIC_*` values, build manifests, and chunk names are public by
  design; a hidden route name is recon, not a finding, until the route itself
  serves protected data.
- A 307 to login is enforcement working, not a bypass — you need protected
  content in the response.
- Props containing the requesting user's own data are normal; exposure means
  another user's or admin-only fields.
- Missing `no-store` matters only if the response actually enters a shared
  cache; verify with a second identity.
- Version banner matching a CVE without the vulnerable code path reachable is
  a lead, not proof.

## Evidence bar (six-criteria gate)

Reproducible side-by-side requests: protected content returned to the wrong
identity (middleware bypass, action IDOR, cache leak), or a working SSRF/
optimizer fetch of an internal resource. Show the exact request pair, the
identity used for each, and that the data is not public. In scope, qualified,
and eligible per programme rules; leaked keys found in bundles are
observation-only unless least-privilege validation proves real service access.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
