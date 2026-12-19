# Auth0 — Bug Bounty Testing

Auth0 is a hosted identity platform: applications, APIs, connections, login
flows, and post-login logic (Rules/Actions) live in a tenant, while the target's
own API decides whether to trust the tokens Auth0 issues. Findings usually come
from the seam between the two — loose tenant settings, or an API that accepts a
valid token without checking audience, scopes, permissions, or organization.

## Fingerprinting

- Login redirects to `<tenant>.auth0.com/authorize` (regional variants like
  `.us.` / `.eu.`) or a custom login domain, with `client_id`, `audience`, and
  `scope` visible in the authorize URL — capture that URL in full, it maps the
  API targets for you.
- Frontend bundles referencing `auth0-js`, `@auth0/auth0-spa-js`, or
  `auth0-react`; mobile apps with Auth0 config and custom-scheme callbacks.
- OIDC discovery at `https://<tenant>.auth0.com/.well-known/openid-configuration`
  and signing keys at `/.well-known/jwks.json`.
- Decode any access token you obtain: check `aud`, `scope`, `permissions`,
  `org_id`, and namespaced role claims to understand what the API should be
  enforcing.

## Test Checklist

### Application configuration
- Callback/logout URL and web-origin allowlists: try wildcard escapes,
  subdomain takeovers of allowed hosts, `http://localhost:*` style entries,
  path traversal past an allowed prefix, and open-redirect chains that land
  the authorization code or tokens on an attacker origin.
- Native apps: custom URL scheme callbacks can be claimed by another app on
  the device; check whether PKCE and claimed HTTPS links are used instead.
- Dev/stage tenants and applications are often weaker than prod — test them
  separately if in scope; shared client secrets across environments blur the
  boundary entirely.

### Token handling in the consuming API
- Audience confusion: present a token minted for API/app A to API B. Also try
  an ID token where an access token is expected.
- Scope/permission enforcement: call privileged endpoints with a token that
  lacks the required `scope` or `permissions` claim; RBAC configured in Auth0
  is worthless if the API never checks the claim.
- Algorithm and issuer pinning: expired tokens, tokens from another tenant,
  and `alg` downgrade attempts against hand-rolled validators.
- Refresh tokens: rotation off plus long lifetimes turn one leak into durable
  access; check reuse of an already-rotated token.

### Rules, Actions, and metadata
- Post-login logic that stamps roles/claims from user-writable metadata is a
  privilege-escalation path: if signup or a profile API lets you set
  `user_metadata` (or worse, `app_metadata`) fields that a Rule/Action later
  copies into token claims, set yourself admin and re-login.
- During Rules-to-Actions migrations, enforcement can silently drop: a check
  that only mutates event data does not deny login or force MFA. Compare
  behavior across connections (database vs social vs enterprise).
- Pre-registration logic: disposable-email blocks, role self-assignment, and
  invitation-only assumptions are worth probing at signup.
- Secrets embedded in Rule/Action code surface if tenant config or Management
  API access leaks.

### Organizations and multi-tenancy
- With users in two orgs, replay org A's token against org B resources; the
  API must validate `org_id` itself, not just accept any authenticated user.
- Invitation flows: accept invites with mismatched email domains, reuse or
  forward invite links, and check membership is re-evaluated after role or
  org changes.

### MFA and account takeover paths
- MFA enforced only on Universal Login but bypassable via a direct
  password-grant token request (legacy grant enabled), remembered-browser
  cookies covering sensitive actions, or Management API access without step-up.
- Social connection linking by unverified email: register the victim's email
  at a lax IdP and see if accounts merge into takeover.
- Password reset links that survive use, predictable tokens, password change
  without re-authentication, sensitive actions allowed before email
  verification.

### Management API exposure
- Hunt for machine-to-machine credentials in JS bundles, mobile apps, CI logs,
  and repos. A leaked M2M secret with scopes like `read:users`,
  `update:users`, or `update:users_app_metadata` is tenant compromise.
- If you hold a low-scope Management token, test whether scope boundaries are
  actually enforced per endpoint.
- Custom database scripts: injection in the username lookup, `get_user`
  returning excessive fields, hardcoded credentials.

## Key Probes (conceptual)

- Full authorize URL replay with a tampered `redirect_uri` (subdomain, path
  suffix, encoded separators) watching where the code lands.
- `Authorization: Bearer <token-for-audience-A>` against API B's admin route.
- Signup with metadata claiming an admin role, then inspect the next token's
  claims and call a privileged endpoint.
- Password-grant token request against an MFA-protected app; use the token
  directly on the API.
- Org A token reading `GET /api/orgs/<org-B>/members`.

## False-Positive Guards

- Callback fuzzing that consistently fails, and APIs that validate audience,
  issuer, scope, and permissions on every request, mean the seam is sound —
  report nothing.
- `app_metadata` writable only via Management API by admins is the safe
  pattern; user-writable `user_metadata` that nothing security-relevant reads
  is also fine.
- MFA via Action on every login for sensitive apps, with the password grant
  disabled, closes the usual bypasses.
- A public `client_id` and tenant domain are identifiers, not secrets.
- Long token lifetimes alone are hardening notes unless paired with a leak or
  missing revocation that you can demonstrate.

## Evidence Bar (six-criteria gate)

- Reproducible: the full authorize → callback → API request chain with
  tokens/claims shown (redact secrets, keep claim structure).
- Working PoC: cross-org data read, role escalation via metadata, MFA bypass
  reaching a protected action, or Management API abuse with a leaked
  credential — executed, not theorized.
- Demonstrably exploitable: another user's/org's real data or a privileged
  action performed by an account that should not have it.
- In-scope: the tenant/application/API is a program asset; third-party
  tenants sharing Auth0 infrastructure are not.
- Qualified: account takeover, cross-tenant access, privilege escalation, or
  missing authorization on a real endpoint.
- Eligible: not a documented configuration choice the program accepts
  (e.g. deliberately public client, intended social login).

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
