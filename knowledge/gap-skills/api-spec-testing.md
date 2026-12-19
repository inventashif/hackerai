# API Spec-Driven Testing (OpenAPI / Swagger / Postman)

When a spec is available, test from the contract instead of crawling: build
the full operation inventory and walk it systematically. Fits black-box hunts
where a spec leaks or is published (swagger.json, /api-docs, Postman
collections in repos/JS bundles) and whitebox audits with a spec in-tree.

## Method checklist

1. Parse the spec into an inventory: every operation with method, path,
   parameters, request-body schema (resolve `$ref` / `allOf`), and declared
   auth scheme. This inventory is the coverage contract — do not rediscover
   the surface by crawling.
2. Baseline each endpoint: one well-formed request matching the schema;
   record status, response shape, and auth actually required. Every abuse
   case is a diff against this baseline.
3. Track coverage explicitly (`METHOD path` → tested/baseline/abuse result)
   so no operation is skipped silently.
4. Probe undocumented siblings: specs under-document writes, so where
   `GET /users/{id}` exists, try `PUT`/`PATCH`/`DELETE` on the same path;
   where a collection `GET` exists, try `POST`. Also try spec paths with
   version prefixes swapped (`/v1/` ↔ `/v2/`) and trailing-slash variants.
5. Prioritize: object-scoped reads/writes, exports/downloads, admin/staff
   operations, billing, auth, and anything returning PII.
6. For Postman collections, mine saved examples and environment variables —
   they are valid-input hints that get past validation fast.

## What to test per endpoint

Authorization is the highest-yield class because the spec hands you the
object ids and privilege boundaries:

- **BOLA/IDOR**: swap `{id}` / `accountId` / `tenantId` across two accounts
  you control; same request, different token, unauthorized success.
- **BFLA**: privileged operation with a lower-privilege token.
- **Missing/broken auth**: replay with token stripped, expired, or swapped
  for another tenant's, against endpoints whose spec says auth is required.
  Spec-vs-reality auth mismatch is itself a strong signal.
- **Mass assignment**: add fields the response schema shows but the request
  schema omits (`role`, `isAdmin`, `balance`, `tenantId`).
- **Excessive data exposure**: response contains more than the schema
  promises (internal flags, other users' fields, password hashes).
- **Injection / type confusion** on every parameter: strings where ints are
  declared, arrays/objects where scalars are declared, NoSQL operators,
  oversized/deeply-nested bodies.
- **Business logic**: multi-step flows out of order, negative quantities,
  coupon/credit reuse, race conditions on state-changing operations.
- **Rate limiting** on auth, OTP, password reset, and enumeration-prone
  lookups the spec exposes.

Follow the contract wherever it suggests something else: deprecated
operations still routed, `additionalProperties: true`, nullable security
fields, examples containing real-looking ids.

## Key signals vs noise

- Real: two-account diff proving cross-account access; privileged action
  succeeding on a low-privilege token; response fields beyond schema that
  carry sensitive data; undocumented write method returning 2xx with effect.
- Noise: 401/403 on everything (auth working as declared); validation errors
  that match the schema; spec drift with no security effect (extra harmless
  field, renamed property).

## False-positive guards

- A 200 is not impact: confirm the returned object belongs to the other
  account / the state actually changed (re-read as the owner).
- Test with both accounts' baselines first — some "IDOR" hits are public or
  shared objects by design.
- Spec base URLs may point at staging; confirm the host is in scope before
  sending traffic, and never assume a spec found in a bundle authorizes its
  listed servers.

## Evidence bar (six-criteria gate)

Reproducible = exact request (method, path, headers, body) + response pair
against the live base URL. Working PoC = the two-account diff or
privilege-boundary crossing, replayable with fresh tokens. Demonstrably
exploitable = another account's data read/modified or a privileged effect
observed, not inferred from status codes. In-scope = host and operation
inside programme scope (spec discovery does not expand scope). Qualified /
eligible = impact beyond spec drift; missing-auth on genuinely public data
usually fails eligibility.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
