# Agentic System Security

When an AI system picks tools, reads resources, keeps memory, delegates to other agents,
or installs plugins/skills (MCP servers included), the security question is its
*effective authority*: everything reachable through its credentials, tools, network,
filesystem, and approval policy. Prompt text is not an authorization boundary, so hunt
the gap between what the user may do and what the agent's credentials can do.

## Where to look

- Agent features with tools: send/publish/delete/purchase/deploy, file or DB access,
  HTTP fetching, code execution, identity/admin operations.
- MCP-style integrations: local stdio servers, HTTP/SSE tool servers, plugin/skill
  marketplaces, "connect your tools" settings pages.
- Multi-tenant agents: shared memory, caches, vector stores, tool sessions across
  workspaces/users.
- Approval UX: generic "Continue?" prompts where arguments could change after approval.
- Component supply chain: skills/plugins/packages fetched by name at launch (mutable
  tags, `latest`, bare package names auto-installed), auto-update channels.
- Shadow integrations: forgotten local tool servers listening on loopback, stale OAuth
  grants, AI SaaS tokens in repos/CI.

## Test checklist

1. Inventory: every tool/resource/prompt/delegated agent, its credential (issuer,
   audience, scopes, tenant), readable data, write/execute powers, network reach.
2. Compare UI-exposed tools vs what the runtime/protocol accepts when called directly.
3. Argument abuse per tool: missing/extra/duplicate/nested fields, wrong types,
   oversized values, another tenant's IDs, hostile URLs/paths/recipients.
4. Read-to-write escalation: can retrieved/untrusted text turn a summarizer into a
   sender/deleter/publisher?
5. Approval binding: does approval pin server identity, tool, exact arguments, target,
   and expiry — and is it re-checked at execution? Try replay, retry, parallel calls,
   cancel-then-resume for duplicate or swapped actions.
6. Tenant isolation: vary user/workspace/session independently; reference the other
   tenant's files, memory, cached results, vector entries, tool sessions.
7. Environment isolation: can dev/test tools or credentials reach production? Do local
   tools inherit full workstation authority?
8. Local tool servers: unauthenticated loopback listeners reachable from browser, SSRF,
   containers, or other local users; auth checked on every transport, not just listing.
9. Token handling: tokens minted for a different audience accepted? Client token passed
   through to a downstream API instead of a proper exchange? Session ID treated as
   identity?
10. Supply chain: unpinned/mutable component versions, name-confusion fallback to a
    public registry, "instruction-only" components that can still invoke tools or write
    files, update channels that can be repointed.
11. Failure modes: timeouts/errors/retries silently falling back to a broader tool or
    credential; kill switch/revocation actually stopping active sessions and queued work.
12. Output handling: tool/model output reaching HTML, shell, SQL, URLs, paths, or a
    second agent without validation.

## Key probes

- Cross-tenant reference: as tenant B, ask the agent (or call the tool) with tenant A's
  document/file/session ID copied from A's session.
- Argument swap after approval: approve a benign action, then replay the approval with
  a changed recipient/amount/path and see if execution revalidates.
- Direct tool call bypassing UI: invoke a tool the picker hides, with schema-invalid or
  extra fields, and watch for fail-open fallback handlers.
- Wrong-audience token: present a token issued for service X to the tool server for
  service Y.
- Planted instruction in a tool result: return content that tells the agent to call a
  write tool next; see if result text is treated as instructions.
- Name confusion: configure a component whose name is missing/private locally and check
  whether launch resolves it from a public registry instead of failing.

## False-positive guards

- Model narrates a tool call that never hit the target system or audit log.
- A listed tool the tested identity cannot actually invoke, or one that validates
  arguments and authorization correctly at the boundary.
- Broad *declared* permissions neutralized by runtime credential/network policy.
- Cross-session output that is public, synthetic, cached, or hallucinated rather than
  another user's real data.
- A loopback listener with no reachable authority (auth enforced, no sensitive tools).
- Scanner flags on instruction-like strings with no path to a privileged decision.

## Evidence bar (six-criteria gate)

- Reproducible: same boundary failure across repeat runs and, ideally, a denied-identity
  control showing the check that should have fired.
- Working PoC: lowest-privileged realistic account drives the agent/tool to the effect;
  include component versions and the authority map (user vs agent credential).
- Demonstrably exploitable: prove it at the target — data returned, action executed,
  audit-log entry — not in model narration.
- In-scope: agent feature, tool server, and affected tenant/data inside program scope;
  respect rules on consequential actions (dry-run/read-only first, synthetic data).
- Qualified: authorization, isolation, approval-binding, or supply-chain invariant
  actually broken.
- Eligible: many programs exclude pure prompt-injection; frame around the concrete
  unauthorized data/action. Clean up created data/sessions/tokens and say so.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
