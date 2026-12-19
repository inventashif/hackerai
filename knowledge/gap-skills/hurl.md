# Hurl (Replayable HTTP Proof Chains)

Use Hurl `.hurl` files when a security proof needs an ordered HTTP session —
auth flows, redirects, cookies, CSRF tokens, upload lifecycles, multi-step
IDOR/business-logic chains — that should be code-reviewed and replayed
identically. Fits the PoC and regression stage of a hunt: one file proves the
finding, the same file re-run after a fix proves remediation, and a paired
negative control proves it isn't a fluke.

Hurl sends exactly what the file says; it does not make state-changing requests
safe. Review scope, methods, targets, and captured secrets before every run.
Sandbox note: egress goes through the proxy, so external targets work as-is;
localhost targets need the proxy bypassed. Record the Hurl version with results.

## Method checklist

1. Variableize the target (`--variable base_url=https://...`); never derive the
   destination from untrusted response data without validating scheme/host/port.
2. Structure the chain by capability transitions:
   fingerprint → establish session → reach boundary → prove primitive →
   verify state → cleanup. Assert the precondition at every step, not just a
   final success — otherwise a failure can't say which assumption broke.
3. Capture only values later requests need (CSRF token via XPath/JSONPath/regex,
   object IDs, cookies). Hurl keeps cookies across requests in a file, so
   explicit Cookie headers are usually unnecessary.
4. Assert the security invariant, not just the status code: denied identity,
   final normalized location, presence/absence of a structural field, unchanged
   object state, exact benign result.
5. Include a malformed-but-non-triggering control case beside the suspected
   case, and unique canaries so cached or pre-existing state can't fake a pass.
6. Check every redirect hop when the flaw crosses routing/origin/auth
   boundaries; blindly following redirects hides the transition that matters.
7. Keep state-changing steps clearly labelled, prefer no-op actions and inert
   markers, and end with cleanup requests plus a residual-state check.
8. Run one reviewed case against one authorized target first, single job,
   bounded timeouts (e.g. `--test --jobs 1 --connect-timeout 5s --max-time 15s`).
   No polling loops as brute force.
9. Credentials go in a `--secrets-file` outside version control (or the vault);
   `--variables-file` is for non-secret values only. Avoid verbose/debug output
   that prints headers or bodies.
10. Re-run the identical file against fixed builds (swap `base_url`) for
    vulnerable-vs-fixed regression evidence; `--test` reports (JSON/JUnit/TAP/
    HTML) make runs diffable — redact before sharing, artifacts can embed URLs,
    headers, and captured values.

## Key signals vs noise

- Signal: deterministic pass/fail split between the exploit case and its
  negative control, and between vulnerable and fixed builds, with assertions at
  each transition.
- Noise: status-code-only assertions, passes explained by cached state or a
  pre-existing object, redirect chains nobody inspected.

## False-positive guards

- Unique canaries per run; verify object state before and after, not just the
  response to the attack request.
- Don't use Hurl for raw parser/smuggling cases — its HTTP stack normalizes the
  very bytes under test; use a raw harness in an isolated lab instead.
- Use `--path-as-is` when literal `/../` or `/./` segments are the behaviour
  under test, else URL handling may normalize them away.
- Dedicated minimum-privilege test accounts; never embed tokens, personal data,
  or response bodies in committed files or reports.
- Confirm programme scope covers every host the chain touches, including
  redirect targets.

## Evidence bar (six-criteria gate)

A reviewed `.hurl` file with variableized target and no embedded secrets, plus
deterministic results (tool version, timestamps), negative control, and cleanup
verification is a reproducible working PoC by construction. Demonstrable
exploitability comes from assertions on real state/identity impact, not status
codes. In-scope/qualified/eligible still follow programme rules; the file makes
triage re-runs trivial, which is exactly what the gate wants.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
