# Severity Calibration

CVSS produces a number after the metrics are chosen; this rubric is about
choosing them honestly. Calibrate after reachability and the counterevidence
pass, never before — severity is a conclusion, not an opening position.
Applies to every report in black-box hunts and whitebox audits.

## The test that matters

Before rating high or critical, ask whether serious triage — a firm or
programme staking reputation on it — would accept that rating. If the honest
answer needs a chain of assumptions, it is not high. Rate the weakness
proved, not the worst case imaginable from it.

## Critical — decisive control or mass access, with evidence

- Unauthenticated RCE, or code/command execution reachable by any user on
  internet-exposed surface.
- Full auth bypass or trivially forgeable auth (unsigned tokens accepted,
  `alg: none`, signature never verified).
- Mass extraction of other users'/tenants' sensitive data.
- Signing-key, control-plane, or broad infrastructure credential compromise.
- Complete cross-tenant isolation failure in a multi-tenant system.

Push factors: no auth required, internet reachable, zero interaction,
wormable, impact across all tenants rather than one.

## High

- Authenticated RCE, or RCE needing only a common non-privileged role.
- Privilege escalation across a real trust boundary (user → admin,
  tenant → tenant, read → write on protected objects).
- Object-level authz failures exposing/modifying others' sensitive data at
  scale.
- SQL injection or equivalent reaching real data.
- SSRF demonstrably reaching internal services, cloud metadata, credentials.
- Sensitive credential/PII exposure an attacker can actually reach.

## Medium

- Stored XSS in a limited context; reflected XSS needing interaction.
- CSRF on a meaningful state-changing action.
- Authz gaps on lower-value objects.
- Information disclosure that materially aids a further attack.
- High-impact class blocked by a confirmed real constraint (internal-only,
  privileged role required, narrow precondition).

## Low / informational

- Missing headers, cookie flags, verbose errors.
- Self-XSS; XSS needing the victim to paste a payload.
- Open redirect with no credential/token leakage.
- Rate-limit/enumeration issues without demonstrated impact.
- Defense-in-depth gaps with no reachable exploitation path.

## Usually NOT high/critical (needs unusual demonstrated circumstances)

- Self-XSS, clickjacking on non-sensitive actions.
- Header/cookie/TLS nits; open redirect alone.
- Theoretical memory-safety issues with no reachable attacker input.
- "Could matter if chained with several unproven assumptions."
- Anything already requiring admin, shell, or physical access — the finding
  adds little beyond what the attacker holds.
- Session weaknesses requiring a victim secret the attacker must already
  possess (stolen cookie, intercepted link). Acquiring that secret is not
  free; unless the same finding shows how, it is low/medium.
- Enumeration confirming only that an account/domain/version exists.

## Downgrade, don't delete

Constraints lower severity, they don't erase findings: internal-only
reachability, required privileged role, narrow precondition — reduce and say
so. Conversely, missing deployment evidence lowers confidence, not the
severity floor: "couldn't confirm internet-facing" is not "internal-only".

## Acceptance checklist for high/critical (all must hold, else drop a level)

- Attack path realistic and in scope, not lab-only or dependent on an
  unproven prior compromise.
- Required attacker position actually obtainable; privileges_required and
  attack_complexity reflect that honestly.
- Impact material and demonstrated: C:H/I:H mean proven broad/systemic
  read/write, not one record.
- Counterevidence pass found no meaningful limiting constraint, or the
  constraint is explained away with evidence.
- Reachability evidenced, not assumed from deployment guesses.
- You would defend the rating in a client/programme debrief.

## Evidence bar (six-criteria gate)

Severity never substitutes for the gate: an unproven critical is a
hypothesis, and inflating severity to compensate for a thin PoC fails
reproducible/demonstrably-exploitable and burns triage trust (and aura).
When intuitive rating and computed CVSS disagree, re-examine the metrics —
usually privileges_required, attack_complexity, or the impact triad was set
optimistically. Fix the metric; don't override the result. Report severity
only from demonstrated impact, and state what evidence would move it.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
