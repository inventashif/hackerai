# FastAPI

FastAPI/Starlette apps put authorization in dependency injection, and there
is no built-in CSRF or session framework — each app wires its own. Findings
are routes missing the security dependency their siblings have, tokens whose
presence is mistaken for verification, and docs endpoints mapping the whole
surface. Very common for AI/product APIs in bounty scope.

## Fingerprinting

- `/openapi.json`, `/docs` (Swagger UI), `/redoc` — often left enabled in
  production; also try prefixed variants (`/api/openapi.json`).
- Validation errors in the Pydantic shape: `{"detail":[{"loc":...,"msg":...}]}`.
- `server: uvicorn` header (may be stripped by proxies).
- OAuth2 password-flow token endpoint shape (`access_token`, `token_type`).
- Note the Starlette version separately from FastAPI; parser/middleware
  advisories track Starlette, and behavior depends on the ASGI server and
  front proxy too.

## Test checklist

- Mine the OpenAPI document: paths, parameters, security schemes, scopes,
  server URLs. Routes hidden from the schema still exist — fuzz admin/debug
  names under discovered prefixes.
- Dependency mapping per route: router-level vs route-level dependencies, and
  which ones actually enforce auth versus merely parse a token. A bearer-token
  dependency that only extracts the string is not authentication.
- Scope enforcement: plain dependency injection where scoped security was
  intended; any valid token accepted regardless of scope; router/route scope
  inconsistency.
- JWT handling: decode-without-verify (unsigned or attacker-signed tokens),
  algorithm confusion, `kid` injection into key lookup, missing
  issuer/audience checks, cross-service token reuse.
- Sessions: cookie session middleware with weak signing secret, fixation,
  cookie auth without CSRF defenses or SameSite.
- IDOR: object IDs in path/query not bound to the caller, tenant headers
  trusted without binding to the authenticated user, background jobs acting
  on IDs without re-checking ownership at execution, export/import pipelines
  leaking across tenants.
- Pydantic behavior: extra fields allowed (inject role/owner/scope), type
  coercion edge cases (empty string to null, truthy strings), union models
  where a crafted shape lands in an unintended branch.
- Content-type switching (JSON vs form vs multipart) hitting different
  parsers/validators; duplicate parameters and case-variant headers exploiting
  precedence differences.
- CORS: origin reflection, over-broad origin regex, credentialed responses to
  arbitrary origins; compare preflight and actual request handling.
- Proxy/host trust: forwarded-header middleware without a network boundary
  (spoofed client IP/proto influencing auth or rate limits), missing host
  validation enabling reset-link poisoning and cache confusion.
- Template injection where Jinja2 renders user-influenced templates; check
  autoescape and custom globals/filters.
- SSRF in import/preview/webhook URL fetching: loopback, private ranges,
  IPv6 forms, redirects, DNS rebinding, header forwarding by the HTTP client.
- File upload/download: traversal through the uploaded filename, storage root
  escapes, symlink following, odd encodings; verify where files land and how
  they are served back.
- WebSockets: per-connection and per-message auth, origin validation,
  topic/channel subscription IDOR.
- Mounted sub-apps (admin, metrics, static, storage browsers) bypassing the
  main app's middleware — check auth parity on every mount.
- Form parsing limits differing between URL-encoded and multipart parsers;
  large uploads spooling behavior (only within programme DoS rules).
- GraphQL mounts (Strawberry/Graphene): resolver-level auth and node ID IDOR.
  SQLModel/SQLAlchemy: raw query usage and row-level gaps.

## Key probes

- `GET /openapi.json`, `/docs`, `/redoc` and prefixed variants.
- Call each protected route with: no token, garbage token, unsigned JWT,
  valid token with wrong scope, other user's token + swapped object ID.
- `POST` create/update with extra privileged fields; read the object back.
- Same request as JSON, form-encoded, and multipart — compare outcomes.
- Foreign `Origin` preflight + credentialed GET of private data.

## False-positive guards

- Docs endpoints being public is often accepted/informational; impact comes
  from what they reveal (internal routes, schemas) plus a real auth gap.
- A route accepting a token-shaped string is fine if signature verification
  happens downstream — prove acceptance of a forged token, not just parsing.
- Extra fields accepted but ignored by the model are not mass assignment;
  show the persisted change.
- CORS reflection on public, non-credentialed responses is low impact.
- OpenAPI listing a route does not mean it is reachable or unprotected;
  verify each candidate live.

## Evidence bar (six-criteria gate)

Side-by-side requests proving unauthorized access (owner vs non-owner,
cross-tenant, forged/unsigned token accepted, scope bypass), with the exact
dependency path that missed enforcement identified. Template/SSRF claims
need a safe deterministic oracle or callback. Reproducible, demonstrably
exploitable, in scope, qualified, eligible; leaked keys/tokens are
observation-only unless least-privilege validation proves real access.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
