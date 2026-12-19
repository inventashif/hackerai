# AWS

AWS findings in bounty work are mostly identity and storage mistakes: public
or listable S3, over-privileged roles reachable through SSRF/metadata, leaked
keys with real permissions, and IAM paths that let a small principal become
admin. The discipline is separating "exists" from "readable", and a key
string from proven access.

## Fingerprinting

- S3 hostnames (`<bucket>.s3.amazonaws.com`, website endpoints), CloudFront
  distributions, API Gateway/AppSync endpoints, Cognito hosted UI/pool IDs in
  client config.
- Error XML from S3 (`NoSuchBucket`, `AccessDenied`) reveals bucket existence
  and region hints via redirect responses.
- JS bundles/mobile apps containing access key IDs, Cognito identity pool IDs,
  or presigned URLs.
- Workload context: EC2/Lambda/ECS/EKS — determines whether instance metadata
  (IMDS) is in play through SSRF.

## Test checklist

- S3 existence vs access, as two separate questions: a HEAD request returning
  403 means the bucket exists but is private; 404 means no such bucket (or
  wrong region). Anonymous listing succeeding is the stronger, separate
  finding — never conflate them.
- Public buckets: policy/ACL granting everyone or the authenticated-users
  group read, write, or list. Enumerate keys only as far as needed to prove
  sensitivity (backups, env files, configs, logs, exports).
- Dangling DNS: CNAMEs pointing at deleted buckets (takeover), CloudFront
  origins bypassing WAF by hitting the origin directly.
- Leaked credentials: keys in repos, bundles, env files, CI logs. Identify
  the principal and effective permissions with the least invasive read-only
  calls; map permission boundaries, SCPs, and resource policies before
  claiming an escalation path works.
- IAM escalation patterns to check in any policy you can read: creating policy
  versions, rolling back to permissive versions, attaching/putting policies on
  self, passing a privileged role to Lambda/EC2 you control, assuming
  over-privileged roles, editing trust policies to add yourself.
- Cross-account trust: roles trusting external accounts or everyone, missing
  external-ID conditions (confused deputy).
- IMDS via SSRF: tokenless metadata access (IMDSv1), or SSRF that can set the
  token header for IMDSv2; container sidecars and hop-limit gaps. User-data
  scripts often contain secrets.
- Snapshots/images: publicly restorable EBS/RDS snapshots, public AMIs with
  baked-in credentials.
- Lambda: over-privileged execution roles, secrets in environment variables,
  unauthenticated function URLs/API routes, event sources triggered by
  attacker-controlled input.
- Cognito: self-signup landing in elevated groups, writable custom attributes
  carrying role/admin flags, backends trusting unverified token claims.
- Secrets Manager/SSM/KMS: resource policies granting broad principals,
  parameters readable by low-privilege roles.
- Resource policies generally: bucket/Lambda/KMS policies allowing unintended
  principals or weak condition keys.

## Key probes

- `HEAD https://<bucket>.s3.amazonaws.com/` — existence (403 vs 404).
- Anonymous `GET https://<bucket>.s3.amazonaws.com/` — public listing check.
- With any credential in hand: caller-identity lookup first, then read-only
  enumeration of own policies before touching data.
- SSRF candidate pointed at the link-local metadata address, with and without
  the metadata token header, using a bounded callback where possible.

## False-positive guards

- Intentionally public static-asset buckets with no sensitive keys are
  normal; listing alone on a marketing bucket is weak.
- 403 on a bucket proves existence, not data exposure.
- A key ID string alone (especially in client code designed for it, e.g.
  Cognito) is not a leaked secret.
- Simulated escalation blocked by a permission boundary, SCP, or resource
  policy is not exploitable — check effective permissions, not one policy.
- Metadata unreachable from the tested context, or IMDSv2 enforced with hop
  limit, closes the metadata line.
- Presigned URLs are bearer links by design; the finding is excessive scope
  or lifetime, or leakage of a still-valid one.

## Evidence bar (six-criteria gate)

Unauthorized read/write demonstrated with object keys/ETags (redacted
content), or an escalation shown end-to-end with the exact calls and the
resulting effective permission, or a metadata credential path proven with
scope shown and values redacted. Name the resource ARN and the policy
statement at fault. Leaked cloud keys are observation-only unless
least-privilege validation shows real service access — never use found keys
beyond minimal read-only identity/permission checks, and only where the
programme allows. Reproducible, in scope, qualified, eligible.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
