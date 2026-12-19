# Fix Verification (Before Suggesting a Patch)

A suggested patch is code a reviewer may apply with one click; an unverified
fix converts your uncertainty into their merged commit — worse than no fix.
Fits whitebox audits and any bounty report carrying remediation code. In
black-box reports without source, the same gates apply to the remediation
prose: only recommend what you can defend.

## Judge in this order, never trade earlier for later

1. Current state correctly classified — vulnerable, already safe, unproven.
2. Fix completely closes the broken security boundary.
3. Legitimate behaviour and compatibility preserved.
4. Repository checks pass.
5. Change follows the repo's own conventions.
6. Patch contains only what 1–5 require.

Minimal means the smallest repo-native change satisfying everything above,
not the fewest lines. A tidier patch leaving the boundary open is a failure.

## Before editing

Establish from code, not assumption: the source → sink path or broken
control; attacker-controlled input and preconditions; the security invariant
in one sentence ("only the owning tenant may read this record", "extracted
path stays inside the destination"); the narrowest enforcement point;
legitimate behaviour, public APIs, and error semantics that must survive; the
repo's existing helpers for this control — reach for its own validator before
inventing one. Identify a legitimate workflow and its expected result; keep
it passing before and after, checking final state, not just status codes.

## Coverage inventory

List every route/handler/resolver/job/sink the finding names plus same-shaped
siblings (same resource, same use case, same mount). After patching, quote
the enforcing `file:line` per entry. Two things don't count: an
authentication-only route guard (says who may call, not whose record they
may touch), and a shared helper that never reads caller identity. An entry
with no enforcing line gets its own fix or is explicitly declared left
unfixed, with why. Same sweep for other shapes: leaked secret → every place
the value is logged/returned/cached/sent to telemetry; race/replay → every
writer of the same state, check-and-write atomic or under a non-expiring
lock; missing limit → every route verifying the same secret.

## Who uses this code today

Find every legitimate caller — client/device code, provisioning scripts, API
schemas, tests and fixtures, webhook senders, jobs, staff tools, origin
allowlists, templates carrying links, rollout comments. Callers outside the
repo (field hardware, released mobile/desktop clients, partner servers,
already-delivered links) still exist; you just can't see what they can send.
Per caller class, answer: does the exact request it sends today get the
answer it gets today after the patch?

## Classify what the fix asks of others

- **Refuses only the attacker** — legitimate traffic untouched. Attach the
  patch.
- **Needs a one-time operator step** — config value, migration, credential
  rotation. Attach, with the step first in the PR text and what happens
  until it's done. If legitimate requests break until then, it's the next
  class.
- **A legitimate caller must change** — new credential/header/field, new
  endpoint, lost access. Do not attach a patch; a feature switch doesn't
  help (off = still vulnerable, on = un-updated callers break). Instead:
  ship only independently-secured parts (scope writes to the identity the
  request already carries, stop returning unclaimed data), state plainly
  what stays open, and put the rest in remediation as a deployment-ordered
  plan with the questions only the owner can answer. If unsure of the class,
  treat it as this one.

Claims about outside systems (device firmware, released client, browser,
proxy header behaviour) need a source the reader can open — repo `file:line`
or vendor docs. Without one, it's an open question, and a patch depending on
the hoped-for answer is caller-must-change until confirmed.

## Verification gates, in order (any failure disqualifies)

1. **Applicability** — diff contains nothing unrelated; before-text matches
   the file exactly; syntax/import/type check runs.
2. **Security closure** — trace the filed operation through patched code to
   its enforcing line; state what is now guaranteed.
3. **Coverage** — invariant holds on every inventory path, including every
   writer of the same state.
4. **Preserved behaviour** — legitimate case exercised through the same
   boundary; every removed/renamed symbol accounted for; denied callers'
   status/body stated and matching the PR text. A fix that breaks the
   feature gets reverted, and the vulnerability returns with it.
5. **Repository checks** — run them, don't reason about them.

Run on a scratch copy so the workspace checkout stays pristine. Use the
repo's own formatter/linter/type checker/test runner with its own config,
offline, narrowest first: format/lint on touched lines, type check, nearest
tests. A test failing because it asserted vulnerable behaviour is part of
the patch; a test failing because a legitimate caller broke means the patch
is wrong. Record un-runnable checks as not-run with reasons — never describe
an unexecuted check as passing.

## Disqualifiers

Closes your payload but not the input class; sanitizes at the wrong layer or
in a bypassable helper; relies on caller flags or operator config; fails
open (swallowed exception, allow-on-error); weakens auth/authz/tenant
isolation/validation/logging; silently truncates or reinterprets unsafe
state; drags in refactors or dependency upgrades; check reads a
caller-controlled or not-yet-parsed value; refusal leaks existence via
different status/body; drops metrics/logs/audit events the owner relies on.
Also: never edit a shipped migration (new migration instead); prefer
platform/standard facilities over hand-written replacements; a limit ordinary
users can hit is a behaviour change to name.

Read every guard/middleware/policy the patch relies on, to the end. If it
enforces only behind a flag, rollout gate, or env value, it is not a control
— check the subject directly in the patch and say which guard wasn't trusted
and why.

## Withholding, and operator notes

Withhold the patch (remediation in prose, naming the gate that failed) when:
the fix needs an unresolved product/API decision; the invariant needs
cross-subsystem changes you can't validate; a legitimate caller must change
with no attacker-only part; safety depends on an unsourced external claim;
or the vulnerable path was never proven real in this checkout. File the
finding first without a patch; attach the fix afterwards as its own job,
ideally after an independent read-only review of the exact diff. PR text
starts with "before you merge" items when applicable: new config and its
unset behaviour, credential rotation (removing a secret from HEAD doesn't
revoke it — history keeps it valid), decisions made and repo precedent
followed, answers that change for any caller, what stays open. Describe the
diff as it is; never claim a hunk does something it doesn't.

## Evidence bar (six-criteria gate)

Fix quality never rescues a finding that fails the gate, and a gate-passing
finding never justifies an unverified patch. The finding needs reproducible
PoC and demonstrated impact on its own; the patch needs closure, coverage,
preserved behaviour, and executed checks on its own. Record both: coverage
inventory with enforcing lines, caller classes, external facts with sources,
gate results with actual commands. Anything reasoned rather than executed is
an explicit gap.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
