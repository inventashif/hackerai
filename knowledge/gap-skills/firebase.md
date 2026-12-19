# Firebase — Bug Bounty Testing

Firebase bundles a client-direct database (Firestore and/or Realtime Database),
file storage, auth, and cloud functions behind a config object that ships in the
app. Because clients talk straight to Google endpoints, the security rules and
function code are the whole perimeter — and permissive starter rules left in
production are one of the most common high-impact bug bounty finds.

## Fingerprinting

- Config in JS bundles or mobile apps: `apiKey`, `authDomain`, `projectId`,
  `appId`, `storageBucket`, `messagingSenderId`; env names like
  `NEXT_PUBLIC_FIREBASE_*`.
- Hosts: `firestore.googleapis.com`, `<project>.firebaseio.com`,
  `<project>.firebasestorage.app` or `<project>.appspot.com`,
  `firebasestorage.googleapis.com`, `identitytoolkit.googleapis.com`.
- In a browser console on the target, `firebase.apps[0].options` often prints
  the full project config.
- The API key in the config is an identifier, not a secret — its presence is
  never the finding; what the rules allow with it is.

## Test Checklist

### Auth and principals
- Collect tokens for: unauthenticated, anonymous sign-in (if enabled), user A,
  user B, and staff/admin if obtainable. Most proofs are A-vs-B diffs.
- Check whether email verification is required before sensitive actions, and
  whether account linking by unverified email enables takeover.
- Custom claims: see if claims get copied into user documents that app code
  later trusts, letting a user mint their own role by editing their doc.

### Firestore rules
- Rules are not query filters: a list query only succeeds if the rule holds for
  every document it could return. Test list and get separately — per-document
  checks can exist while collection listing still leaks.
- Classic gaps: any signed-in user can read/write everything
  (`request.auth != null` as the only condition), missing field validation so
  clients can add `isAdmin`/`role`/`tenantId`, ownership taken from a
  client-supplied `ownerId` instead of compared against the caller's uid.
- As A: query B's documents (with and without the org/owner filter the UI
  uses), write a doc with B's owner id, patch your own doc to add privilege
  fields, delete B's doc.
- Use the REST API (`firestore.googleapis.com/v1/projects/<project>/databases/(default)/documents/...`)
  to escape SDK-side constraints, and try `collectionGroup` queries, which can
  reach subcollections that per-collection rules were meant to fence off.
- Probe pagination cursors (`startAt`, `in`, `array-contains`) at rule edges.

### Realtime Database
- Fetch `https://<project>.firebaseio.com/.json` with no auth, then with A's
  token. A readable root or high-level node usually means the whole tree —
  users, orders, roles — is exposed.
- Try writing to privilege-bearing nodes (roles, org membership) as a normal
  user; shallow writes to `.json` paths are often allowed where the UI never
  goes.

### Cloud Storage — test both doors
Storage has two independent authorization engines and both must be probed:
the Firebase rules door (`firebasestorage.googleapis.com/v0/b/<bucket>/o`) and
the Google Cloud Storage door (`storage.googleapis.com/<bucket>/<object>`,
IAM + per-object ACLs). A 403 on one says nothing about the other.
- Unauthenticated list (`/o?prefix=`), read of a known object, and upload of a
  uniquely named test object; repeat as anonymous and as a low-privilege user.
  Write access is as important as read and is routinely missed.
- Look for starter test-mode rules (time-gated `allow read, write`), catch-all
  `{allPaths=**}` matches, and claim-presence checks that never validate the
  actual role or tenant. Rules combine with OR across matches, so one
  permissive match reopens a path another match tried to close.
- On the GCS door, check bucket IAM and object ACLs for `allUsers` /
  `allAuthenticatedUsers`; objects made public individually stay public even
  after rules are tightened, and CDN caches can keep serving them.
- Upload HTML/SVG and check served content type, `nosniff`, and disposition;
  test signed-URL lifetime and replay across accounts/paths.

### Cloud Functions
- Callable functions receive caller identity automatically; plain HTTP
  functions must verify the ID token themselves. Test both styles with no
  token, a token from another project (wrong audience/issuer), and a normal
  token carrying someone else's uid/org in the body.
- Functions using the Admin SDK bypass all rules, so every ownership check
  must be in code — foreign ids in the payload are the probe.
- Triggers that grant roles or mint signed URLs based on document content are
  attacker-controlled if users can write those documents; craft a doc and see
  what the trigger does.
- Check CORS on HTTP functions and SSRF via user-supplied URLs fetched
  server-side.

### App Check and tenant isolation
- App Check attests the app, not the user; direct REST calls with a valid ID
  token typically succeed without it. Never accept "App Check is on" as
  authorization, and never report its absence alone as a vuln.
- Multi-tenant layouts (`orgs/<orgId>/...`): vary org id in path, header, and
  query while keeping A's token; exports/reports must run under caller scope.

## Key Probes (conceptual)

- `GET https://<project>.firebaseio.com/.json` unauthenticated.
- Firestore REST list of `users` as A; then get of B's document directly.
- `PATCH` own user doc adding `{"role":"admin"}`; re-login and check effect.
- `GET https://firebasestorage.googleapis.com/v0/b/<bucket>/o?prefix=` and the
  same bucket via `storage.googleapis.com/storage/v1/b/<bucket>/o`.
- Call an HTTP function with B's uid in the JSON body under A's token.

## False-Positive Guards

- Public config/API key exposure is expected and not reportable.
- Public read on genuinely public collections/buckets (marketing assets,
  public profiles by design) is not a finding — verify data sensitivity.
- A rules file in a repo proves nothing about the deployed rules; absence of
  rules-as-code means you must probe live, and a strict-looking file for a
  different project is not evidence of protection.
- Anonymous-auth access may be an intended guest mode; the question is what
  data/actions it unlocks.
- Error-shape or count differences without actual private content are leads,
  not proof.

## Evidence Bar (six-criteria gate)

- Reproducible: minimal requests with the exact principal (none/anon/A/B)
  and observed status/body for each.
- Working PoC: A reads or writes B's real document/object, escalates via a
  self-written field, or a function acts on a forged/foreign identity.
- Demonstrably exploitable: concrete private data or state change shown;
  clean up test objects you created and say so.
- In-scope: the Firebase project/bucket belongs to the program asset.
- Qualified: unauthorized access, privilege escalation, or storage exposure —
  not config visibility or App Check absence.
- Eligible: not an intentionally public dataset or accepted guest access per
  program rules.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
