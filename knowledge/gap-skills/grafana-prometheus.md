# Grafana & Prometheus — Bug Bounty Testing

Observability stacks (Grafana, Prometheus, Alertmanager, Loki/Tempo/Jaeger,
exporters) are prized bug bounty pivots: they are frequently internet-exposed,
often weakly authenticated, store credentials for every backend they monitor,
and sit on network segments that can reach internal services and cloud
metadata. The exposed dashboard is rarely the finding — the pivot it enables
(SSRF, credential theft, RCE, internal inventory) is.

## Fingerprinting

- Grafana on port 3000: `/login` page, `GET /api/health` returns version and
  commit, `GET /api/frontend/settings` reveals build info and enabled auth.
  Version decides which CVEs are even candidates, so fingerprint first.
- Prometheus on 9090: `/graph`, `GET /api/v1/status/buildinfo`; Alertmanager
  on 9093 (`/api/v2/status`); node_exporter 9100, Pushgateway 9091, Loki
  3100, Jaeger UI 16686, kube-state-metrics 8080, cAdvisor/kubelet
  4194/10250. Any `/metrics` endpoint answering with `prometheus_`/`node_`/
  `go_` series confirms the family.
- Test unauthenticated first, every time: Grafana `/api/datasources` and
  `/?orgId=1` (anonymous access), Prometheus `/api/v1/targets`, Alertmanager
  `/api/v2/status`. Prometheus and Alertmanager ship with no auth at all.
- Credential entry points: Grafana default `admin:admin` (the first-login
  password-change prompt can be skipped, and many instances never changed
  it), open sign-up, anonymous viewer/editor roles, leaked service-account
  tokens (`glsa_...`) in bundles, repos, or CI logs.

## Test Checklist

### Grafana auth and data sources
- Enumerate data sources (`GET /api/datasources`): each entry names a backend
  (Prometheus, Loki, MySQL/Postgres, Elasticsearch, CloudWatch...) with host,
  database, and user. Passwords stay encrypted in API responses, but you do
  not need them — the data source proxy will query the backend for you.
- SSRF via data source proxy: the proxy resolves paths against the selected
  data source's configured base URL, so arbitrary-host SSRF requires creating
  or editing a data source pointing at the internal target (needs data-source
  write permission — Editor/Admin or a granted create/write permission).
  Appending a metadata path to an existing Prometheus data source just hits
  Prometheus; do not report that as SSRF. Once your data source points at
  `169.254.169.254` or an internal API, the proxy returns the full response
  body server-side. OSS ships no effective URL validator and an empty proxy
  whitelist means allow-all; Enterprise or a configured whitelist blocks it.
- Alerting contact points/webhooks and HTTP-capable plugins (e.g. Infinity)
  are independent outbound-request vectors; the image renderer becomes an
  SSRF vector when chained with redirect/XSS flaws, not via a bare URL param.
- With admin: `GET /api/admin/settings` exposes SMTP, LDAP bind, OAuth, and
  database settings; snapshot endpoints have a history of auth bypasses
  (unauthenticated or cross-org view/delete by snapshot key — walk keys).

### Known Grafana CVEs to version-match
- CVE-2021-43798 (8.0.0-beta1–8.3.0): pre-auth path traversal through plugin
  static routes reads arbitrary files (`/public/plugins/mysql/../../../../etc/passwd`
  with path-as-is). High-value reads: `grafana.ini` (secret key, admin
  password, SMTP/LDAP creds), `grafana.db` (encrypted data-source secrets
  decryptable offline with the secret key, session tokens), process
  environment, cloud credential files, Kubernetes service-account token.
- CVE-2024-9264 (11.0.0–11.2.x): SQL Expressions pass input to a `duckdb`
  binary — command injection and file read for Viewer+. Only exploitable if
  `duckdb` is actually in Grafana's PATH, which is not the default; confirm
  before claiming RCE.
- CVE-2025-4123: double-encoded traversal into redirect handling → open
  redirect and stored XSS in the Grafana origin, chainable to SSRF when the
  image renderer is present, especially with anonymous access on.
- Plugin/MCP boundaries: plugin archives may be extracted before signature
  checks (symlink containment), and Grafana MCP servers need their own
  inventory — token-forwarding fixes do not by themselves stop SSRF.

### Prometheus and Alertmanager exposure
- Config and targets: `GET /api/v1/status/config` and `/api/v1/targets`.
  Secret-typed fields are masked as `<secret>`, so do not claim those leaked;
  what genuinely leaks is usernames, internal backend endpoints in
  remote_write/read blocks, and credentials embedded directly in target URLs
  (`https://user:pass@host/...`), which are not masked.
- PromQL as recon: `up` lists every monitored service; `node_uname_info`,
  `node_network_info`, `kube_pod_info`, `kube_node_info`, and `*_build_info`
  series hand you OS, internal IPs, namespaces, and exact component versions
  to map to CVEs. Enumerate metric names via `/api/v1/label/__name__/values`;
  federation (`/federate?match[]=...`) can bulk-pull series.
- Alertmanager: receiver config holds Slack webhook URLs, PagerDuty keys,
  SMTP passwords in plaintext on disk; unauthenticated silence creation
  (`POST /api/v2/silences` with a match-all matcher) suppresses alerting —
  call out the detection-evasion impact explicitly.
- Logs/traces (Loki query API, Tempo, Jaeger): search captured traffic for
  authorization headers, tokens, session cookies, passwords, and PII. One
  logged bearer token is direct account takeover.

### Pivot discipline
- Chain every exposure: metadata credentials → cloud account; data-source
  proxy → internal APIs and backend data; file read → secret key → decrypt
  stored backend credentials → lateral movement; metrics inventory →
  version-matched attacks on internal components; kubelet/KSM → cluster
  layout and service-account material.

## Key Probes (conceptual)

- `GET /api/health` and `GET /api/datasources` unauthenticated; try default
  admin credentials where program rules allow credential testing.
- Create a data source aimed at the cloud metadata address, then read the
  IAM credential path through the proxy and show the returned body.
- Version-gated traversal read of `grafana.ini` on an affected 8.x build.
- `GET /api/v1/query?query=up` and a `*_build_info` sweep on open Prometheus.
- Silence creation on open Alertmanager, then delete your silence.

## False-Positive Guards

- Reachable only via localhost/trusted segment or behind an authenticating
  reverse proxy: test through the real ingress before claiming exposure.
- Patched versions, Enterprise URL validation, or a configured proxy
  whitelist neutralize the SSRF/traversal paths — verify, do not assume.
- CVE-2024-9264 without `duckdb` in PATH is not RCE.
- Masked `<secret>` values in Prometheus config are not leaked credentials.
- Demo/sandbox instances with synthetic data, and intentionally public
  status metrics, are low impact at best.
- Anonymous viewer access to genuinely public dashboards is a configuration
  choice; the finding needs data or capability beyond that intent.

## Evidence Bar (six-criteria gate)

- Reproducible: exact version, endpoint, auth state (none/anon/viewer/admin),
  and requests.
- Working PoC: full response body of an internal-only URL via SSRF, file
  contents via traversal, a leaked credential proven reusable (authenticate
  with it), or command execution — not blind/timing signals alone.
- Demonstrably exploitable: the pivot shown end to end, with sensitive data
  or capability actually obtained.
- In-scope: the observability host/service is a program asset; internal
  systems reached through it are evidence, not new targets to attack.
- Qualified: SSRF to internal/metadata, credential theft, RCE, auth bypass,
  or sensitive internal inventory disclosure.
- Eligible: not an intentionally public dashboard/metrics page or accepted
  monitoring exposure per program rules.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
