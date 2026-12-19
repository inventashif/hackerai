# Electron Desktop Apps — Bug Bounty Testing

Electron apps pair a Chromium renderer (web UI) with a privileged Node main
process, connected by a preload script and IPC channels. The security question
is always the same: which documents and frames can reach which native
capability — files, processes, credentials, updates. A renderer bug that would
be a minor XSS on the web becomes native code execution when the bridge is
overly generous. Only test where the program puts the desktop app in scope and
permits reverse engineering.

## Fingerprinting

- Install layout: `resources/app.asar` (or an unpacked `resources/app` tree),
  helper executables, `chrome_100_percent.pak`-style Chromium resources.
- `package.json` inside the bundle gives app name/version, entry point
  (`main`), and often the Electron version via dependencies or build metadata;
  record Electron/Chromium/Node versions because defaults for isolation and
  sandboxing changed across major releases.
- Update configuration (feed URL, channel) in bundled config or
  `app-update.yml`; custom protocol scheme registrations (`myapp://`).
- Treat minified/bundled code as a hypothesis: source maps, generated IPC
  bindings, and runtime flags can make the installed build behave differently
  from what static reading suggests. Confirm dynamically.

## Test Checklist

### Authority map first
- Inventory every window/view/webview, its `webPreferences` (preload,
  `nodeIntegration`, `contextIsolation`, `sandbox`, `webSecurity`, subframe
  integration), and every origin that can load into it.
- List every preload export and every `ipcMain.handle`/`ipcMain.on` consumer,
  then trace one request end to end: renderer input → bridge → IPC → sender
  and argument checks → main-process side effect. Authority comes from that
  chain, not from a channel name or a single flag.

### Preload and IPC surface
- Classify exports: narrow fixed operation with validated arguments (good)
  vs generic `send(channel, ...)` / `invoke(channel, ...)` passthroughs,
  direct exposure of `ipcRenderer` or Node/Electron objects, callbacks that
  leak the raw IPC event, or secrets/session access.
- For each handler, check sender validation (`event.senderFrame` URL/origin,
  expected window/session), user/tenant authorization, and argument schema
  (paths, URLs, command options, deserialized objects). A registered handler
  is not an ACL — but its existence also does not prove an untrusted frame
  can invoke it; test from the least-trusted document that can reach it.
- Authorization enforced only in renderer JavaScript is not enforcement:
  call the bridge directly with the UI checks bypassed.

### Navigation boundaries
- A privileged window that navigates keeps its preload: remote content loaded
  into it inherits the bridge. Map every navigation cause — link clicks,
  subframe loads, server redirects, popups (`setWindowOpenHandler`),
  programmatic `loadURL`/`loadFile`, custom-protocol redirects. Note that a
  `will-navigate` handler does not cover programmatic navigation.
- URL allowlists built on string prefixes (`startsWith("https://trusted")`)
  fall to lookalike hosts and credential-in-URL tricks; parse and compare
  scheme, host, port, and path properly when you probe.
- `shell.openExternal` on attacker-influenced URLs: test `file:` and other
  custom schemes, handler argument injection, and ambiguous encodings.

### Isolation and sandbox settings
- `nodeIntegration: true` in any renderer that can run untrusted script
  (remote pages, user content, markdown/HTML rendering) usually turns
  injection straight into native execution — prove the script source.
- `contextIsolation: false` or `sandbox: false` weaken boundaries but are not
  standalone proof of compromise; chain them to a reachable privileged API.
- `webSecurity: false`, insecure-content allowances, and permissive
  `<webview>` preferences each break a different browser boundary; trace to a
  concrete cross-origin or local-file read.

### Custom protocols and deep links
- OS-delivered `myapp://` URLs and second-instance command lines are
  attacker-controlled input (a web page or document can trigger them). Probe
  host/path normalization, duplicate parameters, encoding depth, file-path
  handling, and option injection into any spawned process.
- Confirm which instance/profile/session receives the event and whether a
  deep link can drive navigation or a native action without user consent.
- Check how the scheme is registered (secure/standard/CORS/stream/privileged)
  since that changes origin and storage behavior for content served over it.

### Permissions, storage, secrets
- Session permission handlers (media, clipboard, display capture, USB/HID/
  serial, filesystem, external protocols) must decide per requesting
  frame/origin, not inherit trust from a first-party window.
- Inventory what renderer-reachable code can read: tokens, cookies, IndexedDB,
  local storage, on-disk databases, keychain wrappers, local service ports or
  named pipes. At-rest encryption is moot if the bridge will decrypt on
  request or the key sits next to the data.

### Updates and native code
- Trace the update chain: feed URL/channel control, TLS identity, redirect
  handling, artifact signature and publisher verification, rollback policy.
  HTTPS alone does not authenticate an artifact; a mutable feed with
  mandatory independent signatures is not automatically RCE.
- Native modules and helper binaries are part of the attack surface,
  especially if renderer input reaches their arguments.

## Key Probes (conceptual)

- From the least-trusted reachable document (remote page, embedded webview,
  rendered user content), enumerate the bridge object and call each export
  with benign marker arguments.
- Navigate or redirect a privileged window to an attacker origin and check
  whether the bridge is present there.
- Trigger the deep-link scheme from a browser with crafted host/path/params
  and watch for navigation, file access, or process spawn.
- Invoke an IPC handler with a path-traversal or option-injection argument
  (e.g. a file-open handler pointed outside its intended directory).
- Point the updater at a controlled feed (if config allows) and see whether
  unsigned or downgraded artifacts are accepted.

## False-Positive Guards

- A preload/handler existing is not a vuln if the untrusted document cannot
  reach it, or the handler rejects the sender, state, or arguments — show
  the accepted call, not just the channel.
- Disabled isolation/sandbox flags without a reachable privileged API are
  hardening notes.
- Remote content with no bridge, no Node integration, and no privileged
  permissions is just a web page; test it as one.
- Secret-looking strings scoped to test/synthetic data, or that authorize
  nothing downstream, are not credential exposure.
- Findings from static bundle reading must be confirmed on the installed
  build and version you claim.

## Evidence Bar (six-criteria gate)

- Reproducible: exact app/Electron version, window preferences, document and
  frame origin, and steps from attacker input to main-process effect.
- Working PoC: the complete chain executed — e.g. remote content or a deep
  link reaching a bridge call that reads a file, spawns a process, or leaks
  a credential. Distinguish renderer script execution, bridge access,
  accepted IPC, privileged data access, and native execution; claim only
  the level you reached.
- Demonstrably exploitable: a realistic delivery path (victim opens link/
  document/page) with no unrealistic preconditions.
- In-scope: desktop app listed as an asset and RE/decompilation permitted by
  program rules; otherwise stop at black-box observation.
- Qualified: native capability reached by untrusted content, credential
  theft, or update-chain compromise.
- Eligible: not a self-XSS-only or local-attacker-already-admin scenario the
  program excludes.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
