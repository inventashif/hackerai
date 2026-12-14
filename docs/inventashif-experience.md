# Inventashif web experience

## Visual direction

Use the [Inventashif homepage](https://inventashif.tech/) as the reference for the geometric mark, close-set headlines, dot pattern and a wireframe loop. Keep the action color from the site. Shift larger surfaces toward blue-grey and reserve the most translucent treatment for controls. Keep reading surfaces quiet and opaque.

| Role           | Dark      | Light     |
| -------------- | --------- | --------- |
| Canvas         | `#0E131C` | `#F2F5FA` |
| Text           | `#F2F5FA` | `#162233` |
| Secondary text | `#A5B3C6` | `#53637A` |
| Primary action | `#C0FA87` | `#253E5E` |
| Focus          | `#92C4FF` | `#3872B6` |

Use the existing self-hosted Geist fonts. Keep the illustration out of active conversations. Honor the device’s reduced motion and reduced transparency preferences. Save appearance on the device, default to dark, and let the user explicitly choose system appearance. Use a single depth menu for Quick, Thorough and Deep so the composer can accommodate longer model labels.

## Release decision

The first release is for the personal workspace. Use one question to judge the work. Can someone land in an empty workspace, choose a model, start a useful conversation and find it again without losing a draft? Keep authentication, plan limits, chat history and execution permissions independent of appearance.

The app maintainer owns the review on day seven after first use and before any hosted release. No Linear connector is available here, so this is the release record to copy into the owning issue. The personal deployment is the first cohort. For a future hosted experiment, assign by stable account ID using an explicit allowlist and a PostHog flag. Retire the flag after the decision to ship or revert. Do not make authorization depend on the flag.

The hypothesis is that editable starters and a searchable model menu reduce the time to a useful first reply. For the internal review, manually record the following on matching sample tasks before and after the change.

- Count an exposure when the new empty composer is visible and ready. Assignment or page load alone does not count.
- Record time to first submit, then whether a nonempty reply completes in the same session. The primary measure is completed first replies divided by exposed sessions. Track abandoned model searches and time to first reply separately.
- Check send failures, accidental submits, lost drafts, extra connection requests and phone layout overflow. Stop rollout for any privacy regression, lost draft or unintended submit. Revert the UI changes independently of the browser service.
- Compare keyboard and touch sessions separately. Use counts and durations only. Do not log search terms, input, page content, model answers or file names. These are proposed measurements, not live telemetry. Review the results before expanding.

## Review of the original interface

Locations refer to the pre-redesign web release `af9c5be5`.

| Location                                                                    | Finding                                                                                                                                        | Change to verify                                                                                             |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `app/layout.tsx:167`, `app/globals.css:71`                                  | Dark mode is fixed. Light secondary surfaces put dark text on a dark background. The loaded Geist variables are unused by the theme.           | Switch between dark, light and system. Reload and read a long message, a dialog and a disabled control.      |
| `app/components/HackingSuggestions.tsx:26`                                  | Choosing a greeting during render is nondeterministic and gives a new user no concrete next action.                                            | Use a stable introduction and insert an editable starter without sending or replacing an existing draft.     |
| `app/components/ChatInput/ChatInputTextarea.tsx:171`                        | The field removes its focus outline, focuses on phones and handles Enter during composition.                                                   | Keep focus visible, open the keyboard on request and let IME users confirm text safely.                      |
| `app/components/ChatInput/SubmitStopButton.tsx:97`                          | Copying selected text during generation can cancel the reply.                                                                                  | Preserve copying, including in editable fields. Keep a visible Stop action.                                  |
| `app/components/ModelSelector.tsx:1009`                                     | A long list of providers has no search. The phone sheet does not constrain the list to the visible viewport.                                   | Search by label or provider, handle an empty result and clear without changing selection.                    |
| `app/components/ChatLayout.tsx:143`, `app/components/SidebarHeader.tsx:205` | Keyboard users traverse the task list before reaching the conversation. The main navigation action looks like another history row.             | Add a skip link and distinguish the action from history. Preserve the search shortcut and collapsed sidebar. |
| `app/browser/page.tsx:25`                                                   | Installation, device state and legacy setup share one column. An idle tab polls every five seconds and stale errors can remain after recovery. | Separate setup and device management, refresh on return and limit frequent polling to pending pairing.       |
| `app/login/page.tsx:21`, `docs/private-login.md:4`                          | The public route intentionally denies access. A form that can never succeed and unavailable recovery links invite repeated attempts.           | Keep the private boundary. Explain restricted access without requesting credentials on the public route.     |

## Implementation plan and acceptance gates

| Order                       | User task                                                                                                                                    | Acceptance gate                                                                                                                                                                |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1 · Continuity              | Resume an interrupted conversation from a single status row. Distinguish waiting for approval, offline, reconnecting, stopped and completed. | Force a connection loss during a sample reply. Restore the same message once, preserve the next draft and respect an explicit stop.                                            |
| 2 · Uploads                 | Show per-file progress, supported formats and the next action when a file fails. Let the user retry one failed item.                         | A failed image and a valid document can coexist. Retrying preserves text and the valid file. Explain which content will be shared before send.                                 |
| 3 · Choice and cost         | Show the selected model, known plan constraints and any extra-usage charge before sending. Offer locally saved favorites for long menus.     | Never estimate a fee without pricing data. Revalidate an unavailable favorite and explain the fallback before sending.                                                         |
| 4 · Find previous work      | Add a drafts filter to task search and let people reopen the last conversation explicitly.                                                   | Restore a draft after refresh, keep pinned items accessible and keep different accounts' drafts separate.                                                                      |
| 5 · Browser and IVT Sandbox | Show separate connection status, what is local, what is attached and where a submitted message goes.                                         | A user can disconnect, remove one excerpt and verify the outgoing preview without starting a sandbox.                                                                          |
| 6 · Quality                 | Review settings, billing, file viewers and shared links with the new tokens, long text, reduced motion, 200% zoom and a screen reader.       | No horizontal page scroll at 320 CSS pixels. Focus returns to the trigger after dismissal. Measure typing responsiveness and initial script size against the previous release. |

Use the existing chat and browser APIs for the first pass. A follow-up should only change persistence or billing after the corresponding server behavior and recovery cases have been specified. This review is based on code and isolated UI checks, not evidence of user conversion or production performance.

## Implementation and verification

The local web changes cover appearance, the new-task screen, the composer, account entry, browser settings, search, the model menu and attachment recovery. The implementation uses the current chat, storage and pairing APIs. It does not change provider routing, execution permissions or billing.

| Area        | Implemented                                                                                                                                                                                                                                                             | Remaining validation before a hosted release                                                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Continuity  | The header shows connection and reply state. Reconnect is offered for an interrupted stream the server still lists as active. Manual stops and approval prompts suppress that action.                                                                                   | Drop a live connection during a test reply. Check for a single assistant message and intact unsent text. Stop a second reply and confirm it stays stopped.                                         |
| Attachments | The composer shows actual preparation, upload and save stages. Retry uses the original in-memory file and follows its identity if another attachment is removed. Missing local files require reattachment. Image controls support keyboard navigation and focus return. | Upload a document and a small PNG together. Interrupt one transfer, retry it, and confirm both arrive once. Check image delivery to a vision-capable provider.                                     |
| Models      | Local favorites filter the current catalog. Search accepts provider and model names. Max displays a separate Extra Usage notice on Pro and Pro+. No amount is estimated.                                                                                                | Check the menu against the live provider catalog and each account entitlement. Verify an unavailable selection and a disabled billing path.                                                        |
| History     | Search separates tasks from device drafts. The most recently updated task in the loaded list has a resume label. Draft queries never go to message search.                                                                                                              | Reopen an existing task after reloading. Verify the same text and attachments with two distinct test accounts.                                                                                     |
| Browser     | Connection controls explain when the model receives shared excerpts and IVT Sandbox is off. Disconnect is available directly from the browser composer.                                                                                                                 | Pair a real test profile. Remove one excerpt in the panel and check the outgoing content and disconnect flow.                                                                                      |
| Quality     | Desktop and mobile Chromium previews use sample data. Tests cover input, search, retry, theme styling, sidebar navigation, keyboard focus, reconnect state and plan controls.                                                                                           | Check a real iPhone and screen reader, true browser zoom, live settings, billing, shared links and file previews. Compare typing latency and production bundle sizes before expanding the release. |

### Local data and rollout

New drafts use an account-specific browser storage key. Text has a seven-day cleanup window and attachment references have a 24-hour restore window. Favorites and appearance stay on the device. Local storage is accessible to someone with the same browser profile. Account filtering does not encrypt it.

The previous draft store did not reliably identify the writer. Older unowned drafts stay outside the new search and restore flow. Before updating a workspace, preserve any needed unsent text in the old version. Explicit logout clears draft data, including legacy entries. Do not assign an unknown draft to the next account that signs in.

The public login page now explains restricted access. Existing owners use their private sign-in link. Keep the private path out of public navigation and support screenshots.

### Document handling

The web upload path now retains extracted PDF text alongside Word text for compatible uploads. SubQ receives owner-checked document text in chat. Agent keeps the original file available to the sandbox. For Agent, automatic PDF and Word extraction is limited to 10 MiB. Larger files stay on the existing sandbox path. Previous attachments without extracted text need to be uploaded again. Image-only documents require OCR. The Chrome panel has separate local import limits described in [Inventashif Browser](inventashif-browser.md).
