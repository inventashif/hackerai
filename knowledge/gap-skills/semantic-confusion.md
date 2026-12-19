# Semantic Confusion (Parser / Normalization Differentials)

Two components consume the same attacker-influenced value but assign it different
meanings: the security check sees one representation, the sink acts on another after a
decode, normalization, fallback, or rewrite. This is the umbrella class behind many
auth-bypass, SSRF, path-traversal, and account-takeover chains in bug bounty — the
payload matters less than naming the exact boundary where meanings diverge.

## Where to look

- Stacks with layers: CDN/WAF -> proxy -> framework router -> handler -> filesystem/
  interpreter/cache/browser. Each layer parses paths, headers, and bodies its own way.
- Prefix allowlists (`startsWith("/public")`, host suffix checks) instead of
  segment/origin-aware comparisons.
- Email identity flows: registration uniqueness, password reset, magic links, invites,
  OAuth account linking — where lookup, storage, and delivery may normalize differently.
- Fields reused for two concepts: filename vs URL, content-type vs handler, display
  name vs executable name; empty-field fallbacks that promote a secondary field.
- Internal redirects/rewrites, subrequests, retries, background jobs that carry stale
  metadata into a new context.
- Name resolution across scopes: template/plugin/package search paths, PATH lookup,
  registry fallback when the intended entry is missing.
- Protocol translation: HTTP/2 -> HTTP/1, URL -> filesystem path, upload detector ->
  content consumer, client router -> API request.

## Test checklist

1. Draw the transformation chain: raw bytes -> transport parser -> proxy/middleware ->
   auth/validation decision -> rewrite/decode -> dispatch -> final sink. Mark where the
   security decision happens vs where meaning last changes.
2. Baseline with raw request/response capture; change ONE representation axis at a time
   (encoding depth, delimiter, duplicate field, separator, Unicode form, method).
3. Duplicates: same parameter/header/JSON key twice, comma-joined values — first-match
   vs last-match disagreement between checker and consumer.
4. Encoding: raw vs once vs twice percent-encoded, mixed case, malformed Unicode that
   becomes a delimiter/wildcard after replacement.
5. Paths: backslash vs slash, `//`, dot segments, sibling-prefix collisions
   (`/public-evil` vs `/public`), absolute vs relative.
6. URLs: userinfo tricks, numeric/alternate-radix IPs, trailing dot on host, query/
   fragment split points, IDNA/punycode forms.
7. Email drift: case/accent-insensitive matching, Unicode normalization, trailing dots,
   plus/dot canonicalization — can a variant select victim's account while delivery
   goes to an attacker mailbox? Compare submitted address vs stored canonical address.
8. Lifecycle: error paths that should stop processing but later phases still run;
   validation before rewrite; auth before route normalization; cache-hit vs origin.
9. Replay the same input via different routes: direct origin vs CDN, HTTP/1.1 vs
   HTTP/2, public route vs alternate host, sync vs background job.
10. Search-path fallback: what resolves when the intended template/package/plugin name
    is absent — local scope, public registry, attacker-writable location?

## Key probes

- Sibling prefix: request `/public/../admin`, `/public%2f..%2fadmin`, `/public-evil`
  against a prefix-guarded route; compare with the plain protected path (denied) and
  the plain public path (allowed).
- Duplicate parameter: `?id=victim&id=attacker` and reversed order; see which identity
  the auth check used vs which record came back.
- Double encoding: `%252e%252e%252f` where one layer decodes once for the check and a
  later layer decodes again for the filesystem.
- Email variant reset: request recovery for a case/Unicode variant of the victim
  address that your controlled mailbox receives; check whose account the token redeems.
- Header duplication: two `X-Forwarded-For` / host-style headers, comma-joined vs
  repeated, against IP-allowlist or host-routing logic.
- Content-type split: upload whose declared type passes the detector but whose bytes
  the consumer treats as active content (and vice versa).

## False-positive guards

- Different error messages but identical final authorization/sink behavior.
- A lenient parser whose odd syntax every downstream consumer interprets the same safe
  way.
- Normalization differences visible only in logs, with no security decision between
  the two representations.
- Unicode/punycode lookalike that neither selects another principal nor receives
  authority meant for them.
- Fuzzy email lookup where recovery mail still goes to the account's stored canonical
  address (that is the safe pattern — your negative control).
- WAF bypass where the application itself rejects the request identically.
- Behavior claimed as universal but only present in one version/config you did not test.

## Evidence bar (six-criteria gate)

- Reproducible: paired control/exploit inputs differing on one axis, stable across
  repeat runs; raw bytes preserved (high-level clients normalize evidence away).
- Working PoC: show both interpretations — what the checker saw, what the sink did —
  with the transformation in between identified.
- Demonstrably exploitable: protected route/file reached, token delivered to controlled
  mailbox and redeemed as victim, SSRF to internal target, active content executed.
  A generic "success" response is not proof for recovery/invite flows.
- In-scope: both components and the protected resource inside scope; malformed-framing/
  resource tests only where program rules allow.
- Qualified: name the disagreement class and invariant (origin, path, identity, type,
  handler), not just a magic string.
- Eligible: avoid DoS-flavored differentials unless explicitly allowed; keep canaries
  synthetic and reversible.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
