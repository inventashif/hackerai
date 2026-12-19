# Opengrep (Offline SAST for Source-Available Targets)

Use Opengrep (the community Semgrep fork) for static analysis when target
source is legitimately available: open-source programmes, public repos in
scope, SDKs/clients, or code the programme permits reviewing. Fits the
white-box lane — generate hypotheses fast, then prove them live; a SAST hit is
never a finding by itself.

Canonical form: `opengrep scan [flags] [targets]`. Rules are local directories
(one per language, framework rules nested under the language, plus
`generic/secrets`, dockerfile/terraform/yaml sets). In this sandbox, install
the binary and a pinned rules checkout under `~/workspace` so they survive
restarts; record versions with results.

## Method checklist

1. Always pass an explicit `--config` (local rules dir or rule file, repeatable).
   Never use registry shorthands (`p/...`, `auto`) — they fetch rules over the
   network and make runs non-reproducible.
2. Start broad, then narrow: full ruleset first; if output is unmanageable,
   scope to the target's language/framework dirs plus `generic/secrets`.
3. Add `--taint-intrafile` when hunting injection classes (SQLi, command
   injection, SSRF, path traversal) — it follows data across functions within a
   file in supported languages.
4. Machine-readable output for downstream processing: `--json --output <file>`
   (keeps scanned-paths and per-result paths) or `--sarif` for tooling that
   consumes SARIF.
5. Set `--jobs` and per-rule/per-file `--timeout` explicitly so runtime is
   reproducible on this small VM; `--quiet` in automation.
6. Filter with `--severity` (INFO/WARNING/ERROR), `--include`/`--exclude` path
   patterns, and `--exclude-rule` for proven-noise rules — record exclusions.
7. Use `--baseline-commit <sha>` on repos you revisit so only newly introduced
   issues surface.
8. Write small custom rules for target-specific sinks/sources once you know the
   codebase (auth checks, tenant scoping, dangerous helpers) — generic rules
   miss programme-specific logic flaws.
9. Triage every hit by reading the code path: is the source attacker-controlled,
   does a sanitizer/authorization check intervene, is the code reachable in the
   deployed build?

## Key signals vs noise

- Signal: taint flows from request input to a sensitive sink with no
  intervening validation; missing authorization checks on object access;
  hardcoded secrets in shipped code; framework-specific dangerous patterns.
- Noise: hits in tests/examples/dead code, `PartialParsing` errors on templates
  (normal, don't invalidate the run), pattern matches where framework escaping
  already neutralizes the sink.

## False-positive guards

- No telemetry flag exists — passing `--metrics` fails the scan; Opengrep
  doesn't phone home.
- Keep the target path explicit and scoped (absolute workspace path), not `.`,
  so scans don't wander into unrelated trees.
- If scans are slow, narrow target path and rule dirs before touching engine
  settings; if they time out, raise `--timeout` modestly or lower `--jobs`.
- Confirm the scanned revision matches what's deployed; a flaw fixed upstream
  but present in an old checkout is not a live finding, and vice versa.
- Respect programme rules on source review/decompilation — where RE is banned,
  this lane is blocked, not improvised.

## Evidence bar (six-criteria gate)

SAST output feeds hypotheses only. To pass the gate, each candidate needs a
live, in-scope reproduction with a working PoC and demonstrated impact;
qualified/eligible follow programme rules for the class. Keep the scan command,
rules version, target revision, and JSON output with the hypothesis record so
the path from static hit to live proof is auditable.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
