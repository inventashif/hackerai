# Infrastructure Lifecycle (Ownership-Drift Trust)

Hunt the gap between what software still trusts and who currently controls that
name or resource: expired domains, deleted buckets, missing package namespaces,
retired MX/update/telemetry endpoints. Broader than subdomain takeover — the
consumer may be an updater, a JS import, a mail flow, an installer, or a
deployed agent. Fits recon and hypothesis lanes whenever a target ships apps,
firmware, SDKs, or long-lived integrations.

## Core model: the trust-consumer graph

For each external reference, record the chain: consumer + version/deployment →
embedded name/URL → DNS/provider/package resolution chain → current controller →
content or protocol accepted → privilege and trigger in the consumer. Note where
the reference lives (source, binary, firmware, image layer, config, lockfile,
docs), whether that consumer version still runs, what authenticity checks apply
(TLS, signature, hash, pinning, auth), and what data flows outbound.

An available name is only half a finding. The other half is a live in-scope
consumer that still trusts it and what that consumer would accept from whoever
controls it now.

## Claimability levels (prove, don't collapse)

1. Indicator — NXDOMAIN, expired registration, provider tombstone, missing
   package/resource.
2. Authoritative availability — registrar/provider/registry confirms the exact
   name can actually be acquired or bound.
3. Acquisition/control — authorized tester controls the domain/resource/namespace.
4. Protocol identity — required DNS binding, TLS cert, or handshake succeeds.
5. Consumer acceptance — a live in-scope consumer contacts the controlled
   endpoint and accepts the response semantics.

Record the highest level actually proven per consumer. Never register, publish,
or bind a candidate name just to test it without explicit authorization and a
containment plan — claiming a name can immediately receive real third-party
traffic, mail, or secrets.

## Method checklist

1. Extract references from source/history, lockfiles, CI/IaC, SBOMs, container
   and VM layers (including deleted-file history), firmware strings/configs,
   JS/mobile/desktop bundles, extensions, and docs: hostnames, URLs, email
   domains, bucket names, package names, registry endpoints, cert subjects.
   Stage extraction (URLs/emails first, then format-aware config keys and bare
   hostnames) and keep file, version, and surrounding context per candidate.
2. Resolve full chains (A/AAAA/CNAME/NS/MX/TXT/CAA) and keep them whole.
3. Check current ownership via authoritative sources: registrar state, provider
   custom-domain binding and reservation rules, registry policy. A 404,
   NXDOMAIN, or "NoSuchBucket" alone proves nothing — providers reserve names
   and return identical errors for private resources.
4. Build the ownership timeline from historical DNS, CT logs, WHOIS/RDAP,
   package metadata, and release history to show drift.
5. Confirm the consumer is live: code/dataflow from trigger to request, lab
   proxy/packet capture during normal operation, or a tester-owned canary via a
   supported setting. Record method, SNI/Host, auth, payload classification,
   retry cadence, TLS verification, and how the response is parsed or executed.
6. Analyse in order: can control transfer? does a deployed consumer still call
   it? what integrity checks survive takeover? what can the controller
   influence? at what privilege? automatic or user-driven trigger? which
   versions/population remain affected?
7. Check high-impact patterns first: unsigned update/package content at
   system privilege; JS/CSS loaded under a trusted origin or CSP allowlist;
   mail/recovery/SSO flows to a re-registrable domain; secrets auto-sent to a
   reassigned endpoint; telemetry/control responses parsed as commands/config.

## Key signals vs noise

- Signal: embedded endpoint in a still-supported version + lapsed ownership +
  weak/absent content signing; MX or recovery domain expired while accounts
  still reference it; package name missing with a public-registry fallback in
  the consumer's resolution order.
- Noise: references only in dead code, tests, examples, or undeployed versions;
  wildcard/catch-all vendor responses mimicking availability; parked domains.

## False-positive guards

- Registry "missing" ≠ claimable: similarity, reservation, security-hold, and
  unpublish rules can block a 404 name. Verify policy separately.
- Signed update content usually blocks forged-code impact — but still check
  metadata exposure, update suppression, unsigned manifest fields, and rollback.
- Consumer pinned to a private registry/scope with no public fallback is not
  exposed, however missing the public name is.
- Distinguish receiving a tester-sent message from intercepting real mail; never
  access unrelated mail or use received secrets.
- If acquisition could attract real traffic, that is a separate data-handling
  activity needing written authorization, minimization, retention/deletion
  rules, and a non-interaction policy. Prefer aggregate metadata or a unique
  canary; never issue commands or use received credentials.

## Evidence bar (six-criteria gate)

Report only with: exact consumer/version and reference location, full
resolution + current-ownership evidence, drift timeline, live or
source-confirmed trigger and accepted response semantics, integrity-check
behaviour, consumer privilege and affected population, and the highest proven
claimability level. Indicator-only results (level 1) are hypotheses, not
findings. In-scope, qualified, and eligible are judged per programme — many
programmes exclude pure dangling-DNS without demonstrated consumer impact, so
the consumer-acceptance proof is what carries the report.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
