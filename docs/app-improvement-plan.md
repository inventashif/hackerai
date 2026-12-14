# HackerAI app improvement plan

The product goal is to help an individual practitioner reach a useful security answer or Agent run quickly, with clear model, sandbox, and cost choices.

## Completed in the current pass

- Narrowed Kiro and CoArena picker lists to documented free-plan models present in each live catalog. Removed Lovable and OpenCode Zen from the picker.
- Refreshed provider catalogs when the picker opens and cleared saved selections that no longer appear.
- Gave mobile Agent controls a second toolbar row so model selection and Send remain available in the primary row.
- Clarified Ask and Agent mode descriptions and the landing page message.
- Replaced the Desktop download popup action with a link that supports keyboard use and opening in a new tab.
- Added a message field label, visible keyboard focus in the Agent setup dialog, and reduced-motion behavior for shared overlays.
- Added small, interruptible motion to model selection and Send controls.

## Next implementation passes

### First chat and onboarding

1. Verify that typed text and attachments survive the sign-in redirect from the landing page. Fix any lost draft state through the normal chat composer path.
2. Walk through free local Agent activation on Desktop and in the browser. Make the next required action visible at each connection state.
3. Review the first-run screen at narrow, medium, and wide widths. Keep the message composer, mode choice, and primary action visible without horizontal scrolling.

### Chat and Agent workflow

1. Verify the mobile toolbar at 320, 375, and 768 pixels with Ask, Agent, uploads, long model names, and a disconnected sandbox.
2. Show a useful recovery action when a selected gateway becomes unavailable during a conversation. Preserve the draft while the model is changed.
3. Review stop, retry, and continue states for long Agent runs. Ensure each action reflects the actual run state and remains keyboard accessible.
4. Review each external provider's retention terms and show a short disclosure where users choose that provider.

### Visual system and motion

1. Consolidate spacing and button behavior across the composer, model picker, setup dialogs, and sidebars after visual review.
2. Keep motion focused on user actions and state changes. Use opacity and transform, honor reduced motion, and stop decorative loops when the user starts interacting.
3. Check focus order, visible focus, text contrast, and touch targets on desktop and mobile.

## Release checks

- Run type checking, linting, relevant component tests, and a desktop and mobile browser pass.
- Use a working local Convex deployment and authentication configuration for the browser pass.
- Confirm Kiro and CoArena catalog entries and a small completion with configured credentials before describing them as working in that environment.
- For a larger onboarding or workflow change, record a rollout hypothesis, exposure event, success and guardrail metrics, owner, rollback condition, and cleanup date in its Linear issue before staging it.
