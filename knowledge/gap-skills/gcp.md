# GCP

GCP bounty findings cluster around public Cloud Storage, service account
keys and impersonation, the metadata server, and unauthenticated Cloud
Run/Functions. IAM bindings inherit down org/folder/project, so effective
access is what matters — and the default compute service account is
historically over-privileged.

## Fingerprinting

- Storage hostnames (`storage.googleapis.com/<bucket>`,
  `<bucket>.storage.googleapis.com`), Cloud Run (`*.run.app`), Cloud
  Functions, App Engine, Firebase project IDs in client config.
- Service account emails in errors, bundles, or metadata
  (`<project-number>-compute@developer.gserviceaccount.com` is the default
  compute identity).
- GCS error XML distinguishing no-such-bucket from access-denied.
- Terraform state or SA key JSON filenames hinted in repos, buckets, or CI
  artifacts.

## Test checklist

- Public buckets: bindings granting everyone or all-authenticated-users
  object viewer/admin; legacy ACLs when uniform bucket-level access is off;
  anonymous listing revealing backups, env files, state files, key JSON.
  Use unauthenticated HTTP for these checks — ambient local credentials
  create false positives.
- Signed URLs with excessive lifetime or overly broad object scope.
- Service account keys: JSON keys in repos, CI, buckets, backups. Identify
  the account and its effective roles with minimal read-only checks.
- Impersonation chains: token-creator rights on a stronger service account,
  key creation for a higher-privilege account, setting IAM policy on a
  service account to grant yourself roles.
- Act-as paths: creating a VM, Cloud Function, or Cloud Run service running
  as a privileged service account you may act as.
- Metadata server via SSRF or code exec: token and identity endpoints require
  the metadata flavor header; check the attached account's roles and OAuth
  scopes (legacy default account may hold editor; broad cloud-platform scope
  widens everything).
- Cloud Run/Functions: unauthenticated invocation allowed, secrets in
  environment variables, over-privileged runtime account, event triggers
  accepting attacker-controlled messages.
- GKE: workload identity not enforced (pods inherit node account), exposed
  dashboard/kubelet, secrets in ConfigMaps, public image pulls. Pair with the
  Kubernetes reference for the cluster layer.
- BigQuery datasets shared publicly; Cloud SQL public IP with weak auth;
  exported snapshots sitting in public buckets.
- Secret Manager/KMS: access granted to unintended principals or
  all-authenticated-users; secrets echoed into logs via function config.
- Terraform state in listable buckets: full resource map, sometimes plaintext
  secrets.
- Org/folder policy gaps: child projects inheriting permissive bindings,
  deny policies missing where assumed.

## Key probes

- Anonymous HEAD/GET on `https://storage.googleapis.com/<bucket>/` — 403
  means exists-but-private, listing XML means public list; keep the two
  claims separate.
- Guess-check only high-signal object names the programme allows (state,
  backup, env, key files) rather than bulk enumeration.
- SSRF candidate toward `metadata.google.internal` with the required flavor
  header; a token response proves reachability — record scope, redact value.
- With any credential in hand: identify principal and project IAM first,
  read-only, before touching data.

## False-positive guards

- Intentionally public static-asset buckets with nothing sensitive inside.
- 403 on bucket HEAD: existence, not exposure.
- Metadata token whose scopes/roles are narrow (single-bucket read) — report
  the actual scope, not a full breach.
- Firebase/Google API keys in client config are usually identifiers, not
  secrets; impact needs a service that actually accepts them for privileged
  access.
- Signed URL working as designed within its scope/lifetime.
- IAM binding that looks broad but is constrained by conditions, deny
  policies, or org policy in effect.

## Evidence bar (six-criteria gate)

Unauthorized object list/read shown with bucket and key (content redacted),
or an escalation path demonstrated with the exact binding and resulting
access, or metadata token reachability with scope proven and value redacted.
Name project, resource, and the IAM binding at fault. Leaked service account
keys are observation-only unless least-privilege validation shows real
service access, using only minimal read-only identity/permission checks
where the programme allows. Reproducible, in scope, qualified, eligible.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
