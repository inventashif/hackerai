# Counterevidence and Closure Discipline

Proving a bug is real is half the job; proving a candidate is not real is
the other half, and it is where false positives and false negatives both
come from. Applies to every candidate in black-box hunts and whitebox
audits, whatever opened it — scanner, code read, crawl, or hunch.

## Three closure states, no fourth

1. **Confirmed** — working PoC, or in whitebox a complete
   source → control → sink → impact trace with reachability evidence. File it.
2. **Ruled out** — you can name the specific control that makes it safe, at a
   specific location, and you checked it runs on the attacker's path:
   "safe because `<control>` at `<file:line / observed behaviour>` `<does
   what>` before `<sink>`, on every attacker-reachable path." If that
   sentence cannot be completed concretely, it is not ruled out.
3. **Open proof gap** — plausible, unconfirmed, and no control named that
   kills it. Record it as owed follow-up with the specific gap. Never
   relabel it ruled-out to tidy the worklist — that mislabel is how real
   vulnerabilities get missed. "I moved on" is not a state.

## What does NOT rule out a candidate

- **Generic trust in a library/framework.** "The ORM handles it / the
  framework escapes this" is not evidence. Confirm that call, those
  arguments, that context — escapers are context-specific (HTML ≠ JS ≠
  attribute; identifier quoting ≠ value quoting; path join ≠ containment).
- **A control on a different path.** Middleware/decorator/guard on the common
  route says nothing about a sibling route, internal caller, batch job, or
  admin alias reaching the same sink.
- **A control at the wrong time.** Validation before a redirect,
  canonicalization after the path is materialized, containment after
  extraction, ownership check after the object was returned — ordering bugs,
  not controls. The control must run before the dangerous effect.
- **A control that fails open.** Hardening inside a swallowed try/except,
  caller-overridable parser features, empty-by-default allowlists.
- **A safe sibling.** One guarded call site says nothing about the others;
  never collapse instances sharing a root cause into one candidate.
- **Missing information.** No caller found, deployment unknown, route
  exposure unclear, service won't stand up — all proof gaps, not safety.
  Absence of evidence is not evidence of absence.
- **Difficulty.** Build failures, missing credentials, unavailable services
  justify recording a gap and moving on, not marking clean. Don't let one
  hard setup eat the budget for sibling candidates.
- **Operator configurability.** "Could be configured", "documented feature",
  "off by default" are not controls. What ships and is reachable matters.
- **Being internal/admin/authenticated-only.** That lowers severity; it does
  not make the finding unreal. Downgrade, don't delete.

## What DOES rule out a candidate

- You ran the attack, it demonstrably failed, and you understand why (not
  merely "got a 403").
- You can point at the control and show it runs on every attacker-reachable
  path to the sink, before the effect, with no fail-open branch.
- The sink is inert in this context and you can say what makes it so.
- The input is not attacker-controlled, traced to a trusted origin rather
  than assumed.

Negative controls strengthen a ruled-out: the payload that should work if
the bug were real is blocked while a benign variant succeeds — that separates
"control works" from "endpoint broken for unrelated reasons".

## Recording closure

Write it down per surface: confirmed → reported; ruled out → named control
as evidence; proof gap → the specific missing piece; thoroughly tested,
nothing found → no-issue; risk cannot apply → not-applicable with reason. A
ledger of only findings makes clean areas indistinguishable from unvisited
ones. Closure is revisable: a later pass with credentials or reachability
proof moves a proof-gap entry; a ruled-out whose control doesn't cover a
newly found path goes back to open. Correcting the record costs nothing;
leaving it wrong costs a finding.

## Before filing

1. Argue the other side: build the strongest case it is not exploitable or
   not as severe — missed guard, deployment constraint, assumed precondition.
2. Record counterevidence found, or what was checked ("no validation, WAF,
   or authz check on this path; tested authenticated and unauthenticated") —
   never a bare "none".
3. Set confidence honestly: live PoC = high; complete static trace unexecuted
   = at best medium, with the gap named. An accurate medium beats a high
   that dies in triage.
4. State what evidence would move severity up or down.

## Evidence bar (six-criteria gate)

This discipline is the gate's enforcement mechanism. Confirmed = reproducible
+ working PoC + demonstrably exploitable, with in-scope/qualified/eligible
checked separately. A complete static trace with genuinely unreachable
runtime proof (no credentials, internal-only service, unbuildable sandbox)
may be reported at medium/low confidence with the missing proof named — but
a scanner hit with no trace, a "usually dangerous pattern" claim, or an
unidentified attacker input is a non-finding, not a proof gap. Test: can you
name the input, the path, the missing/broken control, and the effect? If any
one is a guess, it does not clear the bar. Thin verdicts stay labelled thin
and owed, never clean negatives.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
