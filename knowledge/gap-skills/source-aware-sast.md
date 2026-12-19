# Source-Aware SAST Playbook

Static and structural signals guide dynamic testing; they never replace it.
Fits whitebox audits and source-available hunts (leaked repos, open-source
targets, APK decompile where programme rules permit RE). In black-box work,
the same patterns apply to JS bundles and source maps.

## Baseline bundle (once per repo, before narrowing)

Store outputs in one artifact dir (e.g. `.source-aware/`) so every later step
reads the same evidence:

1. **Pattern/taint scan**: opengrep (or semgrep) with the bundled ruleset for
   the stack, intrafile taint on, JSON output. Narrow to the target language
   + generic secrets when the full set is slow or noisy. In diff scope, scan
   changed files first.
2. **Structural map**: ast-grep over the deterministic file list the scanner
   actually scanned (not a guessed path list), hunting call shapes:
   route handlers without auth checks nearby, dynamic command/query
   construction, unsafe deserialization/template execution, file/path ops on
   user input.
3. **Secrets**: gitleaks + trufflehog (filesystem, no verification calls
   against live services unless the programme allows credential validation —
   a found key string alone is an observation, not a finding).
4. **Supply chain**: trivy fs (vuln + misconfig) for lockfile CVEs and IaC
   issues; dependency findings follow the dependency-cve-scanning reference.
5. **JS layer** for frontends/Node: retire.js for known-vulnerable libraries,
   eslint no-eval rules; beautify minified bundles before grepping, mine them
   for endpoints and embedded config.

## Cross-component semantic mapping

Pattern scanners find local sinks but miss a security decision in one
component reinterpreted in another (middleware, proxy, plugin systems):

1. List shared request/context fields and every writer/reader.
2. Order them by lifecycle: parse → route → authenticate → rewrite →
   authorize → dispatch → render.
3. Flag fields whose meaning changes mid-flight (URL vs path, MIME vs
   handler, alias vs package, internal vs external route).
4. Trace normal, error, retry, subrequest, and internal-redirect paths
   separately.
5. Compare the representation the security check saw with the one the sink
   consumes. A mismatch there is the bug class (parser differentials,
   normalization gaps, validated-vs-consumed object swaps).

## Resolution and namespace risks

Where the repo ships developer tooling, plugins, templates, or package
runners, audit lookup order, not just versions: command runners falling back
from local bins to a public registry (see dependency-confusion reference),
scoped packages exposing unscoped bin names, plugin/template/module search
paths writable by a lower-privileged actor, CI/devcontainer scripts that
transitively execute package commands, missing local artifacts silently
activating a remote fallback. A namespace gap is reportable only when the
target actually resolves the contestable name under realistic conditions.

Also sweep for abandoned-resource references: dead domains, provider
resources, package namespaces, update URLs, telemetry/control endpoints in
source, images, and history.

## Converting static signals into findings

1. Rank candidates by impact × exploitability; ignore low-signal pattern
   noise instead of spending cycles clearing it.
2. Trace source-to-sink for the top candidates by hand — entry point, every
   hop, the closest control, who controls the input.
3. Build a dynamic PoC against a running instance (local build, staging, or
   the live target if in scope).
4. Report only after dynamic validation. The single exception is known-CVE
   dependency findings with reachability analysis.

## Key signals vs noise

- Real: taint flow from an attacker-controlled source to a dangerous sink
  with no effective control between; authz check present on the read path but
  absent on a sibling write; secret that validates against its service with
  least-privilege proof.
- Noise: scanner hit in test/example/dead code; sink fed only by constants;
  framework-escaped output flagged as XSS; version-string matches with no
  reachable code.

## False-positive guards

- Scanner output is a candidate list, never a verdict.
- Confirm the flagged code ships and is reachable in the deployed artifact —
  build output, vendored copies, and feature-flagged-off paths mislead.
- A control in a helper only counts if every caller passes through it with
  the right arguments and context.

## Evidence bar (six-criteria gate)

Static evidence alone fails the gate: reproducible + working PoC +
demonstrably exploitable require the dynamic reproduction, with the static
trace as supporting analysis (file:line for source, control, sink). Code
findings stay hypotheses until a PoC runs on a real system. In-scope and
eligible follow programme rules on source-based reports and RE; check before
decompiling or auditing source the programme did not offer.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
