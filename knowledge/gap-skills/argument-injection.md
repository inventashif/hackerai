# Argument Injection (CLI Option / Parser Injection)

No shell required: attacker data placed where a trusted command-line program expects an
operand gets parsed as options, a subcommand, or a config/response file, changing what
the program does. Classic bug-bounty shape: file-conversion, image/PDF processing,
git/curl/ffmpeg-style tooling, and export features where a filename, URL, or ID field
flows into a CLI invocation.

## Where to look

- Features that shell out: media conversion, thumbnailing, PDF/report generation,
  archive extract/create, git operations, URL fetchers, mail/notify helpers, backup/
  restore, import/export.
- User-controlled values positioned as operands: filename, URL, hostname, branch name,
  email address, template name, output name.
- Wrappers that build a command string, join an argv array and re-split it, or pass
  values through CGI/interpreter option parsing.
- Programs with dangerous option classes: output/upload/log/cache paths, config or
  credentials files, proxies/certificates, hooks/helpers/interpreters, plugin/template
  loading, working-directory or search-path overrides, admin subcommands.
- Response/config-file syntax: `@file` arguments, `--config`/`-K` style flags, rc files,
  newline-delimited key=value files generated from user fields.
- Windows backends: argument arrays serialized to one command-line string and re-parsed
  by the child; narrow (ANSI) APIs converting Unicode input.

## Test checklist

1. Model the chain: request value -> validation -> argv builder/string serializer ->
   process API -> child runtime parsing -> option parser -> any second parser
   (config/response/URL/subcommand).
2. Determine the process API: list-form exec preserves element boundaries (spaces inside
   one element do not split); shell/string forms tokenize first. Logs rendering argv as
   a string prove nothing — get the child's real arguments if you can.
3. Can your value start with the option prefix (`-`, `--`, `/` on Windows)? Is there a
   `--` end-of-options marker before it, and does every parser layer honor it?
4. Inventory the deployed binary/version's options; match probes to options that exist
   there, prioritizing write-path, config-load, helper-exec, and credential options.
5. Subcommand check: can the value select a different subcommand with its own parser?
6. Second-parser check: `@response-file`, config include, auth file — control over the
   path, the content, or both? Newlines/control chars in generated config fields
   creating new directives? Duplicate-key precedence?
7. Boundary breakout: quotes, delimiters, newlines in values where a wrapper re-splits;
   Windows quoting mismatches between parent and child runtimes.
8. Windows Best-Fit: Unicode lookalikes (soft hyphen, fullwidth slash/quote) that a
   narrow-code-page conversion turns into ASCII `-`, `/`, `\`, `"` after validation.
   Code-page specific — verify on the target, never assume.
9. Pair every candidate with a control where the same bytes stay a literal operand.

## Key probes

- Option smuggle: filename/URL field set to `--output=/tmp/probe.txt` (or the tool's
  real write option) and check whether the file appears / behavior changes.
- Config load: value `--config=/attacker/controlled.conf` or `@/path/args.txt` where
  the tool supports response files.
- Helper exec: options naming an external program/filter/hook pointed at a harmless
  canary command you control.
- Operand-vs-option control: same value with a leading `./` or after `--` should be
  treated as a plain operand — differential proves option parsing.
- Config-content injection: field containing a newline plus a second directive line in
  a generated key=value file; check which directive wins.
- Unicode variant (Windows): soft-hyphen-prefixed option lookalike vs plain ASCII
  version; compare child behavior.

Keep probes canary-grade: write to a temp path, fetch your own callback, run a no-op —
prove option control before claiming execution.

## False-positive guards

- Value is a single argv element and the tool treats it purely as a positional operand.
- `--` present, correctly placed, and not bypassed by a subcommand's second parser.
- Strict allowlist blocks option prefixes and survives every later transformation.
- Delimiters visible only in log/display formatting, not in real argv.
- Config/response path controllable but contents/directives are not (or vice versa)
  with no security-relevant option reachable.
- Injected option exists in another version/platform, not the deployed binary.
- Unicode accepted but no narrow/Best-Fit conversion actually occurs.

## Evidence bar (six-criteria gate)

- Reproducible: option/directive/subcommand selection repeatable against the deployed
  binary, runtime, and config.
- Working PoC: show final argv or secondary-parser input plus the paired literal-
  operand control; separate the primitives (option control != extra arguments !=
  arbitrary directive != command execution) and claim only what you proved.
- Demonstrably exploitable: concrete effect — file written/read, request sent with
  attacker proxy/credentials, helper executed, config overridden — with canary evidence.
- In-scope: feature and host inside scope; avoid destructive writes, use temp paths.
- Qualified: trusted program's behavior redirected by attacker input across a parser
  boundary.
- Eligible: check rules on RCE-adjacent testing; stop at canary proof, no persistence,
  no data destruction.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
