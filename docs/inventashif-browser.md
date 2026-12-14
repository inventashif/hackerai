# Inventashif Browser release record

Owner: Inventashif app maintainer. Review seven days after the first internal connection and before each expansion. No Linear integration is available in this checkout. Transfer this record to the release issue before expanding the cohort.

Hypothesis: an attached browser lets an individual get an answer about selected content without provisioning a computer. First cohort is the personal account. Next cohort uses explicit account IDs, then signed-in accounts including free users after review. The existing BROWSER_BRIDGE_ENABLED switch controls availability. BROWSER_PANEL_ROLLOUT=off disables v3, including for personal accounts. For hosted accounts set BROWSER_PANEL_ROLLOUT=allowlist with BROWSER_PANEL_USER_IDS or BROWSER_PANEL_ROLLOUT=public. Never use a client-side flag to grant access.

Count exposure only after the paired panel has connected to an actual chat. Primary measure is completion of the first browser turn after exposure. Guardrails are cross-account delivery, unrequested sharing, duplicate submissions, unexpected sandbox starts, disconnects and time to first response. Review with internal participants using synthetic documents. Record counts only, no page content, URLs, account details or model inputs in analytics. Stop rollout immediately for any privacy, ownership or sandbox isolation failure. Disable the panel server-side and revoke devices. After stable public review remove the cohort switch and keep the emergency off switch.

## Release gates

1. Load the unpacked build from the signed-in browser page and pair from a normal web chat. Confirm that an expired, signed-out, revoked or different account cannot sync the chat. Try a second profile.
2. Open a synthetic page and attach only what you intend to share. Check review, automatic reuse, redaction, removal, local-only, account switching, closing the panel and changing chats. Confirm no idle captures. Shared text is chat data and can go to the model provider.
3. Compare answers, model choice and cancellation from both surfaces. Interrupt the link while sending and ensure it never replays a message. Check that a browser turn cannot allocate a computer, including for free accounts and provider fallback.
4. Inspect the packaged manifest, load it on clean Chrome, check narrow and regular panel widths, keyboard controls, reduced motion, OCR, and DevTools. The private unpacked extension ID is distinct from a future store ID. For store publication update the manifest public key and pinned ID together.

## Chrome 3.3.0

Expands the panel from excerpt sharing to authorized browser work. Primary measure: a user completes one browser task (read or action) after connecting. Guardrails are unchanged: no unrequested sharing, no cross-account delivery, no sandbox start, and no action without the selected permission mode. Roll back with the existing switch if a debugger session survives a disconnect or an action runs against a tab the user did not choose.

- One-click **Full access** per chat: granted without a second dialog, shown with the separate-profile warning, ended by revoke, disconnect, chat change or 30-day expiry.
- **Approve for me** remembers an approved action per chat when **Always allow** is ticked; **Ask for approval** always asks.
- Browser tools over Chrome DevTools Protocol (`debugger` is an optional permission requested on first use): console, network with per-request detail, DOM, page source, JS sources, storage with JWT decoding, cookies and screenshots, all captured locally in bounded buffers.
- Page actions: click, type, scroll and in-tab navigate, through the same permission model.
- The web chat's agent can request these operations (`browser_agent`); they run automatically only under Full access and otherwise wait for the panel's approval of that exact action.

## Chrome 3.2.0

The same owner, review date and internal cohort apply. A fresh connection check and reviewed links should let users verify the pairing without a model call. In the internal smoke test, count successful checks after pairing and verify that no chat request is made for a check, canceled link or opened link. Roll back if a link opens without confirmation, a stale connection reports success or a local command sends content. Use the existing rollout switch. No new analytics or flag.

In the paired composer or panel, enter `browser status` to renew the connection. Enter `open example.org` to review an HTTPS destination. Only selecting **Open in new tab** opens the link. The model receives neither command and cannot see the resulting tab. Share content separately with **Page text** or **Selected text**. Browser replies can use the current conversation and excerpts. They skip saved notes, cross-chat memory and task resumption.

## Sharing modes

Use a separate test profile. Extract the archive from the signed-in browser page and load it in Chrome. When upgrading, replace the extracted files and reload the existing extension. The panel connects to the current web chat. A chat change ends Full access, and remembered approvals never carry to another chat.

- Ask for approval confirms each browser action and each outgoing message.
- Approve for me runs read-only browser tools with the question. Actions and sensitive reads are confirmed once; tick **Always allow** to stop being asked for that action in this chat. Remembered approvals are capped and can be reset in settings.
- Full access is confirmed once per chat after the separate-profile acknowledgement. Browser tools and included excerpts then run without asking until **Revoke**, a disconnect or expiry (30 days). Chrome cannot verify that the profile is dedicated to testing.
- Local only disconnects chat and disables sending. Open a PDF, DOCX, Markdown, JSON, CSV or text file locally. The panel reads up to 8 MB per file, 40 PDF pages and 16,000 characters per excerpt. DOCX import reads the main document body. For image-only pages use Screen OCR or open a supported image.

## Browser tools and debugging

**Enable debugging** asks Chrome once for the optional `debugger` permission, which Chrome shows on a yellow infobar while attached. The panel then offers console messages, network activity with per-request detail, DOM HTML, page source, JavaScript source list, local/session storage with JWT decoding, cookies, and screenshots. Click, type, scroll and navigate run through the same permission model. Everything is captured locally in bounded buffers; only what you choose to share is sent to the chat. **Stop debugging** or Chrome's infobar detaches the session.

The extension reads visible content on request from the active tab. Outside an attached debugging session it has no cookie, history or unrestricted host access. Review excerpts before sending. Automatic masking can miss personal information. Revoke clears local excerpts, and messages already sent remain in the chat.

Run `corepack pnpm run browser:build` and `node scripts/verify-inventashif-panel.mjs` to verify the packaged permission, approval and command flow with a simulated connection. Test real pairing and live debugging separately in a test profile.
