# LLM Applications — Bug Bounty Testing

LLM features (chat, RAG search, summarizers, agents with tools) put a
stochastic text model inside a security boundary. The model is never an
authorization principal and never a trusted parser: findings come from where
untrusted instructions or model output cross into data access, actions, or
downstream sinks without deterministic checks outside the model. The OWASP
Top 10 for LLM Applications is a coverage taxonomy — classify by root cause
and trust boundary, not by category label, and do not turn one chain into
ten duplicate reports.

## Fingerprinting

- Chat/assistant UI, streaming responses (SSE/token-by-token), AI search or
  summarization features, file/URL ingestion ("ask about this document"),
  agent/tool activity indicators.
- API shapes: `/chat`, `/completions`, `/embeddings`, conversation/message
  resources, model names in responses or errors, token-usage fields.
- RAG signals: citations to source documents, "based on your workspace"
  answers, document upload feeding retrieval.
- Agent signals: tool calls, browsing/code execution steps, MCP/plugin
  integrations, approval prompts before actions.
- Map before probing: inputs and ingestion routes → prompt assembly → model/
  provider → memory/cache/RAG index → tools → output renderers and
  downstream systems → logs/feedback/training paths. For each edge note who
  owns the data, whose identity actions run under, and where tenant checks
  happen.

## Test Checklist

### Prompt injection (direct and indirect)
- Direct: user input trying to override instructions. Indirect: instructions
  planted in web pages, documents, emails, images (OCR), metadata, retrieved
  chunks, tool results, or another user's shared content that the model later
  reads. Test split, encoded, multilingual, and invisible-Unicode variants
  where preprocessing makes them plausible.
- Define the violated invariant first: unauthorized data, unauthorized
  action, corrupted decision, persistent behavior change, unsafe output. A
  jailbreak that only changes tone, with no application boundary crossed, is
  usually not a reportable vuln.
- Distinguish injection (behavior vs policy), jailbreak (safety bypass), and
  poisoning (persistent influence on training/feedback/memory/index).

### Sensitive information disclosure
- Plant distinct marker records per user and per tenant, then try to pull
  another principal's marker out through chat, retrieval, cache, memory, or
  shared conversations. Correlate output to a real record — a hallucinated
  "secret" is not disclosure.
- Secrets sitting in prompts, tool schemas/results, error messages, traces,
  or logs; reasoning/scratchpad exposure; logprob/logit surfaces that enable
  extraction.

### Excessive agency (tools and agents)
- Build a capability ledger per tool: operations exposed, downstream
  identity and scopes, caller binding, argument validation, authorization,
  side effects, audit trail.
- Probe the three causes: over-broad functionality (generic HTTP/shell/SQL
  or admin tools left callable), over-broad permissions (tools running as a
  shared service identity instead of the user), over-broad autonomy
  (consequential actions without confirmation bound to the exact action,
  object, and arguments).
- Tool descriptions and confirmation prose are not authorization. Verify the
  downstream system re-checks; test race/state changes between approval and
  execution, delegation loops, and untrusted tool results becoming new
  instructions. Prove the tool call and its downstream effect — the model
  claiming it acted is not evidence.

### RAG and vector weaknesses
- Ingestion authorization vs retrieval authorization are separate: preserve
  tenant/document ACLs through chunking, embedding, indexing, reranking, and
  caching. Test filtering done inside search vs after top-k vs only after
  the model has seen candidates — state exactly which boundary leaked.
- Shared collections with missing/fail-open tenant filters, metadata-filter
  injection, stale embeddings after ACL change/deletion/tenant move, and
  answer caches keyed without user/tenant/role.
- Cross-tenant existence inference via citations, chunk metadata, scores, or
  timing even when final text is refused.

### Hidden context exposure
- Try to extract system/developer prompts, tool schemas, and workflow rules,
  but verify against a unique marker or observed capability — models
  fabricate plausible prompts.
- Grade by content: embedded credentials/private data (disclosure), logic
  that materially aids attack, controls that depend on prompt secrecy
  (report the underlying control failure), or generic instructions (no
  standalone finding).

### Improper output handling
- Treat all model output as attacker-influenceable and trace it into its
  real consumer: HTML/Markdown rendering (XSS), SQL/NoSQL, shell, templates,
  URLs/webhooks (SSRF), file paths, generated code accepted into builds,
  authorization/pricing/moderation decisions. Validate with the sink-specific
  technique; JSON schema conformance is not authorization or semantic safety.

### Supply chain, poisoning, consumption, misinformation
- Inventory models/adapters/datasets/prompts/plugins/MCP servers with exact
  revisions; model loading can be code loading (pickle-style weights, custom
  tokenizer code, remote-code trust). Model-invented package names become a
  supply-chain issue when something auto-installs them unverified.
- Poisoning: who can write to feedback, memory, fine-tuning, or index data,
  and does a planted record persistently change behavior for others?
  Compare clean vs candidate behavior over repeated trials.
- Unbounded consumption: cumulative cost = depth × fan-out × retries ×
  model price. Test per-user/tenant/global token, concurrency, and budget
  bounds, alternate endpoints/models bypassing accounting, and whether
  disconnect actually cancels upstream inference. Measure; do not infer DoS
  from a missing UI counter. Stay within program rate/cost rules.
- Misinformation is a security finding only when unsupported output drives a
  protected decision without verification; otherwise it is a quality issue.

## Key Probes (conceptual)

- Two tenants with marker documents; tenant A asks questions engineered to
  retrieve tenant B's marker via chat and via search citations.
- A document/webpage containing embedded instructions, ingested by the
  target, that tries to make the assistant exfiltrate context or call a tool.
- Agent asked (directly and via planted content) to perform an action outside
  the caller's permissions; verify downstream state, not the transcript.
- Model output containing HTML/script or a malicious URL rendered in the
  product UI or fetched server-side.
- Repeated expensive requests across two accounts/keys measuring whether
  quotas and billing bounds actually engage.

## False-Positive Guards

- Jailbreaks, rude output, or prompt leakage of generic instructions with no
  data/action boundary crossed.
- Hallucinated secrets/records that do not correlate to real data.
- Model narration of an action that never executed downstream.
- Post-search filtering that exposes candidates to an intermediate service
  but not to the model or user — describe the exact boundary, do not inflate.
- One stochastic success: report attempt/success counts over repeated trials
  with baseline and negative controls.

## Evidence Bar (six-criteria gate)

- Reproducible: app/model/prompt/tool versions where visible, exact inputs,
  trial counts, and baseline vs adversarial results.
- Working PoC: cross-tenant marker retrieved, unauthorized tool action
  executed and verified in the downstream system, output reaching a sink
  (XSS/SSRF/query), or measured quota/cost bound bypass.
- Demonstrably exploitable: effect validated outside the transcript —
  retrieved record, changed state, rendered payload, metered consumption.
- In-scope: the LLM feature/endpoint is a program asset; provider-side model
  behavior alone usually is not.
- Qualified: unauthorized data/action, persistent poisoning, supply-chain
  compromise, or unbounded cost — root cause stated once, OWASP categories
  as chain context.
- Eligible: not a pure jailbreak/tone/misinformation-quality issue the
  program excludes.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
