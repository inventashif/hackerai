# Weak Password Detection / Credential Attacks

Default, predictable, reused, or policy-permitted weak passwords remain a top account-
takeover path. In bug bounty the winning move is rarely raw brute force — it is default
credentials on forgotten panels, password spraying against missing rate limits, and
weak policy/reset flows you can prove with your own accounts. Most programs ban heavy
brute force and credential stuffing against real users: check rules before any volume.

## Where to look

- Login surfaces: web/API/mobile auth, admin panels, management consoles, staging/dev
  hosts, forgotten subdomains.
- Default/hardcoded credentials: vendor panels, frameworks, databases, IoT/router UIs,
  demo/test accounts, credentials leaked in JS bundles, docs, or repos.
- Registration policy: minimum length, common-password screening, breached-password
  checks, max length truncation (short max hints at plaintext/weak hashing).
- Reset flows: predictable temporary passwords, short-lived-but-guessable tokens,
  pattern-based generated passwords (`Welcome2026!`, company-name + digits).
- Rate limiting: per-account and per-IP throttling, lockout, CAPTCHA timing, parallel-
  attempt race on counters, GraphQL/batch login mutations, mobile APIs weaker than web.
- Username enumeration: differing errors/timing on login, reset, registration checks.

## Test checklist

1. Inventory auth endpoints and mechanisms (form, Basic, token grant, API key, multi-
   step). Note CAPTCHA type and where it triggers.
2. Policy test with your own account: try registering/resetting to `password`,
   `12345678`, company name + year, very long password (truncation?), case variants.
   Reference point: NIST 800-63B-4 wants 15+ chars single-factor (8+ only with MFA),
   screening against common/breached lists, max length at least 64, no forced periodic
   rotation or composition rules.
3. Default credentials first: small vendor/framework default list against admin panels
   and services — a handful of attempts, not a dictionary run.
4. Enumeration: compare login/reset/registration responses and timing for real vs fake
   usernames (your own accounts as the known-real control).
5. Throttling: bounded wrong-password burst against YOUR account; check 429/lockout,
   whether limits are per-IP only, client-side only, or bypassed via parallel requests,
   alternate endpoint (mobile API, GraphQL batch, token endpoint), or header spoofing
   the app trusts.
6. Spraying resistance (only if program explicitly allows): one common password across
   a few test accounts you control — never real users without explicit permission.
7. Multi-step flows: skip/replay steps, session fixation between username and password
   steps, direct access to later stages.
8. Post-login: MFA enforced or skippable? Same credentials valid on staging/other
   services? Concurrent-session behavior on successful login.

## Key probes

- Policy: register with `Password1`, `CompanyName123`, `Summer2026!` — accepted?
- Defaults (tiny, targeted): `admin/admin`, `admin/password`, `root/root`,
  framework/vendor defaults matching the fingerprinted product only.
- Enumeration pair: login with your real username + wrong password vs invented
  username + wrong password; diff message, status, timing.
- Throttle probe: ~10-20 rapid failures on your own account, then one correct attempt —
  locked, delayed, CAPTCHA, or nothing? Repeat via the mobile/API login route.
- Batch probe: single GraphQL request carrying many login mutations — does per-request
  limiting count it as one attempt?
- Reset predictability: trigger resets for two of your accounts; compare token/temp-
  password structure, length, expiry, reuse.

## False-positive guards

- Honeypot/honey accounts that "succeed" into a decoy.
- 429/WAF/CAPTCHA responses mistaken for failed logins (or vice versa).
- Error-message differences that do not actually confirm account existence.
- Temporary lockout that self-resolves quickly vs a real ban — measure, don't assume.
- Weak policy on a throwaway/demo tenant with no path to real accounts or data.
- Missing character-class rules or periodic rotation: modern guidance prohibits
  mandating those; not a weakness by itself.

## Evidence bar (six-criteria gate)

- Reproducible: exact credential/policy behavior repeatable on demand; for throttling,
  attempt counts and timings recorded.
- Working PoC: successful login with the weak/default credential (session/JWT shown,
  redacted), or your own account created with a banned-list password, or unbounded
  guessing demonstrated against your account with counts.
- Demonstrably exploitable: state the privilege reached (admin vs user), MFA status,
  and reuse across environments. Default creds on an internet-facing admin panel is
  the classic high-severity version.
- In-scope: panel/host/service inside scope — staging and forgotten subdomains are
  where defaults live; confirm they are not excluded.
- Qualified: distinguish "policy is weak" (often low/informational) from "access was
  gained" (the reportable version).
- Eligible: obey program bans on brute force/stuffing/real-user testing; keep volume
  minimal, use own accounts, stop at proof. Never stuff breached credentials against
  real users unless the program explicitly authorizes it.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
