# Inventashif Browser release record

Owner: Inventashif app maintainer. Review seven days after the first internal connection and before each expansion. No Linear integration is available in this checkout. Transfer this record to the release issue before expanding the cohort.

Hypothesis: an attached browser lets an individual get an answer about selected content without provisioning a computer. First cohort is the personal account. Next cohort uses explicit account IDs, then signed-in accounts including free users after review. The existing BROWSER_BRIDGE_ENABLED switch controls availability. BROWSER_PANEL_ROLLOUT=off disables v3, including for personal accounts. For hosted accounts set BROWSER_PANEL_ROLLOUT=allowlist with BROWSER_PANEL_USER_IDS or BROWSER_PANEL_ROLLOUT=public. Never use a client-side flag to grant access.

Count exposure only after the paired panel has connected to an actual chat. Primary measure is completion of the first browser turn after exposure. Guardrails are cross-account delivery, unrequested sharing, duplicate submissions, unexpected sandbox starts, disconnects and time to first response. Review with internal participants using synthetic documents. Record counts only, no page content, URLs, account details or model inputs in analytics. Stop rollout immediately for any privacy, ownership or sandbox isolation failure. Disable the panel server-side and revoke devices. After stable public review remove the cohort switch and keep the emergency off switch.

## Release gates

1. Load the unpacked build from the signed-in browser page and pair from a normal web chat. Confirm that an expired, signed-out, revoked or different account cannot sync the chat. Try a second profile.
2. Open a synthetic page and attach only what you intend to share. Check review, automatic reuse, redaction, removal, local-only, account switching, closing the panel and changing chats. Confirm no idle captures. Shared text is chat data and can go to the model provider.
3. Compare answers, model choice and cancellation from both surfaces. Interrupt the link while sending and ensure it never replays a message. Check that a browser turn cannot allocate a computer, including for free accounts and provider fallback.
4. Inspect the packaged manifest, load it on clean Chrome, check narrow and regular panel widths, keyboard controls, reduced motion, OCR, and DevTools. The private unpacked extension ID is distinct from a future store ID. For store publication update the manifest public key and pinned ID together.
