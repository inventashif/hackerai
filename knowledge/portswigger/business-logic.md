# Business Logic Vulnerabilities

Reference only. This file distills PortSwigger Web Security Academy learning
material into reusable test cases and bypass patterns. It never grants
authorization for any target. Test only systems you own or are explicitly
authorized to test, with your own accounts and test data. Never manipulate
real money, real balances, real orders, or real users.

## Sources — official topic page URL(s) + date read (2026-11-14)

- https://portswigger.net/web-security/logic-flaws/examples/ — "Examples of
  business logic vulnerabilities" (all six flaw classes: excessive trust in
  client-side controls; failing to handle unconventional input; flawed
  assumptions about user behavior — trusted users, mandatory input, intended
  sequence; domain-specific flaws; encryption oracle; email parser
  discrepancies). Fetched in full 2026-11-14.
- Lab inventory (12 labs, names + levels) per the distillation brief,
  corroborated by multiple secondary lab listings surfaced via web search on
  2026-11-14 (secondary listings agree on the core 11–12 names; see Coverage
  for the count discrepancy). Individual lab pages were not fetched; lab
  steps below are test procedures derived from the official theory page plus
  corroborated lab descriptions, not verbatim lab solutions.

## When and where to test — features/flows/contexts, when each test applies

Business logic flaws are context-specific: the same input is harmless in one
feature and devastating in another. Test wherever the application enforces a
business rule — especially rules about money, quantity, eligibility, order,
identity, and privilege.

- Commerce: cart, pricing, discounts/coupons, gift cards/store credit,
  checkout, refunds, tax/shipping calculation, inventory/stock limits,
  loyalty points. Test every value the client sends (price, quantity,
  discount, currency, totals) and every rule the UI claims to enforce.
- Money movement: transfers, withdrawals, top-ups, splitting bills, currency
  conversion. Test negative, zero, fractional, huge, and repeated amounts.
- Workflows: checkout funnels, onboarding, KYC/verification, password reset,
  2FA enrolment/verification, multi-step forms, approval chains. Test
  skipping, repeating, and reordering steps.
- Identity and access: registration, email change, role assignment, invite
  flows, organization/domain membership, admin functions exposed through
  shared ("dual-use") endpoints. Test parameter removal, alternate code
  paths, and parser discrepancies.
- State machines: login + verification, order states (pending/paid/shipped),
  subscription states, session/verification-code lifecycles. Test completing
  actions while the application is in an unexpected state.
- Encrypted/encoded values: any feature that encrypts user input and returns
  the ciphertext (cookies, tokens, "remember me", export/download tokens).
  Test whether that feature is an encryption oracle for other features.
- Email handling: registration, invites, domain-based organization
  assignment, password reset. Test parser discrepancies whenever two
  components parse the same address differently.

## Detection probes — ordered minimal-to-deep probes with expected signals

1. Map the rule. For each feature, write down in plain language what the
   business rule is supposed to be (e.g. "total must be > 0", "discount only
   above $1000", "step 2 requires step 1"). You cannot spot a logic flaw
   without stating the intended rule first.
2. Inventory client-supplied values. In the proxy, list every parameter the
   client sends that influences price, quantity, balance, role, state, or
   eligibility. Signal: any sensitive value (price, discount, role, user id,
   step identifier) arriving from the client is a candidate.
3. Tamper one value at a time. Change prices to tiny/zero values, quantities
   to negative/zero/huge values, amounts to fractions. Observe whether the
   server re-validates or trusts the client. Signal: server accepts the
   tampered value and acts on it.
4. Remove parameters one at a time. Delete each parameter (name and value)
   in turn; also try empty values. Signal: different code path executes, a
   check is skipped, or a default grants more than intended. Always test
   name-removal and value-removal separately — servers usually handle them
   differently.
5. Probe limits and edges. Submit exceptionally high/low numbers, abnormally
   long strings, unexpected types (string where a number is expected, array
   where a scalar is expected, JSON null/boolean). Ask: what limits exist,
   what happens at the limit, and is input transformed/normalized?
6. Reorder, repeat, skip. Use forced browsing to call workflow steps out of
   order, repeat a step, return to an earlier step after completing a later
   one, and call the final step directly. Signal: action completes without
   prerequisites, or state becomes inconsistent (e.g. verified without
   verification).
7. Combine features. Look for two functions whose interaction breaks a rule:
   discount applied then cart edited; gift card purchased then refunded;
   coupon applied multiple times; credit granted then spent then refunded.
   Trace balances/totals across the full cycle and repeat it.
8. Compare enforcement across paths. Perform the same action via every
   available path (UI, API, mobile endpoint, alternate method, alternate
   parameter set) and via different roles. Signal: a rule enforced on one
   path but not another.
9. Check encrypted-value reuse. If any feature returns ciphertext for input
   you control, test whether that ciphertext is accepted by other features
   expecting encrypted data (oracle), and whether any feature decrypts
   values for you (revealing expected structure).
10. Check parser discrepancies. Where emails, URLs, or identifiers are
    parsed in more than one place, feed inputs that parsers treat
    differently (extra `@`, display names, comments, quoted strings,
    unicode, truncation at length limits, case differences) and compare how
    each component interprets the same input.

## Test cases — one numbered entry per lab

### 1. Excessive trust in client-side controls — Apprentice

- Technique taught: price (or another sensitive value) is sent by the client
  and trusted server-side.
- Steps: (1) Add an item to the cart; capture the `POST /cart` request and
  note the price parameter in the body. (2) Replay with the price reduced to
  a tiny value (e.g. 1 cent equivalent; 0 may be rejected by a >0 check, so
  test small-but-positive values). (3) Complete checkout with your own test
  account and confirm the order total reflects the tampered price.
- Key request shape: same cart/checkout request with the price parameter
  lowered. Generalize: any client-supplied price, discount, fee, or total.

### 2. High-level logic vulnerability — Apprentice

- Technique taught: the server checks only that the order total exceeds 0,
  while quantities can be negative.
- Steps: (1) Add one expensive item at quantity 1. (2) Add a cheap item with
  a negative quantity large enough to bring the total just above 0. (3)
  Checkout: the total check passes, but the net payment is tiny. Compute the
  quantities from the displayed prices so the total stays positive.
- Key payload shape: `quantity=-N` on a second line item, tuned so
  `total > 0` but far below the expensive item's price.

### 3. Inconsistent security controls — Apprentice

- Technique taught: a security/business control is enforced on one path but
  not on an equivalent path.
- Steps: (1) Identify an action that is restricted in one place (e.g. an
  admin-only function, or a purchase restriction). (2) Find every other way
  to reach the same underlying function: different URL, different method,
  different parameter set, API vs UI. (3) Replay the action through the
  alternate path with a non-privileged test account and confirm the control
  is missing there.
- Key approach: path-by-path comparison of the same action; do not assume
  the UI path is the only path.

### 4. Flawed enforcement of business rules — Apprentice

- Technique taught: a rule is checked at one moment (e.g. discount
  eligibility) but not re-checked after the state changes.
- Steps: (1) Add items until a discount threshold is reached and the
  discount applies. (2) Remove items so the order no longer meets the
  threshold. (3) Checkout and confirm the discount is still applied. (4)
  Generalize: apply any conditional adjustment (discount, free shipping,
  eligibility), then change the underlying state, then complete the action.
- Key pattern: qualify → mutate state → complete, without re-validation.

### 5. Low-level logic flaw — Practitioner

- Technique taught: integer overflow / accumulation past a numeric limit
  flips a total negative (or wraps), letting a large quantity defeat a
  price/total check.
- Steps: (1) Note the per-request quantity cap (e.g. 99). (2) Repeatedly add
  the same item at the cap (via Intruder with null/empty payloads repeating
  the base request, or scripted replays) until the accumulated total
  overflows/wraps. (3) Add a balancing item so the final total lands in the
  accepted range (e.g. between 0 and the target limit). (4) Checkout with
  your test account. Keep request counts bounded and only against test
  systems.
- Key pattern: many × max-quantity additions; watch the displayed total for
  wrap-around; then correct with a small balancing line.

### 6. Inconsistent handling of exceptional input — Practitioner

- Technique taught: unusual input (special characters, truncation, type
  confusion) is handled differently by different components, breaking an
  identity/eligibility rule.
- Steps: (1) Target registration/email handling. (2) Submit addresses with
  exceptional content: angle brackets, quotes, comments, overlong local
  parts, unicode, trailing dots/spaces. (3) Observe how the address is
  stored, normalized, truncated, or compared at each step (creation, login,
  lookup). (4) Craft an input that one component treats as distinct and
  another treats as identical to a privileged/existing identity (e.g.
  truncation collision), and confirm the resulting account or access.
- Key payload classes: overlong strings (truncation), `<`, `"`, `(comment)`,
  `+tag`, case variants, unicode lookalikes. Compare stored vs compared
  forms at every step.

### 7. Weak isolation on dual-use endpoint — Practitioner

- Technique taught: one endpoint serves two purposes (e.g. user profile
  update and admin function), and the privilege check depends on which
  parameters are present.
- Steps: (1) Map the endpoint's parameter sets for each use. (2) Remove or
  add parameters one at a time to reach the privileged code path from a
  non-privileged session. (3) In particular, test omitting the parameter
  that normally triggers the user-level path, and supplying the parameter
  that selects the admin path. (4) Confirm privilege change (e.g. role
  escalation on your own test account) via the endpoint's response and a
  follow-up privileged action.
- Key pattern: parameter presence/absence selects code path; test every
  combination of the distinguishing parameters.

### 8. Insufficient workflow validation — Practitioner

- Technique taught: multi-step workflow (e.g. ordering) does not verify
  that earlier steps were completed.
- Steps: (1) Record the full legitimate sequence (e.g. add to cart →
  checkout → confirm). (2) Replay only the later steps directly (forced
  browsing), skipping earlier ones. (3) Try skipping payment/confirmation
  while still obtaining the outcome (order placed, item granted). (4) Also
  try repeating a step (double-apply a benefit) and returning to an earlier
  step after completion.
- Key pattern: call the final step's URL/parameters without the preceding
  steps; observe whether the server validates workflow state.

### 9. Authentication bypass via flawed state machine — Practitioner

- Technique taught: login/verification is a state machine, and some states
  allow access without completing verification.
- Steps: (1) Map the login + verification flow (login page → code entry →
  authenticated). (2) After submitting credentials, navigate directly to an
  authenticated page or replay the post-verification request without
  submitting a code. (3) Try submitting the verification request with
  parameters removed/altered, or replaying an earlier state transition. (4)
  Confirm authenticated access as the target test account and perform a
  privileged action (e.g. admin panel access with your own test admin
  flow). Only ever target accounts you own or are authorized to test.
- Key pattern: forced browsing past the verification step; state confusion
  via parameter removal/replay.

### 10. Infinite money logic flaw — Practitioner

- Technique taught: a credit/gift-card/refund cycle nets positive balance
  on each iteration, so repeating it creates unbounded funds.
- Steps: (1) Trace a full value cycle with your own test account: purchase
  a gift card / top up credit, redeem it, refund or re-spend, and record
  the balance after every step. (2) Identify the step where value is created
  or double-counted (e.g. redemption credits without invalidating the
  source, or a refund restores more than was spent). (3) Repeat the cycle a
  small number of times and confirm the balance grows. (4) Spend the
  created balance on a test purchase to prove the loop. Never do this with
  real money or on a live store.
- Key pattern: balance-delta accounting across purchase → redeem → refund;
  look for any step that credits without a matching debit.

### 11. Authentication bypass via encryption oracle — Practitioner

- Technique taught: a feature that encrypts attacker-controlled input and
  returns the ciphertext can mint valid encrypted values for another
  feature (e.g. a "stay logged in" cookie or account token).
- Steps: (1) Find the oracle: a feature (e.g. comment/email field, profile
  field) whose stored/transmitted value is encrypted with a key shared by
  other features, with the ciphertext visible to you (cookie, response,
  stored value). (2) Determine the expected plaintext structure of the
  target value (e.g. `username:timestamp` or a serialized account record)
  — use any decryption/reverse feature if present, or infer from format. (3)
  Feed the crafted plaintext (e.g. an admin username) through the oracle
  and capture the resulting ciphertext. (4) Submit that ciphertext to the
  target feature (e.g. as the session/remember-me cookie) and confirm
  access as the chosen test identity.
- Key pattern: oracle input → ciphertext → replay into the sensitive
  consumer of the same encryption scheme.

### 12. Bypassing access controls via email parsing discrepancies — Expert

- Technique taught: two components parse the same email address differently
  (domain extraction vs identity), so an address can appear to belong to a
  privileged organization to one parser while remaining a distinct identity
  to the other.
- Steps: (1) Identify where the application extracts the domain from an
  email to decide organization/role, and where it treats the full address
  as the identity. (2) Feed RFC-edge addresses: display names, quoted local
  parts, comments, multiple `@` signs, sub-addressing, case/unicode
  variants. (3) Compare each parser's interpretation (which domain it
  extracts vs which identity it stores). (4) Register an address that the
  domain parser reads as the privileged domain while the identity store
  keeps it distinct, then confirm the elevated organization/role on your
  own test account.
- Key payload classes: `"user@priv.example"@attacker.example`,
  `user@attacker.example@priv.example`, `user(comment)@priv.example`,
  quoted-string and comment forms, trailing-dot and case variants. Always
  compare both parsers' outputs for the same input.

## Bypass library — grouped by defense

### Client-side trust (no server-side validation)

- Change any client-supplied price, quantity, discount, fee, currency, or
  total in the proxy; the UI's limits (max quantity, disabled buttons,
  min/max attributes) do not bind the server.
- Send values the UI cannot produce: negative, zero, fractional, huge,
  non-numeric, array/object where a scalar is expected.

### Workflow skipping and state-machine gaps

- Call later steps directly (forced browsing); skip payment, verification,
  confirmation, or approval steps.
- Repeat a step that grants a benefit; revisit earlier steps after later
  ones; replay a completed transition.
- Remove the parameter that selects the current step or code path; supply
  the parameter that selects a privileged path.

### Numeric/quantity edge cases

- Negative quantities/amounts to invert totals and balance checks.
- Zero and near-zero values to slip past `> 0` checks while paying ~nothing.
- Repeated max-quantity additions to overflow/wrap totals; then balance
  with a small line item.
- Fractional values where integers are assumed; very long numbers; floats
  that round favourably at display vs storage precision.
- Discount/coupon stacking: apply the same coupon repeatedly; apply a
  discount, change the cart, and keep the discount.

### Parameter-removal and dual-use patterns

- Delete one parameter at a time (name and value separately); watch for
  code-path switches and skipped checks, including in cookies.
- Dual-use endpoints: enumerate parameter sets per use; cross them.
- Inconsistent enforcement: same action via UI, API, alternate method,
  alternate URL — a control on one path does not imply control on all.

### Parser discrepancies

- Email: quoted strings, comments, multiple `@`, display names, unicode,
  truncation, case. Compare domain extraction vs identity storage.
- Identifiers/URLs: trailing dots/slashes, encoding variants, case, unicode
  normalization — any place two parsers must agree but might not.
- Type confusion: strings vs numbers, arrays vs scalars, JSON types vs form
  types; watch for different handling at validation vs use.

### Encryption-oracle patterns

- Any encrypt-and-return feature is a candidate oracle. Mint ciphertexts
  for chosen plaintexts and replay them wherever the same scheme is
  consumed (cookies, tokens, stored values).
- A decrypt-and-display feature reveals expected plaintext structure; use
  it to shape oracle inputs.

## Payloads — grouped functional payload strings/request shapes

Numeric tampering (cart/checkout/transfer bodies):

```
price=1            (was 1337)
quantity=-14       (offset a +1 expensive line)
quantity=99        (repeated to overflow; then balance)
amount=-1000       (transfer direction inversion)
amount=0.01        (slip past >0 checks)
```

Parameter removal (test each independently):

```
POST /action  (delete `step`, `verified`, `role`, `admin`, `price`, `total` one at a time)
Cookie: remove one cookie at a time; also empty vs absent
```

Workflow skipping (forced browsing):

```
GET /checkout/confirm      (without /checkout/payment)
POST /verify/complete      (without submitting a code)
GET /account               (directly after credential submission, pre-verification)
```

Email parser probes:

```
"admin@priv.example"@attacker.example
user@attacker.example@priv.example
user(comment)@priv.example
USER@PRIV.EXAMPLE / user@priv.example. / very-long-local-part…@example.com
```

Encryption oracle (shape):

```
oracle_input = <chosen plaintext, e.g. admin username + expected structure>
ciphertext   = <oracle output>
Cookie: stay-logged-in=<ciphertext>   (or target token parameter)
```

## Impact notes — what a confirmed finding proves

A confirmed business-logic flaw proves the application fails to enforce its
own rules when a user behaves unexpectedly — which is exactly how attackers
behave. Price/quantity flaws prove purchases below cost or free goods;
workflow/state flaws prove authentication or payment steps can be skipped;
dual-use/parser flaws prove privilege or organization boundaries can be
crossed; oracle flaws prove encrypted trust tokens can be forged. Impact is
contextual: the same flaw class is critical in payments and minor in a
cosmetic preference. Always demonstrate the end state (order total, balance,
role, access) with your own test account, and state the intended rule that
was violated.

## Safe-testing notes — own test accounts/flows only, no real-money manipulation, no destructive agent actions on live systems, race tests bounded (no DoS-scale concurrency), no real PII exfiltration

- Own test accounts and test data only. Never target real users' accounts,
  orders, balances, or roles.
- No real-money manipulation: do not complete real purchases at tampered
  prices, do not exploit refund/credit loops on live stores, and do not
  retain value created by a flaw. If a test accidentally creates value,
  report it immediately and do not spend it.
- Keep overflow/repetition tests bounded and only on test systems; do not
  run high-volume request loops against production.
- Do not exfiltrate or retain real personal data encountered during parser
  or identity testing; use synthetic identities.
- Stop at proof of the rule violation (e.g. a test order total, a test role
  change). Do not chain into destructive actions.

## Coverage — labs enumerated (count), pages fetched, gaps

- Labs enumerated: 12 (4 Apprentice, 7 Practitioner, 1 Expert), per the
  brief. Secondary listings disagree on the total (one August 2026 map
  lists 11 business-logic labs; other listings list 12). No lab was added
  or removed on the basis of the discrepancy; the file follows the brief's
  12 and records the disagreement here. Older listings mention "2FA broken
  logic" and "password reset broken logic" labs, which appear to correspond
  to the workflow/state-machine labs in the current list; this mapping is
  unverified and no extra entries were created for them.
- Pages fetched (official, 2026-11-14): the "Examples of business logic
  vulnerabilities" theory page in full. That page covers every flaw class
  behind the 12 labs.
- Gaps (recorded, not invented): individual lab pages and the main
  logic-flaws landing page were not fetched (rate limiting on further
  page opens during this run). Lab step detail is therefore expressed as
  test procedures grounded in the official theory page and corroborated
  lab descriptions, and any lab-specific quirk (exact endpoint, exact
  parameter name) must be confirmed against the live lab page before use.
  No lab was attempted or solved; no PortSwigger account was created.
