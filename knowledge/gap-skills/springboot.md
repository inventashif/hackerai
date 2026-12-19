# Spring Boot

Spring Boot's defaults are decent, so findings come from configuration drift:
Actuator exposed too widely, filter-chain ordering mistakes, method security
never switched on, entities bound directly from request bodies. Enterprise
targets run it heavily, and one exposed management endpoint can hand over the
whole route map and sometimes credentials.

## Fingerprinting

- Error JSON with `timestamp`, `status`, `error`, `path` fields (Whitelabel
  error page in browsers).
- `JSESSIONID` or `SESSION` cookies; form login at `/login`, HTTP Basic
  challenges from Spring Security.
- `/actuator` index listing management endpoints; `/v3/api-docs` or Swagger UI.
- `/h2-console` login page when the H2 console is enabled.
- First resolve: MVC vs WebFlux, context path, separate management port, and
  active profiles — a 404 on the app port says nothing about the management
  port. Note dependency versions if visible; a version match is a lead, not
  proof of exploitability.

## Test checklist

- Actuator exposure: `/actuator/mappings` (every route/verb), `/env`,
  `/beans`, `/configprops`, `/heapdump`, `/threaddump`, `/loggers`. Only a
  small set is web-exposed by default, so a long list means exposure was
  widened in config. Never invoke write-capable actuator operations.
- H2 console reachable outside a dev profile — an SQL console is effectively
  data access; check default/empty credentials only within programme rules.
- Spring Data REST: repository exports at the root path, write verbs included,
  often outside controller-level security. Test writes as a low-privilege user.
- Filter chains: first matching rule wins — an early broad permit can shadow
  later restrictions. Routes outside every chain matcher get no Spring
  Security filtering at all.
- Method security: annotations do nothing unless enabled, and proxy-based
  checks are skipped on private methods and self-invocation. Compare URL-level
  and method-level enforcement per route.
- Path matching differentials between security matchers and the dispatcher:
  trailing slash, semicolon path params, encoded slash, case, encoded newline.
- CSRF: disabled globally or broad ignore matchers — replay state-changing
  requests with only the session cookie. Bearer-only APIs without ambient
  auth are a different story (see guards below).
- CORS: origin patterns that reflect any origin together with credentials —
  send a foreign `Origin` and check for echo plus
  `Access-Control-Allow-Credentials: true`.
- DTO over-binding: entity bound straight from the request body exposes every
  writable setter. Add privileged fields (`role`, owner, balance) to
  create/update payloads and read back.
- Validation gaps: nested objects without cascading validation, collection/map
  bodies not validated by a plain annotation, handlers that swallow binding
  errors.
- Expression injection: user text reaching SpEL evaluation, template/view-name
  construction (Thymeleaf), or validator message interpolation. A harmless
  arithmetic oracle distinguishes evaluation from reflection.
- Jackson polymorphism: attacker-controlled type IDs in JSON reaching DTOs
  with class-based type info or default typing enabled.
- Deserialization sinks: remoting exporters, Java deserialization of session
  data from a writable store (Redis/JDBC session backends).
- SSRF via outbound clients (`RestTemplate`/`WebClient`) fed user URLs —
  loopback and internal ranges, redirect handling.
- Auth details: default generated-password user, plaintext password encoders,
  JWT issuer/audience/algorithm checks, remember-me key handling.
- Sessions: ID rotation on login (fixation), concurrent session limits,
  cookie flags, logout actually invalidating server-side (replay after logout).
- Error verbosity: stack traces via config or a `trace` request parameter.
- Verb handling: bare request mappings accepting all verbs, hidden-method
  filter letting POST masquerade as PUT/DELETE.

## Key probes

- `GET /actuator`, `/actuator/mappings`, `/actuator/env`, `/v3/api-docs`,
  `/h2-console` — read-only inventory first.
- Protected route variants: `/admin`, `/admin/`, `/admin;.css`, encoded-slash
  forms — compare against the canonical path for the same identity.
- `PUT /api/users/<own-id>` with an added privileged field, then `GET` it back.
- Cross-origin preflight + credentialed request from a foreign origin.
- Login, capture session ID, logout, replay the old cookie.

## False-positive guards

- Actuator health/info with minimal detail is a common intentional exposure;
  the finding is sensitive endpoints or data, not the word "actuator".
- Masked values in `/env` may genuinely be masked — read the actual response
  before claiming credential disclosure; heapdump is the stronger artifact.
- CSRF exclusions on token-only APIs with no cookie auth are usually fine.
- A path variant returning 404 is not a bypass; you need the protected handler
  to execute.
- Jackson/SpEL on the classpath without attacker-controlled input reaching
  the sink is not a vulnerability.
- CORS reflection without credentials, or on public data, is low/no impact.

## Evidence bar (six-criteria gate)

Identity-compared proof: same action/object across unauthenticated, normal,
and admin principals, or the alternate path that skips the check. CSRF needs
a victim-browser state change; CORS needs credentialed reading of sensitive
data, not just reflected headers. Over-binding needs the persisted privileged
change; expression injection needs a deterministic oracle. Redact secrets in
evidence; leaked credentials are observation-only unless least-privilege
validation proves real access. Reproducible, in scope, qualified, eligible.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
