# Source-Aware Discovery (Enumeration Discipline)

What to enumerate when reading code, so real instances are neither collapsed
into one vague candidate nor missed after the loudest bug in a file. Fits
whitebox audits and source-available hunts; the same discipline applies to
endpoint/parameter enumeration in black-box work. Discovery decides
plausibility and preserves evidence — exploitation and severity come later.

## Instance discipline

- **One root cause ≠ one candidate.** A dangerous helper with six call sites,
  four independently reachable, is four candidates — each with its own
  source, closest control, and line, so each can be fixed and verified
  individually.
- **Same route, different bugs stay separate.** Command execution, SSRF, path
  write, parser abuse, and authz bypass on one endpoint are distinct findings
  when sink, broken control, or impact differ. Sharing a URL is not sharing
  a bug.
- **Keep wrapper and helper both visible.** The entrypoint wrapper proves
  reachability; the shared helper is where the fix goes. Record both, labelled
  entrypoint / root control / sink / concrete implementation.
- **A safe sibling proves nothing about its neighbours.** A parameterized
  query above a concatenated one shows the developer knew better, not that
  the concatenated one is safe.

## Where the real control lives

- When a resolver, allowlist, denylist, class filter, or guard is the broken
  thing, that line is the candidate; the transport reaching it only proves
  reachability.
- Duplicated controls (core/server/client/plugin copies of the same filter)
  are separate candidates — fixing one leaves the others live.
- In strategy/handler/converter subclasses, read the specialized helper, not
  just the top-level `handle` override. Branch-specific transforms (append,
  wildcard, fallback, copy-from, default-value, type resolution) routinely
  bypass the shared validator; keep the branch predicate as its own location.

## Family sweeps (find one, sweep all)

- **Deserialization / object construction**: every registered codec,
  converter, container handler. A parser-config finding does not close a
  codec that recursively re-invokes parsing on attacker data.
- **XML/parsers**: factories, readers, transformers, unmarshal entrypoints
  independently. Best-effort hardening (secure-processing flag, swallowed
  `setFeature` failure) suppresses nothing.
- **Archive extraction / import / restore**: per operation keep member name,
  destination join, containment check, and write call visible. Containment
  must be per-entry and before the write, including symlink/hardlink paths.
  Overwriting config or a peer tenant's directory counts even inside the app
  root.
- **Path-sensitive file ops**: restore, import, export, backup, copy, move,
  download, key/config fetch — each with its decode/join/normalize/
  canonicalize/extension-check lines.
- **Static-file serving**: the candidate is the line deciding whether an
  attacker-chosen path is allowed. Never substitute a safer sibling handler
  for the legacy one.
- **Outbound requests**: URL importers, webhook/callback clients, preview
  fetchers, redirect-following clients — each destination with its closest
  allow/deny/redirect control. "It's an intended feature" and
  "operator-configured filter, empty by default" do not close the row.
- **Command/action runners**: every attacker-controllable argument type and
  execution mode; type-safety maps, unsafe-type denylists, shell wrapping,
  direct-exec branches are separate controls. Frontend widget constraints
  are not controls.
- **Query APIs** (SQL/NoSQL/LDAP/XPath): don't suppress because the endpoint
  is user-facing, it's an insert, or a later business check seems to limit
  effect — carry it forward, record the check as counterevidence.
- **Structured patch/edit APIs**: enumerate request-selected operations
  (add/remove/replace/move/copy/test) and their path transforms.
- **Auth state machines**: the line installing/reusing a principal, token, or
  protocol state after a transition (pre-auth → authenticated, TLS upgrade,
  redirect, assertion consumption, IdP handoff). Missing rebind at the seam
  authenticates the wrong identity.
- **SSO/SAML/federation**: validators distinct from claims authorizers;
  assertion selection, signed-object lookup, subject confirmation, audience,
  destination, ACS URL, issuer binding each decide which assertion is
  trusted. Watch for the validated-vs-consumed mismatch: a validation loop
  with a `foundValid` flag, then a separate fixed-index/clone/re-serialize
  path consuming a possibly different object.
- **Self-service update routes**: the guard comparing requested vs persisted
  object; missing checks on identity/role/tenancy/recovery fields.
- **Protocol utility code**: version/capability/negotiation helpers and
  comparators — downgrade and confusion bugs live where nobody looks.
- **Public webhook/status/callback endpoints**: enumerate independently
  whenever they read protected objects, trigger jobs, or mutate state.

## Cross-boundary inputs

Stored client/tenant/IdP/imported-config values are attacker-controlled when
later rendered, evaluated, parsed, or used for authorization, given a
plausible runtime path — even if the writer lives outside the repo. Deprecated,
opt-in, or documented-dangerous does not suppress a candidate; record it as a
precondition. Shipped code with a bypassable control is shipped code.

## Key signals vs noise

- Worth opening: authz bypass, confused deputy, SSRF, path traversal,
  injection with a real sink, cross-tenant exposure, sensitive state change
  without enforcement, trust-boundary escape.
- Not worth it: "could use more validation" with no path, style complaints,
  cosmetic variants of an open candidate. Object-model helper sweeps
  (conversion/traversal utilities) create candidate rows, not findings —
  promote only when malformed input plausibly reaches a missing guard with
  concrete effect.

## Evidence bar (six-criteria gate)

Discovery output is hypotheses with preserved locations, not findings. Each
candidate still needs the full gate: reproducible path, working PoC,
demonstrated impact, in-scope asset, qualified class, eligible under
programme rules. Enumeration quality decides whether the gate ever gets a
fair chance — collapsed instances under-report, unswept families leave
siblings live after a fix.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
