# Account bootstrap: connected Gmail + email OTP, two accounts, browser cookies to curl

Standing method for authorized bug-bounty hunting. Read alongside the
playbook (authorization envelope §1 first — this method never expands
scope, never overrides a program ban, and never substitutes for the
envelope).

## Authorization and scope

- User-authorized 2026-11-12 23:35 IST, standing for sheet-queue hunts
  and any other hunt the user has explicitly authorized account creation
  for. For any other target, account creation needs the user's explicit
  word for that target first.
- Applies ONLY where the target program allows researcher accounts and
  authenticated testing. Programs that restrict testing to
  unauthenticated access (e.g. Billease) NEVER get account bootstrap.
- The accounts are the user's own researcher test accounts, created with
  the user's connected Gmail. Never fabricate identity details, never
  impersonate anyone, never use another person's data.

## Accounts

- Connected Gmail: **inventashif@gmail.com** ONLY (standing rule, user 2026-11-15 19:33 IST, all future signups; account_id 71e6b8ddcd7445c3bb68e9cf5844acee; supersedes test.inventashif@gmail.com, used through 2026-11-15 19:33 IST). Resolve it live with
  `hatch_gws_cli gmail accounts` and pass `--account <account_id>` on
  every Gmail command (no account is marked default; the second connected
  account, mohd.kashif@srms.ac.in, is NOT for hunt registrations).
  Observed account id 6ddac55a83934b84a54963bd8441ea42 — re-verify with
  `gmail accounts` before relying on it.
- Account A: inventashif@gmail.com. Account B: a plus-address
  variant (e.g. test.inventashif+<target>-b@gmail.com) where the target
  accepts plus-addressing AND the two accounts get distinct user IDs /
  sessions. If plus-addressing is rejected or collapses to one identity,
  record account B as BLOCKED with the exact reason and proceed with
  A-only testing plus unauthenticated differentials — never invent a
  second identity.
- At most 2 researcher accounts per target. Profile names clearly marked
  as test/research (e.g. "Test Researcher"). No fake company, operator,
  or customer claims: if registration demands business/operator details,
  an invite code, or a referral, STOP and record the blocker.
- Passwords: strong, unique per account, generated for the registration
  flow. Never record password values in memory, reports, scripts, or
  chat. Recovery is via Gmail password reset when needed.

## Email OTP handling (the hard rule)

- Verification codes in Gmail reads arrive as `[credential:<uuid>]`
  placeholders. NEVER try to recover, unwrap, print, or type a code
  value, and never ask the user to paste one into chat as a first resort.
- OTP steps run in the LIVE BROWSER: the browser task stops at the code
  step and asks its parent, the parent performs the protected Gmail read
  (narrow search: target sender/subject + recent), and relays the
  credential reference to the browser, which types it after the user
  approves sharing on a card. Start OTP flows only while the user is
  present — codes expire in minutes and cards need their tap.
- Gmail searches stay narrow (target sender/subject, recent window).
  Read only the matching verification messages; never browse the mailbox.
- One resend at most, via the site's own control, when the site says the
  code expired. On lockout, rate-limit, or repeated failure: stop, do
  not hammer, record the blocker.

## Stop conditions (no exceptions)

STOP the lane and record the exact wall when registration or login
demands: KYC / government ID / selfie / liveness / SSN / national ID,
phone/SMS verification, payment method / real funds, invite/operator
proof, or any real personal document. Email OTP is the ONLY verification
method this authorization covers. Also stop on: CAPTCHA walls (record,
do not use solving services), account lockout warnings, unexpected
sensitive data, or any step outside the verified program scope.

## Sessions: browser vs curl

- Browser tasks CANNOT export cookie values (observed 2026-11-12: the
  browser view exposes no cookie name=value pairs). Never plan a hunt
  around browser-to-curl cookie handoff.
- Two session paths, chosen per target flow:
  (a) Curl-native login where the target exposes an API/web login that
  works without browser-only steps: authenticate with curl using the
  test credentials, capture Set-Cookie into a jar in the engagement
  workspace only (e.g. `traffic/cookies-account-a.txt`, chmod 600, one
  jar per account), never in reports, scripts, memory, or chat. Test
  passwords live only in a restricted workspace credentials file
  (chmod 600), deleted at close-out.
  (b) Browser sessions where the flow is OTP/2FA-gated or browser-only:
  register/log in via the browser and run the authenticated probing in
  the browser; curl covers unauthenticated and API lanes. Treat any
  session material as secret; report only cookie names/attributes.
- Hunt with curl using the jars: concurrency 1, ~1 req/s/host, program
  user-agent rules, separate jars per identity (A / B / no-token) for
  the authorization matrix. Re-authenticate when a session expires;
  never share jars across targets.
- Authenticated lanes unlocked by bootstrap: auth/authz matrix (§7.1–7.3
  with A/B/no-token differentials), authenticated injection/logic/client
  families, and post-login verification of unauthenticated candidates
  (e.g. redirect sinks). Bootstrap does not shorten the hunt: run the
  FULL §7 matrix and 50-phase plan; no lane skipped without a recorded
  blocker; chain findings per playbook §10.

## Cleanup

Log out, delete test accounts where the target offers deletion, and
revoke/expire sessions at close-out; record cleanup per finding. Delete
cookie jars at the end of the engagement. Never leave test accounts
holding real funds, real PII, or production data.
