# Race Conditions

## Sources

- Official topic page: https://portswigger.net/web-security/race-conditions (read 2026-11-14; full text fetched, both halves).
- Official lab solution page: https://portswigger.net/web-security/race-conditions/lab-race-conditions-bypassing-rate-limits (read 2026-11-14; predict/benchmark/probe/prove methodology, Repeater groups, Turbo Intruder single-packet template).
- Whitepaper (referenced by the topic page, not fully fetched): "Smashing the state machine: The true potential of web race conditions" — https://portswigger.net/research/smashing-the-state-machine (PortSwigger Research, Black Hat USA 2023).

## When and where to test

Race conditions occur when a site processes requests concurrently without adequate safeguards, so multiple threads interact with the same data at the same time and "collide". The exploitable period is the **race window** — often a fraction of a second between two database interactions, sometimes ~1 ms. Race conditions are closely related to business logic flaws; impact depends entirely on the functionality involved.

Test wherever a limit, count, or state transition is checked and then applied in separate steps (TOCTOU — time-of-check to time-of-use):

- **Single-use / limited-use resources:** promo/discount codes, gift cards, store credit, coupons, invite codes, free-trial grants, single-use tokens.
- **Money movement:** withdrawals, transfers, refunds, balance debits — anywhere a balance is read, checked, then written back.
- **Rate limits and attempt counters:** login brute-force limits, OTP/MFA attempt limits, CAPTCHA solutions (single solution reused), password-reset request throttling.
- **Counts and votes:** product ratings, likes, poll votes, view counters, seat/inventory allocation (sell the last unit many times).
- **Multi-step workflows with hidden sub-states:** any single request that triggers a multi-step server-side sequence — login + MFA enforcement, payment validation + order confirmation, password reset, email confirmation, user registration (object created, then credentials/key set in a second step).
- **Email-based operations:** email address confirmations and any email-sending flow — emails are often sent in a background thread after the HTTP response, making collisions more likely.
- **Token generation:** password reset / confirmation tokens derived from timestamps instead of cryptographic randomness.

Do NOT test race conditions against shared production resources at DoS scale; see Safe-testing notes.

## Detection probes

Methodology (official: predict → probe → prove):

1. **Predict potential collisions.** Map the site normally first; testing every endpoint is impractical. For each endpoint ask:
   - Is it security-critical? Endpoints that don't touch critical functionality aren't worth testing.
   - Is there collision potential? A collision needs two or more requests triggering operations on the **same record**. Parallel password resets for two *different* users hit different records (no collision); an implementation that lets you edit the same record with requests for two different users does collide.
2. **Benchmark normal behavior.** In Burp Repeater, group the requests and use **Send group in sequence (separate connections)**. Record baseline responses, timings, and second-order effects (emails, visible state changes).
3. **Probe in parallel.** Send the same group at once with **Send group in parallel** (single-packet attack on HTTP/2; last-byte synchronization on HTTP/1) or Turbo Intruder. Look for **any deviation** from the benchmark: a changed response, different email contents, or a visible change in application behavior afterward. Anything at all can be a clue.
4. **Prove the concept.** Understand what happened, remove superfluous requests, and confirm the effect still replicates. Treat each race condition as a structural weakness, not an isolated bug — the path to maximum impact may not be immediately obvious.
5. **Check for session locking.** If all requests appear to be processed sequentially (e.g. PHP's native session handler processes one request per session at a time), locking may be masking an exploitable flaw. Re-test sending each request with a **different session token**.
6. **Warm connections before judging alignment.** For multi-endpoint tests, add a `GET` for the homepage at the start of the tab group and use **Send group in sequence (single connection)**. If only the first request is slow and the rest cluster tightly, ignore the apparent delay. Persistent inconsistent timings on a single endpoint indicate back-end delay interfering — use Turbo Intruder connection-warming requests first.
7. **Retry.** Single-endpoint collisions depend on operations landing in just the right order; multiple attempts (or luck) may be needed. A single failed group is not a negative.

## Test cases

### 1. Limit overrun (Apprentice)

- **Technique taught:** Classic TOCTOU limit overrun — send many parallel requests to a single-use endpoint so all of them pass the "not yet used" check before any of them records the use.
- **Steps:**
  1. Find a single-use or limited endpoint (promo code, gift card, discount) and confirm sequential reuse is rejected.
  2. Group 20–30 identical requests in Burp Repeater and send in parallel (single-packet on HTTP/2, last-byte sync on HTTP/1).
  3. Inspect responses and resulting state: discount applied multiple times, gift card redeemed repeatedly, balance overdrawn.
- **Key request shape:** N identical `POST /apply-coupon` (or equivalent) requests with the same code, sent in one parallel group.
- **Signal:** More successful applications than the limit allows; state shows repeated redemptions.

### 2. Bypassing rate limits via race condition (Practitioner)

- **Technique taught:** Overrun an anti-brute-force / attempt limit so a rate-limited endpoint (login, OTP) accepts far more attempts than intended.
- **Steps:**
  1. Predict: identify the rate-limited endpoint (e.g. login with a per-username attempt limit) and confirm sequential attempts past the limit are blocked.
  2. Benchmark the endpoint's normal responses in sequence.
  3. Probe: send a parallel group of attempts (e.g. 20 login attempts) via Repeater groups or Turbo Intruder's `race-single-packet-attack.py` template.
  4. Prove: confirm attempts beyond the limit were actually processed (valid credentials accepted after the limit should have locked the account, or OTP guesses processed past the cap).
- **Key request shape:** A gate of identical credential-guess requests released simultaneously; see the Turbo Intruder template pattern in Payloads.
- **Signal:** Successful authentication / accepted guesses after the nominal limit is exhausted.

### 3. Multi-endpoint race condition (Practitioner)

- **Technique taught:** Collide requests to *different* endpoints so one request's action lands inside another request's sub-state — e.g. add items to a basket during the window between payment validation and order confirmation in a single checkout request.
- **Steps:**
  1. Map the multi-step flow and identify the hidden sequence inside one request (payment validated → order confirmed).
  2. Predict which second endpoint interacts with the same record (basket/cart modification).
  3. Benchmark both endpoints' timings in sequence; warm the connection (homepage GET first, single connection).
  4. Send the checkout request and the basket-modification request(s) in parallel. If windows don't align, try connection warming, Turbo Intruder client-side delays (splits packets — unreliable on high-jitter targets), or abusing rate/resource limits with dummy requests to induce a server-side delay that keeps the single-packet attack viable.
  5. Check the resulting order: extra items included at the pre-modification price.
- **Key request shape:** One `POST /checkout/confirm` grouped with one or more `POST /cart/add` requests, released together.
- **Signal:** Order confirmed containing items added after payment validation.

### 4. Single-endpoint race condition (Practitioner)

- **Technique taught:** Send parallel requests with *different values* to one endpoint so interleaved operations corrupt shared state — the canonical example is a password reset storing user ID and reset token in the session.
- **Steps:**
  1. Find an endpoint that writes multiple related values to shared state (session, record) in separate steps — password reset, email confirmation, account settings.
  2. Send two parallel requests from the same session with different usernames (e.g. reset for `victim` and reset for `attacker`).
  3. Observe the final state: `session['reset-user'] = victim` while `session['reset-token']` is the token sent to the attacker — the attacker then resets the victim's password with a token they received.
  4. Repeat multiple times; operation ordering must land exactly right.
- **Key request shape:** Two `POST /reset-password` requests, same session cookie, different `username` values, in one parallel group.
- **Signal:** Mismatched paired state (victim identity + attacker-held token); reset succeeds for the wrong account.

### 5. Exploiting time-sensitive vulnerabilities (Practitioner)

- **Technique taught:** Use precise request timing to expose non-race flaws — specifically security tokens generated from high-resolution timestamps instead of secure randomness.
- **Steps:**
  1. Identify a token (password reset, confirmation) suspected of timestamp derivation — e.g. tokens that look sequential, or reset flows where two users' tokens could coincide.
  2. Trigger two password resets for two different users timed to generate the same timestamp (parallel group release).
  3. Compare the tokens delivered: identical tokens for different users confirm timestamp-only generation.
  4. Use the victim's token (obtained via your own reset at the same instant) to reset the victim's account.
- **Key request shape:** Two `POST /forgot-password` requests (different usernames) released simultaneously.
- **Signal:** Identical reset tokens issued to different users at the same timestamp.

### 6. Partial construction race condition (Expert)

- **Technique taught:** Exploit multi-step object creation — an object exists in a temporary middle state before fully initialized (e.g. user created in the DB, API key set by a second statement), and an injected value matching the uninitialized value (empty string, `null`) passes a security comparison during the window.
- **Steps:**
  1. Find a registration/creation flow that builds an object in multiple steps (user row created, then API key/password set separately).
  2. Race a creation request against an authenticated request that supplies a value matching the uninitialized field: empty string, JSON `null`, or an empty array via non-standard parameter syntax.
  3. For API-key comparison: `GET /api/user/info?user=victim&api-key[]=` (PHP: `param[]` → empty array) during the window, while the victim's key is still uninitialized, may authenticate as the victim.
  4. For passwords the same idea requires a value whose hash digest matches the uninitialized value — harder; API-key/empty-value comparisons are the practical target.
- **Key request shapes:** `api-key[]=` (empty array), `api-key` with JSON `null`, `param[key]` (Rails → `{"key"=>nil}`) — see Payloads.
- **Signal:** Authenticated API access as a just-created (or victim) user with an empty/null credential during the creation window.

## Bypass library

Grouped by the obstacle being bypassed:

- **Network jitter (timing obstacle):** Single-packet attack (HTTP/2) — complete 20–30 requests with one TCP packet, neutralizing jitter entirely. Last-byte synchronization (HTTP/1) — send all but the final byte of each request, then release final bytes together. Burp Repeater "Send group in parallel" picks the technique automatically by HTTP version.
- **Server-side jitter / internal latency:** Send a large group (20–30 requests) even when two would suffice — volume mitigates internal latency, especially during discovery.
- **Session locking masking the flaw:** Send each parallel request with a different session token (PHP native session handler serializes per session).
- **Multi-endpoint window misalignment:**
  - Connection warming: inconsequential requests first (homepage GET, single-connection sequence) to smooth back-end connection delays.
  - Turbo Intruder connection-warming requests before the attack group.
  - Client-side delay in Turbo Intruder (splits packets — loses single-packet, unreliable on high-jitter targets).
  - Abusing rate/resource limits: flood dummy requests to trigger server-side throttling delay, keeping the single-packet attack viable while execution is delayed.
- **Rate limits / attempt caps:** Parallel-group overrun (lab 2) — all attempts processed before the counter update lands.
- **Uninitialized-value comparisons (partial construction):** Empty string, JSON `null`, empty array (`param[]`), Rails nil-hash (`param[key]`) supplied as the credential during the creation window.
- **Timestamp-derived tokens:** Simultaneous issuance to collide timestamps (lab 5).

## Payloads

- **Parallel group (Repeater):** 20–30 identical requests in a tab group → "Send group in parallel" (HTTP/2 single-packet) / last-byte sync (HTTP/1).
- **Turbo Intruder single-packet template (general pattern):**
  ```python
  def queueRequests(target, wordlists):
      engine = RequestEngine(endpoint=target.endpoint,
                             concurrentConnections=1,
                             engine=Engine.BURP2)
      for i in range(20):
          engine.queue(target.req, gate='1')
      engine.openGate('1')
  ```
  Requires HTTP/2 (`Engine.BURP2`, single connection, gated release). Full template: `race-single-packet-attack.py` in Turbo Intruder's default examples.
- **Benchmark group (Repeater):** same group → "Send group in sequence (separate connections)" for baseline; "Send group in sequence (single connection)" with a leading homepage GET for connection warming.
- **Single-endpoint collision pair:** two `POST /reset-password` with the same session, `username=victim` and `username=attacker`.
- **Multi-endpoint pair:** `POST /checkout/confirm` + `POST /cart/add` (extra item) in one group.
- **Partial-construction credential shapes:** `GET /api/user/info?user=victim&api-key[]=` ; JSON body with `"api-key": null`; Rails `param[key]` (no value) → `{"key"=>nil}`; PHP `param[]=foo`, `param[]=foo&param[]=bar`, `param[]` → array forms.
- **Time-sensitive pair:** two `POST /forgot-password` (different users) released simultaneously.

## Impact notes

- A confirmed limit overrun proves a check-then-act sequence is non-atomic: single-use value (discount, gift card, credit) redeemable repeatedly, balances overdrawable, votes/ratings multipliable.
- A rate-limit race proves brute-force / OTP-guessing protections can be bypassed, converting a capped attack into an effectively uncapped one.
- A multi-endpoint collision proves hidden sub-states in a workflow are reachable: payment/order integrity, MFA enforcement, or workflow validation can be defeated from inside a single request's processing.
- A single-endpoint collision proves shared-state corruption: paired values (identity + token) can be mixed across users, enabling account takeover via password reset or email confirmation.
- A partial-construction collision proves objects are usable before fully initialized: authentication as another user with an empty/null credential during creation.
- A time-sensitive collision proves tokens are timestamp-derived and predictable: reset tokens for other users obtainable by simultaneous issuance.
- Defense framing (for remediation notes): eliminate sub-states on sensitive endpoints — atomic state changes via datastore transactions, uniqueness constraints as defense-in-depth, don't use one storage layer (sessions) to secure another (database), keep session updates batched/internally consistent.

## Safe-testing notes

- Own test accounts and flows only. Never race another user's account, reset flow, or balance.
- No real-money manipulation: use test promo codes, test gift cards, sandbox checkouts, and minimal amounts; never overdraw a real balance or redeem real value repeatedly.
- Race tests bounded: use the smallest group that proves the point (start small, scale to 20–30 only for discovery); never DoS-scale concurrency, never flood a production endpoint with dummy requests to trigger rate limits outside an authorized test window.
- No destructive actions: do not corrupt shared records, orders, or other users' state; clean up test artifacts (test orders, test users) afterward.
- No real PII exfiltration: time-sensitive/partial-construction proofs use your own test accounts; never harvest another user's token or data.
- Session-locking and timing probes are read-only observation — safe — but confirm authorization covers concurrency testing before running parallel groups against a live target.

## Coverage

- Labs enumerated: 6 (1 Apprentice, 4 Practitioner, 1 Expert) — limit overrun; bypassing rate limits via race; multi-endpoint race; single-endpoint race; exploiting time-sensitive vulnerabilities; partial construction.
- Pages fetched: official race-conditions topic page (full, both halves, 2026-11-14) and the official rate-limits lab solution page (full, 2026-11-14). The remaining five lab solution pages were not individually fetched; their test cases are distilled from the topic page's own worked examples for each class (discount-code overrun, basket-adjustment multi-endpoint, password-reset single-endpoint, timestamp-token time-sensitive, API-key partial construction), which the topic page presents as the lab scenarios.
- Gaps: the "Smashing the state machine" whitepaper was not fully fetched (referenced only); Turbo Intruder template quoted from the topic page's code block, not from the extension's examples directory. No content invented: every technique above appears on a fetched official page.
