# Dependency Confusion via Package Runners (npx / bunx / dlx)

A package runner executes code from a different package than the workflow
intended, because a bare command name falls back to a public registry lookup.
Fits whitebox audits of repos, CI, devcontainer/MCP/agent configs, and
black-box hunts wherever setup docs or launchers tell users to run a bare
`npx <name>` command.

## Core condition

Two different runner families — do not mix their semantics:

- **Local-first fallback** (`npx`, `npm exec`, `bunx`): the workflow runs a
  bare executable name; the intended package's name differs from its bin name
  (classic case: scoped package `@org/tooling` exposing bin `org-tool`); the
  bin is absent from the real execution context (local `node_modules/.bin`,
  workspace, global, cache); the runner then treats the token as a package
  spec and fetches that name from the configured registry; the fetched code
  runs with the workflow's authority (dev shell, CI secrets, agent tools).
- **Explicit auto-fetch** (`pnpm dlx`, `yarn dlx`, `deno run npm:`): these
  always fetch remotely, so there is no missing-local fallback to claim. The
  bug is a package/publisher mismatch: typo, scoped-name vs bin confusion, or
  generated config naming the wrong package.

A third-party package being unowned by the target is normal. The finding is
the gap between intended provenance and actual registry resolution.

## Method checklist

1. Grep executable surfaces, not a fixed file list: package scripts, CI
   workflows and composite actions, devcontainer `postCreateCommand`, husky /
   lint-staged hooks, turbo/nx task defs, `.mcp.json`, `.cursor/` / `.vscode/`
   agent and editor configs, READMEs and setup docs. Patterns: `npx`,
   `npm exec`, `bunx`, `pnpm dlx`, `yarn dlx`, `deno run ... npm:`,
   `"command": "npx"` with `-y` in args.
2. For each hit, record runner + version, working directory, workspace root,
   registry/scope routing (`.npmrc`), flags (`-y`, `--package`), and whether
   it runs in CI, release, bootstrap-before-install, or on a dev machine.
3. Check whether a declared dependency provides that bin in every real
   context. Read the lockfile and workspace `bin` maps; do not run installs
   just to answer this (lifecycle scripts execute).
4. Prove fallback without installing the contested name: `npx --no
   --loglevel=http <name>` shows whether npm goes to the registry and which
   spec it chose. For bun, `bunx --no-install`. Repeat per context: repo
   root, documented launch dir, CI checkout, pre-install bootstrap. A clean
   empty directory proves nothing about the target context.
5. Establish registry state through the same route the target uses
   (same `.npmrc`, proxy, scope rules): run a positive control (known package)
   and a negative control (random name) first. If the pair is
   indistinguishable, registry state is UNKNOWN — say so.
6. Classify the name: target-owned, unrelated third party, unregistered
   (404), private (401/403), security placeholder (inspect packument,
   maintainers, publisher — not just a `0.0.1-security` version), or blocked
   by registry similarity rules (npm rejects names colliding after `.`/`-`/`_`
   are stripped — check both directions).
7. Correlate ownership via `npm owner ls`, version publisher metadata, and
   known org names. Repo/homepage fields in package.json are self-asserted;
   they support but never settle ownership.

## Key signals (real hit vs noise)

- Real: bare `npx -y <name>` in CI/agent/MCP config where `<name>` is not a
  declared dependency, the intended tool is a scoped package with a
  differently-named bin, and the public name is unregistered or owned by an
  unrelated party. Authority inherited = CI secrets, release signing, agent
  file/tool access.
- Noise: docs-only mention with no executable call site; command satisfied by
  a declared dependency everywhere it runs; `--package @scope/pkg` binds the
  provider; the public package is the deliberately chosen tool.

## False-positive guards

- Mutable tags/ranges (`latest`, `@2`, `^`) are selectors, not pins — but an
  unpinned intended package is hardening advice, not confusion.
- Manifest fetched but no bin inferable (zero or several `bin` entries) means
  no execution; package lookup and bin selection are separate steps.
- A 404 proves absence at that moment, not that registration would be
  accepted. Never publish/claim the name to "prove" it.
- Registry/proxy errors (429, 5xx, timeout) are not absence.

## Evidence bar (six-criteria gate)

Reproducible chain, shown end to end: target-controlled invocation + context
→ intended bin absent there → exact public spec selected (registry request
log) → ownership/availability state verified with controls → execution
trigger and inherited authority. A registry 404 alone is a hypothesis, not a
PoC. Demonstrate the resolver transition in a controlled setup without
registering the contested name. Severity comes from the executing
environment's real authority, not from the word "CI" alone. Dedupe by root
cause + workflow + fix; separate findings when authority or runner semantics
differ.

Remediation direction: declare the dependency and run the local bin; bind and
pin the provider (`npx --package @org/tool@<version> org-tool`, `--no` to
fail closed); route private scopes to the private registry with no public
fallback.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
