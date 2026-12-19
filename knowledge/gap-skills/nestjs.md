# NestJS

NestJS security is decorator plumbing: guards, pipes, interceptors, and
metadata decide who may call what, and the same business logic often runs over
HTTP, GraphQL, WebSocket, and microservice transports with uneven protection.
Most findings are one handler missing what its siblings have. Worth dedicated
checks because Swagger exposure plus guard gaps is a recurring paid pattern.

## Fingerprinting

- Swagger/OpenAPI UI at `/api`, `/api-docs`, `/api-json`, `/swagger`, `/docs`
  (also versioned variants like `/v1/api-docs`).
- Error bodies in the Nest shape: `{"statusCode":...,"message":...,"error":...}`.
- Validation errors listing class-validator messages per property.
- GraphQL endpoint at `/graphql` with playground/sandbox enabled.
- Health endpoint from terminus (`/health`) or metrics (`/metrics`).
- Identify the HTTP adapter (Express vs Fastify) — query parsing and schema
  enforcement behavior differ, which changes which payloads are meaningful.

## Test checklist

- Pull the OpenAPI document first; it maps controllers, DTOs, auth schemes,
  deprecated routes, and admin paths the UI never links.
- Guard mapping per handler: global vs controller vs method guards. A method
  missing the guard its siblings carry is the classic finding. Watch for
  `@Public()`/skip metadata applied too broadly, including through composed
  decorators.
- Metadata mismatches: guard reads one metadata key, decorator sets another,
  guard sees nothing and allows by default.
- Transport parity: call the same operation over HTTP, WebSocket gateway, and
  any reachable microservice transport. Guards written for HTTP context often
  silently pass on WS/RPC contexts. WebSocket gateways need explicit guards;
  check room/namespace joining and per-message auth, not just handshake auth.
- Validation pipes: extra fields in bodies (mass assignment when whitelist is
  off or non-whitelisted props are merely stripped after earlier processing),
  nested objects without proper type transformation (nested payload never
  validated), arrays whose elements are unchecked, conditional validation that
  skips fields entirely.
- Type coercion: string-to-number/boolean/null conversions under transform
  mode, then business logic that trusts truthiness.
- Missing parse pipes on path params — raw strings reaching ORM queries.
- Serialization: responses containing password hashes, internal IDs, or
  admin-only fields means the serializer interceptor or field exclusion is not
  applied; eager relations can dump whole object graphs.
- Cache interceptor without identity in the key: authenticated response later
  served to anonymous or another user.
- JWT/passport: expiration ignored, algorithm not pinned (none/HS-RS
  confusion), weak secret, audience/issuer unchecked, full DB record returned
  as the request user and leaked downstream. Optional-auth guards that return
  true for anonymous callers.
- ORM injection: raw query string interpolation (TypeORM/Prisma unsafe APIs),
  Mongo operator objects in bodies (`{"$gt":""}` style), relation loading
  controlled by query params.
- CRUD-generator endpoints: auto-generated routes that skip manual guards,
  bulk create/update bypassing per-object checks, filter/sort/join/select
  query params exposing unauthorized fields or relations.
- Rate limiting: skip-throttle decorators on login/reset/OTP, in-memory
  throttler resetting on restart or per-instance, proxy IP handling making
  limits shared or spoofable.
- Versioned routes: v1 still registered without the guard added in v2.
- File upload interceptors: type/size validation, storage path control.
- Health/metrics and GraphQL IDE exposure in production.

## Key probes

- `GET /api-json` (and variants) — full route/DTO inventory.
- For each admin-looking route: call with no token, a normal user token, and
  compare. Then call the same action over the WebSocket gateway.
- `POST` a create/update with extra privileged fields (`role`, `isAdmin`,
  owner ID of another user) and read the record back.
- Nested payload with invalid inner fields; array payload with invalid
  elements — see what actually gets rejected.
- Authenticated GET of a private resource, then the same GET unauthenticated —
  cache leak check.

## False-positive guards

- Swagger UI being reachable is usually informational; it becomes a finding
  when it exposes non-public routes/data or the programme forbids it.
- Extra fields being accepted in the request is not mass assignment until the
  stored record actually changes.
- A 401/403 on HTTP says nothing about the WebSocket or microservice path —
  and vice versa.
- Health endpoint returning a simple status is normal; detailed component
  info (DB, queues, versions) is the exposure.
- Throttle headers absent does not prove no rate limiting; test actual
  repeated attempts within programme rules.

## Evidence bar (six-criteria gate)

Show the guard chain break concretely: the protected action succeeding for
the wrong identity, ideally side-by-side with the correctly-guarded sibling
route or transport. For validation/mass-assignment, show the persisted state
change. For cache leaks, show user A's data returned to user B/anonymous.
Reproducible, demonstrably exploitable, in scope, qualified, eligible; any
leaked credentials are observation-only unless least-privilege validation
proves real service access.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
