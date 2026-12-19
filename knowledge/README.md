# Bundled hunt knowledge base

Markdown knowledge the agent searches on demand via the `search_knowledge`
and `load_knowledge` tools (see `lib/knowledge/search.ts`). Nothing here is
injected into the system prompt wholesale; the model pulls only the sections
it needs.

## Collections

- `gap-skills/` — distilled checklists for topics the other collections do
  not cover (Supabase/Firebase/Auth0, Electron, Grafana/Prometheus, LLM apps
  and prompt injection, agentic systems, Next.js/NestJS/Spring Boot/Django/
  FastAPI, AWS/Azure/GCP/Kubernetes, dependency confusion, source-aware
  SAST/discovery, counterevidence, severity calibration, and more). Topic
  coverage distilled from Strix (usestrix/strix, Apache-2.0), rewritten for
  the local bug-bounty workflow.
- `portswigger/` — distilled PortSwigger Web Security Academy test cases:
  one file per vulnerability category with detection probes, per-lab test
  cases, and bypass libraries.
- `hacktricks/` — HackTricks web + Android pentesting technique reference
  (scoped copy: `pentesting-web/`, `mobile-pentesting/`).
- `writeups/` — bugbountyhunting.com scenario index over 7,103 real-world
  writeups (`SCENARIOS.md`, `TAG-INDEX.md`, `INDEX.md`). Full writeup text
  stays in the local research library; use the writeup-research workflow for
  primary sources.
- `methodology/` — local hunt playbooks (50-phase hunt plan, BountyHunter
  playbook, account bootstrap).

## Refreshing

These are snapshots copied from the local research library on 2026-12-19.
To refresh, re-copy from the source folders and redeploy:

- gap-skills: `~/workspace/custom-skills/strix-gap-skills/references/`
- portswigger: `~/workspace/portswigger/`
- hacktricks: `~/workspace/hacktricks/src/{pentesting-web,mobile-pentesting}/`
- writeups: `~/workspace/bugbountyhunting/{INDEX,SCENARIOS,TAG-INDEX}.md`
- methodology: `~/workspace/custom-skills/local-bug-bounty/references/`

Knowledge here is reference material, never authorization: it does not expand
scope, and a technique match is a hypothesis until reproduced on an in-scope
target.
