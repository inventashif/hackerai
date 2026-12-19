# JSON Web Token (JWT) Attacks

Reference-only distillation of PortSwigger Web Security Academy material.
This never grants authorization for any target. All techniques below assume
testing against your own accounts on a target you are authorized to test.

## Sources

Official PortSwigger Web Security Academy pages, read 2026-11-14:

- JWT attacks topic page (read in full via page fetch, both parts):
  `https://portswigger.net/web-security/jwt/`
- Algorithm confusion attacks page (page fetch failed with an upstream
  429; content grounded in official-page excerpts returned by search):
  `https://portswigger.net/web-security/jwt/algorithm-confusion`
- Individual lab pages (official-page excerpts; full URLs in Coverage).

## When and where to test

Test wherever a JWT carries identity or privilege:

- **Session cookies and `Authorization: Bearer` headers** containing a
  three-part `header.payload.signature` token (Base64url JSON).
- **Claims that decide access:** `sub` (subject/username), `role`,
  `admin`, `isAdmin`, `exp` (expiry), `aud` (audience). Any claim the
  server trusts without proper verification is a target.
- **Header parameters that steer verification:** `alg`, `kid`, `jwk`,
  `jku`, `x5c`, `cty`. These are attacker-controlled input to the
  verification decision itself — the highest-value test surface in
  this lane.
- **Key material exposure:** `/jwks.json`, `/.well-known/jwks.json`,
  public keys published for other purposes, keys in JavaScript, keys in
  error messages or documentation.
- **Token issuance flows:** login, refresh, OAuth/OpenID `id_token`
  handling — anywhere a token is minted or accepted.

Background (from the topic page): a JWT is three Base64url-encoded parts
separated by dots. The header names the signing algorithm and key hints;
the payload carries claims; the signature binds them with a secret key.
Servers usually store nothing about issued tokens — the token is
self-contained — so if signature verification is flawed, tampered tokens
are trusted outright. JWT libraries typically expose separate
decode-only and verify methods (e.g. Node `jsonwebtoken` `decode()` vs
`verify()`); confusing the two means no verification at all.

## Detection probes

Ordered minimal to deep. Work with your own token throughout; the goal is
to learn what the verifier accepts, then change only the identity claim.

1. **Decode and inventory.** Base64url-decode header and payload. Record
   `alg`, `kid`, `typ`, all claims, and whether the token is a session
   cookie or a bearer token. Note the identity claim (`sub`).
2. **Tamper-without-resign.** Change `sub` to your second test account's
   username, keep the original signature, resend. Acceptance means the
   signature is not verified at all (or the token is only decoded).
3. **Strip signature.** Remove the signature part (keep the trailing dot:
   `header.payload.`). Acceptance means empty/missing signatures pass.
4. **`alg:none` probe.** Set header `alg` to `none`, remove the signature
   (keep trailing dot). If rejected, try filter bypasses: mixed case
   (`None`, `NONE`, `nOnE`), unexpected encodings, `alg: none` with
   whitespace variants.
5. **Algorithm swap probe.** Change `alg` from RS256 to HS256 without
   re-signing, then with an HMAC signature using a guessed secret. A
   changed error message (vs a generic rejection) suggests the verifier
   honours the header algorithm.
6. **Weak-secret probe.** Copy your own token and run an offline
   dictionary attack against the HMAC secret (hashcat mode 16500).
   JWT secrets are often short dictionary words.
7. **Header-injection probes.** Add/alter `jwk` (embedded key), `jku`
   (key-set URL pointing at your server), and `kid` (path traversal,
   SQL-ish values, known key IDs) one at a time; watch for changed
   behaviour, outbound fetches to your server (for `jku`), or file
   access (for `kid`).
8. **Key-exposure probe.** Fetch `/jwks.json` and
   `/.well-known/jwks.json`; search JS bundles and docs for public keys.
   An exposed RS256 public key plus HS256 acceptance is algorithm
   confusion.
9. **Two-token probe (no exposed key).** Collect two tokens issued by the
   server. If both are RS256, the public modulus may be derivable from
   the signature pair (sig2n technique) — see case 8.
10. **Expiry/audience probe.** Expire a token (or forge `exp` in the past
    with a valid signature if you hold a key), change `aud`, remove `exp`
    entirely. Missing expiry/audience checks widen every other flaw.

## Test cases

### 1. JWT authentication bypass via unverified signature — Apprentice

- **Technique taught:** the server decodes the token but never verifies
  the signature, so any payload edit is trusted.
- **Steps:** log in, find the JWT session cookie on the post-login
  request. Decode the payload, change `sub` from your username to
  `administrator`, leave the signature untouched, and request `/admin`.
  The admin panel loads.
- **Key manipulation:** payload `sub` change only; signature unchanged.

### 2. JWT authentication bypass via flawed signature verification — Apprentice

- **Technique taught:** the server accepts unsigned tokens when `alg` is
  `none`, including through naive filters.
- **Steps:** change `sub` to `administrator`, set the header `alg` to
  `none`, and strip the signature while keeping the trailing dot
  (`header.payload.`). If a filter blocks the literal `none`, bypass it
  with mixed capitalization or unexpected encodings of the value.
- **Key manipulations:** `{"alg":"none"}` + empty signature + trailing
  dot; filter bypasses: `None`, `NONE`, encoding variants.

### 3. JWT authentication bypass via weak signing key — Practitioner

- **Technique taught:** brute-forcing a weak HMAC secret offline, then
  forging properly signed tokens.
- **Steps:** copy your own JWT and brute-force the secret with hashcat
  (`-a 0 -m 16500 <jwt> <wordlist>`); the weak secret is revealed.
  Base64-encode the secret, create a symmetric key from it in JWT
  Editor, change `sub` to `administrator`, sign with that key (without
  modifying the header), and request `/admin`.
- **Key command:** `hashcat -a 0 -m 16500 <YOUR-JWT> /path/to/jwt.secrets.list`
  (add `--show` to re-print results on repeat runs).

### 4. JWT authentication bypass via jwk header injection — Practitioner

- **Technique taught:** the server trusts a public key embedded in the
  token's own `jwk` header parameter.
- **Steps:** generate your own RSA key pair. Change `sub` to
  `administrator`, then use JWT Editor's "Embedded JWK" attack (or add
  the `jwk` header manually): the header gains a `jwk` parameter holding
  your public key. Sign with your private key. If embedding manually,
  also update the token's `kid` to match the embedded key's `kid`.
- **Key manipulation:** header gains `"jwk": {<your public JWK>}`;
  `kid` aligned to the embedded key; signature from your private key.

### 5. JWT authentication bypass via jku header injection — Practitioner

- **Technique taught:** the server fetches its verification key from a
  URL supplied in the token's `jku` header parameter.
- **Steps:** generate your own RSA key pair; host a JWK Set containing
  your public key at a URL you control (e.g. on an exploit server, an
  empty `{"keys":[...]}` document with your JWK inside). Set the token
  header's `jku` to that URL, set `kid` to your JWK's `kid`, change
  `sub` to `administrator`, sign with your private key, and request
  `/admin`. The server fetches your key set and verifies against it.
- **Key manipulations:** `"jku": "https://<your-server>/jwks.json"`;
  `"kid"` matching your hosted JWK; signature from your private key.
- **Bypass notes (from the topic page):** if the server restricts `jku`
  to trusted domains, try URL-parsing discrepancies (e.g. `@` userinfo,
  `#` fragments, encoded characters) and the conventional path
  `/.well-known/jwks.json` on a trusted host you can influence.

### 6. JWT authentication bypass via kid header path traversal — Practitioner

- **Technique taught:** `kid` is used as a filesystem path (or DB key)
  to load the verification key; traversal lets you pick a file with
  known contents as the key.
- **Steps:** create a symmetric key whose secret is an empty string.
  Change the header `kid` to a traversal sequence pointing at
  `/dev/null` (`../../../../../../dev/null`), change `sub` to
  `administrator`, sign with the empty-string key, and request `/admin`.
  The server reads `/dev/null` (empty) as its key, which matches your
  empty secret. Any file with predictable contents works the same way.
- **Key manipulations:** `"kid": "../../../../../../../../dev/null"`;
  HMAC secret = empty string (the contents of `/dev/null`).
- **Variant:** if `kid` feeds a database lookup, SQL injection through
  `kid` is possible — test with the same care as any SQLi probe.

### 7. JWT authentication bypass via algorithm confusion — Expert

- **Technique taught:** RS256 (asymmetric) tokens verified with a library
  that treats the public key as an HMAC secret when `alg` says HS256.
- **Steps:** fetch the server's exposed public key from `/jwks.json`.
  Import the JWK, export the public key as PEM, Base64-encode the PEM,
  and build a symmetric (HMAC) key from that exact string. Change the
  token header `alg` to `HS256`, change `sub` to `administrator`, sign
  with the public-key-as-secret, and request `/admin`. The key bytes
  used for signing must be byte-identical to the server's stored copy,
  including format and newlines.
- **Key manipulations:** `alg: RS256 → HS256`; HMAC secret = the
  server's public key in its stored format (X.509 PEM).

### 8. JWT authentication bypass via algorithm confusion with no exposed key — Expert

- **Technique taught:** deriving the RSA public modulus from two
  server-issued signatures, then running the same confusion attack
  without any published key.
- **Steps:** collect two valid JWTs issued by the server. Feed both to
  the `portswigger/sig2n` tool, which computes candidate values of the
  modulus `n` and outputs a Base64-encoded public key (X.509 and PKCS1)
  plus a tampered JWT per candidate. Test each candidate key's tampered
  token against an authenticated endpoint: a 200 means that candidate
  is the real key; a 302 to `/login` with the session cookie stripped
  means it is not. Build a symmetric key from the correct Base64 X.509
  key, set `alg` to `HS256`, change `sub` to `administrator`, sign, and
  request `/admin`.
- **Key command:** `docker run --rm -it portswigger/sig2n <token1> <token2>`

## Bypass library

### Signature verification flaws

- **No verification:** tamper payload, keep signature — accepted.
- **Empty signature:** drop the signature, keep the trailing dot.
- **`alg:none`:** unsigned tokens accepted; bypass naive `none` filters
  with case variation and encoding tricks; always keep the trailing dot
  so the token still has three segments.
- **Decode/verify confusion:** libraries with separate decode and verify
  calls are misused when developers call only decode.

### Weak and leaked secrets

- **Dictionary secrets:** hashcat mode 16500 against your own token with
  a JWT-secrets wordlist.
- **Leaked keys:** keys in repos, JS, docs, error messages, `/jwks.json`.

### Header parameter attacks

- **`jwk`:** embed your own public key; align `kid`.
- **`jku`:** point at your hosted JWK Set; align `kid`; defeat domain
  restrictions with URL-parsing discrepancies.
- **`kid`:** path traversal to known-content files (`/dev/null` = empty
  secret); SQL injection when DB-backed; try known key IDs and
  directory-traversal encodings.
- **`x5c`:** self-signed certificate chains embedded in the header may
  be trusted for verification.
- **`cty`:** content-type confusion can steer the token into XML (XXE)
  or deserialization handling — test where the verifier dispatches on
  `cty`.

### Algorithm confusion

- **Exposed key:** fetch `/jwks.json`, use the public key as the HMAC
  secret with `alg: HS256`; byte-identical key format required.
- **No exposed key:** derive the modulus from two signatures (sig2n /
  `jwt_forgery.py` from the rsa_sign2n tooling), test candidates, then
  confuse as above.

## Payloads

- Header: `{"alg":"none","typ":"JWT"}` + `header.payload.` (trailing dot).
- Header: `{"alg":"HS256","kid":"../../../../../../../../dev/null"}`.
- Header: `{"alg":"RS256","jku":"https://<your-server>/jwks.json","kid":"<your-kid>"}`.
- Header: `{"alg":"RS256","jwk":{<your public JWK>},"kid":"<matching-kid>"}`.
- Payload: `{"sub":"administrator", ...}` (identity claim swap).
- JWK Set document: `{"keys":[<your public JWK>]}`.
- `hashcat -a 0 -m 16500 <jwt> <wordlist>`; `--show` on repeats.
- `docker run --rm -it portswigger/sig2n <token1> <token2>`.
- Key endpoints: `/jwks.json`, `/.well-known/jwks.json`.

## Impact notes

A confirmed finding in this lane typically proves one of:

- **Authentication bypass / account takeover** — forging a token with
  another user's `sub` (or `administrator`) logs you in as them with no
  credentials.
- **Privilege escalation** — editing role/admin claims in a token the
  server trusts.
- **Full mechanism compromise** — recovering or deriving the signing
  secret/key lets you mint arbitrary valid tokens for any user, which
  is a complete break of the session and authorization system.

## Safe-testing notes

- Test only with tokens issued to your own accounts. Forge tokens only
  for your own second test account or for the fictional admin identity
  in a lab; never forge a token for a real user.
- Offline secret cracking must run against your own token only.
- Do not publish or share recovered secrets/keys; report the minimum
  needed to prove the flaw.
- `kid` traversal and `jku` SSRF-adjacent probes must stay within the
  authorized target: point `jku` only at servers you control, and do
  not use traversal to read sensitive files — `/dev/null` and other
  known-empty/known-content files are the proof, not data exfiltration.
- Stop at PII: if a forged token returns another user's data, stop and
  record only the proof of acceptance.

## Coverage

- **Labs enumerated: 8** (all labs named in the task brief for this
  category, each verified against official pages).
- **Levels:** taken from the task brief / Academy structure
  (unverified signature and flawed signature verification: Apprentice;
  weak key, jwk, jku, kid: Practitioner; both algorithm-confusion labs:
  Expert). Levels were not captured in the retrieved official excerpts
  and should be re-confirmed on the lab pages if level precision
  matters.
- **Pages fetched in full:** JWT attacks topic page (both parts).
- **Pages grounded via official-page search excerpts:** algorithm
  confusion topic page and all 8 lab pages.
- **Gaps (load failures, content not invented):**
  - `browser.open` of the algorithm-confusion topic page failed with an
    upstream 429 rate-limit error; that exact request was not repeated.
    Equivalent grounding was obtained from official-page search excerpts
    of the same page plus both algorithm-confusion lab pages.
  - The official "View all JWT labs" list page was not fetched; lab
    inventory was verified via the topic page and individual lab pages.
- **Lab page URLs (verbatim, from search results):**
  - `https://portswigger.net/web-security/jwt/lab-jwt-authentication-bypass-via-unverified-signature`
  - `https://portswigger.net/web-security/jwt/lab-jwt-authentication-bypass-via-flawed-signature-verification`
  - `https://portswigger.net/web-security/jwt/lab-jwt-authentication-bypass-via-weak-signing-key`
  - `https://portswigger.net/web-security/jwt/lab-jwt-authentication-bypass-via-jwk-header-injection`
  - `https://portswigger.net/web-security/jwt/lab-jwt-authentication-bypass-via-jku-header-injection`
  - `https://portswigger.net/web-security/jwt/lab-jwt-authentication-bypass-via-kid-header-path-traversal`
  - `https://portswigger.net/web-security/jwt/algorithm-confusion/lab-jwt-authentication-bypass-via-algorithm-confusion`
  - `http://portswigger.net/web-security/jwt/algorithm-confusion/lab-jwt-authentication-bypass-via-algorithm-confusion-with-no-exposed-key`
