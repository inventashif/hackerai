# Agent continuation across time slices

A hosting request limit is not a task-completion signal. Agent mode hands off
saved progress to a new request after a recoverable time/context/output stop.
It does not remove platform timeouts or run a request indefinitely.

## Fixes

- `useAutoContinue` keeps an already-queued handoff alive through trailing
  stream metadata. Previously an effect cleanup cancelled the timer after the
  pending signal had been consumed, leaving no resumption scheduled.
- Duplicate signals before dispatch cannot queue duplicate requests.
- Dispatch rechecks the live mode, user-stop flag and request status, so a
  cancellation, mode change or new user submission wins over an old timer.
- Cleared/replaced stream buffers reset their processed cursor. Chat changes
  and unmount still cancel pending timers.
- Chat changes clear activity, elapsed-run timing, and continuation counters.
  A previous chat's progress cannot justify retrying a new chat's failed request.
- Manual submission/reset clears activity and timing but preserves the consumed
  stream cursor until the buffer is cleared. Old handoff signals are not replayed
  when new metadata is appended to a retained buffer.
- Both the in-process backend and Trigger worker classify elapsed timeouts as
  resumable. Budget/spending caps, user cancellation and loop-detection stops
  take precedence, even when a timeout/context flag was also set.
- Saved assistant records expose their terminal finish reason to the authenticated
  chat client. If a live run finishes with a recoverable stop but loses its final
  stream signal, the client can resume from that saved snapshot. It requires a
  matching current assistant message and no active server stream; an old
  chat-wide timeout notice is not sufficient. Scheduling either signal-based or
  checkpoint-based continuation consumes that run's fallback to prevent duplicates.
- Both `timeout` and `preemptive-timeout` are recoverable reason strings, even
  without the original in-memory timer flags. Resume guidance keeps the original
  goal and remaining plan instead of treating a hosting time slice as completion.
- The virtualized timeline invalidates rows when the saved finish reason changes,
  even if message content and streaming status are unchanged. Otherwise a completed
  follow-up can retain the previous run's time-limit/Continue notice indefinitely.

## Boundaries

- Natural model completion without a resume signal does not create more work.
  An unfinished response that incorrectly reports completion cannot be reliably
  identified just by increasing timeouts or counting pending todos.
- The finite chain ceiling and bounded error retries remain. Persistent failures,
  usage limits, expired login and approval requirements must surface instead of
  causing a runaway retry loop or unauthorized spending.
- Browser-driven handoffs require an active client. Tab closure, browser sleep,
  deployment and process/host restarts cannot be made durable by a React timer.
  Unattended restart-safe execution requires a persisted background worker and
  job ownership/checkpoint lifecycle; this change does not provision one.
- In personal in-process mode, deploy the frontend and `/api/chat` on Vercel.
  Non-personal deployments using Trigger must also deploy the updated Trigger
  worker through their existing deployment process; Vercel alone does not
  update a running Trigger worker.

## Verification

Run:

```sh
pnpm exec jest app/hooks/__tests__/useAutoContinue.test.ts lib/chat/__tests__/stop-conditions.test.ts lib/api/__tests__/agent-long-contracts.test.ts --runInBand
pnpm exec tsc --noEmit
```

The regression suite uses fake timers and mock sends, including the existing
10,000-handoff ceiling test. It consumes no model/provider credits. It covers
trailing metadata, duplicate signals, delayed manual stop, mode changes, new
user submissions, unmount, cleared buffers, natural completion, and safety stops.
It also covers cross-chat activity isolation, manual-reset signal replay, and
the three-retry ceiling for consecutive signal-less stream errors.
Saved-checkpoint tests cover missing final signals, delayed snapshot arrival,
active-server gating, matching message identity, duplicate updates, manual Stop,
natural completion, and budget/safety stops. Opening historical paused chats
alone does not start new work.

For a live validation, use a disposable authorized task and watch an automatic
handoff retain the selected model/environment and saved progress. Stop must
cancel further handoffs. Do not call a short UI smoke test proof of surviving
hours of execution, browser closure or a server restart.
