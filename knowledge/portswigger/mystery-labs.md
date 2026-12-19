# Mystery Labs

## Sources

- Official announcement (2022-03-11, via official search result, 2026-11-14): https://PortSwigger.Net/blog/introducing-the-mystery-lab-challenge
- Official all-labs page blurb (fetched 2026-11-14): https://portswigger.net/web-security/all-labs — "Try solving a random lab with the title and description hidden… great for practicing recon and analysis."
- Secondary: dashboard completion tracking counts 5 mystery solves (RedPick 100%-completion report, 2026); the challenge itself draws random labs from the whole Academy, not a fixed set of 5.

## What the Mystery Lab Challenge is

The Mystery Lab Challenge generates a random lab with the title, description, and objective hidden, so you must figure out the vulnerability class yourself — closer to real-world testing and to the BSCP exam, where no category hint is given. Three settings (per the official announcement):

1. Choose the difficulty level, leave the topic random.
2. Choose both level and topic, then get a random lab within that topic.
3. Leave both level and topic unspecified — a completely random lab from anywhere in the Academy.

When the lab first appears, the objective is completely hidden (the hardest version). You can choose to reveal the objective for direction, and if really stuck, fully de-anonymize the lab. No lab-specific spoilers are recorded in this file by design.

## How to approach an unlabelled target

Methodology — run the lanes in order, escalating only when the previous lane is exhausted:

1. **Recon first (see `essential-skills.md`).** Browse every page and feature through the proxy; read page source and JavaScript; note login/account flows, search, comments/reviews, file upload, stock checks, admin hints, cookies, and hidden parameters. Log in with provided test credentials and re-map the authenticated surface.
2. **Targeted scanning.** Pick suspicious requests by intuition (XML bodies, server-side fetches, unusual parameters, composite cookies) and run targeted scans on single requests; follow up every scanner lead manually in Repeater. Decompose non-standard data structures into custom insertion points.
3. **Information disclosure sweep (see `information-disclosure.md`).** Error messages, debug pages, backup files, version-control artifacts, verbose responses — a leak often names the stack and the next lane.
4. **Classify by behavior, not by guessing.** Error text, response timing, parsing behavior, and reflected input tell you the class: SQL errors → injection lane; XML parsing → XXE/XInclude; reflected markup → XSS; state-changing GETs / missing tokens → `csrf.md`; price/quantity/workflow oddities → `business-logic.md`; `__proto__`/JSON merge behavior → `prototype-pollution.md`; single-use limits → `race-conditions.md`; chat/AI features → `web-llm-attacks.md`.
5. **Prove, then escalate.** Confirm each hypothesis with a minimal benign probe and a negative control before building the full exploit. If a lane is negative, record what was tested and move on — do not hammer one hypothesis.
6. **Use the reveal ladder honestly.** Try fully blind first; reveal the objective only after a genuine stuck point; de-anonymize last. The training value is in the classification step.
7. **Chain when stuck.** Many labs combine classes (e.g. XSS via LLM output, CSRF via scanner, SQLi via XXE out-of-band). If a single lane stalls, consider two-lane chains from the files above.

## Safe-testing notes

- Mystery labs run against Academy-provisioned lab instances only — attack the lab subdomain you were given, never portswigger.net itself or other users' instances.
- The same lane rules apply: own test accounts only, no real-money manipulation, bounded concurrency, no real PII exfiltration.

## Coverage

- Format verified from the official announcement + official all-labs blurb (2026-11-14). No lab-specific content included, per the brief. The challenge page itself (interactive generator) was not fetched — it requires an account session and produces random labs; the format facts above come from official descriptive pages, not from attempting the challenge.
