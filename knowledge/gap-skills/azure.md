# Azure

Azure has two identity planes that must not be confused: Entra ID (tenant
users, groups, app registrations, service principals, directory roles,
Conditional Access) and Azure RBAC over resources (management groups down to
individual resources). Principals weak in one plane are often strong in the
other, and the best findings chain across. Storage SAS tokens and managed
identities are the usual bounty entry points.

## Fingerprinting

- Storage hostnames (`<account>.blob.core.windows.net`), App Service/Functions
  domains (`*.azurewebsites.net`), Front Door/CDN endpoints.
- SAS query strings in URLs (`sig=`, `se=`, `sp=`, `sr=`) in pages, bundles,
  or API responses.
- Entra login redirects (`login.microsoftonline.com/<tenant-id>/...`) reveal
  tenant ID; token audiences distinguish Graph vs ARM access.
- Managed identity hints: workload code reaching the instance metadata token
  endpoint; app settings referencing Key Vault URIs.
- Baseline before testing: tenant, subscriptions in scope, your principal's
  object ID, directory roles vs resource role assignments (direct, group,
  inherited, eligible vs active), Conditional Access result, PIM state.

## Test checklist

- RBAC review: expand custom role actions/data-actions (names lie), check
  scope inheritance from management group down, assignment conditions, and
  deny assignments. Flag broad Owner/Contributor/User Access Administrator
  grants and anyone who can write role assignments or definitions.
- Cross-plane paths: directory Global Administrator elevating into Azure root
  access; role-assignment write granting stronger roles; modifying a VM,
  Function App, Container App, Automation runbook, or deployment script to run
  code as that workload's identity; attaching a stronger user-assigned
  managed identity to code you control; adding credentials/owners to an app
  registration or service principal to impersonate it.
- PIM: permanent active assignments where just-in-time is expected, eligible
  roles activating without MFA/approval/justification, approvers who can
  effectively approve themselves, group ownership letting lower-privileged
  users into role-bearing groups. Eligible is not active — don't report it as
  standing access.
- Conditional Access: report-only policies (not enforcement), exclusions for
  break-glass/service/guest accounts, legacy auth paths, admin surfaces
  without phishing-resistant MFA, workload identities that human MFA policies
  never actually cover.
- Apps and service principals: owners of the app object vs the service
  principal (separate authority), delegated vs application permissions and
  consent, stale secrets/certificates, federated credential subjects that are
  too broad (any branch/environment), multitenant apps with loose consent.
- Managed identities: who can attach/detach them, execute code in the host,
  or reach the token endpoint; user-assigned identities reused across
  environments. Workload control usually means identity control.
- Storage/SAS: token type (user-delegation vs service vs account), permission
  letters, container vs blob scope, expiry, IP/protocol restrictions.
  Long-lived or over-scoped SAS in code/logs/URLs; public containers and
  anonymous listing; account-key access and who can list keys. A SAS is a
  bearer credential — validate exactly what it permits, no more.
- Key Vault: RBAC mode vs legacy access policies (the mode decides which
  grants matter), who can read secret values vs merely use keys
  (sign/decrypt), self-grant paths, public network access, soft-delete/purge
  protection.
- Workload surfaces: VM extensions/run command, App Service SCM/Kudu and
  publishing credentials, deployment slots, AKS kubeconfig retrieval and
  workload identity federation, Automation/Logic App/Data Factory linked
  services, deployment outputs and app settings leaking secrets.
- Data plane vs control plane: lacking direct data access means little if the
  principal can reconfigure networking, identity, code, diagnostics, or
  backups to reach the data anyway.

## Key probes

- Anonymous container listing request against discovered storage accounts;
  distinguish exists-but-private from listable/readable.
- Take any SAS found in scope and test its exact signed permissions against
  one object (read vs list vs write, expiry) — minimal, read-first.
- With an authorized principal: inventory own assignments in both planes
  before touching resources; trace one effective-access path end to end.
- SSRF candidates toward the metadata token endpoint where a managed identity
  is attached.

## False-positive guards

- Privileged-sounding role names whose actual actions/conditions/deny
  assignments block the claimed operation.
- Contributor reported as role-assigning without the specific write action or
  an alternate workload/identity path.
- Eligible PIM assignment described as active access; report-only Conditional
  Access described as enforcement (or as a bypass).
- Expired/revoked SAS or credential metadata reported as usable access.
- Managed identity present but host not controllable and token unreachable.
- ARM control-plane access assumed to equal data-plane access automatically.

## Evidence bar (six-criteria gate)

Exact principal, action, resource, and scope, with the effective permission
or cross-plane path demonstrated — not just a role name. For SAS/storage,
show the unauthorized list/read/write actually performed (redacted). State
policy/deny/network prerequisites honestly. Leaked keys, SAS tokens, and
secrets are observation-only unless least-privilege validation shows real
service access, and then only minimal read-only proof. Reproducible, in
scope, qualified, eligible.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
