# Hypothesis Differential Testing (Parser/Validator Invariants)

Use Python's Hypothesis property-based testing locally when a security property
can be stated over pure functions — parsers, canonicalizers, validators,
serializers, routers — and bugs hide in encoding/normalization combinations.
Fits white-box lanes (open-source targets, decompiled logic reimplemented as a
local adapter, SDK/client libraries) and for settling "does the validator see
the same thing as the sink?" questions before probing live.

Hard rule: never point unrestricted generators at a live service. Local pure
adapters only — no network, subprocess, filesystem, or persistent-state side
effects. Install a pinned version in an isolated venv
(`pip install 'hypothesis==<reviewed-version>'`, needs `--break-system-packages`
on this sandbox for user installs) and record the version.

## Method checklist

1. Write the invariant before the strategies, as a security relationship, e.g.:
   - allowlist accepts ⇒ sink's canonical form stays inside the allowed origin/path
   - validator accepts ⇒ consumer assigns the same media type/structure
   - parser A and parser B agree on message boundaries and authoritative fields
   - serialize(parse(x)) introduces no new delimiter, wildcard, traversal, or field
   A test that only checks "does not crash" finds robustness bugs, not security
   differentials.
2. Build a minimal harness: wrap each side so outcomes normalize to
   accept(value) / reject(error-type), then assert equivalent security meaning.
3. Bound everything: string/list/binary sizes, recursion depth, example count
   (start ~250), per-example deadline (~500ms).
4. Generate structured inputs from relevant tokens, not raw noise. Use
   `one_of`, `sampled_from`, `lists`, `binary`, `text`, and composite
   strategies that mirror the real grammar.
5. Seed known edge cases explicitly with `@example` (delimiters, regressions).
6. Pick strategy axes from the target's actual transformation graph only:
   percent/double encoding and malformed escapes; Unicode normalization, case
   folding, IDNA; dot segments, slash vs backslash, sibling-prefix collisions;
   duplicate/empty/comma-joined/differently-cased fields; declared vs actual
   length, truncation, padding, terminators; nesting depth, key ordering,
   unknown keys, error recovery; round-trip and version-to-version behaviour.
   Cartesian spraying across all axes obscures causality.
7. Let the shrinker minimize failures — the smallest counterexample is usually
   the clearest statement of the disagreement.
8. Keep the minimized case as a plain regression test; preserve code revision,
   dependency lock, locale, platform, and parser/library versions; keep the
   example database in a task artifact dir when replay matters.

## Key signals vs noise

- Signal: a shrunk input where the security check and the consumer assign
  different meanings (different host, path, type, field, or boundary), stable
  across replays.
- Noise: crashes/timeouts/allocation blowups (robustness only), ordinary
  rejections both sides agree on, failures that vanish when locale/version is
  pinned.

## False-positive guards

- Normalize accept/reject/error outcomes explicitly so normal parser rejection
  isn't counted as a property failure.
- Classify nondeterminism before suppressing health checks: timing, global
  state, environment, and shared caches create flaky false differentials.
- Sandbox native parsers in a disposable, networkless process with CPU, memory,
  file-size, and process ceilings; don't disable deadlines globally to hide
  hangs — isolate slow examples.
- Never seed generators with captured credentials, customer content, or
  production requests without sanitization.
- A local differential is not yet exploitable: trace how the disagreement
  reaches a privileged consumer in the real deployment.

## Evidence bar (six-criteria gate)

Deliverable per candidate: stated invariant and the boundary it protects, exact
component/version pair compared, bounded strategies and resource settings,
minimized counterexample with both interpretations, stable regression test, and
the impact trace to the privileged consumer. That satisfies reproducible +
working PoC locally; demonstrably exploitable still needs the live (in-scope)
confirmation step, and qualified/eligible follow programme rules for the
resulting class (e.g. SSRF filter bypass, path traversal, request smuggling
primitive).

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
