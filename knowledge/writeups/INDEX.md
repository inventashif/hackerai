# Bug Bounty Hunting — Writeup Knowledge Base

Book-style index of the full searchable collection at https://www.bugbountyhunting.com/ (a search engine over external writeups by @payloadartist).

Catalog: 7103 entries, recovered 2026-11-18 from the site's own public script.js data array (var data, title/link pairs). 0 duplicate URLs; 662 entries share a title with another entry at a different URL (kept — different articles/mirrors).

The site itself carries no categories — its 7 filter buttons are keyword searches. Volumes below are classified from writeup titles by keyword rules; entries whose titles carry no vuln signal sit in the Unclassified volume and are re-tagged during distillation from their actual content.

Each entry is distilled in full (own words): scenario, technique, repro steps, payloads, lessons, key images as markdown with captions + transcription. Verbatim article text is never copied — third-party writeups are copyrighted; the substance is preserved, the wording is original.

## Volumes

1. [Unclassified by Title (classified during distillation)](volumes/misc.md) — 2772 writeups
2. [Cross-Site Scripting (XSS)](volumes/xss.md) — 805 writeups
3. [Remote Code / Command Execution](volumes/rce.md) — 530 writeups
4. [IDOR & Broken Access Control](volumes/idor-access.md) — 343 writeups
5. [Authentication & Session](volumes/auth-session.md) — 341 writeups
6. [Cloud, Supply Chain & Dependency Confusion](volumes/cloud-supply.md) — 264 writeups
7. [Account Takeover Chains](volumes/ato.md) — 228 writeups
8. [Server-Side Request Forgery (SSRF)](volumes/ssrf.md) — 189 writeups
9. [Recon, Methodology & Tips](volumes/recon-methodology.md) — 187 writeups
10. [SQL Injection](volumes/sqli.md) — 164 writeups
11. [Information Disclosure & Misconfiguration](volumes/info-disclosure.md) — 161 writeups
12. [CSRF, Clickjacking, CORS & postMessage](volumes/csrf.md) — 157 writeups
13. [Web3 & Smart Contracts](volumes/web3.md) — 142 writeups
14. [API, GraphQL & WebSockets](volumes/graphql-api.md) — 135 writeups
15. [Mobile (Android / iOS)](volumes/mobile.md) — 115 writeups
16. [File Upload, Traversal, LFI/RFI](volumes/upload-traversal.md) — 100 writeups
17. [Other Injections (NoSQL, LDAP, CRLF, SMTP, XPath)](volumes/nosql-injection.md) — 91 writeups
18. [Race Conditions & Business Logic](volumes/race-logic.md) — 86 writeups
19. [Cache Poisoning, Smuggling & Host Header](volumes/cache-smuggling.md) — 70 writeups
20. [Open Redirect](volumes/open-redirect.md) — 59 writeups
21. [XML External Entity (XXE)](volumes/xxe.md) — 51 writeups
22. [Insecure Deserialization](volumes/deserialization.md) — 34 writeups
23. [Server-Side Template Injection (SSTI)](volumes/ssti.md) — 33 writeups
24. [Cryptography Flaws](volumes/crypto.md) — 29 writeups
25. [Prototype Pollution](volumes/prototype-pollution.md) — 17 writeups

## Indexes

- [Vuln-type tag index](TAG-INDEX.md) — every tag, volumes and entry counts
- [Scenario index](SCENARIOS.md) — scenario families to writeups (grows with distillation)

## Files

- catalog/catalog.json — full catalog, all entries with ids, primary volume, tags
- catalog/catalog-raw-with-dups.json — raw array as recovered
- catalog/volumes/<volume>.json — per-volume working catalogs for distillation waves
- volumes/<volume>.md — the book volumes
- manifest.json — distillation progress per entry (written by distillation waves)
