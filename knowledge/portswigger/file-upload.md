# File Upload Vulnerabilities

> Reference only. This file distills PortSwigger Web Security Academy learning material for authorized testing. It never grants authorization for any target. Do not test any system without explicit, in-scope authorization. No PortSwigger account was created and no lab was attempted, solved, or submitted for this distillation.

## Sources — official topic page URL(s) + date read (2026-11-14).

Date read: 2026-11-14.

Primary source — official topic page, read in full (all sections, 347 lines in the fetched text):

- `https://portswigger.net/web-security/file-upload?cve=title` (URL as returned by search; the `?cve=title` suffix is the search-result form of the topic URL)

The topic page is a single page carrying every section listed in the task brief: what file upload flaws are, their impact, how they arise, how servers handle static-file requests, unrestricted uploads and web shells, flawed type validation, execution controls in upload directories, blacklist flaws, server-configuration override, extension obfuscation, flawed content validation, race conditions (including URL-based uploads), exploitation without remote code execution, uploads via `PUT`, and prevention. No separate sub-page URLs for those sections were found; they are headings on the one topic page. See Coverage for the full fetch log.

Lab pages — official URLs, identified via search. Full lab-page text fetches failed with an upstream 429 on 2026-11-14 (see Coverage). Lab entries below therefore rest on (a) the fully fetched topic page, which teaches every technique the labs exercise, and (b) official lab-page text returned in search-result snippets. Lab names, levels, and steps are recorded only where that evidence supports them; anything not evidenced is flagged as a gap rather than filled in.

- Lab 1: `https://portswigger.net/web-security/file-upload/lab-file-upload-remote-code-execution-via-web-shell-upload`
- Lab 2: `https://portswigger.net/web-security/file-upload/lab-file-upload-web-shell-upload-via-content-type-restriction-bypass`
- Lab 3: `https://portswigger.net/web-security/file-upload/lab-file-upload-web-shell-upload-via-path-traversal`
- Lab 4: `https://portswigger.net/web-security/file-upload/lab-file-upload-web-shell-upload-via-extension-blacklist-bypass`
- Lab 5: `https://portswigger.net/web-security/file-upload/lab-file-upload-web-shell-upload-via-obfuscated-file-extension`
- Lab 6: `https://portswigger.net/web-security/file-upload/lab-file-upload-remote-code-execution-via-polyglot-web-shell-upload`
- Lab 7: `https://portswigger.net/web-security/file-upload/lab-file-upload-web-shell-upload-via-race-condition`

Also fetched: `https://portswigger.net/web-security/all-labs#file-upload-vulnerabilities` (all-labs index; the text fetch returned topic headings only, with no lab list rendered — see Coverage).

All summaries below are paraphrases in the author's own words. Short phrases, filenames, header values, and payload strings are reproduced as documented because they are the test inputs themselves.

## When and where to test — features/parameters/contexts, when each test applies.

All seven labs exercise the same feature shape: an authenticated image upload (an avatar/profile-picture upload) backed by a `multipart/form-data` POST, with uploaded files later fetched by a plain GET. In real authorized testing, apply the same lane to any in-scope feature that accepts a file from the user. The topic page's reasoning generalizes beyond avatars; the lab pattern is only the training example.

Features and contexts to cover:

- Profile/avatar and image uploads. The primary PortSwigger context. Test whenever a feature accepts an image (JPEG/PNG or similar) and stores it for later display.
- Any document, attachment, or media upload: support tickets, profile documents, post/comment attachments, import functions, bulk-upload features. The same validation questions apply (name, type, contents, size) regardless of the expected file kind.
- URL-based uploads: features that accept a URL, fetch the remote file, and store a local copy. The topic page calls out a distinct race-condition shape here (server-side fetch plus hand-rolled temporary storage and validation). Test the race lane specifically when a URL-upload feature exists.
- Endpoints that may accept `PUT`: even with no upload UI, a server configured for `PUT` can be an upload vector. Test only where the method is advertised and the endpoint is in scope (see Detection probes, step 8).
- Upload-adjacent parsing: features that parse or preview uploaded files (image processing, document/office-file handling, XML-based formats). Test the parser lane (XXE-shaped checks, within authorization) when the server is known to parse the uploaded format.

Parameters and request parts that matter (from the topic page's `multipart/form-data` walkthrough):

- The `filename` value in the file part's `Content-Disposition` header. Servers commonly use it to decide the stored name and location. It is the carrier for extension games and for traversal sequences. Test it whenever you can intercept and rewrite the upload request.
- The file part's own `Content-Type` header (the per-part MIME label, e.g. `image/jpeg`). It is client-supplied. Test it whenever a rejection message mentions MIME types, and whenever acceptance seems to track the header rather than the bytes.
- The file bytes themselves: leading magic/signature bytes, intrinsic properties such as image dimensions, and embedded metadata. Test content validation with polyglots and magic-byte prefixes when header/extension tricks are rejected.
- The stored location and serving path: the GET path that returns the uploaded file, and the response `Content-Type` header on that GET. The topic page notes the response header usually reflects the server's extension-to-MIME mapping when the application has not set it explicitly, so it is a useful clue about how the server classified the file.
- File size. The topic page notes missing size limits can fill disk space. Do not test this destructively (see Safe-testing notes). Size matters in the race lane for a different reason: larger files and chunked processing can lengthen the validation window.

When each test applies:

- Start with the unrestricted-upload check on every upload feature: a harmless script file with an executable extension, uploaded normally, then requested. If it executes, stop and record; deeper bypasses are unnecessary.
- Run the Content-Type lane when a plain script upload is rejected and the rejection (or acceptance behaviour) mentions MIME types, or when acceptance changes with the part header alone.
- Run the execution-location lane when a script uploads successfully but requesting it returns its source as plain text or an error instead of executing it: the upload directory may be non-executable while another directory is not. This is also the trigger for the traversal and configuration-override lanes.
- Run extension-obfuscation lanes when rejections name extensions (blacklist wording such as a named extension being disallowed, or allowlist wording such as only JPG/PNG being allowed). The exact wording tells you whether you face a blacklist, an allowlist, or a stripping transform.
- Run the content-validation / polyglot lane when extension and header tricks all fail and the server appears to inspect the file itself (for example, it rejects non-images even with an image extension and an image MIME label).
- Run the race lane when validation looks robust — every bypass is rejected — but there is any sign the file is stored before validation completes (brief reachability, a delete-after-check pattern, antivirus-style checking, or URL-based fetch-then-validate). The topic page warns this flaw is subtle in black-box testing and may only be visible if source or behaviour leaks the ordering.
- Run the non-RCE lanes (client-side script upload, parser exploitation) when server-side execution is not achievable: an upload that stores HTML/SVG, or a parser for XML-based formats, can still be a finding on its own terms.

## Detection probes — ordered minimal-to-deep probes with expected signals (extension/MIME acceptance matrix, upload-location reachability, execution checks with harmless shells).

Work in order. Stop and record as soon as a probe proves execution or another confirmed impact; do not run deeper bypasses against a target that already yielded. Use a harmless marker shell for every execution check (see Payloads): a script that outputs a fixed, unique marker string and does nothing else. Never use a command-execution shell as a first probe on a real target.

1. Baseline legitimate upload. Upload a genuine, small image of the expected type through the normal UI. Record: the upload request (method, path, field names, `filename`, part `Content-Type`), the success message (it may disclose the stored path, e.g. a message naming the stored file), and the GET request that fetches the file back (path pattern, status, response `Content-Type`). Expected signal: a working baseline and a known storage/fetch path pattern to reuse for every later probe. If no fetch path is visible, look in proxy history for the image GET, as the lab walkthroughs do.
2. Plain script upload, unmodified. Upload a harmless marker script with a server-side extension matching the stack (`.php` in the PortSwigger material; adapt to the target stack only where the stack is evidenced). Keep the browser-supplied part `Content-Type`. Then GET the stored file at the baseline fetch path. Expected signals:
   - Executed: the response contains the marker output and not the script source — unrestricted upload, confirmed (Lab 1 shape).
   - Served as plain text: the response contains the script source with a `text/plain`-style content type — the file was stored but the directory does not execute it. Move to probes 5–6 (location/traversal/config).
   - Error or rejection naming the extension or MIME type: a validation layer exists. Note the exact wording; it selects the next lane. Move to probes 3–4.
   - Accepted on upload but the file is gone / 404 on fetch: possible upload-then-delete validation. Note it; it is a race-lane hint (probe 7).
3. Extension/MIME acceptance matrix. Vary one variable at a time, keeping the body a harmless marker script unless stated otherwise. Build a small matrix and record accept/reject plus the exact message for each cell:
   - Extensions: the expected image extension, a script extension, an alternative script extension (see Bypass library), a double extension, a case-variant extension.
   - Part `Content-Type` values: the browser default for the script file, `image/jpeg`, `image/png`, `text/plain`.
   - Bodies: script bytes vs. genuine image bytes, each paired with script and image extensions.
   Expected signals: acceptance that follows the part `Content-Type` alone (same script body accepted with `image/jpeg`, rejected otherwise) proves header-trust validation (Lab 2 shape). Acceptance that follows the extension alone points at extension validation. Acceptance that follows neither — only genuine image bytes pass — points at content validation (Lab 6 shape). Rejection messages that name allowed MIME types or allowed extensions are direct evidence of which check fired.
4. Header-only bypass confirmation. Take the rejected script upload, change only the file part's `Content-Type` to an allowed image MIME type (`image/jpeg` or `image/png`), and resend. Then GET the file. Expected signal: upload accepted and marker executes — Content-Type restriction bypass, confirmed. If the upload is accepted but the file is served as plain text, the bypass worked but execution is blocked by location; move to probe 5.
5. Execution-location check. When a script is stored but not executed, compare behaviour across paths: request the file at its stored location and note status, response `Content-Type`, and whether source or output is returned. Check whether other directories on the same host execute scripts (only paths already evidenced in normal use, or the upload path's parent as reached via traversal in probe 6). Expected signal: plain-text serving in the upload directory alongside execution elsewhere indicates directory-specific execution configuration — the precondition for the traversal and configuration-override lanes. The topic page notes configuration often differs between directories and between hosts behind a reverse proxy, so do not assume one directory's behaviour describes the whole site.
6. Traversal and configuration-override probes. Only after probe 5 shows stored-but-not-executed (or after a blacklist rejection — see Bypass library):
   - Traversal: rewrite `filename` to include a traversal sequence (plain `../`, then URL-encoded-slash forms). Watch the success message: a message that still names the upload directory suggests the sequence was stripped; a message naming a traversed path suggests it survived and was decoded. Then request the file at the traversed location and check for execution vs. plain text.
   - Configuration override: attempt to upload a directory configuration file (`.htaccess` on Apache, `web.config` on IIS) mapping a custom extension to an executable MIME type, then upload the marker script under that custom extension and request it. Expected signal: the custom-extension file executes — configuration override, confirmed. Treat this as a high-care probe: it writes server configuration for a directory. Only run it where explicitly authorized and where the impact is understood; prefer the traversal lane first and record a blocked config upload as a negative for this lane.
7. Race-condition probe. Only when validation otherwise looks robust and there is a hint of store-before-validate (probe 2's accept-then-gone pattern, antivirus-style messaging, or URL-based upload). Upload the marker script, then immediately issue repeated GETs for the stored path in quick succession (the taught method uses a request-racing tool issuing one upload followed by several rapid GETs). Expected signals: one or more GETs return 200 with marker output while later GETs 404 — a race window, confirmed. All GETs 404 with no execution is a negative for the window as tested, not proof no window exists; the topic page warns windows can be milliseconds. For URL-based uploads, also note whether any temporary path or randomized directory name is guessable/brute-forceable and whether a larger/padded file lengthens processing — record observations only; do not run large brute-force loops without explicit authorization and rate limits.
8. PUT discovery (no-UI lane). Send `OPTIONS` requests to in-scope endpoints and look for `PUT` in the advertised methods. If `PUT` is advertised on an in-scope path, test a single harmless `PUT` of a marker file to a clearly test-owned path, then GET it. Expected signal: `PUT` accepted and the file is retrievable/executable — alternative upload vector, confirmed. No `PUT` advertised, or `PUT` rejected, is a negative for this lane.
9. Non-RCE probes (only if server execution is not achieved). Upload a harmless HTML or SVG file containing a benign marker script, and check how it is served (same origin? rendered as HTML/SVG? script inert?). Separately, if the server parses XML-based formats (e.g. office documents), record the parsing behaviour for the XXE lane. Expected signals: same-origin rendering of uploaded script content, or parser behaviour indicating XML processing, each justify a dedicated follow-up lane. Do not claim stored XSS or XXE from upload acceptance alone; rendering/execution must be observed.

Record for every probe: request, response status and key headers, exact acceptance/rejection wording, stored path as reported, and fetch-path behaviour. The exact wording is evidence — it distinguishes blacklist, allowlist, MIME, and content checks.

## Test cases — one numbered entry per lab: lab name + level + technique taught + steps + key payload(s). Cover EVERY lab.

Common lab shape (all seven): log in to the lab's own account, use the avatar image upload (`POST /my-account/avatar` to upload; uploaded files fetched via `GET /files/avatars/<filename>`), and confirm execution by requesting the uploaded file. The lab proof in each walkthrough is reading the lab's own secret file; in real authorized testing, substitute the harmless marker shell from Payloads and never read files outside your own test objects. Levels below are as given in the task brief and corroborated by search evidence; the lab pages themselves could not be fully fetched (429 — see Coverage), so levels are recorded as brief-plus-snippet evidence, not as directly verified on the lab pages.

### 1. Remote code execution via web shell upload — Apprentice

Technique taught: unrestricted upload. No validation is performed before the file is stored, so a server-side script uploads and executes directly.

Steps:

1. Log in to the lab account and upload a normal image as the avatar; note the fetch path for the uploaded image.
2. Prepare a basic PHP shell file (key payload below).
3. Upload the shell file as the avatar through the normal upload flow. Observe that the upload is accepted.
4. Request the uploaded file at the fetch path. Observe execution output rather than image data or script source.
5. In the lab, the output is the lab secret, submitted via the lab banner. In real testing, the marker output alone is the proof.

Key payload (lab form; use the harmless marker variant on real targets):

- `<?php echo file_get_contents('/home/carlos/secret'); ?>` — lab proof form, reading the lab's own secret file. Harmless equivalent: `<?php echo 'UPLOAD-PROBE-MARKER'; ?>`.

### 2. Web shell upload via Content-Type restriction bypass — Apprentice

Technique taught: the server checks the client-supplied per-part `Content-Type` header instead of the file's actual contents, so relabelling the part bypasses the check while the extension still drives execution.

Steps:

1. Log in and upload a normal image; note the fetch path.
2. Prepare the same basic PHP shell as in Lab 1.
3. Attempt to upload the shell normally. Observe rejection: only image MIME types (`image/jpeg` or `image/png`) are allowed.
4. Intercept the upload request (proxy/Repeater) and find the file part. Keep the `filename` with its script extension and the PHP body unchanged; change only the part's `Content-Type` header to `image/jpeg` (or `image/png`).
5. Resend. Observe the upload is now accepted.
6. Request the uploaded file at the fetch path. Observe execution output.

Key payloads:

- File body: `<?php echo file_get_contents('/home/carlos/secret'); ?>` (lab form; harmless marker variant on real targets).
- Header change: file-part `Content-Type: image/jpeg`.

### 3. Web shell upload via path traversal — Practitioner

Technique taught: the upload directory does not execute scripts (stored scripts are served as plain text), but a traversal sequence in `filename` places the shell in a parent directory where execution is enabled. A plain traversal sequence is stripped; an obfuscated (URL-encoded slash) sequence survives and is decoded server-side.

Steps:

1. Log in and upload a normal image; note the fetch path (`GET /files/avatars/<image>`).
2. Prepare the basic PHP shell.
3. Upload the shell as the avatar. Observe the upload itself is not blocked.
4. Request the shell at the avatar fetch path. Observe the server returns the PHP source as plain text instead of executing it — execution is disabled in the upload directory.
5. Intercept the upload request and change `filename` in `Content-Disposition` to include a traversal sequence: `filename="../exploit.php"`. Resend. Observe the success message still names the upload directory (e.g. the file is reported under `avatars/`), indicating the sequence was stripped.
6. Obfuscate the sequence by URL-encoding the forward slash: `filename="..%2fexploit.php"`. Resend. Observe the success message now names a traversed path (e.g. `avatars/../exploit.php`), indicating server-side decoding.
7. Request the file at the traversed location (via the encoded traversal in the fetch path). Observe execution output, showing the file landed in the higher directory (`/files`) and was executed there.
8. In the lab, submit the secret. In real testing, marker output at the traversed path is the proof; also record the plain-text serving observed in step 4, which on its own can leak source.

Key payloads:

- File body: `<?php echo file_get_contents('/home/carlos/secret'); ?>` (lab form; harmless marker variant on real targets).
- Filenames: `../exploit.php` (stripped), `..%2fexploit.php` (effective in the lab).

### 4. Web shell upload via extension blacklist bypass — Practitioner

Technique taught: a blacklist blocks dangerous extensions such as `.php`, but the server lets the attacker upload a directory configuration file that maps an arbitrary custom extension to an executable MIME type — so the blacklist is bypassed by changing what the server executes, not by sneaking a blocked extension past it. The topic page also teaches the related blacklist weakness: lesser-known alternative extensions that the server still executes.

Steps:

1. Log in and upload a normal image; note the fetch path.
2. Prepare the basic PHP shell as `exploit.php` and attempt to upload it. Observe rejection: `.php` files are not allowed.
3. First upload: a configuration file. Change the upload's `filename` to `.htaccess` and replace the file body with the Apache directive below, mapping a custom extension (`.l33t` in the walkthrough) to the PHP handler. Upload it.
4. Second upload: change `filename` to `exploit.l33t` and restore the PHP shell body. Upload it. Observe acceptance — the custom extension is not blacklisted.
5. Request the file at the fetch path with the custom extension. Observe execution output: the malicious configuration caused the `.l33t` file to be executed as PHP.
6. In the lab, submit the secret. In real testing, marker output is the proof. Note this lab needs two uploads; a single-upload test would miss it.

Key payloads:

- Configuration body: `AddType application/x-httpd-php .l33t`
- Shell filename: `exploit.l33t`
- Shell body: `<?php echo file_get_contents('/home/carlos/secret'); ?>` (lab form; harmless marker variant on real targets).
- Related topic-page alternatives (blacklist class, not the lab's working route): `.php5`, `.shtml`.

### 5. Web shell upload via obfuscated file extension — Practitioner

Technique taught: extension validation and filename handling disagree about where the filename ends. A URL-encoded null byte lets the validation view see an allowed extension while the stored file keeps the executable extension.

Steps:

1. Log in and upload a normal image; note the fetch path.
2. Prepare the basic PHP shell as `exploit.php`.
3. Attempt to upload it. Observe rejection: only JPG and PNG files are allowed.
4. Intercept the upload request and change `filename` to include a URL-encoded null byte followed by an allowed extension: `filename="exploit.php%00.jpg"`.
5. Resend. Observe the upload succeeds, and the success message refers to the file as `exploit.php` — the null byte and the trailing `.jpg` were stripped in storage.
6. Request `exploit.php` at the fetch path. Observe execution output.
7. In the lab, submit the secret. In real testing, marker output is the proof.

Key payloads:

- Filename: `exploit.php%00.jpg`
- File body: `<?php echo file_get_contents('/home/carlos/secret'); ?>` (lab form; harmless marker variant on real targets).
- Related obfuscations taught on the topic page (same discrepancy class; test each where the null-byte form fails): see Bypass library, group 5.

### 6. Remote code execution via polyglot web shell upload — Practitioner

Technique taught: the server inspects file contents to confirm a genuine image (so extension and header tricks fail), but a polyglot file — a valid image carrying script code in its metadata — passes the content check and still executes when served under a script extension.

Steps:

1. Prepare the basic PHP shell and attempt to upload it. Observe the server blocks non-images even with techniques from earlier labs.
2. Build a polyglot PHP/JPG: take a genuine JPG and embed the PHP payload in its metadata Comment field with ExifTool, saving the result with a `.php` extension (command below).
3. Upload the polyglot file as the avatar through the normal flow. Observe acceptance — the content check sees a genuine image.
4. Request the uploaded file at the fetch path. The response is binary image data with the executed output embedded in it; search the response for the marker strings bracketing the output (`START` … `END` in the walkthrough) and read the output between them.
5. In the lab, submit the secret found between the markers. In real testing, use a marker-only payload and search for the marker string in the binary response.

Key payloads:

- Build command: `exiftool -Comment="<?php echo 'START ' . file_get_contents('/home/carlos/secret') . ' END'; ?>" <YOUR-INPUT-IMAGE>.jpg -o polyglot.php`
- Harmless equivalent: `exiftool -Comment="<?php echo 'START UPLOAD-PROBE-MARKER END'; ?>" <input>.jpg -o polyglot.php`, then search the fetch response for `UPLOAD-PROBE-MARKER`.
- Stored filename: `polyglot.php`; fetch path: `/files/avatars/polyglot.php` in the lab.

### 7. Web shell upload via race condition — Expert

Technique taught: validation itself is robust, but the file is moved into a web-accessible location before validation completes and is only deleted afterwards (virus-check pattern). In the short window between storage and deletion, the file can be requested and executed. The taught exploitation method races the upload with immediate follow-up requests.

Steps:

1. Log in and upload a normal image; note the fetch path.
2. Prepare the basic PHP shell as `exploit.php`.
3. Attempt to upload it. Observe the server appears to block non-images, including with earlier labs' techniques. (The lab exposes source showing the file is moved to an accessible folder, virus-checked, and removed only after the check — in real testing this ordering must be inferred from behaviour; see Detection probe 7.)
4. Send the upload request to a request-racing tool (Turbo Intruder in the walkthrough, via the proxy history entry for the upload POST).
5. Configure the race: one upload POST immediately followed by several GETs for the uploaded file (five GETs in the walkthrough). The walkthrough notes the lab's window is generous enough for manual rapid succession in Repeater, but teaches the racing-tool method as the practical approach for millisecond windows in the wild.
6. Run the race. Observe that some GETs return 200 with execution output — those requests landed after upload but before validation finished and the file was deleted — while later GETs fail.
7. In the lab, submit the secret. In real testing, a single 200 with marker output inside the window is the proof; record how many GETs hit vs. missed.

Key payloads:

- File body: `<?php echo file_get_contents('/home/carlos/secret'); ?>` (lab form; harmless marker variant on real targets).
- Race shape: 1 × `POST /my-account/avatar` (upload `exploit.php`) followed immediately by 5 × `GET /files/avatars/exploit.php`.
- Related topic-page variants (URL-based uploads, randomized temporary names, window extension): see Bypass library, group 7.

## Bypass library — grouped by defense: upload bypasses (extension games incl. blacklist/allowlist, double extensions, case tricks, null byte/trailing dot/space where documented, MIME/Content-Type tricks, MIME sniffing, polyglots, path traversal in filename, race windows, overwrite tricks).

Every entry below is drawn from the fetched topic page or an official lab-page snippet. Where the fetched material is silent or thin, that is stated instead of filled in. Order within each group runs from simplest to most involved. Filenames use `exploit` as the stem, matching the topic page; adapt the stem and the script extension to the evidenced stack.

### 1. No validation at all

- Upload the script with its normal executable extension and request it. If it executes, no bypass is needed. This is the baseline every other group is measured against.

### 2. MIME / Content-Type header trust (per-part header checked, contents not checked)

Defense: the server allows only expected MIME types (e.g. `image/jpeg`, `image/png`) based on the file part's `Content-Type` header, without verifying the bytes match.

Bypasses:

- Relabel the part: keep the script extension in `filename` and the script body, change only the part `Content-Type` to `image/jpeg` (or `image/png`). The header is client-supplied and, in the flawed design, implicitly trusted.
- Matrix the header: if one image MIME value fails, try the other allowed values named in rejection messages, and `text/plain` as a control to confirm the check tracks the header at all. Record which values the server names; do not guess an allowlist the server has not disclosed.

What does not help here: changing the extension or the bytes. If relabelling alone flips rejection to acceptance, the defense is header-trust and the lane is proven at the acceptance step; execution still needs the fetch-path check.

### 3. Execution disabled in the upload directory

Defense: the server stores uploads in a directory configured not to execute scripts, so a stored script is served as plain text or errors. Configuration commonly differs by directory (and by host behind a proxy), so this defense is location-specific, not global.

Bypasses:

- Move the file: use filename traversal to store the shell in a directory where execution is enabled (group 6).
- Change the directory's configuration: upload a directory configuration file that maps an extension to an executable MIME type (group 4), then upload the shell under that extension.
- Diagnostic signal: a stored script returned as plain text with a `text/plain` response content type confirms storage succeeded and execution is the blocked step. The same signal can also indicate a source-leak path on its own (see Impact notes).

### 4. Extension blacklist (named dangerous extensions blocked)

Defense: specific extensions (e.g. `.php`) are rejected. The topic page treats blacklisting as inherently fragile: parsing discrepancies and omitted extensions both defeat it.

Bypasses:

- Alternative executable extensions: try lesser-known extensions the server may still execute, as documented: `.php5`, `.shtml`. Only extensions the server is actually configured to execute will work; acceptance without execution is not a bypass.
- Configuration override (the Lab 4 route): upload `.htaccess` (Apache) containing `AddType application/x-httpd-php .l33t`, then upload the shell as `exploit.l33t`. The custom extension is not blacklisted, and the uploaded configuration makes the server execute it as PHP. The topic page notes the general mechanism: Apache loads per-directory settings from `.htaccess`; IIS uses `web.config` for per-directory settings (the documented `web.config` example maps `.json` to `application/json` for serving — it illustrates the mechanism, not an execution mapping; do not present it as a working execution payload). Only attempt configuration upload where explicitly authorized; it alters server behaviour for a directory.
- Obfuscation games (group 5): any discrepancy between validation parsing and storage/execution parsing can defeat a blacklist even when the list itself is exhaustive.

### 5. Extension validation by parsing: obfuscation games (blacklist and allowlist)

Defense: validation inspects the filename string — case-sensitively, by suffix, by stripping, or by allowlisting suffixes such as `.jpg`/`.png` — while a different layer decides storage and execution. Every bypass below exploits a parsing discrepancy documented on the topic page. Test them one at a time and record which form the success message reports as the stored name; the reported name reveals how the server actually parsed the filename.

- Case variation: `exploit.pHp`. Works when validation is case-sensitive but the extension-to-MIME mapping is not.
- Multiple / double extensions: `exploit.php.jpg`. Works when the parsing algorithm picks a different extension than validation assumed (interpreted as PHP by one layer, JPG by another).
- Trailing characters: `exploit.php.` — a trailing dot. The topic page states some components strip or ignore trailing whitespace, dots, and similar characters; the documented example filename uses a trailing dot. A trailing space is within the documented class ("trailing whitespaces") but no trailing-space example filename is given on the fetched page — test `exploit.php ` (trailing space) as an instance of the documented class and record the result, noting the example gap.
- URL encoding of the dot: `exploit%2Ephp`. Also try double URL encoding, as documented. Works when validation does not decode the value but the server decodes it later before storage/execution.
- Semicolon or URL-encoded null byte before the extension: `exploit.asp;.jpg` or `exploit.asp%00.jpg` (topic-page forms), and `exploit.php%00.jpg` (Lab 5 working form). Works when high-level validation and lower-level (C/C++) file handling disagree about where the filename ends. Lab 5 evidence: the success message names the stored file `exploit.php`, showing the null byte and suffix were dropped in storage.
- Multibyte unicode: sequences such as `xC0 x2E`, `xC4 xAE`, or `xC0 xAE`, which may be translated to a dot (`x2E`) when a UTF-8-parsed filename is converted to ASCII before use in a path. Test only where unicode normalization is plausible; record the exact bytes sent.
- Non-recursive stripping: `exploit.p.phphp`. Works when the defense strips a prohibited string (`.php`) once, non-recursively, so removing the inner occurrence leaves a valid extension behind (`exploit.php` after stripping). Construct by nesting the blocked string inside itself; verify from the reported stored name.
- The topic page states this is only a small selection of possible obfuscations. Do not treat the list as exhaustive; any other discrepancy must be evidenced by the target's own parsing behaviour (reported stored name vs. validation verdict) before it is claimed as a bypass.

### 6. Path traversal in `filename` (storage location control)

Defense: none on the filename path, or a stripping filter on traversal sequences.

Bypasses:

- Plain traversal: `filename="../exploit.php"`. In Lab 3 this was stripped (success message still named the upload directory). A stripped result is diagnostic, not a failure of the lane — it tells you a filter exists and invites obfuscation.
- Encoded-slash traversal: `filename="..%2fexploit.php"`. In Lab 3 the server decoded the value after validation, the success message named the traversed path, and the file landed in the parent directory where it executed. Try encoded forms (and, by analogy with group 5, double encoding) when the plain form is stripped, and always read the success message for the stored path.
- Fetch-path traversal: requesting the stored file may itself need the encoded traversal in the GET path (Lab 3: the fetch used an encoded traversal segment). If a direct fetch 404s after a traversed upload, try the traversed fetch path before concluding failure.

### 7. Content validation (file bytes inspected)

Defense: the server verifies intrinsic properties (e.g. image dimensions — a bare script has none) or magic/signature bytes (e.g. JPEG files begin `FF D8 FF`), rather than trusting headers or extensions.

Bypasses:

- Polyglot via metadata (Lab 6 route): a fundamentally valid image carrying script code in its metadata (ExifTool Comment field), saved under a script extension. Passes image checks; executes when requested under the script extension because the server still dispatches on extension. See Payloads for the build command and structure.
- Magic-byte prefix: the topic page documents signature-byte checks (JPEG `FF D8 FF`) and polyglot construction via metadata tooling. A bare script prefixed with magic bytes is not documented as a working Lab 6 route on the fetched pages — the documented route is a genuine image with embedded payload. Prefer the genuine-image polyglot; if a magic-prefix variant is tried, record it as an unconfirmed variant, not as PortSwigger-documented.
- Dimensions and structure: because dimension checks reject files with no image properties, the polyglot must remain a structurally valid image. Verify the built polyglot still opens/displays as an image locally before uploading it.

### 8. Robust validation with store-before-validate (race windows)

Defense: validation is thorough, but the file reaches a web-accessible location before validation finishes and is deleted only afterwards (typical of antivirus-style checking). The window may be milliseconds.

Bypasses:

- Race the window: issue the upload and then immediate, rapid GETs for the stored path (taught method: one POST followed by five GETs via a racing tool). Any 200 with execution output inside the window proves the flaw even though the file is deleted moments later.
- URL-based uploads (distinct shape): the server fetches the remote file and creates a local copy before validating, using hand-rolled temporary storage because framework upload validation does not apply to HTTP-fetched files. If the temporary copy sits in a randomized directory, the attack needs the name: randomized names from pseudo-random generators such as PHP's `uniqid()` may be brute-forceable. Record whether any temporary name is observable or predictable; do not run unbounded brute-force.
- Lengthen the window: upload a larger file so processing takes longer; if processing is chunked, put the payload at the start followed by padding bytes. This is documented as a way to widen the brute-force/race window for URL-based uploads. Keep file sizes modest and authorized; do not use this to fill disk (see Safe-testing notes).
- Detection note: the topic page warns these flaws are subtle in black-box testing unless source or behaviour leaks the ordering. A failed race is a negative for the window as tested, not proof the ordering is safe.

### 9. Overwrite via filename (limited documentation on fetched pages)

What the fetched pages establish: if the filename is not validated, uploading a file with the same name as an existing critical file can overwrite it; traversal can extend this to unanticipated locations; the prevention guidance is to rename uploads to avoid collisions. No dedicated overwrite lab, technique walkthrough, or overwrite payload is present on the fetched pages.

Testing stance: do not overwrite any file you do not own. The only safe overwrite probe is against your own previously uploaded test file: upload a second file with the same name and different marker content, then fetch it and check which content is served. Overwrite of your own object proves collision behaviour without touching other files. Any claim beyond own-object collision (e.g. overwriting application or configuration files) must not be tested without explicit authorization naming that impact, and must not be inferred from the topic page alone.

### 10. No upload function: `PUT` method

Defense: none assumed; the vector is server configuration advertising `PUT`.

- Discover with `OPTIONS` requests to in-scope endpoints; look for `PUT` among advertised methods.
- Upload with `PUT /images/exploit.php` (path adapted to the advertised endpoint), an executable content type, and the marker body; then GET the path. See Payloads for the documented request shape.

### 11. Non-RCE upload vectors

- Client-side scripts: upload HTML or SVG files containing `<script>` content. If the file is served from the same origin as the upload and rendered in other users' browsers, it can act as stored script execution. Same-origin serving is a precondition stated on the topic page; cross-origin serving defeats this vector via same-origin policy. Confirm by observing rendering, not by acceptance alone.
- Parser flaws: if the server parses XML-based formats (the topic page names Microsoft Office `.doc` and `.xls` files), the parsing step itself can be a vector (XXE is named). This lane needs format-specific testing beyond the file-upload topic page; record the parser observation and test under the relevant lane with proper authorization.

### 12. MIME sniffing

Not documented on the fetched official pages. The topic page as fetched contains no MIME-sniffing bypass, no discussion of content sniffing by browsers, and no `X-Content-Type-Options` material. No MIME-sniffing bypass is claimed in this file. If sniffing behaviour is observed on a real target, record it as target-observed behaviour under its own lane, not as PortSwigger-documented file-upload technique. (Related but distinct: the response `Content-Type` header clue in Detection probes and the same-origin rendering precondition in group 11 are documented and are covered above.)

## Payloads — grouped functional payload strings (harmless proof shells and polyglot structures as documented).

Conventions: `UPLOAD-PROBE-MARKER` is a placeholder — replace it with a unique per-test string (e.g. including the date and a random suffix) so a hit cannot be confused with cached or other-test content. Lab forms reading `/home/carlos/secret` are shown only to preserve the documented lab proof; never use a file-read payload against paths outside your own test objects on a real target.

### Harmless proof shells (use these on real targets)

- PHP marker shell (preferred first probe): `<?php echo 'UPLOAD-PROBE-MARKER'; ?>`
- PHP marker shell with bracketing (for polyglot/binary responses where the output sits inside image data): `<?php echo 'START UPLOAD-PROBE-MARKER END'; ?>` — search the response for the marker between the brackets.
- File-read form, lab-documented only: `<?php echo file_get_contents('/home/carlos/secret'); ?>` — reads the lab's own secret file. On a real target, do not substitute other paths; use the marker shell instead. The most this form proves in a lab is server-side file read; the marker shell proves the same execution fact without touching other files.
- Command-parameter form, topic-page-documented: `<?php echo system($_GET['command']); ?>`, invoked as `GET /example/exploit.php?command=id`. Documented as the more versatile shell shape. On a real target, do not deploy a command-execution shell as a probe: it grants arbitrary command execution to anyone who finds the URL. If command execution must be demonstrated for a confirmed finding under explicit authorization, use a fixed, harmless, non-parameterized output instead and record the constraint. Never run destructive, exfiltrating, or pivoting commands.

### Polyglot structures (as documented)

- ExifTool metadata polyglot (Lab 6): `exiftool -Comment="<?php echo 'START ' . file_get_contents('/home/carlos/secret') . ' END'; ?>" <YOUR-INPUT-IMAGE>.jpg -o polyglot.php`
- Harmless ExifTool polyglot: `exiftool -Comment="<?php echo 'START UPLOAD-PROBE-MARKER END'; ?>" <input>.jpg -o polyglot.php` — genuine JPG input, PHP in the Comment metadata field, saved with a `.php` extension. Upload, fetch, and search the binary response for the marker.
- Signature bytes referenced for content checks: JPEG files begin with the bytes `FF D8 FF`. The documented polyglot route uses a genuine image (with valid dimensions and structure), not a bare script with a pasted prefix.

### Server-configuration payloads

- Apache directory override (Lab 4): file named `.htaccess`, body `AddType application/x-httpd-php .l33t`, followed by the shell uploaded as `exploit.l33t`. The `.l33t` extension is arbitrary; any unblocked extension mapped by the uploaded configuration serves the same role.
- Apache global-configuration illustration (topic page, context only — not an upload payload): `LoadModule php_module /usr/lib/apache2/modules/libphp.so` with `AddType application/x-httpd-php .php`. Included so the hunter recognizes what the `.htaccess` line is overriding.
- IIS directory configuration illustration (topic page, mechanism only): a `web.config` `<staticContent>` / `<mimeMap fileExtension=".json" mimeType="application/json" />` entry. This documents that IIS reads per-directory `web.config`; it is a serving mapping, not a documented execution payload.

### `PUT` upload request shape (as documented)

- `PUT /images/exploit.php` with `Content-Type: application/x-httpd-php` and a PHP body, then a GET for the same path. Harmless body: the marker shell above. Adapt the path to the endpoint that advertises `PUT`; the documented path is illustrative.

### Client-side / parser payload shapes (non-RCE lanes)

- HTML/SVG: an uploaded HTML file or SVG image containing a `<script>` tag with benign marker behaviour (e.g. writing a unique marker string into the document). Confirm by observing same-origin rendering; do not use credential- or session-touching script.
- XML-based formats: no XXE payload is given on the fetched file-upload pages; the topic page only names XXE as the parser-lane risk for XML-based formats such as `.doc`/`.xls`. Use the XXE lane's own documented payloads if that lane is authorized — do not invent them here.

### Filename strings (reproduced from the Bypass library for copy-paste)

- `exploit.php`, `exploit.pHp`, `exploit.php.jpg`, `exploit.php.`, `exploit%2Ephp`, `exploit.asp;.jpg`, `exploit.asp%00.jpg`, `exploit.php%00.jpg`, `exploit.p.phphp`, `exploit.php5` (as `.php5`), `exploit.shtml` (as `.shtml`), `exploit.l33t`, `.htaccess`, `../exploit.php`, `..%2fexploit.php`, `polyglot.php`.

## Impact notes — what a confirmed finding proves.

Impact depends on two factors the topic page names: which aspect of the file was not validated (size, type, contents, name), and what restrictions apply after upload. Record both for every finding; neither alone states the impact.

- Executed web shell (marker output on fetch): the attacker controls server-side code execution in the web server's context. The topic page states this effectively grants full control over the server: reading and writing arbitrary files, exfiltrating data, and pivoting against internal and external systems. A marker-only proof demonstrates the execution primitive; do not demonstrate the wider consequences (file reads beyond own objects, exfiltration, pivoting) to "prove" impact. The execution primitive plus the documented consequences is the finding.
- Stored-but-not-executed script served as plain text: proves the upload control failed even though execution is blocked in that directory. Impact on its own is source disclosure of the uploaded file (attacker-controlled content, low value alone) — but the same serving behaviour applied to application files would leak source, and the stored file becomes executable if it can be moved (traversal) or the directory configuration changed. Record it as a partial finding with the location precondition stated, not as RCE.
- Traversal-placed execution: proves both the upload flaw and a storage-location flaw. The file reached a directory it was never supposed to reach, under execution settings meant for trusted code. Impact is RCE with the added note that upload-directory hardening was bypassed by location, not by validation failure alone.
- Configuration override: proves an attacker can alter how the server treats files in a directory. Impact is RCE via a mapped extension, plus durable configuration change for that directory until the uploaded configuration file is removed. Cleanup matters more here than elsewhere (see Safe-testing notes).
- Race-window execution: proves validation ordering is unsafe — a file the validator would reject was executable, even briefly. Impact is RCE despite apparently robust validation. The window length and hit rate belong in the evidence; a single hit inside the window is sufficient proof.
- Polyglot execution: proves content validation is insufficient — the server verified the file was a genuine image and still executed embedded code because dispatch followed the extension. Impact is RCE with the note that content checks alone did not prevent it.
- Overwrite of an own-object file (same-name collision): proves the server does not rename uploads and that a later upload replaces an earlier file at the same path. Impact beyond own objects (overwriting application, configuration, or other users' files) must not be claimed without evidence from an authorized, explicitly scoped test; state the proven scope plainly.
- Client-side script upload rendered same-origin: proves stored script execution in victims' browsers (stored XSS shape). Impact is client-side: actions in the victim's session context, subject to same-origin serving. Cross-origin serving negates this vector; record the serving origin in the evidence.
- Parser-lane behaviour (XML-based formats): upload acceptance alone proves nothing here. Only observed parser behaviour (entity processing, external fetch, error disclosure) supports an XXE-shaped finding, under that lane's own evidence standard.
- Size/disk-fill: the topic page names disk-fill denial of service as a consequence of missing size limits. Do not demonstrate it. A finding here, if reported at all, rests on the evidenced absence of a size limit for small test uploads plus the documented consequence — never on filling disk.

What does not prove a finding: upload acceptance without execution or rendering; a rejection message naming a check (that proves the check exists, not that it fails); a file stored under a script extension but never fetched; a race attempt with zero hits (negative for the window as tested). Each of these is recorded as a probe result, not a finding.

## Safe-testing notes — no destructive commands, harmless proof shells only, no file writes outside own test objects, clean up own uploaded test files where possible.

- Reference only; authorization first. This file is learning material. Test only assets and features explicitly authorized, within program rules and scope. Unknown scope means out of scope.
- Harmless proof shells only. Use fixed-output marker shells (`echo` of a unique marker string). Do not deploy command-execution shells (`system($_GET[...])` shapes) on real targets, do not run OS commands through an uploaded shell, and do not read files outside your own test objects. The lab file-read payloads exist to read the lab's own secret; they are not a template for real-target file access.
- No destructive commands. No deletion, modification, or overwrite of files you do not own; no configuration changes beyond explicitly authorized configuration-override probes; no disk-fill, resource-exhaustion, or denial-of-service testing. Size-limit behaviour is noted from small uploads only.
- No file writes outside own test objects. Uploads go only to your own account's upload features and test-owned paths. Traversal probes must be bounded: prefer the smallest traversal that tests the hypothesis, target only paths that would hold your own uploaded file, and stop at the first evidence of placement outside the upload directory — do not traverse further to reach application or system paths. Configuration-override probes (`.htaccess`/`web.config`) alter server behaviour; run them only where explicitly authorized, and remove the uploaded configuration file immediately after the probe.
- Race probes stay bounded. Use small, fixed request counts (the taught shape is one upload plus a handful of GETs). No unbounded brute-forcing of randomized directory names, no large-file flooding, no sustained racing loops. Record hit/miss counts and stop once the window is proven or the bounded attempt is exhausted.
- Client-side probes stay benign. Uploaded HTML/SVG test content must not touch credentials, sessions, or other users' data, and must not be placed where other users will load it unless the test design explicitly authorizes that and the content is inert.
- Clean up own uploaded test files where possible. Delete or overwrite-with-benign-content every test upload you created — marker shells, polyglots, traversal-placed files, configuration files, and PUT-created files — using the application's own delete/replace affordances where available. If no delete path exists, record the stored filenames and paths in the finding evidence so the owner can remove them, and note the residue explicitly. Verify cleanup by re-fetching each path and recording the result (404/gone, or still present with the reason noted).
- Evidence handling. Record requests, responses, and exact server wording for accepted and rejected probes. Do not include other users' data, credentials, or secrets in evidence. If a probe unexpectedly returns sensitive data, stop, do not retain or expand access to it, and report the exposure through the authorized channel.
- Lab hygiene (training only). Lab credentials and lab secret paths in this file belong to the training platform. Never reuse lab credentials or lab payload paths against real systems.

## Coverage — labs enumerated (count), pages fetched, gaps (record load failures, do NOT invent content).

Labs enumerated: 7. The expected list of 7 in the task brief matches the official topic's lab set as evidenced by search results (official lab-page snippets for Labs 3–7, plus lab-list evidence for Labs 1–2). No eighth file-upload lab, removal, or rename was evidenced in the material fetched on 2026-11-14. Because the all-labs index text fetch did not render the lab list (see below) and the lab pages themselves returned 429, a newer lab added after the search index's crawl, or a rename not yet reflected in search results, cannot be ruled out from this evidence alone. Re-verify the lab count against the live all-labs page before treating 7 as current.

Labs covered in Test cases (7/7):

1. Remote code execution via web shell upload (Apprentice)
2. Web shell upload via Content-Type restriction bypass (Apprentice)
3. Web shell upload via path traversal (Practitioner)
4. Web shell upload via extension blacklist bypass (Practitioner)
5. Web shell upload via obfuscated file extension (Practitioner)
6. Remote code execution via polyglot web shell upload (Practitioner)
7. Web shell upload via race condition (Expert)

Pages fetched:

- Topic page `https://portswigger.net/web-security/file-upload?cve=title` — fetched in full, both halves (lines 0–231 and 231–347), 2026-11-14. This is the source for all Bypass library groups except where a lab snippet is cited, and for the impact, PUT, non-RCE, and prevention material.
- All-labs index `https://portswigger.net/web-security/all-labs#file-upload-vulnerabilities` — fetched, but the text extraction returned only topic headings (including "File upload vulnerabilities") with no lab entries rendered. It confirms the topic exists in the index; it does not enumerate the labs. Lab enumeration therefore rests on the task brief plus official-page search snippets, not on this fetch.
- Official lab pages (all 7 URLs listed in Sources) — full-text fetches attempted 2026-11-14 and failed with upstream 429 ("exceeded the maximum number of requests allowed within a given time frame") after retries. Per the failure instruction, these fetches were not retried through other tools or endpoints. Lab step detail in this file comes from official lab-page text returned in search-result snippets (Labs 3, 4, 5, 6, 7 quoted extensively, including step numbers, filenames, and payloads; Labs 1–2 described in lab-list and snippet evidence) combined with the fully fetched topic page. No lab was opened in a browser, and no lab content beyond the fetched topic page and the search snippets is claimed.
- No PortSwigger account was created; no lab was launched, attempted, solved, or submitted.

Gaps and limits (do not treat these as covered):

- Lab levels: recorded from the task brief corroborated by search evidence (including an explicit "PRACTITIONER" label in the Lab 4 search snippet and Apprentice/Practitioner/Expert groupings in lab-list evidence). Levels were not directly verified on the fully fetched lab pages because those fetches failed. One third-party mapping found during search labelled Lab 2 as Practitioner rather than Apprentice; the brief and the majority of lab-list evidence say Apprentice, which is what this file records, flagged here as the single level with conflicting secondary evidence.
- Sub-pages: the brief anticipated separate sub-pages for individual sections. None were found; all sections sit on the single topic page. If PortSwigger later splits the topic, re-fetch and extend Sources.
- Overwriting files: thin on the fetched pages (impact mention plus rename-to-avoid-collisions prevention). No overwrite lab or technique walkthrough was fetched. Group 9 in the Bypass library states this limit and restricts testing to own-object collision.
- MIME sniffing: absent from the fetched pages. No bypass is claimed; see group 12.
- Trailing space: the topic page documents trailing whitespace/dot stripping as a class with a trailing-dot example only. The trailing-space filename is recorded as an instance of the documented class, not as a documented example.
- Magic-byte-prefix shells: not documented as a working route on the fetched pages; the documented content-validation bypass is the genuine-image polyglot. See group 7.
- `web.config` execution mapping: not documented; only a serving mapping example is given. See Payloads.
- XXE payloads: none given on the fetched file-upload pages; only the risk is named. See Payloads.
- Race-condition detail beyond the taught shape (e.g. single-packet racing refinements) is not covered on the fetched file-upload pages; the taught method recorded here is the one-upload-plus-several-GETs race. The topic page's URL-based race material (randomized names, `uniqid()`, padding) is included as documented.
- No newer labs, removals, or renames could be verified beyond the evidence above, for the reasons stated at the top of this section.
