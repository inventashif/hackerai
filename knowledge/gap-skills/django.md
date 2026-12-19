# Django

Django's core defaults (CSRF middleware, auto-escaping templates, ORM
parameterization) are solid; bugs concentrate in DRF permission gaps, raw
query escapes, serializer over-exposure, and deployment settings. The admin
and the API often have separate auth stories — test both. Common in
startups and internal tools that end up in scope.

## Fingerprinting

- `sessionid` and `csrftoken` cookies; CSRF failures return a distinctive
  403 page.
- `/admin/login/` with Django admin branding (path may be moved).
- DRF browsable API HTML on API routes; `Allow`/`Vary` headers and JSON error
  shapes like `{"detail": "..."}`.
- Schema endpoints: `/api/schema/`, `/swagger/`, `/api/docs/` (drf-spectacular
  or drf-yasg).
- Static assets under `/static/admin/`; debug pages if `DEBUG` is on.
- ASGI vs WSGI matters for header handling and WebSocket (Channels) surface.

## Test checklist

- DEBUG left on: yellow error pages leaking settings, `SECRET_KEY`, database
  credentials, installed apps, file paths, and SQL. Trigger a 500 safely.
- DRF permission gaps: ViewSets where list is protected but retrieve, update,
  destroy, or custom actions are not; function views inheriting permissive
  defaults; permissions that check authentication but not ownership.
- Object-level access: querysets not filtered by the requesting user — swap
  IDs across two accounts on every CRUD route, including nested routes.
- Serializer mass assignment: all-fields serializers exposing staff/superuser
  flags, role, balance; missing read-only marking; nested writes reassigning
  foreign keys across tenants.
- Filter/ordering backends: lookup expressions on unintended columns
  (double-underscore traversals), ordering by sensitive fields, search across
  related models leaking data.
- Raw SQL escapes: string-formatted raw queries, `extra()` clauses, raw SQL
  annotations — test quote breakout and time-based oracles on search/filter
  inputs.
- Template issues: user input marked safe, `|safe` on untrusted data, user
  controlling template source (SSTI), Jinja2 backend without autoescape.
- CSRF: exempt-decorated state-changing views, session-authenticated DRF
  endpoints without CSRF enforcement, over-broad trusted origins. Test
  cross-origin POSTs carrying the victim session.
- Sessions: cookie flags on HTTPS, session key rotation at login, leaked
  `SECRET_KEY` enabling signed-cookie session forgery (impact depends on the
  session backend/serializer in use).
- JWT (simplejwt): algorithm confusion, refresh rotation/blacklist not
  enforced, tokens surviving logout/password change.
- Host header trust: wildcard allowed-hosts, password-reset links built from
  the request host (reset poisoning), cache poisoning via unkeyed host.
- File handling: media served directly, traversal in download views, SVG/HTML
  uploads served with a content type that enables stored XSS, import/export
  features without staff checks.
- SSRF in webhook/preview/import features and background tasks fetching user
  URLs — loopback, metadata addresses, redirect chains.
- Admin: default path, weak credential posture (within rules), custom admin
  actions/permissions with logic flaws, sensitive fields in list views/exports.
- Channels/WebSocket consumers: weaker auth than HTTP equivalents, group names
  derived from user input (subscribe to others' channels), missing origin
  checks on handshake.
- Background task triggers accepting object/user IDs without ownership checks.
- Versioned APIs: older version with weaker auth still routed.
- Header normalization under ASGI: underscore/hyphen variants of proxy-set
  identity headers colliding into the same request metadata.

## Key probes

- `GET /admin/login/`, `/api/schema/`, and a deliberate 404/500 to read error
  verbosity.
- Two-account ID swap on retrieve/update/delete for each resource type.
- `PATCH` own profile adding staff/role/balance fields; read back.
- Filter probes: ordering and double-underscore lookups on fields the UI never
  offers.
- Cross-origin form POST to a session-authenticated state-changing endpoint.

## False-positive guards

- Admin login page existing is not a finding; weak/default credentials or
  auth bypass is.
- Browsable API HTML is a DRF feature; the issue is data or actions exposed
  to the wrong principal, not the HTML itself.
- CSRF token absence on pure token-auth APIs (no cookie) is expected.
- `mark_safe` on server-generated trusted strings is fine; trace the data.
- Generic error pages with DEBUG off and no settings leakage close the debug
  line of inquiry — don't report hypothetical DEBUG.
- Querysets consistently scoped to the requester, including nested routes,
  negate IDOR claims; verify the nested paths before reporting.

## Evidence bar (six-criteria gate)

Side-by-side requests from two accounts (or unauthenticated vs authenticated)
showing unauthorized read/write, privilege change persisted, or a
deterministic injection oracle (error/timing/arithmetic). Name the view,
serializer, or permission class where enforcement failed. CSRF needs a
victim-session state change. Reproducible, demonstrably exploitable, in
scope, qualified, eligible; any leaked `SECRET_KEY`/credentials are
observation-only unless least-privilege validation proves real access —
never forge sessions against production users to prove it.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
