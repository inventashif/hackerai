# Supabase — Bug Bounty Testing

Supabase is a hosted Postgres backend: REST and GraphQL layers auto-generated from
the database schema, plus auth, file storage, realtime subscriptions, and Deno edge
functions. It matters in bug bounty because the database is effectively exposed to
the internet and Row Level Security (RLS) policies are usually the only thing
standing between an anonymous caller and every row in the table.

## Fingerprinting

- Hostnames matching `<project-ref>.supabase.co`, and `<project-ref>.functions.supabase.co`
  for edge functions.
- JS bundles containing `createClient(...)` with a supabase URL and a key; keys are
  either legacy JWTs (decode the payload and read the `role` claim: `anon` or
  `service_role`) or opaque strings starting `sb_publishable_` / `sb_secret_`.
- Requests carrying both an `apikey` header and an `Authorization: Bearer` header
  to paths like `/rest/v1/`, `/auth/v1/`, `/storage/v1/`, `/graphql/v1`,
  `/realtime/v1`.
- Error bodies from PostgREST (JSON with `code`, `message`, `hint`, `details`).

## Test Checklist

### Auth and keys
- Decode any JWT-shaped key found in the bundle. A `service_role` key or an
  `sb_secret_` key shipped to the browser is a critical finding on its own: that
  role skips RLS entirely. Confirm it works from your own machine — a browser-side
  401 on a secret key only reflects a user-agent check, not revocation.
- Check whether legacy keys still authenticate after a move to the newer key
  format; issuing new keys does not retire old ones.
- Grab the JWKS at `/auth/v1/.well-known/jwks.json` and note signing algorithms;
  custom validators in edge functions or a separate API may accept tokens without
  pinning issuer, audience, or algorithm.
- Register two ordinary accounts (A and B) and keep their access tokens; most
  findings here are proven by A reaching B's data.

### Data access (RLS / PostgREST)
- For every table you can name (from bundle queries, OpenAPI at `/rest/v1/`, or
  error messages), read it with only the anon key, then as A, then as B. Compare
  row counts using `Prefer: count=exact`.
- Policies often cover SELECT but forget INSERT, UPDATE, or DELETE. Try patching
  and deleting a row owned by B while authenticated as A, and inserting a row
  whose owner column points at B.
- Cross-tenant: filter explicitly for another tenant, e.g. `?org_id=eq.<other>`,
  and try `or=(org_id.eq.<other>,org_id.is.null)` to catch null-tenant rows.
- Mass assignment: PATCH columns the UI never edits (`role`, `is_admin`,
  `plan`, `balance`) on your own row and see if they stick.
- Embedded relations (`select=*,profile(*)`) can pull joined rows that a plain
  table read would not return; compare both shapes.
- Wildcard `ilike` filters plus weak policies enable bulk harvesting; also use
  count/ETag differences to infer rows you cannot read directly.

### RPC functions
- Enumerate `/rest/v1/rpc/<fn>` names from the bundle. Functions running as
  `SECURITY DEFINER` execute with the owner's rights and bypass RLS unless the
  function body checks the caller itself.
- Call each RPC with another user's id in the arguments, and again with no user
  JWT at all (anon key only). Any function trusting a client-supplied
  `user_id`/`tenant_id` instead of deriving it from the token is suspect.

### Storage
- List buckets and objects without auth:
  `GET /storage/v1/object/list/<bucket>?prefix=` and fetch objects via
  `/storage/v1/object/public/<bucket>/<path>`.
- Private files in a public bucket, or signed URLs that can be replayed by a
  different account or mutated to another path, are reportable.
- Upload an HTML or SVG file where allowed and check the served content type and
  whether `nosniff` / attachment disposition headers are present (stored XSS via
  storage domain or, worse, the app domain).
- Try path tricks the UI blocks but the API may accept: mixed case, URL-encoded
  separators, `..` segments.

### GraphQL and Realtime
- `/graphql/v1` (pg_graphql) sometimes enforces policies differently from REST.
  Run the same cross-user read through both and diff the results; nested
  relations are where per-row checks get skipped.
- Subscribe to realtime changes on tables you should not see, and try joining
  broadcast/presence channels named after other users or orgs
  (`room:<user_id>`, `org:<org_id>`).

### Edge Functions
- Call each function with no token, with the anon/publishable key, and with a
  normal user token. Passing a platform JWT check with a publishable key does
  not prove a signed-in user — check whether the handler verifies identity
  before using a privileged client.
- Functions commonly run with a service-role client; test foreign resource ids
  in the payload and see whether the function re-derives the caller from the
  token or trusts the body.
- Look for SSRF through function-side `fetch` of user-supplied URLs, wildcard
  CORS with credentials, and secrets leaking in error responses.

## Key Probes (conceptual)

- `GET /rest/v1/orders?select=*` with anon key only, then as A, then as B;
  compare `Content-Range` totals.
- `PATCH /rest/v1/profiles?id=eq.<B-id>` as A with `{"role":"admin"}`.
- `POST /rest/v1/rpc/get_invoice` as A with `{"invoice_id":"<B-invoice>"}`.
- `GET /storage/v1/object/list/avatars?prefix=` unauthenticated.
- Same record fetched via REST and via a nested GraphQL query as the non-owner.

## False-Positive Guards

- The anon/publishable key being public is by design; it is only a finding if
  RLS lets it reach data it should not.
- A table readable by everyone may be intentionally public (blog posts, plans,
  catalogs). Check the data sensitivity before claiming exposure.
- `verify_jwt=false` on an edge function is fine if the handler does its own
  secret/webhook verification.
- Count differences alone can reflect legitimate public rows; confirm actual
  private content or a write effect.
- A 401 from a leaked secret key in a browser context does not mean the key is
  dead — retest server-side before downgrading, and vice versa.

## Evidence Bar (six-criteria gate)

- Reproducible: exact requests with headers/roles noted (anon vs A vs B),
  repeatable on demand.
- Working PoC: A reads, modifies, or deletes B's concrete record, or a leaked
  secret/service-role key demonstrably bypasses RLS from your machine.
- Demonstrably exploitable: show real private data or a state change, not just
  a permissive-looking policy or row counts.
- In-scope: the Supabase project belongs to the target program's asset list.
- Qualified: impact is unauthorized data access, privilege gain, or storage
  exposure — not merely "key visible in JS" for a publishable key.
- Eligible: not a known/accepted configuration (public bucket for public
  assets, intentionally public table) per program rules.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
