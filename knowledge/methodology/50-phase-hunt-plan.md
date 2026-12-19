# 50-Phase Bug Bounty Hunting Plan (target-agnostic)

A complete end-to-end methodology for any authorized target — web app, API,
mobile backend, or SaaS. Work phases in order; each phase has an exit
criterion. Skip a phase only with a written reason (e.g. "no mobile app in
scope"). Confidence 4–5 and minimum-impact proof before anything becomes a
finding.

Conventions: `T` = target domain. All testing stays inside the program's
scope and rules. Rate-limit yourself; stop on 429/block.

---

## Stage A — Authorization & Setup (1–5)

### Phase 1 — Scope lock
- **Objective:** Know exactly what is in/out before a single request.
- **Actions:** Read the program page top to bottom. Record in-scope domains,
  explicit exclusions, forbidden test types (DoS, social engineering),
  eligible vulnerability classes, payout tiers, reporting channel, and
  disclosure rules. Save the page (it changes).
- **Tools:** browser, notes file.
- **Done when:** `SCOPE.md` exists with in/out lists quoted from the program.

### Phase 2 — Rules of engagement
- **Objective:** Test without getting banned or breaking the law.
- **Actions:** Set rate limits (start ~1 req/s/host), define stop conditions
  (429, WAF block, CAPTCHA = stop and reassess), decide account strategy
  (how many test accounts, what data they may hold), note data-handling
  rules (no customer PII, no exfiltration beyond proof).
- **Done when:** ROE written; every later phase references it.

### Phase 3 — Workspace & tooling
- **Objective:** Reproducible environment.
- **Actions:** Create workspace dir (`recon/`, `evidence/`, `findings/`,
  `dead-ends.md`). Install/verify toolkit: subfinder, httpx, dnsx, nuclei,
  katana, ffuf, dalfox, arjun, waybackurls, gau, Playwright/Chromium.
- **Done when:** `tool --version` checks pass; dirs exist.

### Phase 4 — Test accounts
- **Objective:** Legitimate authenticated access.
- **Actions:** Register the planned accounts with real, owned emails.
  Verify them. Record which account owns what. Never share accounts across
  researchers; never use another person's account.
- **Done when:** N accounts active, credentials stored only in the vault /
  used transiently, never in notes.

### Phase 5 — Baseline & normality
- **Objective:** Know what "normal" looks like before hunting anomalies.
- **Actions:** Click through the app as a user. Note roles, plans/tiers,
  object model (what you can create: projects, files, keys, webhooks),
  and where money/data moves. Screenshot key flows.
- **Done when:** You can describe the app's core loop in 5 sentences.

---

## Stage B — Passive Recon (6–12)

### Phase 6 — Subdomain enumeration (passive)
- **Objective:** Full asset inventory without touching the target.
- **Actions:** crt.sh, subfinder (passive sources), assetfinder, Common
  Crawl index, DNS dumpster-style sources. Merge, dedupe.
- **Done when:** `subdomains.txt` built; count recorded.

### Phase 7 — Subdomain resolution & fingerprinting
- **Objective:** Know what is alive and what it runs.
- **Actions:** dnsx resolve → httpx probe (status, title, tech fingerprint
  via headers/wappalyzer-style). Classify: app, api, docs, staging, dev,
  marketing, infra.
- **Done when:** Every live host has status + tech notes.

### Phase 8 — Historical URLs (Wayback / Common Crawl / GAU)
- **Objective:** Endpoints the current site no longer links to.
- **Actions:** waybackurls, gau, Common Crawl CDX for `*.T`. Classify URLs:
  api paths, params, file extensions (.json, .bak, .sql, .env), admin
  paths. Keep the raw lists.
- **Done when:** `urls-classified.txt` with counts per class.

### Phase 9 — JavaScript inventory & parsing
- **Objective:** Client-side source of API truth.
- **Actions:** Collect every JS bundle (katana crawl + historical URLs).
  Parse for: API paths, GraphQL queries, API keys/tokens, comments with
  internal hosts, feature flags, TODO/FIXME.
- **Tools:** katana, custom parsers, `grep -R` patterns.
- **Done when:** `api-endpoints.txt` extracted; secrets triaged (most are
  public-by-design — verify before excitement).

### Phase 10 — OpenAPI / GraphQL / docs discovery
- **Objective:** Authoritative API surface.
- **Actions:** Fetch `/openapi.json`, `/swagger`, `/.well-known/*`,
  `/graphql` introspection (if enabled), developer docs, Postman
  collections, mobile app decompile if in scope.
- **Done when:** Endpoint inventory merged with Phase 9 output.

### Phase 11 — OSINT on the target org
- **Objective:** Context that guides hypotheses.
- **Actions:** Company tech blog, engineering posts, job ads (stack
  hints), GitHub org repos, public Postmortems, changelog, status page
  history, acquired domains.
- **Done when:** 1-page org brief: stack, infra, auth provider, payment
  processor.

### Phase 12 — Third-party & supply chain map
- **Objective:** Know what is NOT the target (avoid out-of-scope).
- **Actions:** List integrations from JS/docs: auth providers, payment,
  analytics, CDNs, embedded widgets. Mark each as in/out of scope.
- **Done when:** Integration list with scope verdicts.

---

## Stage C — Active Enumeration & Mapping (13–19)

### Phase 13 — DNS active enumeration
- **Objective:** Subdomains passive sources missed.
- **Actions:** Targeted brute-force with a curated wordlist at low rate,
  plus alt-name permutations of found hosts. Resolve and fingerprint new
  hits immediately.
- **Done when:** Brute-force pass complete; new hosts fingerprinted.

### Phase 14 — Content discovery (files & dirs)
- **Objective:** Exposed files, backups, debug endpoints.
- **Actions:** ffuf with extension lists on web roots: `.bak`, `.old`,
  `.swp`, `.git/`, `.env`, `swagger`, `actuator`, `debug`, `console`.
  Low threads; stop on 429.
- **Done when:** Hits triaged; 404-baseline verified (no false positives).

### Phase 15 — Parameter discovery
- **Objective:** Hidden parameters on key endpoints.
- **Actions:** arjun on high-value endpoints (search, export, profile,
  invite, webhook config). Test GET+POST+JSON.
- **Done when:** New params documented or none found (record which).

### Phase 16 — API version & method matrix
- **Objective:** Find the forgotten version.
- **Actions:** For each API prefix, try `/v1` `/v2` `/v3`, trailing slash,
  `.json` suffix, and method swaps (GET↔POST↔PUT↔PATCH↔DELETE↔OPTIONS).
  Old versions often lack new auth checks.
- **Done when:** Matrix recorded; anomalies investigated.

### Phase 17 — Crawler mapping (authenticated)
- **Objective:** Full authenticated surface map.
- **Actions:** katana as each role (free user, paid user, admin if you
  have one). Record every route, form, and API call with its auth
  requirement.
- **Done when:** Route map per role exists.

### Phase 18 — Technology fingerprint deep-dive
- **Objective:** Stack-specific attack ideas.
- **Actions:** Confirm frameworks (headers, error pages, cookies),
  versions where leaked, and known CVE exposure — but verify exploitability
  in this deployment, don't just match version strings.
- **Done when:** Stack doc with version evidence + CVE candidates (or
  "none exposed").

### Phase 19 — Rate-limit & WAF reconnaissance
- **Objective:** Know the guardrails before deep testing.
- **Actions:** Carefully probe limits on login, search, export, and
  object creation. Note WAF behavior on benign payloads. This calibrates
  every later phase.
- **Done when:** Limit table per endpoint; WAF fingerprint noted.

---

## Stage D — Authentication & Session Management (20–25)

### Phase 20 — Registration logic
- **Objective:** Break account creation.
- **Actions:** Duplicate emails (case variants, plus-addressing),
  unverified-account login, re-registration over deleted accounts,
  weak-password policy, email-change without re-verification.
- **Done when:** Each vector tested with evidence.

### Phase 21 — Login & brute-force protections
- **Objective:** Auth bypass and credential stuffing resistance.
- **Actions:** SQLi/auth-bypass payloads at login (error-based only, no
  dumping), response-manipulation, null-byte/empty-password, account
  lockout & rate-limit behavior, username enumeration via
  timing/messages.
- **Done when:** Enumeration verdict + bypass verdict recorded.

### Phase 22 — MFA / recovery flows
- **Objective:** Second-factor and recovery weaknesses.
- **Actions:** OTP brute-force limits, OTP reuse, recovery-code entropy,
  password-reset token entropy/expiry/single-use, host-header poisoning
  on reset emails (use your own domain), reset for unregistered emails.
- **Done when:** Each flow mapped with token-lifetime evidence.

### Phase 23 — Session handling
- **Objective:** Token theft, fixation, invalidation failures.
- **Actions:** Cookie flags (HttpOnly/Secure/SameSite), JWT alg confusion
  (`none`, key confusion — test, don't assume), session fixation on
  login, concurrent sessions, logout invalidation (server-side?),
  refresh-token rotation and reuse detection.
- **Done when:** Session lifecycle fully mapped.

### Phase 24 — OAuth / SSO flows
- **Objective:** Token and redirect theft.
- **Actions:** `redirect_uri` validation (open redirect → code theft),
  PKCE enforcement, `state` CSRF, code replay, token leakage in
  referer/history, implicit-flow misuse.
- **Done when:** Each OAuth endpoint tested; pre-login reflection vs
  post-login issuance distinguished (reflection alone is not a vuln).

### Phase 25 — API authentication
- **Objective:** Key/token handling flaws.
- **Actions:** Missing-auth matrix on every endpoint (unauthenticated
  sweep), key entropy, key leakage in URLs/logs, scope enforcement per
  key, expired/revoked key acceptance.
- **Done when:** Full 401/403/200 matrix recorded.

---

## Stage E — Authorization & Access Control (26–30)

### Phase 26 — Horizontal IDOR (same role)
- **Objective:** Access another user's objects.
- **Actions:** With two test accounts (A and B), swap every object ID in
  URLs, bodies, and query params: profiles, files, orders, sessions,
  messages. Test UUID vs sequential IDs separately.
- **Done when:** Per-endpoint A↔B verdicts recorded.

### Phase 27 — Vertical escalation (role/plan)
- **Objective:** Act above your privilege.
- **Actions:** Replay paid-tier/admin endpoints as a free user; tamper
  `role`, `plan`, `tier` fields; test feature-gate endpoints; try admin
  paths from Phase 14 with a low-priv session.
- **Done when:** Privilege matrix complete.

### Phase 28 — Function-level & mass assignment
- **Objective:** Hidden fields and actions.
- **Actions:** Add unexpected fields (`is_admin`, `credits`,
  `owner_id`) to update/create calls; test HTTP-method overrides;
  check bulk endpoints for per-item auth.
- **Done when:** Mass-assignment candidates tested with before/after
  state proof.

### Phase 29 — Sharing / collaboration models
- **Objective:** Link and invite abuse.
- **Actions:** Share-link entropy (guessable?), revocation actually
  revokes, permission downgrade honored, invite reuse, ex-member access
  after removal.
- **Done when:** Sharing lifecycle tested end-to-end.

### Phase 30 — Multi-tenancy isolation
- **Objective:** Cross-workspace/org leakage.
- **Actions:** Swap `workspace_id`/`org_id`/`tenant_id` on every
  tenant-scoped call; test search/list endpoints for cross-tenant rows;
  check exports and webhooks for other tenants' data.
- **Done when:** Isolation verdict per endpoint class.

---

## Stage F — Injection (31–36)

### Phase 31 — XSS (context-aware)
- **Objective:** Real script execution, not reflections.
- **Actions:** Map every reflection point with its context (HTML, attr,
  JS, URL). Test stored > reflected. Verify in a real browser —
  code-level "looks vulnerable" is not a finding (React/Angular sanitize
  many sinks). Prove execution or drop it.
- **Tools:** dalfox for triage, Playwright for proof.
- **Done when:** Each sink has a browser-verified verdict.

### Phase 32 — SQLi (error & logic based)
- **Objective:** Database interaction flaws.
- **Actions:** Error-based probes first; boolean/time-based only where
  errors are silent. Never dump tables beyond proof of the primitive —
  one `version()`-level proof suffices for the report.
- **Done when:** Injection points tested; findings have minimal proof.

### Phase 33 — SSRF (server-side fetch)
- **Objective:** Make the server fetch for you.
- **Actions:** Enumerate every URL-fetching feature: webhooks, avatar/
  file-by-URL, link previews, PDF/export generators, OAuth icon fetch,
  integration connectors. Test with your own canary bins (never a third
  party's). Check scheme validation (`file://`, `gopher://`), internal
  IPs, DNS rebinding, redirect-following.
- **Done when:** Every fetch feature has a canary verdict.

### Phase 34 — Command / template / expression injection
- **Objective:** Server-side evaluation flaws.
- **Actions:** Template engines (name fields, email templates, PDF
  templates), expression language in search/filters, file-name handling,
  archive extraction (zip slip), image processing (SVG/XXE).
- **Done when:** Evaluation contexts tested with benign proofs.

### Phase 35 — XXE & file parsing
- **Objective:** Parser differential flaws.
- **Actions:** SVG, DOCX/XLSX (zip+xml), PDF, CSV formula injection
  (`=cmd`), XML import endpoints. Use out-of-band canaries for blind
  cases.
- **Done when:** Upload/parsing endpoints mapped with verdicts.

### Phase 36 — Deserialization & prototype pollution
- **Objective:** Object-graph flaws.
- **Actions:** `__proto__` pollution in JSON merge endpoints; Java/
  PHP/Python deserialization where stack suggests it; verify impact
  (pollution without effect is not a finding).
- **Done when:** Merge/deserialize points tested.

---

## Stage G — Client-Side & Transport (37–41)

### Phase 37 — CSRF & state-changing GETs
- **Objective:** Cross-site state changes.
- **Actions:** State changes via GET, missing/invalid CSRF tokens,
  SameSite=None cookies, CORS misconfig (`Access-Control-Allow-Origin: *`
  with credentials).
- **Done when:** State-changing endpoints have CSRF verdicts.

### Phase 38 — PostMessage / deep-link / WebSocket
- **Objective:** Client trust-boundary flaws.
- **Actions:** `postMessage` handlers without origin checks, deep-link
  parameter handling, WebSocket auth (token in URL? origin check?),
  replay of WS messages.
- **Done when:** Handlers mapped and tested.

### Phase 39 — Open redirect & URL handling
- **Objective:** Redirect chains enabling phishing/token theft.
- **Actions:** Every `?next=`, `?redirect=`, `?url=` param; `//evil.com`
  and `%2f` tricks; redirect after login/OAuth specifically.
- **Done when:** Redirect params have verdicts; chains to code-theft
  tested (Phase 24).

### Phase 40 — Transport & headers
- **Objective:** Low-hanging misconfigurations with real impact.
- **Actions:** HSTS, cookie flags (re-verify from Phase 23), mixed
  content, cache poisoning (unkeyed inputs), cache deception (path
  confusion).
- **Done when:** Header audit complete; cache issues proven with
  two-account test.

### Phase 41 — Mobile / thick-client specifics (if in scope)
- **Objective:** Client-side trust failures.
- **Actions:** Certificate pinning (and whether it matters here),
  hardcoded secrets (verify they're actually secret), insecure storage,
  deep-link auth, API differences vs web.
- **Done when:** Mobile-only surface mapped or N/A recorded.

---

## Stage H — Business Logic (42–45)

### Phase 42 — Workflow & state-machine abuse
- **Objective:** Skip steps the UI enforces.
- **Actions:** Reorder/skip checkout, onboarding, approval, invite
  flows via direct API calls. Replay completed steps. Test
  "impossible" transitions (cancel after ship, refund before pay).
- **Done when:** Core workflows tested out-of-order.

### Phase 43 — Money, credits & quotas
- **Objective:** Financial logic flaws.
- **Actions:** Price/tier tampering, coupon reuse/stacking, credit
  deduction races (careful: stay within ROE concurrency), quota bypass,
  free-trial extension, invoice manipulation.
- **Done when:** Money-moving endpoints have tamper verdicts.

### Phase 44 — Races & concurrency
- **Objective:** Time-of-check/time-of-use flaws.
- **Actions:** Parallel requests on: coupon apply, credit spend, seat
  claim, name/username claim, vote/like. Keep concurrency modest and
  non-destructive. Single-account races first, then cross-account.
- **Done when:** Race candidates tested with timestamped evidence.

### Phase 45 — AI / agent features (if present)
- **Objective:** Prompt-injection to tool/data misuse.
- **Actions:** Indirect prompt injection via ingested content (docs,
  URLs, files the agent reads); tool-call hijacking; data exfiltration
  across trust boundaries (agent reading A's data into B's session);
  system-prompt leakage attempts.
- **Done when:** Agent trust boundaries mapped with injection verdicts.

---

## Stage I — API, Cloud & Supply Chain (46–48)

### Phase 46 — GraphQL / bulk API abuse
- **Objective:** Query-layer flaws.
- **Actions:** Introspection (if on), field-level authz (request admin
  fields as user), batching/brute-force via aliases, deep-nesting DoS
  (careful — stay in ROE), persisted-query bypass.
- **Done when:** Schema-driven authz tests complete.

### Phase 47 — Cloud & storage misconfig
- **Objective:** Exposed buckets, keys, metadata.
- **Actions:** Predictable bucket names, signed-URL expiry/scope,
  upload content-type bypass (SVG-as-image), metadata endpoints only
  via the program's own SSRF-safe-harbor rules (never fetch instance
  metadata directly — only coerce the target's server, blind, and
  report acceptance honestly).
- **Done when:** Storage surface audited.

### Phase 48 — Webhooks & integrations (inbound)
- **Objective:** Trust in incoming callbacks.
- **Actions:** Signature verification absent/weak, replay of signed
  webhooks, ID confusion (your event applied to another tenant),
  SSRF via webhook configuration (ties to Phase 33).
- **Done when:** Each integration's inbound trust tested.

---

## Stage J — Chaining, Regression & Reporting (49–50)

### Phase 49 — Chain building
- **Objective:** Turn lows into meaningful impact.
- **Actions:** Revisit all low-severity observations and ask "what does
  this unlock?" Open redirect + OAuth = code theft. Info leak + IDOR =
  targeted access. Self-XSS + stored context = stored XSS. Document
  chains with full reproduction, not theory.
- **Done when:** Every low has a "chains into" note or is closed.

### Phase 50 — Regression, cleanup & submission
- **Objective:** Reports that survive triage.
- **Actions:** Re-verify each finding on a clean session (no stale
  state). Delete test objects you created. Confirm no customer data was
  touched. Write reports in the user's canonical format (Summary/
  Description, Steps to Reproduce, PoC, Impact, Remediation, Reference —
  nothing else). One report per finding. Submit only with explicit
  approval.
- **Done when:** Findings submitted or queued with approval; workspace
  has `dead-ends.md`, evidence index, and cleanup log.

---

## Appendix — Dead-end discipline

Every disproven hypothesis gets one line in `dead-ends.md`: what you
tested, what the evidence showed, when. A dead end is a result, not a
failure — it stops the next hunt from repeating the work. Confidence
never exceeds evidence: label inferences as inferences.
