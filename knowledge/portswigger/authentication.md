# Authentication Vulnerabilities

Reference-only distillation of PortSwigger Web Security Academy material.
This never grants authorization for any target. All techniques below assume
testing against your own accounts on a target you are authorized to test.

## Sources

Official PortSwigger Web Security Academy pages, read 2026-11-14:

- Topic page (password-based login, read in full via page fetch):
  `https://portswigger.net/web-security/authentication/password-based`
- Multi-factor authentication topic page (page fetch failed with an upstream
  429; content grounded in official-page excerpts returned by search):
  `https://portswigger.net/web-security/authentication/multi-factor/`
- Other authentication mechanisms topic page (page fetch failed with an
  upstream 429; content grounded in official lab-page excerpts):
  `https://portswigger.net/web-security/authentication/other-mechanisms`
- Password reset poisoning (Host header topic, official-page excerpts):
  `https://portswigger.net/web-security/host-header/exploiting/password-reset-poisoning`
- Identifying/exploiting Host header vulnerabilities (official-page excerpts):
  `https://portswigger.net/web-security/host-header/exploiting`
- Learning path listing (official-page excerpts, used to verify lab names
  and levels):
  `https://portswigger.net/web-security/learning-paths/authentication-vulnerabilities`
- Individual lab pages (official-page excerpts; full URLs in Coverage).

## When and where to test

Test wherever an application decides *who you are*:

- **Login forms** (`POST /login`, JSON or form-encoded): username
  enumeration, password guessing, brute-force protection logic, account
  locking behaviour, HTTP Basic Auth endpoints.
- **Registration / forgot-password / change-email flows**: any feature that
  confirms or denies the existence of an account leaks enumeration signals.
- **Password reset**: token handling, hidden username fields, Host /
  `X-Forwarded-Host` influence over the reset URL, token predictability.
- **Password change**: hidden username parameters, current-password
  verification logic, lockout behaviour that differs between right and
  wrong current passwords.
- **Two-factor authentication (2FA)**: the step between password entry and
  code entry (is the user already "logged in"?), which user the code is
  verified against, code length / retry limits / session handling.
- **"Stay logged in" / "remember me"**: cookies whose value is derived from
  the username and a password hash; cookies that can be forged offline.
- **HTTP Basic Auth**: `Authorization: Basic base64(username:password)`;
  often has no brute-force protection at all, and the browser re-sends the
  credentials with every request (CSRF exposure).

Two-account differential testing is mandatory for this lane: you need at
least one account you fully control (to learn the *valid-user* behaviour)
before you can interpret signals for other usernames. Never run
credential-guessing attacks against accounts that are not yours.

## Detection probes

Ordered minimal to deep. Stop at the first probe that answers the question;
record baseline behaviour with your own account before testing anything else.

1. **Error-message differential.** Submit (a) a definitely-invalid username,
   (b) your own valid username with a wrong password. Diff status code,
   body, length, headers, and redirect behaviour byte-for-byte (a single
   trailing space or one changed word is a signal).
2. **Timing differential.** Repeat probe 1 with a very long password
   (~100 chars). A valid username often takes measurably longer because the
   server runs a password check it skips for unknown users. Repeat several
   times; timing signals must be consistent, not one-off.
3. **Lockout differential.** Submit 3–5 wrong passwords for your own
   account, then for an invalid username. If only the valid account
   produces a "too many attempts" / lock message, the lock itself is an
   enumeration channel. Note the threshold and the reset window.
4. **Brute-force protection mapping.** Find the failure threshold (how many
   bad logins before a block), what is blocked (IP? account? both?), and
   what resets the counter (a successful login? time? a different IP?).
   Test whether `X-Forwarded-For` changes the tracked identity.
5. **2FA state probe.** Log in with your own credentials, stop at the code
   prompt, and request an authenticated-only page directly (e.g.
   `/my-account`). If it loads, the second factor is not enforced on that
   route.
6. **2FA identity probe.** At the code step, look for a parameter or cookie
   that names the account being verified (`verify`, `account`, a username
   field). Change it to your second test account's name and see whether
   the code is now checked against the other account.
7. **Reset-token probe.** Request a reset for your own account. Inspect the
   token (length, charset, format). Submit the reset form with the token
   removed, empty, or replaced — does the server still accept the new
   password? Is the username a hidden, editable field in the same request?
8. **Reset-URL probe.** Replay the forgot-password request with a modified
   `Host` header and then with `X-Forwarded-Host` / `X-Host` /
   `X-Forwarded-Server` / `X-HTTP-Host-Override` / `Forwarded` headers
   pointing at a domain you control. Check whether the emailed reset link
   follows your header value (use your own account's mailbox only).
9. **Stay-logged-in probe.** Log in with "stay logged in" enabled. Decode
   the cookie (Base64, hex). Look for `username:hash` structure; hash your
   own password with MD5/SHA-1/SHA-256 and compare. If the cookie is
   `username + hash(password)`, it can be forged offline for any username
   whose password you can guess.
10. **Password-change oracle probe.** On your own account, submit the
    change-password form with (a) wrong current password + matching new
    passwords, (b) wrong current + mismatching new passwords, (c) right
    current + mismatching new passwords. If the error message differs
    between (b) and (c), the form is a password-correctness oracle that
    may not share the login form's lockout.
11. **Multi-credential probe.** If login accepts JSON, send a single
    request whose password value is an array of several candidate
    passwords. A 302 / success means the backend iterates the array,
    collapsing brute-force protection to one request per batch.

## Test cases

### 1. Username enumeration via different responses — Apprentice

- **Technique taught:** distinct error messages for unknown usernames vs
  wrong passwords.
- **Steps:** submit an invalid login; send `POST /login` to Intruder with
  the `username` parameter as a Sniper payload position and a fixed dummy
  password; run a candidate-username list; sort results by response
  length; the outlier response says the password is wrong rather than the
  username being invalid — that username exists. Then brute-force that
  username's password (success shows as a 302 instead of 200).
- **Key signals:** `Invalid username` vs `Incorrect password`; response
  length outlier; 302 on success.

### 2. Username enumeration via subtly different responses — Apprentice

- **Technique taught:** enumeration when the messages *look* identical but
  differ invisibly.
- **Steps:** as in case 1, but extract the error-message text from every
  response (grep-extract) and sort on the extracted value. One response
  differs by a single character — in the lab, a trailing space instead of
  a full stop after `Invalid username or password`. That username is
  valid; then brute-force its password as before.
- **Key signals:** grep-extracted error text differing by whitespace or
  punctuation; byte-level comparison (Comparer) of responses.

### 3. Username enumeration via response timing — Practitioner

- **Technique taught:** timing oracle amplified by password length, plus
  IP-block bypass via a spoofed forwarding header.
- **Steps:** observe that repeated bad logins block your IP; confirm the
  `X-Forwarded-For` header is honoured, which lets each request appear
  from a fresh IP. Observe that for a valid username the response time
  grows with password length, while invalid usernames answer in constant
  time. Run a Pitchfork attack pairing a rotating `X-Forwarded-For`
  number (1–100) with the username list and a fixed ~100-character
  password; the consistently slowest response identifies a valid
  username. Repeat the request a few times to confirm consistency, then
  brute-force the password with the same header rotation.
- **Key payloads:** `X-Forwarded-For: 127.0.0.1` variants / rotating last
  octet; 100-character password to amplify the timing gap.

### 4. Username enumeration via account lock — Practitioner

- **Technique taught:** the account-lock message itself reveals which
  usernames exist.
- **Steps:** run a Cluster bomb attack: first payload position is the
  username list, second is a null-payload set that repeats each username
  5 times. The valid username's responses are longer and carry the
  "too many incorrect login attempts" message; invalid usernames never
  lock. Then Sniper-attack the password for that username with a grep
  extraction on the error message; the response with *no* error message
  is the correct password. Wait for the lock to reset (~1 minute) before
  logging in.
- **Key signals:** `You have made too many incorrect login attempts.`;
  length outlier after N repeated failures; absent error message on the
  correct password.

### 5. Broken brute-force protection, IP block — Practitioner

- **Technique taught:** a failed-attempt counter that a successful login
  resets, letting you interleave guesses with your own valid logins.
- **Steps:** observe that 3 consecutive failures block your IP, but a
  successful login to your own account resets the counter. Run a
  Pitchfork attack with payload positions on `username` and `password`,
  single concurrent request: position 1 alternates your username and the
  victim username; position 2 alternates your password and each candidate
  password, aligned so every victim guess is preceded by a successful
  login. Filter out 200s; the single 302 for the victim username reveals
  the password.
- **Key shape:** strictly ordered, concurrency-1 request stream;
  valid-login "resets" interleaved with guesses.

### 6. Broken brute-force protection, multiple credentials per request — Expert

- **Technique taught:** JSON login endpoints that accept an array of
  passwords in one request, defeating per-request rate limiting.
- **Steps:** observe `POST /login` takes JSON. Replace the single string
  password value with an array containing all candidate passwords in one
  request. A 302 response means one array entry matched; the session
  returned is the victim's.
- **Key payload shape:**
  `{"username": "carlos", "password": ["pass1", "pass2", "..."]}`
  (single request, whole candidate list as an array).

### 7. 2FA simple bypass — Apprentice

- **Technique taught:** the application marks the user logged in after step
  one and never re-checks that step two completed.
- **Steps:** log in to your own account, complete 2FA, note the account
  page URL. Log out, log in with the victim's credentials (in the lab
  these are supplied), and when the code prompt appears, navigate
  directly to `/my-account`. The page loads without any code.
- **Key signal:** authenticated-only pages reachable in the
  between-steps state.

### 8. 2FA broken logic — Practitioner

- **Technique taught:** the account being verified is chosen by a
  client-controlled parameter, so you can verify *your own* login against
  *another* user's code — or brute-force the other user's code without
  knowing their password at all.
- **Steps:** log in to your own account and study the `POST /login2`
  verification request: a `verify` parameter names the account. Request a
  code for the victim by sending `GET /login2` with `verify=carlos`.
  Submit your own login with an invalid code, send `POST /login2` to
  Intruder, set `verify=carlos`, brute-force the `mfa-code` parameter,
  and load the 302 response — you land in the victim's account.
- **Key payloads:** `verify=carlos` in both the code-generation and
  code-submission requests; `mfa-code` brute-force range.
- **Variant (from the topic page):** the same flaw via an `account` cookie
  submitted with the verification code — change the cookie to an
  arbitrary username.

### 9. 2FA bypass using a brute-force attack — Expert

- **Technique taught:** short numeric codes (4 digits) with session
  handling that logs you out after a couple of wrong guesses — defeated
  with macros / session handling that re-logs-in automatically.
- **Steps:** observe that two wrong codes log you out, so each attempt
  needs a fresh login. Configure a macro / session-handling rule (or
  Turbo Intruder) that logs in before every attempt, then brute-force
  `mfa-code` over 0000–9999 (4-digit, zero-padded). A 302 marks the
  correct code. Note the code may rotate mid-attack, so the attack may
  need repeating.
- **Key payloads:** `mfa-code` numbers payload 0–9999, min/max integer
  digits 4; macro that replays the login flow per attempt.

### 10. Brute-forcing a stay-logged-in cookie — Practitioner

- **Technique taught:** a remember-me cookie built as
  `base64(username + ':' + md5(password))` can be forged for any user by
  hashing candidate passwords offline-style through the cookie itself.
- **Steps:** log in with "stay logged in", decode the cookie, and confirm
  the second half is the MD5 of your own password. Build an Intruder
  attack on the authenticated request with the cookie as payload
  position; payload processing, in order: MD5-hash the candidate,
  prefix `victim-username:`, Base64-encode. Use a grep match on a
  logged-in-only marker (e.g. `Update email`) to spot the one request
  that authenticates as the victim. Validate the processing chain
  against your own account first.
- **Key shape:** `stay-logged-in: base64(username + ':' + md5(password))`.

### 11. Offline password cracking — Practitioner

- **Technique taught:** the same predictable cookie, stolen via XSS, gives
  an offline-crackable password hash — no further interaction with the
  login form is needed.
- **Steps:** confirm the cookie structure on your own account
  (`username:md5(password)`, Base64). Find the stored-XSS vector (blog
  comments) and exfiltrate the victim's cookie to your own server.
  Decode it, extract the MD5 hash, and crack it offline (e.g. hashcat,
  or a hash lookup). Log in with the recovered password.
- **Safe-testing note from the lab itself:** do not submit hashes of real
  users' passwords to public search engines; crack locally.

### 12. Password reset broken logic — Apprentice

- **Technique taught:** the reset token is never validated on submission,
  and the target account is a hidden, editable username field.
- **Steps:** request a reset for your own account, follow the emailed
  link, and study the submission request
  (`POST /forgot-password?temp-forgot-password-token=...`) — it carries
  the username as hidden input. Delete the token value from both the URL
  and the body: the reset still works, proving the token is unchecked.
  Repeat with the token blanked and `username` changed to the victim's,
  set any new password, and log in as the victim.
- **Key payloads:** empty `temp-forgot-password-token` in URL and body;
  `username=victim` in the same request.

### 13. Password reset poisoning via middleware — Practitioner

- **Technique taught:** the backend validates the `Host` header, but
  middleware/framework code builds absolute reset URLs from
  `X-Forwarded-Host`, which the attacker controls — poisoning the link
  emailed to the victim so their token leaks to you.
- **Steps:** request a reset for your own account and confirm the emailed
  link is built from a header value. Tampering with `Host` directly is
  rejected (403 in the lab). Add `X-Forwarded-Host` pointing at a domain
  you control and confirm the emailed link follows it. Repeat for the
  victim's username with your domain in `X-Forwarded-Host`; when the
  victim clicks the poisoned link, their reset token arrives in your
  server log. Replay the genuine reset URL with the stolen token and set
  a new password.
- **Key payloads:** `X-Forwarded-Host: <your-domain>` on
  `POST /forgot-password` with `username=victim`; related override
  headers to try: `X-Host`, `X-Forwarded-Server`,
  `X-HTTP-Host-Override`, `Forwarded`.
- **Gap note:** the lab's own solution page was not retrievable during
  this distillation (see Coverage); the mechanism above is grounded in
  the official Host-header and password-reset-poisoning topic pages and
  the lab's confirmed existence/level in the official learning path.

### 14. Password brute-force via password change — Practitioner

- **Technique taught:** the password-change form is a password oracle with
  different lockout behaviour from login: mismatched new passwords avoid
  the lock, and the error message reveals whether the current password
  was right.
- **Steps:** on your own account, map the form's behaviour: wrong current
  password + matching new passwords locks the account; wrong current +
  mismatching new passwords returns `Current password is incorrect`;
  right current + mismatching new passwords returns
  `New passwords do not match`. Send the change-password request to
  Intruder with `username=victim`, a payload position on
  `current-password`, and two different new-password values; grep-match
  `New passwords do not match` — the flagged response holds the victim's
  current password.
- **Key shape:**
  `username=carlos&current-password=<guess>&new-password-1=123&new-password-2=abc`

## Bypass library

### Enumeration channels

- **Response content:** distinct messages (`Invalid username` vs
  `Incorrect password`); invisible differences (trailing space vs full
  stop) — diff bytes, don't eyeball.
- **Response timing:** valid usernames trigger a password hash comparison;
  amplify with long passwords (~100 chars); confirm consistency over
  repeated requests.
- **Account lock:** repeated failures produce a lock message only for
  real accounts; the lock message *is* the oracle. Note threshold and
  reset window.
- **Registration / reset / change-email flows:** "account already exists"
  / "email sent" vs silent behaviour on other flows — check every
  user-facing flow, not just login.

### Brute-force protection bypasses

- **Counter reset via valid login:** if a successful login resets the
  failure counter, interleave your own valid logins with guesses
  (Pitchfork, concurrency 1, strict ordering).
- **IP rotation via forwarding headers:** `X-Forwarded-For` with a
  rotating last octet when the app trusts the header for rate limiting.
  Verify the header is honoured before relying on it.
- **Multi-credential batching:** JSON login endpoints may iterate an
  array of passwords in one request — one request tests the whole list.
- **Stay-logged-in cookie cracking:** forge `base64(user:md5(pass))`
  cookies per candidate password; the cookie check often has no
  rate limiting at all.
- **Password-change oracle:** the change-password form may lack login's
  lockout and leak correctness via error messages.
- **Credential stuffing shape:** account locking that counts failures
  per account does not stop one-guess-per-username spraying — but this
  is only ever testable against accounts you own.

### 2FA logic flaws

- **Skipped second step:** request authenticated pages directly after
  step one; the session may already be fully privileged.
- **Wrong-user verification:** `verify` parameter / `account` cookie
  decides whose code is checked; point it at another account and
  brute-force that account's code without its password.
- **Code brute-force with session handling:** short numeric codes +
  logout-after-N-failures is beaten by macros that re-login per attempt;
  codes may rotate, so repeat the attack.

### Reset-token handling

- **Unchecked token:** blank/remove the token; if the reset still works,
  the token is decorative and the hidden username field decides the
  victim.
- **Poisoned reset URL:** `Host` and override headers (`X-Forwarded-Host`
  et al.) may control the domain in the emailed link; the victim's click
  leaks their token to your server.
- **Predictable tokens:** consistent-length tokens that change per request
  may be hashes of timestamp/counter inputs (covered in depth in the
  race-conditions topic, out of scope here).

## Payloads

- Enumeration wordlists: the Academy's candidate username/password lists
  (e.g. `carlos, root, admin, test, guest, administrator, ...`).
- `X-Forwarded-For: 127.0.0.<n>` (rotating, 1–100) for IP-block bypass.
- Long-password timing amplifier: ~100-character password string.
- Null-payload repetition: repeat each username 5× to trigger locks.
- `verify=<victim>` / `account` cookie swap at the 2FA step.
- `mfa-code`: 0000–9999, zero-padded, 4 digits.
- `base64(username + ':' + md5(password))` stay-logged-in cookie.
- `temp-forgot-password-token=` (blanked, URL + body) with
  `username=<victim>`.
- `X-Forwarded-Host: <attacker-domain>` (plus `X-Host`,
  `X-Forwarded-Server`, `X-HTTP-Host-Override`, `Forwarded`) on
  `POST /forgot-password`.
- `{"username": "...", "password": ["...", "..."]}` array batching.
- `username=<victim>&current-password=<guess>&new-password-1=123&new-password-2=abc`.

## Impact notes

A confirmed finding in this lane typically proves one of:

- **Account takeover** — password reset logic flaws, 2FA bypasses, reset
  poisoning, and stay-logged-in forgery all end in full control of
  another user's account.
- **Credential recovery** — offline cracking of a leaked hash, or
  password disclosure through the change-password oracle.
- **Username enumeration** — on its own a lower-severity information
  disclosure, but it removes the first barrier for every guessing
  attack and is usually the precondition for the findings above.

## Safe-testing notes

- Only ever guess, brute-force, or reset passwords for accounts you own
  or that the program explicitly provides for testing. Never run
  credential guessing against real users' accounts.
- Never trigger account locks on real users; lockout testing belongs on
  your own accounts, and you must note the lock threshold before
  approaching it.
- Never submit real users' password hashes to public lookup services.
- Respect rate limits: keep request volumes low, use concurrency 1 for
  interleaved attacks, and stop when a block appears rather than
  rotating identities to evade it on a live program without explicit
  permission for that technique.
- Stop at PII: if a probe returns another user's data, stop, record the
  minimum needed to prove the flaw, and do not read further.
- Reset-poisoning tests must only ever target your own mailbox; never
  send poisoned reset emails to a real user.

## Coverage

- **Labs enumerated: 14** (all labs named in the task brief for this
  category, each verified against official pages).
- **Count discrepancy:** the task brief's header said "15 labs" but listed
  14 names. The official learning path and lab pages confirm 14 labs in
  this topic; no 15th authentication lab was found on official pages.
  The brief's header count is treated as an error, not a missing lab.
- **Levels:** verified in retrieved official excerpts for: response
  timing (Practitioner), account lock (Practitioner), IP block
  (Practitioner), 2FA broken logic (Practitioner), 2FA simple bypass
  (Apprentice), password reset broken logic (Apprentice), offline
  password cracking (Practitioner), reset poisoning via middleware
  (Practitioner), password brute-force via password change
  (Practitioner). Levels for different responses, subtly different
  responses, stay-logged-in cookie, multiple credentials per request,
  and 2FA brute-force are taken from the task brief / Academy
  structure and were not captured in the retrieved excerpts.
- **Pages fetched in full:** password-based login topic page.
- **Pages grounded via official-page search excerpts:** multi-factor
  topic page, other-mechanisms lab pages, Host-header topic pages,
  learning path, all 14 lab pages except as noted below.
- **Gaps (load failures, content not invented):**
  - `browser.open` of the other-mechanisms topic page, the multi-factor
    topic page, and several other pages failed with upstream 429
    rate-limit errors during this session; those exact requests were
    not repeated. Equivalent grounding was obtained from official-page
    search excerpts.
  - The "Password reset poisoning via middleware" lab solution page
    itself was not retrievable; its test case is grounded in the
    official Host-header/password-reset-poisoning topic pages plus the
    learning-path entry. Third-party write-ups corroborate the
    `X-Forwarded-Host` mechanism but were not used as primary grounding.
  - The official "View all authentication labs" list page was not
    fetched; lab inventory was verified via the learning path and
    individual lab pages instead.
- **Lab page URLs (verbatim, from search results):**
  - `https://portswigger.net/web-security/authentication/password-based/lab-username-enumeration-via-different-responses`
  - `https://portswigger.net/web-security/authentication/password-based/lab-username-enumeration-via-subtly-different-responses`
  - `https://portswigger.net/web-security/authentication/password-based/lab-username-enumeration-via-response-timing`
  - `https://portswigger.net/web-security/authentication/password-based/lab-username-enumeration-via-account-lock`
  - `https://portswigger.net/web-security/authentication/password-based/lab-broken-bruteforce-protection-ip-block`
  - `https://portswigger.net/web-security/authentication/password-based/lab-broken-brute-force-protection-multiple-credentials-per-request`
  - `http://portswigger.net/web-security/authentication/multi-factor/lab-2fa-simple-bypass/`
  - `https://PortSwigger.net/web-security/authentication/multi-factor/lab-2fa-broken-logic`
  - `https://portswigger.net/web-security/authentication/multi-factor/lab-2fa-bypass-using-a-brute-force-attack`
  - `https://portswigger.net/web-security/authentication/other-mechanisms/lab-brute-forcing-a-stay-logged-in-cookie`
  - `https://portswigger.net/web-security/authentication/other-mechanisms/lab-offline-password-cracking`
  - `https://portswigger.net/web-security/authentication/other-mechanisms/lab-password-reset-broken-logic`
  - `https://portswigger.net/web-security/authentication/other-mechanisms/lab-password-brute-force-via-password-change`
  - Password reset poisoning via middleware: lab page URL not captured
    in retrieved results; listed in the official learning path under
    "Vulnerabilities in other authentication mechanisms".
