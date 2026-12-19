# Asset Discovery (Passive Attack-Surface Expansion)

Grow the target inventory beyond wordlist brute force by mining certificate
transparency, TLS certificate names, passive DNS, and ASN/IP data. Fits Phase 0/1
recon of an authorized hunt, but only when the programme scope covers related
assets — broad discovery pulls in hosts far past the seed domain, and anything
outside the written scope stays untouched (UNKNOWN = out of scope).

## Sandbox notes

- subfinder and dnsx are broken here (Go TLS through the egress proxy fails);
  prefer curl-based sources: crt.sh, hackertarget, urlscan, OTX, plus the system
  resolver via `dig`.
- External fetches go through the proxy — never pass `--noproxy '*'` to them.
  Localhost probes are the opposite.
- httpx/katana/ffuf from `~/gopath/bin` work; verify each tool answers before
  trusting an empty result.

## Method checklist

1. Seed with what scope gives you: apex domains, org/legal names, known IPs,
   email domains, code-host org names.
2. Query CT logs per seed domain and per org name (crt.sh JSON, no key needed;
   `%25.example.com` for subdomains, `?O=` for organization). Cross-check a
   second index (certspotter, urlscan) — no single log is complete.
3. Extract every SAN/CN from each cert, not just the name you queried. One cert
   often bundles marketing + api + admin + internal hostnames.
4. Treat wildcard SANs (`*.corp.example.com`) as a naming-scheme leak: generate
   targeted candidates (`grafana.corp`, `ci.corp`, `vault.corp`) instead of
   blind brute force.
5. Forward-resolve all names (A/AAAA/CNAME) and keep CNAME chains — they reveal
   CDNs and third-party providers. Reverse-resolve (PTR) discovered IPs for
   co-located hostnames.
6. Pull historical/passive DNS for names that no longer resolve; they may still
   front live infrastructure or dangle (takeover candidates — see
   infrastructure-lifecycle.md).
7. Map known IPs to ASN/netblock (Team Cymru whois or BGP lookup). If the org
   runs its own ASN, its announced prefixes are candidate assets; if the IP is
   cloud-owned, pivot via cert/vhost instead of netblock.
8. Loop: every new SAN, PTR result, and CNAME target becomes a fresh seed.
   Repeat CT → SAN extraction → DNS → ASN expansion until the set converges.
9. Probe live hosts (httpx with status/title/server/tech detection and TLS
   cert grabbing). Each grabbed cert's SANs feed back as new seeds; active
   reads catch internal names never submitted to public CT.
10. Classify by function (app, API, auth, CI/CD, observability, storage, admin,
    mail) from title/tech signals, then prioritize by exposure and value.
11. Port-sweep only in-scope, interesting hosts for non-HTTP services, at
    programme-allowed rates.

## Key signals vs noise

- High signal: internal-looking SANs (`*.internal`, `*.svc.cluster.local`,
  staging/pre-prod names) on public certs; shared cert fingerprint across
  unrelated-looking hosts (ties acquisitions/shadow infra to the target);
  recently issued certs / newly appearing hosts (fresh, possibly misconfigured
  deployments); favicon/response-hash matches clustering the same app across
  hostnames.
- Noise: CDN edge names, provider default hostnames, shared-hosting neighbours
  on the same IP, wildcard-implied names that never resolve.

## False-positive guards

- A passive hit is a lead, not an asset: confirm the name resolves and serves
  content before treating it as surface.
- Attribute before testing: matching cert org, shared fingerprint, or DNS under
  a seed domain. Co-tenancy on a shared IP is not attribution.
- Collapse vhost aliases and CDN edges to distinct origins so counts aren't
  inflated.
- Record provenance (which source produced each asset) so the inventory is
  reproducible and scope decisions are auditable.
- Re-verify scope live before touching anything newly discovered; discovery
  never expands authorization.

## Evidence bar (six-criteria gate)

Discovery output is inventory, never a finding. An exposed host only enters the
gate once it is confirmed in-scope, live, and attributable, and a concrete flaw
on it is reproduced with a working PoC showing demonstrable impact. Forgotten
or staging hosts raise priority; they do not lower the bar. Qualified/eligible
still depends on programme rules (e.g. exposed-panel classes are often
informational unless data or auth bypass is proven).

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
