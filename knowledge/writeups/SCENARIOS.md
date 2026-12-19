# Scenario Index

Scenario families (e.g. SSRF via PDF export, 2FA bypass via OAuth, IDOR via UUID guessing) are tagged during distillation from each writeup's actual content. This index grows with every wave; wave 1 seeds the first families.

## Wave 1 families (seeded 2026-11-18)

## 2FA brute force via missing CAPTCHA enforcement on verify endpoint
- BBH-00358: How I bypassed 2fa in a 3 years old private program! ([auth-session](volumes/auth-session.md))

## 2FA bypass via response manipulation with transplanted session token
- BBH-00306: Cracking the 2FA ([auth-session](volumes/auth-session.md))

## Account takeover via CORS misconfiguration chained with reflected XSS
- BBH-00110: Chaining CORS by Reflected xss to Account takeover #My first Blog ([xss](volumes/xss.md))

## Account takeover via shared session across test and production environments
- BBH-00203: 6k$ Worth Account Takeover via IDOR in Starbucks Singapore ([idor-access](volumes/idor-access.md))

## Admin access via archived login URL
- BBH-00043: Privilege Escalation: From being a normal user to admin ([idor-access](volumes/idor-access.md))

## Antivirus error-page token leak to Safepay flag injection RCE
- BBH-00439: Exploiting Bitdefender Antivirus: RCE from any website ([rce](volumes/rce.md))

## Auth bypass via forged pagination token (protobuf pageToken)
- BBH-00268: Auth bypass: Leaking Google Cloud service accounts and projects ([auth-session](volumes/auth-session.md))

## BigQuery blind SQLi via division-by-zero oracle past Akamai Kona WAF
- BBH-00636: Akamai Web Application Firewall Bypass Journey: Exploiting “Google BigQuery” SQL Injection Vulnerability ([sqli](volumes/sqli.md))

## Blind OS command injection in image size parameter via timing oracle
- BBH-00164: Beyond the wall: command injection still alive. ([rce](volumes/rce.md))

## Blind OS command injection with DNS exfiltration to reverse shell
- BBH-00304: Blind OS Command Injection ([rce](volumes/rce.md))

## Blind SQLi data exfiltration via LIMIT row-count oracle
- BBH-01065: Exploiting a Tricky Blind SQL Injection inside LIMIT clause ([sqli](volumes/sqli.md))

## Blind SQLi login bypass to admin takeover plus second-order data dump
- BBH-00481: Utilizing Lockdown: Blind Sqli leads to Account Takeover & Data Extraction ([sqli](volumes/sqli.md))

## Blind SSRF via Sentry endpoint with event_id replay
- BBH-00578: The Story of Blind SSRF leads to internal Host discovery. ([ssrf](volumes/ssrf.md))

## Blind SSRF via SVG image upload
- BBH-00403: My First Bug: Blind SSRF Through Profile Picture Upload ([ssrf](volumes/ssrf.md))

## Blind XSS via feedback form and headers in admin panel
- BBH-00031: Blind XSS in Google Analytics Admin Panel — $3133.70 ([xss](volumes/xss.md))

## Boolean-blind SQLi in API locale parameter confirmed with sqlmap
- BBH-01090: SQL Injection Bug Bounty POC! ([sqli](volumes/sqli.md))

## Broken link takeover via social media page rename monitoring
- BBH-00168: Manual broken link monitoring ([misc](volumes/misc.md))

## CAPTCHA reuse via finite pre-generated set
- BBH-00104: AliExpress Captcha Reuse ([auth-session](volumes/auth-session.md))

## Chaining stale findings into unauthenticated customer-data retrieval
- BBH-00127: Optimizing Hunting Results in VDP for use in Bug Bounty Programs - From Sensitive Information Disclosure to Accessing Hidden APIs which can be used to Retrieve Customer Data ([info-disclosure](volumes/info-disclosure.md))

## Class pollution in Python via recursive merge
- BBH-04244: Prototype Pollution in Python ([prototype-pollution](volumes/prototype-pollution.md))

## Client-side prototype pollution bypassing Akamai WAF to XSS
- BBH-03631: Prototype Pollution Akamai ([prototype-pollution](volumes/prototype-pollution.md))

## Client-side prototype pollution to DOM XSS via Adobe DTM gadget on error page
- BBH-03374: Exploits Explained: Persisting Through a Client-Side Prototype Pollution ([prototype-pollution](volumes/prototype-pollution.md))

## Client-side prototype pollution to XSS via jQuery event-handler gadget
- BBH-03025: Hunting for Prototype Pollution gadgets in jQuery (intigriti 0124 challenge) ([prototype-pollution](volumes/prototype-pollution.md))

## Cloudinary transformation API exposing original uncropped images
- BBH-00165: Hinge Hackerone Writeup ([misc](volumes/misc.md))

## Command execution as root in hosted API proxy runtime
- BBH-00068: Write Up: Google VRP N/A – Sandboxed Rce As Root On Apigee API Proxies ([rce](volumes/rce.md))

## Comment posted under wrong actor identity (Facebook Page admin)
- BBH-00133: Replying Comments On Someone’s LiveStream From Page is Posted as Personal Identity ([misc](volumes/misc.md))

## Cookie tossing plus CSRF to install malicious JupyterLab extension
- BBH-00062: Cookie Tossing to RCE on Google Cloud JupyterLab ([rce](volumes/rce.md))

## Cookie-based XSS via cookie parsing confusion stealing HttpOnly cookies
- BBH-00243: Exploiting a “Useless” Cookie-Based XSS and Making it Useful ([xss](volumes/xss.md))

## CSP bypass via MIME-sniffed self-hosted script
- BBH-00083: Content-Security-Policy Bypass to perform XSS using MIME sniffing ([xss](volumes/xss.md))

## Django debug traceback leaking Redis URI to RCE
- BBH-00280: Django debug mode to RCE in Microsoft acquisition ([rce](volumes/rce.md))

## DOM XSS via fragment state parameter in OAuth debug code
- BBH-00047: XSS on forums.oculusvr.com leads to Oculus and Facebook account takeovers ([xss](volumes/xss.md))

## DOM XSS via parameter pollution in custom query parser
- BBH-00020: Stealing User Information Via XSS Via Parameter Pollution ([xss](volumes/xss.md))

## DOM XSS via postMessage form-action javascript URL
- BBH-00148: Facebook DOM Based XSS using postMessage ([xss](volumes/xss.md))

## Electron context-isolation bypass via Sketchfab embed XSS and navigation bypass
- BBH-00186: Discord Desktop app RCE ([rce](volumes/rce.md))

## Email enumeration via incremental member IDs in Crisis Map
- BBH-00617: Listing all registered email addresses on Google’s Crisis Map thanks to IDOR and incremental IDs ([idor-access](volumes/idor-access.md))

## Exposed .git reconstruction to database credentials to WordPress RCE
- BBH-00160: Leaked .git folder leads to RCE ([rce](volumes/rce.md))

## Facebook page admin disclosure via video in comment
- BBH-00156: Reveal the page admin that uploaded a video on the page in comment section ([misc](volumes/misc.md))

## File takeover in Teams chat via message properties IDOR
- BBH-00406: Taking Over Files in a chat —IDOR in Microsoft Teams ([idor-access](volumes/idor-access.md))

## GCP OS Login privilege escalation via group membership and metadata hijack
- BBH-00495: Privilege Escalation in Google Cloud Platform’s OS Login ([idor-access](volumes/idor-access.md))





































- BBH-06700: Three Privilege Escalation Bugs in Google Cloud Platform’s OS Login ([idor-access](volumes/idor-access.md))

## Git option injection via branch name to env.d script write
- BBH-00185: GitHub - RCE via git option injection (almost) - $20,000 Bounty ([rce](volumes/rce.md))

## GraphQL permission-group assignment to admin in Partners Portal
- BBH-00466: Privilege escalation in Partners Portal to Admin access ([idor-access](volumes/idor-access.md))

## Hardcoded internal URLs in Android app leading to cron UI RCE on prod
- BBH-00255: From Android Static Analysis to RCE on Prod ([rce](volumes/rce.md))

## Header XSS weaponized via request smuggling
- BBH-00134: Smuggling an (Un)exploitable XSS ([xss](volumes/xss.md))

## Hessian deserialisation via Apache-Tomcat parser differential and JNDI/Groovy gadgets
- BBH-00249: How I Hacked Facebook Again! Unauthenticated RCE on MobileIron MDM ([rce](volumes/rce.md))

## IDOR exposing other users' PII via username parameter
- BBH-00177: My first bug on Google ([misc](volumes/misc.md))

## IDOR in media metadata edit leading to arbitrary photo deletion
- BBH-00153: Delete Any Photos In Facebook ([misc](volumes/misc.md))

## IDOR in session cookie via predictable numeric session ID
- BBH-00514: IDOR in session cookie leading to Mass Account Takeover ([auth-session](volumes/auth-session.md))

## IDOR plus mass assignment chaining to steal app ownership
- BBH-00526: Chaining an IDOR with a business-logic error to achieve critical impact ([idor-access](volumes/idor-access.md))

## Large-scale client-side prototype pollution hunting to XSS
- BBH-05872: "A tale of making internet pollution free" - Exploiting Client-Side Prototype Pollution in the wild ([prototype-pollution](volumes/prototype-pollution.md))

## LFI plus FTP log poisoning to PHP execution
- BBH-00091: RCE via LFI Log Poisoning - The Death Potion ([rce](volumes/rce.md))

## Link preview privacy and security risks in chat apps
- BBH-00174: Link Previews: How a Simple Feature Can Have Privacy and Security Risks ([misc](volumes/misc.md))

## Login-panel SQLi confirmed by dual-parameter quote, WAF-limited disclosure
- BBH-01136: SQl Injection ([sqli](volumes/sqli.md))

## MSSQL blind error oracle converted to boolean extraction via IIF/CONVERT
- BBH-00117: Turning Blind Error Based SQL Injection into Exploitable Boolean One ([sqli](volumes/sqli.md))

## Multiple numeric-ID IDORs across education platform features
- BBH-00217: The Art of IDOR: 7 IDORs in Edm0d0 ([idor-access](volumes/idor-access.md))

## Non-destructive black-box detection of server-side prototype pollution
- BBH-04065: Server-side prototype pollution: Black-box detection without the DoS ([prototype-pollution](volumes/prototype-pollution.md))

## OAuth account-linking CSRF via unprotected intermediate link
- BBH-00161: An often overlooked Oauth misconfiguration. ([auth-session](volumes/auth-session.md))

## OIDC consent revocation not invalidating authorization code
- BBH-00158: CVE-2020-13294 ([misc](volumes/misc.md))

## Open redirect via custom URL scheme into Electron nodeIntegration RCE
- BBH-00296: Open Sesame: Escalating Open Redirect to RCE with Electron Code Review ([rce](volumes/rce.md))

## Open redirect via iframe top-level navigation
- BBH-00151: 1000$ for Open redirect via unknown technique [BugBounty writeup] ([open-redirect](volumes/open-redirect.md))

## Oracle blind SQLi via concatenation operator under heavy character filtering
- BBH-00609: Tricky Oracle SQL Injection Situation ([sqli](volumes/sqli.md))

## OTP bypass via client-side response manipulation after JS analysis
- BBH-00245: Account takeover by OTP bypass ([auth-session](volumes/auth-session.md))

## Out-of-band XXE via JSON endpoint accepting XML
- BBH-00121: Out of Band XXE in an E-commerce IOS app ([xxe](volumes/xxe.md))

## PHP carved into GIF surviving ImageMagick transform, uploaded as .php
- BBH-00479: Guest Blog: From File Upload to RCE ([rce](volumes/rce.md))

## PII disclosure via signup request body
- BBH-00032: Information Disclosure through Signup Endpoint ([auth-session](volumes/auth-session.md))

## Planted git.exe in cloned repo executed via Windows search order
- BBH-00149: Attack of the clones: Git clients remote code execution ([rce](volumes/rce.md))

## PowerShell template injection in Exchange DLP policy
- BBH-00019: Making Clouds Rain :: Remote Code Execution in Microsoft Office 365 ([rce](volumes/rce.md))

## Pre-account takeover via OAuth unlink failure and unverified email change
- BBH-00109: Pre-Account Takeover using OAuth Misconfiguration ([auth-session](volumes/auth-session.md))

## Privilege escalation via mass-assignment on user API
- BBH-00154: From a 500 error to Django admin takeover ([ato](volumes/ato.md))

## Project and manager takeover via group membership IDOR
- BBH-00260: Account Takeover via IDOR ([idor-access](volumes/idor-access.md))

## Prototype pollution gadget in MongoDB client-side encryption to RCE
- BBH-02775: Brand-new prototype pollution gadget in MongoDB leading to RCE ([prototype-pollution](volumes/prototype-pollution.md))

## Prototype pollution to RCE via superjson in Blitz.js
- BBH-05029: Remote Code Execution via Prototype Pollution in Blitz.js ([prototype-pollution](volumes/prototype-pollution.md))

## Prototype pollution via XML parsing in fast-xml-parser
- BBH-05285: Prototype Pollution in fast-xml-parser ([prototype-pollution](volumes/prototype-pollution.md))

## Prototype pollution via XML parsing in xml2js
- BBH-03807: Prototype Pollution in xml2js ([prototype-pollution](volumes/prototype-pollution.md))

## Rate-limit bypass via add/remove chaining (notification flooding)
- BBH-00105: Chaining Multiple Requests to Achieve Rate Limiting Vulnerabilities ([auth-session](volumes/auth-session.md))

## RCE via insecure Kramdown configuration in GitHub Pages
- BBH-00182: GitHub Pages - Multiple RCEs via insecure Kramdown configuration - $25,000 Bounty ([misc](volumes/misc.md))

## React Native dev deeplink allowing custom bundle execution
- BBH-00166: Ability To Backdoor Facebook For Android ([mobile](volumes/mobile.md))

## Reflected XSS amplified by web cache poisoning
- BBH-00060: EN | Account Takeover via Web Cache Poisoning based Reflected XSS ([xss](volumes/xss.md))

## Reflected XSS escalated to account takeover via CSRF token theft
- BBH-00114: Escalating XSS to Account Takeover ([xss](volumes/xss.md))

## Reflected XSS under strict character allowlist via subdomain exfiltration
- BBH-00188: I had fun with this XSS ([xss](volumes/xss.md))

## Reflected XSS via error page URL reflection
- BBH-00096: Cross Site Scripting (XSS) Reflected in one of the subdomains of “General Motors”(Bugbounty) ([xss](volumes/xss.md))

## Reflected XSS via error page with unclosed-tag bypass
- BBH-00115: Weird (im)possible XSS on error page ([xss](volumes/xss.md))

## Reflected XSS via hidden parameter reflected in script block
- BBH-00239: Reflected XSS via a hidden parameter on Dutch Gov. website ([xss](volumes/xss.md))

## Reflected XSS via JIRA issue collector CVE-2018-5230
- BBH-00197: CVE-2018–5230 | JIRA Cross Site Scripting ([xss](volumes/xss.md))

## Reflected XSS via reflected CSRF token and form breakout
- BBH-00116: 2 Reflected XSS In Razer ([xss](volumes/xss.md))

## Server-side prototype pollution to RCE via Node --import data URL
- BBH-03885: Exploiting prototype pollution in Node without the filesystem ([prototype-pollution](volumes/prototype-pollution.md))

## Server-side XSS in PDF generator leading to local file read
- BBH-00194: Leveraging XSS to Read Internal Files ([xss](volumes/xss.md))

## Source Engine file-transfer validation bypasses to plugin load
- BBH-00167: Wormable remote code execution in Alien Swarm ([rce](volumes/rce.md))

## SQLi behind a client-side login redirect bypass
- BBH-00694: SQL Injection Via Stopping the redirection to a login page ([sqli](volumes/sqli.md))

## SQLi found by re-testing a fixed XSS endpoint discovered via dorking
- BBH-00292: How I got 450$ just in one Google search (SQLi + RXSS)? ([sqli](volumes/sqli.md))

## SQLi found via ASP.NET Trace.axd request-trace disclosure
- BBH-01006: U.S. Department of Defense - Info Disclosure and SQLi Writeup ([sqli](volumes/sqli.md))

## SSDP intent injection on Android
- BBH-00145: Firefox for Android: LAN-Based Intent Triggering ([mobile](volumes/mobile.md))

## SSRF chained to command injection and SSH shell
- BBH-00412: Bug bounty write-up: From SSRF to $4000 ([ssrf](volumes/ssrf.md))

## SSRF via avatar proxy redirect chain
- BBH-00336: CVE-2020-13379 Unauthenticated Full-Read SSRF in Grafana ([ssrf](volumes/ssrf.md))

## SSRF via cloud import with redirect bypass
- BBH-00143: SSRF (Server Side Request Forgery) worth $4,913 | My Highest Bounty Ever ! ([ssrf](volumes/ssrf.md))

## SSRF via DNS rebinding
- BBH-00886: My First SSRF Using DNS Rebinding ([ssrf](volumes/ssrf.md))

## SSRF via FFmpeg HLS processing
- BBH-00832: SSRF via FFmpeg HLS processing ([ssrf](volumes/ssrf.md))

## SSRF via image fetch and JIRA icon-uri
- BBH-00707: How i found 3 SSRF in one day on different bug bounty targets ([ssrf](volumes/ssrf.md))

## SSRF via PDF generator (WeasyPrint attachment)
- BBH-00513: My Expense Report resulted in a Server-Side Request Forgery (SSRF) on Lyft ([ssrf](volumes/ssrf.md))

## SSRF via proxy prefix-check bypass leaking API key
- BBH-00441: Leveraging an SSRF to leak a secret API key ([ssrf](volumes/ssrf.md))

## SSRF via proxy whitelist suffix bypass with DNS
- BBH-00691: Exploiting an SSRF: Trials and Tribulations ([ssrf](volumes/ssrf.md))

## SSRF via uptime check with response-validation oracle
- BBH-00142: 31k$ SSRF in Google Cloud Monitoring led to metadata exposure ([ssrf](volumes/ssrf.md))

## Stored HTML injection in invite decline note leading to phishing
- BBH-00173: How i got 250$ in 5 munites using my phone ([misc](volumes/misc.md))

## Stored XSS in Teams mention chained to Electron webview preload RCE
- BBH-00088: “Important, Spoofing” - zero-click, wormable, cross-platform remote code execution in Microsoft Teams ([rce](volumes/rce.md))

## Stored XSS via Markdown description with Unicode entity bypass
- BBH-00036: Stored XSS on Product Description [HIGH] — $400 ([xss](volumes/xss.md))

## Stored XSS via story publishing input
- BBH-00128: Microsoft Bug Bounty Writeup – Stored XSS Vulnerability ([xss](volumes/xss.md))

## Stored XSS via SVG file upload
- BBH-00008: How I was rewarded a $1000 bounty after abusing File Upload functionality to Stored XSS Vulnerability leading to credential theft of a vistor in a website. ([xss](volumes/xss.md))





































































- BBH-05648: XSS via file upload ([xss](volumes/xss.md))

## Ticket update via sequential ID in email subject with no authorization
- BBH-00350: Authorization bypass in Google’s ticketing system (Google-GUTS) ([idor-access](volumes/idor-access.md))

## Time-based blind SQLi in ORDER BY clause
- BBH-00071: My Bug Bounty Journey and My First Critical Bug — Time Based Blind SQL Injection ([sqli](volumes/sqli.md))

## Time-based blind SQLi via case-sensitive keyword filter gap
- BBH-00492: Story of Blind SQL with a typo error. ([sqli](volumes/sqli.md))

## Time-based blind SQLi via uploaded filename past Cloudflare WAF
- BBH-01096: Blind (time-based) SQLi - Bug Bounty ([sqli](volumes/sqli.md))

## TLS verification disabled for update URLs enabling fake installer execution
- BBH-00253: CVE-2020-8150 – Remote Code Execution as SYSTEM/root via Backblaze ([rce](volumes/rce.md))

## Tor privacy leak via referral header and usage timestamps
- BBH-00152: How I found a Tor vulnerability in Brave Browser, reported it, watched it get patched, got a CVE (CVE-2020-8276) and a small bounty, all in one working day ([misc](volumes/misc.md))

## Unauthenticated RCE via brute-forceable timestamp handshake key plus deserialization
- BBH-00311: CVE-2020-11518: how I bruteforced my way into your Active Directory ([auth-session](volumes/auth-session.md))

## Union-based SQLi in account activation resend endpoint
- BBH-00108: How i got easy $$$ for SQL Injection Bug ([sqli](volumes/sqli.md))

## Universal Node.js gadgets turning prototype pollution into RCE
- BBH-04468: Silent Spring: Prototype Pollution Leads to Remote Code Execution in Node.js ([prototype-pollution](volumes/prototype-pollution.md))

## Universal XSS in Android WebView via javascript window opening
- BBH-00250: Universal XSS in Android WebView (CVE-2020-6506) ([xss](volumes/xss.md))

## Unmoderated content disclosure via report-abuse feature
- BBH-00163: Abusing ‘Report Abuse’ ([misc](volumes/misc.md))

## Vertical privilege escalation via HTTP response manipulation (isAdm/Edit)
- BBH-00488: From 3,99 to 1,650 USD (Part I) – Simple Vertical Privilege Escalation by Changing HTTP Response ([idor-access](volumes/idor-access.md))

## White-box SQLi in Java servlet via web.xml mapping and control-flow tracing
- BBH-00922: Finding SQL injections fast with white-box analysis — a recent bug example ([sqli](volumes/sqli.md))

## Widespread client-side prototype pollution gadgets in browser APIs and tag managers
- BBH-05094: Widespread prototype pollution gadgets ([prototype-pollution](volumes/prototype-pollution.md))

## XSS in markdown preview escalated to Cloud Shell root RCE
- BBH-00215: Write Up – Google Bug Bounty: XSS To Cloud Shell Instance Takeover (Rce As Root) – $5,000 USD ([xss](volumes/xss.md))

## XSS via CDATA escape in KML export with fix bypass
- BBH-00254: XSS->Fix->Bypass: 10000$ bounty in Google Maps ([xss](volumes/xss.md))

## XSS weaponized to account update via dot and bracket filter bypass
- BBH-00187: Weaponizing XSS For Fun & Profit ([xss](volumes/xss.md))

## Wave 2 families (seeded 2026-11-18)

## 2FA bypass via token parameter deletion in password-reset flow
- BBH-00790: Bypass 2FA in a website ([auth-session](volumes/auth-session.md))

## 2FA bypass via unvalidated backup codes (any 8-digit number accepted)
- BBH-00836: Authentication Bypass ([auth-session](volumes/auth-session.md))

## AEM dispatcher bypass + default creds + malicious OSGi bundle RCE
- BBH-00932: How to get RCE on AEM instance without Java knowledge ([rce](volumes/rce.md))

## Account takeover via auth_token leak and profile-update bypass
- BBH-01091: Tale of account takeover — Sensitive info Disclosure + Broken Access Control ([idor-access](volumes/idor-access.md))

## Account takeover via enrolment ID enumeration and PIN brute-force
- BBH-00877: Chains on Chains!! Chaining several IDOR’s into Account Takeover(PART ONE) ([idor-access](volumes/idor-access.md))

## Account takeover via password-reset email parameter swap
- BBH-00727: A Simple IDOR to Account Takeover ([idor-access](volumes/idor-access.md))

## Account takeover via unverified signup plus switch-accounts team exposure
- BBH-00770: User Account Takeover via Signup Feature | Bug Bounty POC ([auth-session](volumes/auth-session.md))

## AngularJS CSTI in post content to stored XSS
- BBH-04671: Stored XSS in Nvidia via Angular JS template injection ([ssti](volumes/ssti.md))

## AngularJS CSTI reflected XSS across three sites with WAF bypasses
- BBH-04869: XSS via Angular Template Injection ([ssti](volumes/ssti.md))

## AngularJS CSTI sandbox escape via charAt corruption to XSS
- BBH-07062: XSS without HTML: Client-Side Template Injection with AngularJS ([ssti](volumes/ssti.md))

## AngularJS CSTI via property default values to account takeover
- BBH-06440: Leveraging Template injection to takeover an account. ([ssti](volumes/ssti.md))

## Apache Struts2 OGNL RCE via Content-Type header
- BBH-00703: RCE via Apache Struts2 - Still out there. ([rce](volumes/rce.md))

## Attacker-controlled deserialization type (.NET, AMQP/SWIS)
- BBH-03292: Finding Deserialization Bugs In The Solarwind Platform ([deserialization](volumes/deserialization.md))

## Auth bypass via redirect control + SQLi/XSS in control panel
- BBH-01649: ZOL Zimbabwe Authentication Bypass to XSS & SQLi Vulnerability – Bug Bounty POC ([sqli](volumes/sqli.md))

## Blind SQLi via User-Agent in INSERT query
- BBH-02290: SQL injections in Nokia sites. ([sqli](volumes/sqli.md))

## Blind SQLi with whitespace/comma restrictions leading to session theft
- BBH-02261: Step-by-step: exploiting SQL injection(s) in Oculus’ website. ([sqli](volumes/sqli.md))

## Blind SSRF to RCE via Consul check registration and CRLF smuggling
- BBH-02121: Pivoting from blind SSRF to RCE with HashiCorp Consul ([ssrf](volumes/ssrf.md))

## Blind SSRF to local file read via HTML-to-PDF with filter bypass
- BBH-01967: P4 to P2 - The story of one blind SSRF ([ssrf](volumes/ssrf.md))

## Blind XSS in support chat to admin takeover
- BBH-01885: How I hacked one cryptocurrency service ([crypto](volumes/crypto.md))

## Blind stored XSS via staff name
- BBH-00277: (Shopify.com) Blind Stored XSS Via Staff Name \(\) ([xss](volumes/xss.md))

## Boolean-based blind SQLi in image endpoint
- BBH-02237: Blind SQL Inejction [Hootsuite] ([sqli](volumes/sqli.md))

## Broken link hijacking of dead S3 bucket to script-supply-chain command injection
- BBH-00880: Command Injection Through BLH ([rce](volumes/rce.md))

## CBC padding oracle in custom keyboard encryption (EncryptWall)
- BBH-03407: “Please do not make it public” - Vulnerabilities in Sogou Keyboard encryption expose keypresses to network eavesdropping ([crypto](volumes/crypto.md))

## CI build-log secret leak to AEM Sling JSP RCE
- BBH-00983: Exposed Jenkins to RCE on 8 Adobe Experience Managers ([rce](volumes/rce.md))

## Chat link spoofing to local executable RCE
- BBH-00590: 1-click RCE on Keybase ([rce](volumes/rce.md))

## Client-side request encryption bypass via Android bundle to IDOR/SSRF
- BBH-04189: Bypassing E2E encryption leads to multiple high vulnerabilities. ([crypto](volumes/crypto.md))

## Client-side-only upload validation bypass to webshell RCE
- BBH-00722: How I Gain Unrestricted File Upload Remote Code Execution Bug Bounty ([rce](volumes/rce.md))

## Cloud SSRF via internal API version to RCE
- BBH-00533: RCE in Google Cloud Deployment Manager ([rce](volumes/rce.md))

## Comment/GIF flooding via missing rate limiting
- BBH-00778: No Rate Limit - 2K Bounty ([auth-session](volumes/auth-session.md))

## Cross-bank stored XSS via constrained message field to fraudulent transfers
- BBH-00432: How I hacked a bank their application using it for hacking another bank company — 10K XSS ([xss](volumes/xss.md))

## Cross-tenant session cookie reuse on SaaS custom domains
- BBH-00839: Reusing Cookies ([auth-session](volumes/auth-session.md))

## Crypto exchange support-ticket IDOR plus blind XSS chains
- BBH-01866: How I hacked companies related to the crypto currency and earned $60,000 ([crypto](volumes/crypto.md))

## Custom GRUB LUKS key derivation from partition header
- BBH-03185: Analyzing the SonicWall Custom Grub LUKS Encryption Modifications ([crypto](volumes/crypto.md))

## Custom XML deserializer unrestricted reflection RCE via project file
- BBH-04105: Pwn2Owning Two Hosts At The Same Time: Abusing Inductive Automation Ignition’s Custom Deserialization ([deserialization](volumes/deserialization.md))

## DOM XSS via postMessage to consent-management script
- BBH-00423: Art of bug bounty: a way from JS file analysis to XSS ([xss](volumes/xss.md))

## E2EE messenger with public Firestore and public-ID-encrypted private keys
- BBH-03712: Testing a new encrypted messaging app's extraordinary claims ([crypto](volumes/crypto.md))

## Entra Temporary Access Pass to on-prem NT hash
- BBH-02841: Lateral movement and on-prem NT hash dumping with Microsoft Entra Temporary Access Passes ([crypto](volumes/crypto.md))

## Error-based MSSQL injection with DIOS
- BBH-02481: Error Based MSSQL Injection | Everything Vulns ([sqli](volumes/sqli.md))

## Error-based MySQL SQLi in JSON login
- BBH-01654: SQL Injection Vulnerability bootcamp.nutanix.com | Bug Bounty POC ([sqli](volumes/sqli.md))

## Error-based PostgreSQL SQLi via UUID parameter
- BBH-02493: [VDP] How I Found My First SQL Injection In NASA | by Kapeka ([sqli](volumes/sqli.md))

## Error-based SQLi in PUT id parameter
- BBH-02722: From Long-Term Hacking to Instant Rewards: Finding SQLi in 3 Minutes Worth $3125 ([sqli](volumes/sqli.md))

## Exchange BinaryFormatter deny-list bypass via UNC DirectoryInfo gadget
- BBH-05601: Searching for Deserialization Protection Bypasses in Microsoft Exchange (CVE-2022–21969) ([deserialization](volumes/deserialization.md))

## Exchange PowerShell remoting BinaryFormatter allowlist bypass
- BBH-03756: Microsoft Exchange Powershell Remoting Deserialization leading to RCE (CVE-2023-21707) ([deserialization](volumes/deserialization.md))

## Favicon hash pivoting via Shodan to exposed backup file
- BBH-05582: Hashing the Favicon.ico ([crypto](volumes/crypto.md))

## File upload XSS and RCE via extension handling
- BBH-00348: XSS, RCE & HTML File Upload in same endpoint ([xss](volumes/xss.md))

## GitHub/Google-dork recon + Atlassian Crowd RCE to internal network
- BBH-00717: From Recon to Optimizing RCE Results - Simple Story with One of the Biggest ICT Company in the World ([rce](volumes/rce.md))

## HTML-to-PDF converter HTML injection to SSRF/LFI/RCE
- BBH-00986: HTML to PDF converter bug leads to RCE in Facebook server ([rce](volumes/rce.md))

## Handlebars SSTI to RCE via Function constructor and toString overwrite
- BBH-01261: Handlebars template injection and RCE in a Shopify app ([ssti](volumes/ssti.md))

## Handlebars/JSONP callback injection reaching the JS engine without RCE
- BBH-02549: SSTI in Bug Bounty Program: The Time I Played with Handlebars and Broke Stuff ([ssti](volumes/ssti.md))

## Hazelcast cluster-handshake Java deserialization RCE
- BBH-05286: CVE-2022-26133 - Bitbucket Data Center - Java Deserialization Vulnerability ([deserialization](volumes/deserialization.md))

## HubSpot CMS partial SSTI escalated to reflected XSS via filter chain
- BBH-01943: Reflected XSS + Possible Server Side Template Injection in HubSpot CMS ( All Websites Uses HubSpot was affected )  ([ssti](volumes/ssti.md))
- BBH-06972: Reflected XSS + Possible Server Side Template Injection in HubSpot CMS ( All Websites Uses HubSpot was affected ) ([ssti](volumes/ssti.md))

## IDOR in password reset chained with client-side 2FA response flip
- BBH-01706: How I hacked a Crypto Exchange (Bug Bounty Writeup) ([crypto](volumes/crypto.md))

## IDOR via email reply-to address user ID swap
- BBH-01047: Story of an IDOR via Email ([idor-access](volumes/idor-access.md))

## IIS LKRHash token-cache comparison bug auth bypass
- BBH-04847: Let's Dance in the Cache - Destabilizing Hash Table on Microsoft IIS! ([crypto](volumes/crypto.md))

## Insecure path join to remote T4 template inclusion and SYSTEM RCE
- BBH-04111: [CVE-2023-22855] Kardex MLOG - Insecure path join to RCE via SSTI ([ssti](volumes/ssti.md))

## JGroups cluster deserialization to arbitrary file write (Java 17)
- BBH-03002: Relution Remote Code Execution via Java Deserialization Vulnerability ([deserialization](volumes/deserialization.md))

## JSF ViewState deserialization to RCE
- BBH-01676: How i found a 1500$ worth Deserialization vulnerability ([deserialization](volumes/deserialization.md))

## JWT leak via verbose 500 error on unauthenticated endpoint
- BBH-00568: A tale of verbose error message and a JWT token ([auth-session](volumes/auth-session.md))

## JWT signature not validated — claim tampering for email confirmation and password reset
- BBH-00625: Playing with JSON Web Tokens for Fun and Profit ([auth-session](volumes/auth-session.md))

## Jackson polymorphic deserialization detection with CodeQL
- BBH-06047: Detecting Jackson deserialization vulnerabilities with CodeQL ([deserialization](volumes/deserialization.md))

## Java EL SSTI to RCE with WAF bypass via string rebuilding
- BBH-00126: RCE via Server-Side Template Injection ([ssti](volumes/ssti.md))

## Java EL SSTI with Cloudflare WAF bypass to arbitrary file read
- BBH-04323: Doing it the researcher’s way: How I Managed to Get SSTI (Server Side Template Injection) which lead to arbitrary file reading on One of the Leading Payment Systems in Asia ([ssti](volumes/ssti.md))

## Java deserialization via Base64 blob in URL path
- BBH-04615: VMware vCenter Server Platform Services Controller Unsafe Deserialization vulnerability ([deserialization](volumes/deserialization.md))

## Jinja2 SSTI in email subject to file read via pop() index bypass
- BBH-00956: RCE with Flask Jinja Template Injection ([ssti](volumes/ssti.md))

## Jinja2 SSTI in translation API segment parameter to file read
- BBH-03522: Server-side Template Injection Leading to RCE on Google VRP ([ssti](volumes/ssti.md))

## Known Atlassian SSTI CVEs (Jira + Confluence)
- BBH-01021: Two Easy RCE in Atlassian Products ([rce](volumes/rce.md))

## Laravel APP_KEY leak + cookie deserialization POP chain to RCE
- BBH-02972: PHP deserialization attacks and a new gadget chain in Laravel ([deserialization](volumes/deserialization.md))

## Limited FreeMarker SSTI pivoted to Lithium CMS admin API abuse
- BBH-00638: Limited freemarker ssti to arbitrary liql query and manage lithium cms ([ssti](volumes/ssti.md))

## Link-preview URI scheme handling to local code execution
- BBH-00838: Telegram (v4.9.155353) was rendering file:// links + opening them via NSWorkspace.open -> code execution. ([rce](volumes/rce.md))

## Low-hanging RCE collection (upload, known CVE, code injection)
- BBH-00734: Simple Remote Code Execution Vulnerability Examples for Beginners ([rce](volumes/rce.md))

## Loyalty discount theft via unverified email plus coupon stored in cookie
- BBH-00644: I Want that Cookie !!! ([auth-session](volumes/auth-session.md))

## MD5 certificate-cache collision spoofing in CryptoAPI (CVE-2022-34689)
- BBH-04171: Exploiting a Critical Spoofing Vulnerability in Windows CryptoAPI ([crypto](volumes/crypto.md))

## Malicious-homeserver breaks of Matrix E2EE (Megolm/Olm)
- BBH-04657: Practically-exploitable Cryptographic Vulnerabilities in Matrix ([crypto](volumes/crypto.md))

## Mass SSRF fuzzing to ImageMagick ImageTragick RCE
- BBH-00846: My first RCE: a tale of good ideas and good friends ([rce](volumes/rce.md))

## MongoDB NoSQL injection via aggregation pipelines
- BBH-02766: MongoDB NoSQL Injection with Aggregation Pipelines ([sqli](volumes/sqli.md))

## Multi-tenant hosting IDOR chain to cross-container code execution
- BBH-00928:  From Multiple IDORs leading to Code Execution on a different Host Container ([rce](volumes/rce.md))

## Multiple IDORs leaking emails and exposing admin modules
- BBH-00822: Inf0rM@tion Disclosure via IDOR ([idor-access](volumes/idor-access.md))

## NoSQL injection via time-based sleep in URL path
- BBH-02500: My First NoSQL Injection Bug | by Burhanu Rasheed ([sqli](volumes/sqli.md))

## Notification IDOR via recipients array and sender ID spoofing
- BBH-00792: Story of an IDOR via HTTP ([idor-access](volumes/idor-access.md))

## PHAR deserialization via case-insensitive wrapper bypass
- BBH-03303: Phar Deserialization (CVE-2023-28115 Patch Bypass) ([deserialization](volumes/deserialization.md))

## PHP object injection via Guzzle FileCookieJar file-write gadget
- BBH-03053: Gambio 4.9.2.0 - Insecure Deserialization ([deserialization](volumes/deserialization.md))

## PHP object injection via unserialize on API parameter, Guzzle POP chain
- BBH-04404: Exploiting an N-day vBulletin PHP Object Injection Vulnerability ([deserialization](volumes/deserialization.md))

## PHP session-parser confusion object injection via Shibboleth logout
- BBH-06071: Pre-Auth RCE in Moodle Part I - PHP Object Injection in Shibboleth ([deserialization](volumes/deserialization.md))

## PRTG custom tag injection to unauthenticated reflected XSS and credential theft
- BBH-03795: Popping Tags: Exploiting Template Injections in PRTG Network Monitor ([ssti](volumes/ssti.md))

## Padding oracle forgery of unsigned CBC auth token with fixed IV
- BBH-00856: Exploiting padding oracles with fixed IVs ([crypto](volumes/crypto.md))

## Padding oracle on unauthenticated AES-CBC cookie
- BBH-03511: On ColdFusion, AES, and Padding Oracle Attacks: Hic Sunt Dracones ([crypto](volumes/crypto.md))

## Password reset token forgery via reversible email transform (ROT13)
- BBH-00555: Weak Cryptography in Password Reset to Full Account Takeover ([auth-session](volumes/auth-session.md))

## Password spraying via per-username rate limit bypass on GraphQL auth query
- BBH-00674: Ability to bruteforce Instagram account’s password due to lack of rate limitation protection ([auth-session](volumes/auth-session.md))

## Perl Storable class-name code evaluation on Perl 5.8
- BBH-07061: Deserialization in Perl v5.8 ([deserialization](volumes/deserialization.md))

## Phar deserialization via unauthenticated image-URL upload
- BBH-03957: WordPress BuddyForms Plugin — Unauthenticated Insecure Deserialization (CVE-2023–26326) ([deserialization](volumes/deserialization.md))

## PowerShell CLIXML deserialization gadget chains (DNS/hash/RCE)
- BBH-02535: Attacking PowerShell CLIXML Deserialization ([deserialization](volumes/deserialization.md))

## Pre-auth SQLi leading to admin password overwrite (CVE-2024-6670)
- BBH-02563: Breaking Down Barriers: Exploiting Pre-Auth SQL Injection In WhatsUp Gold - CVE-2024-6670 ([sqli](volumes/sqli.md))

## Privilege escalation via role parameter in user-edit request
- BBH-00787: How I found a Privilege Escalation Bug in a private Ecommerce? ([idor-access](volumes/idor-access.md))

## Profile update IDOR leaking account and company data
- BBH-00732: IDOR leads to Data leakage and Profile Update ([idor-access](volumes/idor-access.md))

## R RDS promise deserialization to RCE / supply-chain
- BBH-02848: R-bitrary Code Execution: Vulnerability In R’s Deserialization (CVE-2024-27322) ([deserialization](volumes/deserialization.md))

## RD Web Access login timing username enumeration
- BBH-06543: Microsoft Remote Desktop Web Access Authentication Timing Attack ([crypto](volumes/crypto.md))

## RDP client NDR deserialization heap corruption via smart card channel
- BBH-05686: Remote Deserialization Bug in Microsoft's RDP Client through Smart Card Extension (CVE-2021-38666) ([deserialization](volumes/deserialization.md))

## Race condition on transient local upload storage before S3 move
- BBH-00961: Race Condition that could Result to RCE - (A story with an App that temporary stored an uploaded file within 2 seconds before moving it to Amazon S3) ([rce](volumes/rce.md))

## Reflected XSS escalated to API data theft
- BBH-00289: Stealing your data using XSS ([xss](volumes/xss.md))

## Reflected XSS in login redirect parameter to credential theft
- BBH-00323: Reflected XSS at fotoservice.hema.nl ([xss](volumes/xss.md))

## Reflected XSS in third-party BI SDK tasks
- BBH-00445: Simple story of some complicated XSS on Facebook ([xss](volumes/xss.md))

## Reflected XSS via hidden login parameter with accesskey trigger
- BBH-00409: BBC Bug Bounty Write-up | XSS Vulnerability ([xss](volumes/xss.md))

## Request smuggling chained with IDOR to capture card data
- BBH-00843: HTTP Request Smuggling + IDOR ([idor-access](volumes/idor-access.md))

## Reverse-proxy path normalization bypass to internal admin API
- BBH-05433: How I Hacked A Crypto Company And Could Steal 1 Million Dollars Worth of Bitcoin ([crypto](volumes/crypto.md))

## Reversing obfuscated JS request signing (SHA-1) for Burp tooling
- BBH-03076: Reversing and Tooling a Signed Request Hash in Obfuscated JavaScript ([crypto](volumes/crypto.md))

## Review rating tampering via client ID swap
- BBH-01046: 1st Bounty Story | Rewarded 300$ (IDOR) ([idor-access](volumes/idor-access.md))

## Ruby Marshal gadget chain construction (Rails/Grape/Faye)
- BBH-02917: Discovering Deserialization Gadget Chains in Rubyland ([deserialization](volumes/deserialization.md))

## Ruby Marshal gadget chains for current Rails (file-write + ERB eval)
- BBH-05356: Ruby Deserialization - Gadget on Rails ([deserialization](volumes/deserialization.md))

## SELECT-only PostgreSQL SQLi via filenode edit to superuser and RCE
- BBH-02594: World of SELECT-only PostgreSQL Injections: (Ab)using the filesystem ([sqli](volumes/sqli.md))

## SQLi in UPDATE query via profile field
- BBH-02144:  SQL injection in an UPDATE query - a bug bounty story!  ([sqli](volumes/sqli.md))

## SQLi login bypass
- BBH-01646: Authentication Bypass Using SQL Injection AutoTrader Webmail – Bug Bounty POC ([sqli](volumes/sqli.md))

## SQLi login bypass leading to KCM/CASS authorization abuse
- BBH-02566: Bypassing airport security via SQL injection ([sqli](volumes/sqli.md))

## SQLi via double URL decoding
- BBH-02248: Yahoo – Root Access SQL Injection – tw.yahoo.com ([sqli](volumes/sqli.md))

## SSRF + CRLF request splitting to Docker API RCE
- BBH-00527: How dangerous is Request Splitting, a vulnerability in Golang or how we found the RCE in Portainer and hacked Uber ([rce](volumes/rce.md))

## SSRF and stored XSS via DSPL dataset upload
- BBH-01901: Stored XSS, and SSRF in Google using the Dataset Publishing Language ([ssrf](volumes/ssrf.md))

## SSRF execution chain to RCE via Graphite and Memcached deserialization
- BBH-02071:  How I Chained 4 vulnerabilities on GitHub Enterprise, From SSRF Execution Chain to RCE!  ([ssrf](volumes/ssrf.md))

## SSRF to XSS via SVG in Jira
- BBH-01802: How i converted SSRF to XSS in Jira. ([ssrf](volumes/ssrf.md))

## SSRF to local file disclosure via screenshot service
- BBH-01995: From SSRF to Local File Disclosure ([ssrf](volumes/ssrf.md))

## SSRF via API playground path traversal and open redirect to GCP metadata
- BBH-01310: Vimeo SSRF with code execution potential. ([ssrf](volumes/ssrf.md))

## SSRF via Jira OAuth icon endpoint pivoting to GlassFish local file read
- BBH-01514: Exploiting SSRF like a Boss — Escalation of an SSRF to Local File Read! ([ssrf](volumes/ssrf.md))

## SSRF via Jira to DoD intranet (NIPRNet) access
- BBH-01872: Piercing the veil: Server Side Request Forgery to NIPRNet access ([ssrf](volumes/ssrf.md))

## SSRF via OpenID discovery with error-based port oracle
- BBH-01449: Server-side Request Forgery in OpenID support ([ssrf](volumes/ssrf.md))

## SSRF via PDF export
- BBH-01232: PDFReacter SSRF to ROOT Level Local File Read which led to RCE ([ssrf](volumes/ssrf.md))










- BBH-04155: Blind XSS To SSRF ([ssrf](volumes/ssrf.md))







- BBH-06295: A tale of Html to Pdf converter ssrf and various bypasses ([ssrf](volumes/ssrf.md))

## SSRF via SAML session-host cookie
- BBH-02008: How i found an SSRF in Yahoo! Guesthouse (Recon Wins) ([ssrf](volumes/ssrf.md))

## SSRF via Slack integrations with IPv6 and redirect bypass
- BBH-01342: $1.000 SSRF in Slack ([ssrf](volumes/ssrf.md))

## SSRF via URL field with port-scan oracle
- BBH-01203: Server Side Request Forgery(SSRF){port issue hidden approch } ([ssrf](volumes/ssrf.md))

## SSRF via WebLogic UDDI explorer with timing oracle
- BBH-01963: How I found SSRF on TheFacebook.com ([ssrf](volumes/ssrf.md))

## SSRF via image loader to AWS metadata
- BBH-01227: Ssrf to Read Local Files and Abusing the AWS metadata ([ssrf](volumes/ssrf.md))

## SSRF via server-side JavaScript eval injection to AWS takeover
- BBH-01604: AWS takeover through SSRF in JavaScript ([ssrf](volumes/ssrf.md))

## SSRF via server-side script fetch into internal Borg network
- BBH-01739: Into the Borg – SSRF inside Google production network ([ssrf](volumes/ssrf.md))

## SSRF/XSPA via uptime monitor
- BBH-01263: DownNotifier SSRF ([ssrf](volumes/ssrf.md))

## SSTI filter bypass via curly braces escalated through shared project names to XSS
- BBH-04672: Escalating SSTI to Reflected XSS using curly braces {} ([ssti](volumes/ssti.md))

## SSTI in CMS first-name field to RCE
- BBH-03838: CVE-2023-1877 / RCE with Server-Side Template Injection in Microweber ([ssti](volumes/ssti.md))

## SSTI with no demonstrated exploitability
- BBH-00064: SSTI in Google Maps ([ssti](volumes/ssti.md))

## SVG XSS in iOS mail app to local database theft
- BBH-00427: Story of stealing mail conversation, contacts in mail.ru and myMail iOS applications via XSS ([xss](volumes/xss.md))

## Sandboxed cloud IDE escape to host RCE + cloud credential theft
- BBH-00744: Responsible Disclosure: Breaking out of a Sandboxed Editor to perform RCE  ([rce](volumes/rce.md))

## SharePoint session-state key replay deserialization
- BBH-06412: CVE-2021-27076: A Replay-style Deserialization Attack Against Sharepoint ([deserialization](volumes/deserialization.md))

## SharePoint session-state replay deserialization via Chart wizard
- BBH-04989: SSD Advisory – Microsoft SharePoint Server WizardConnectToDataStep4 Deserialization Of Untrusted Data RCE ([deserialization](volumes/deserialization.md))

## SharePoint variant deserialization via unpatched second sink (CVE-2022-22005 bypass)
- BBH-05215: New Wine in Old Bottle - Microsoft Sharepoint Post-Auth Deserialization RCE (CVE-2022-29108) ([deserialization](volumes/deserialization.md))

## Spring Boot error-page SpEL injection with quoteless string building past Akamai WAF
- BBH-04357: Bug Writeup: RCE via SSTI on Spring Boot Error Page with Akamai WAF Bypass ([ssti](volumes/ssti.md))

## Spring Kafka header deserialization via DeserializationException cause
- BBH-03313: CVE-2023-34040 Spring Kafka Deserialization Remote Code Execution ([deserialization](volumes/deserialization.md))

## Stealth Java deserialization exploitation and in-band exfiltration
- BBH-02908: Java Deserialization Tricks ([deserialization](volumes/deserialization.md))

## Stored DOM XSS via EC2 tag to privilege escalation
- BBH-00422: Blast from the past: Cross Site Scripting on the AWS Console ([xss](volumes/xss.md))

## Stored XSS via chat message
- BBH-00276: How I Found My First Bug Stored Xss and Earned My First Bounty 1000$ ([xss](volumes/xss.md))

## Stored XSS via first name on password recovery page
- BBH-00425: Stored XSS with Password Recovery Page ([xss](volumes/xss.md))

## Stored XSS via oEmbed iframe title filter string removal
- BBH-00454: A subtle stored-XSS in WordPress core ([xss](volumes/xss.md))

## Time-based SQLi via X-Forwarded-Host header
- BBH-01793: #BugBounty —” Database hacked of India’s Popular Sports company”-Bypassing Host Header to SQL injection to dumping Database — An unusual case of SQL injection. ([sqli](volumes/sqli.md))

## Time-based SQLi via hidden parameter
- BBH-02510: SQL Injection via hidden parameter | by Rutik Hajare ([sqli](volumes/sqli.md))

## Timing side-channels in JSBN bignum (exponent leakage)
- BBH-05122: Cryptographic Side-Channels (Timing Leaks) in JSBN ([crypto](volumes/crypto.md))

## Twig SSTI in password-reset email to local file read
- BBH-00099: SSTI to Local File Read ([ssti](volumes/ssti.md))

## Twig SSTI via WordPress shortcode with quoteless string building to RCE
- BBH-02586: WPML Multilingual CMS Authenticated Contributor+ Remote Code Execution (RCE) via Twig Server-Side Template Injection (SSTI) ([ssti](volumes/ssti.md))

## Twig SSTI via client-controlled layout type in customer portal to RCE
- BBH-05374: iTop – Template Injection inside customer Portal ([ssti](volumes/ssti.md))

## Twig filter allowlist bypass via array callable to RCE
- BBH-03803: (CVE-2023-2017) Shopware 6 Server-side Template Injection (SSTI) via Twig Security Extension ([ssti](volumes/ssti.md))

## Unauthenticated Apache Solr Velocity template RCE
- BBH-00635: Microsoft Apache Solr RCE Velocity Template | Bug Bounty POC ([rce](volumes/rce.md))

## Unauthenticated Argo Workflows RCE via recon chaining
- BBH-05963: Dropping root shell in a Crypto Exchange for Fun and Profitn't ([crypto](volumes/crypto.md))

## Unauthenticated Marathon/Mesos API to root RCE via scheduled task
- BBH-00993: Private bug bounty \(,\)$ USD: “RCE as root on Marathon-Mesos instance” ([rce](volumes/rce.md))

## Unauthenticated RCE in Helium miner dashboard to host root via docker.sock
- BBH-04769: Hacking My Helium Crypto Miner ([crypto](volumes/crypto.md))

## Unauthenticated SOAP + Telerik RCE on ASPX app
- BBH-00505: Hunting on ASPX Application For P1’s [Unauthenticated SOAP,RCE, Info Disclosure] ([rce](volumes/rce.md))

## Unauthenticated profile upload webshell RCE
- BBH-00780: My First RCE (Stressed Employee gets me 2x bounty) ([rce](volumes/rce.md))

## Unencrypted HTTP Scholar links enabling MITM
- BBH-06113: Unencrypted HTTP Links to Google Scholar in Search ([crypto](volumes/crypto.md))

## Unfinished WordPress install + remote DB takeover to RCE
- BBH-00596: Misconfigured WordPress takeover to Remote Code Execution ([rce](volumes/rce.md))

## Union-based SQLi with filter bypass
- BBH-01898: Union Based Sql injection Write up ->A private Company Site ([sqli](volumes/sqli.md))

## Universal Ruby Marshal gadget chain via Gem::Requirement to Kernel.open
- BBH-06894: Ruby 2.x Universal RCE Deserialization Gadget Chain ([deserialization](volumes/deserialization.md))

## Universal Ruby Marshal gadget chain via Net::WriteAdapter
- BBH-06591: Universal Deserialisation Gadget for Ruby 2.x-3.x ([deserialization](volumes/deserialization.md))

## Universal XSS via copy-paste SVG use element
- BBH-00402: Issue 1040755: Security: Another “universal” XSS via copy&paste ([xss](volumes/xss.md))

## Vue CSTI in OIDC error page chained with SSO gadget to account takeover
- BBH-03525: SSO Gadgets II: Unauthenticated Client-Side Template Injection to Account Takeover using SSO Gadget Chain ([ssti](volumes/ssti.md))

## Web cache poisoning via unkeyed header to XSS
- BBH-00317: Bug Hunting with Param Miner: Cache poisoning with XSS, a peculiar case ([xss](volumes/xss.md))

## Web timing attacks via single-packet HTTP/2
- BBH-02624: Listen to the whispers: web timing attacks that actually work ([crypto](volumes/crypto.md))

## WordPress object injection via is_serialized parser differential + upgrade routine
- BBH-05509: WordPress < 5.8.3 - Object Injection Vulnerability ([deserialization](volumes/deserialization.md))

## XSS in PhantomJS image rendering to SSRF/local-file read
- BBH-02103: Escalating XSS in PhantomJS Image Rendering to SSRF/Local-File Read ([ssrf](volumes/ssrf.md))

## XSS via OAuth federated signup name
- BBH-00399: XSS in Zoom.us Signup Flow ([xss](volumes/xss.md))

## Zip-upload RCE plus SQLi via archive contents (multi-vuln)
- BBH-02267: Magix Bug Bounty: magix.com (RCE, SQLi) and xara.com (LFI, XSS) ([sqli](volumes/sqli.md))

## reCAPTCHA single-use token replay via race condition (Turbo Intruder gate)
- BBH-00862: Cracking reCAPTCHA, Turbo Intruder style ([auth-session](volumes/auth-session.md))

## Salesforce Lightning Aura Apex exposure
- BBH-00001: Lightning Components: A Treatise on Apex Security from an External Perspective ([misc](volumes/misc.md))

## Race-condition OTP brute force
- BBH-00002: How I Found A Vulnerability To Hack iCloud Accounts and How Apple Reacted To It ([cloud-supply](volumes/cloud-supply.md))

## Universal XSS via browser translator
- BBH-00004: CVE-2021–34506: How We Are Able To Hack Any Company By Sending Message - $20,000 Bounty ([misc](volumes/misc.md))

## Dependency confusion supply-chain RCE
- BBH-00005: Dependency Confusion: How I Hacked Into Apple, Microsoft and Dozens of Other Companies ([cloud-supply](volumes/cloud-supply.md))

## Unrestricted Google Maps API key abuse
- BBH-00006: Unauthorized Google Maps API Key Usage Cases, and Why You Need to Care ([graphql-api](volumes/graphql-api.md))

## Host header injection in password reset email
- BBH-00007: Awesome host header injection worth 2k ([cache-smuggling](volumes/cache-smuggling.md))

## Admin panel bypass via exposed endpoint and email enumeration
- BBH-00010: Strange Admin Panel Bypass Story | | Bug Bounty ([misc](volumes/misc.md))

## Lucee unauthenticated RCE via admin CFM chain
- BBH-00011: Finding 0day to hack Apple ([misc](volumes/misc.md))

## Expired-domain takeover of TLD nameserver delegation
- BBH-00013: How I hijacked the top-level domain of a sovereign state ([misc](volumes/misc.md))

## Stored XSS via profile picture URL parameter
- BBH-00014: Insertion Of Malicious Links For Execution In Profile Picture - Unvalidated User Input In MS Sharepoint 2019 (CVE-2020-1456) ([misc](volumes/misc.md))

## Canvas drawImage timing side channel leaking cross-origin image silhouettes
- BBH-00023: Guest Blog Post: Leaking silhouettes of cross-origin images ([csrf](volumes/csrf.md))

## IDOR in Google Ads thumbnail endpoint leaking private YouTube video frames
- BBH-00024: Stealing Your Private YouTube Videos, One Frame at a Time ([misc](volumes/misc.md))

## Electron app.asar backdoor bypasses updater signature check
- BBH-00028: A ‘Novel’ Way to Bypass Executable Signature Checks with Electron ([misc](volumes/misc.md))

## Invisible post on arbitrary Facebook Page via Creative Hub
- BBH-00029: Create post on any Facebook page ([misc](volumes/misc.md))

## GitHub org takeover via unverified email invitation
- BBH-00035: Github Organization Takeover By Claiming Owner Invitation ([ato](volumes/ato.md))

## Subdomain takeover spree during Christmas holidays
- BBH-00041: Incident Response during Christmas ([misc](volumes/misc.md))

## Facebook page admin disclosure via group doc edit history
- BBH-00045: Patch. Bypass. Repeat: Story of a FaceBook Page Admin Disclosure bug worth $5000 ([misc](volumes/misc.md))
- BBH-00054: Facebook page admin disclosure by “Create doc” button (Bounty: 5000 USD) ([misc](volumes/misc.md))

## Workplace email disclosure via magic-link nonce IDOR
- BBH-00046: Expose the email address of Workplace users ([misc](volumes/misc.md))

## Facebook JS SDK origin-check regex bypass
- BBH-00049: Bad regex used in Facebook Javascript SDK leads to account takeovers in websites that included it ([ato](volumes/ato.md))

## Blocked fundraiser organizer locked out of fundraiser
- BBH-00050: Facebook bug bounty (500 USD) : A blocked fundraiser organizer would be unable to view or remove themselves from the fundraiser. ([misc](volumes/misc.md))

## Password reset token leak via cross-domain Referer
- BBH-00051: Cross Domain Referrer Leakage ([misc](volumes/misc.md))

## Cache poisoning DoS via cache-key normalization
- BBH-00052: Cache-Key Normalization - What could go wrong? ([misc](volumes/misc.md))
- BBH-06597: Cache-Key Normalization - What could go wrong? ([misc](volumes/misc.md))

## Address bar spoofing via race condition in Opera Mini
- BBH-00059: Full Address Bar Spoofing On Opera Mini Android ([mobile](volumes/mobile.md))

## Arbitrary file write via malicious ADB daemon
- BBH-00120: Arbitrary File Write On Client By ADB Pull ([upload-traversal](volumes/upload-traversal.md))

## Blind SQLi via time delay
- BBH-00107: The Story of my first critical bug ([misc](volumes/misc.md))

## Browser protocol handler enumeration
- BBH-00098: Leaking Browser URL/Protocol Handlers ([misc](volumes/misc.md))

## CSRF token validation bypass via unhandled exception
- BBH-00097: Site Wide CSRF On Glassdoor ([csrf](volumes/csrf.md))

## EXIF metadata disclosure via image upload
- BBH-00100: Hacking — Always check out the Images ([misc](volumes/misc.md))

## Email ownership confirmation via unsubscribe link oracle
- BBH-00077: Confirm an email address belonging to a specific user ([misc](volumes/misc.md))

## GCP privilege escalation via default service accounts
- BBH-00113: Fixing a Google Vulnerability ([misc](volumes/misc.md))

## Google Docs screenshot theft via postMessage wildcard
- BBH-00056: [Google VRP] Hijacking Google Docs Screenshots ([misc](volumes/misc.md))

## Heap buffer underflow in Valve Game Networking Sockets fragment reassembly
- BBH-00082: Game On – Finding vulnerabilities in Valve’s “Steam Sockets” ([misc](volumes/misc.md))

## Login CSRF + Referer-based token leak leading to ATO
- BBH-00074: TikTok Careers Portal Account Takeover ([ato](volumes/ato.md))
- BBH-00075: $2,373 ([misc](volumes/misc.md))

## Mobile deep-link request forgery via path traversal
- BBH-00081: Exploiting new-era of Request forgery on mobile applications ([mobile](volumes/mobile.md))

## Open redirect filter bypasses leading to OAuth token theft
- BBH-00119: Bypassing the Redirect filters with 7 ways ([misc](volumes/misc.md))

## Prototype pollution in npm package via INI config parser
- BBH-00061: Supply Chain Pollution: Hunting a 16 Million Download/Week npm Package Vulnerability for a CTF Challenge ([cloud-supply](volumes/cloud-supply.md))

## ReDoS via regex injection in code review
- BBH-00057: Regular expression injection, a code review low hanging fruit ([nosql-injection](volumes/nosql-injection.md))

## SSRF via dynamic rendering service
- BBH-00118: Exploiting dynamic rendering engines to take control of web apps ([misc](volumes/misc.md))

## Sensitive data exposure via misconfigured S3 bucket
- BBH-00070: Misconfigured s3 bucket leads to Sensitive Data exposure(No super controls ) ([cloud-supply](volumes/cloud-supply.md))

## Sensitive payment data leaked in Android app logs
- BBH-00095: Leaking Credit card Activity in logs? Yes Sir! ([misc](volumes/misc.md))

## URL parameter tampering to inject third-party iframe content
- BBH-00084: Hacking — Tamper with the URL Parameters, especially if they modify the page ([misc](volumes/misc.md))

## Unauthenticated password reset via /savepassword
- BBH-00078: How I hacked Facebook: Part One ([misc](volumes/misc.md))

## Zero-click iOS kernel RCE via AWDL
- BBH-00101: An iOS zero-click radio proximity exploit odyssey ([mobile](volumes/mobile.md))

## Open redirect to OAuth token theft via Rails script_name
- BBH-00184: GitHub Gist - Account takeover via open redirect - $10,000 Bounty ([open-redirect](volumes/open-redirect.md))

## Privilege escalation via software rollback attack
- BBH-00192: Guest Blog Post: Rollback Attack ([misc](volumes/misc.md))

## API key disclosure in JavaScript files
- BBH-00195: JS is l0ve ❤️. ([misc](volumes/misc.md))

## Admin panel access via Host header 403 bypass
- BBH-00198: Exploiting Admin Panel Like a Boss ([misc](volumes/misc.md))

## Account takeover via Host header poisoning on password reset
- BBH-00199: ATO via Host Header Poisoning ([cache-smuggling](volumes/cache-smuggling.md))

## SSRF to RCE via Azure KuduLite
- BBH-00200: Kud I Enter Your Server? New Vulnerabilities in Microsoft Azure ([cloud-supply](volumes/cloud-supply.md))

## Azure Sphere IoT privilege escalation chain
- BBH-00205: Our Experiences Participating in Microsoft’s Azure Sphere Bounty Program ([cloud-supply](volumes/cloud-supply.md))

## Azure Sphere unsigned code execution and privilege escalation
- BBH-00206: 90 days, 16 bugs, and an Azure Sphere Challenge ([cloud-supply](volumes/cloud-supply.md))

## Open redirect + SSRF + CSRF chain to account takeover
- BBH-00207: Watch your requests! Open redirect to a complete account takeover ([open-redirect](volumes/open-redirect.md))

## Public cloud storage bucket listing
- BBH-00218: Public Bucket Allowed Access to Images on Upcoming Google Cloud Blog Posts ([cloud-supply](volumes/cloud-supply.md))

## Partner program earnings fraud via unvalidated user ID
- BBH-00222: Hacking the Medium partner program ([misc](volumes/misc.md))

## AWS KMS in-band key-ID negotiation flaws
- BBH-00224: Advisory: security issues in AWS KMS and AWS Encryption SDKs ([cloud-supply](volumes/cloud-supply.md))

## Unauthenticated file upload to webshell
- BBH-00232: Unauthenticated File upload Vulnerability on Synology Sub-domain ([upload-traversal](volumes/upload-traversal.md))

## Error disclosure via unexpected input encoding
- BBH-00236: Emoji error handling ([misc](volumes/misc.md))

## iOS kernel infoleak via uninitialised memory
- BBH-00237: CVE-2020-9964 - An iOS infoleak ([mobile](volumes/mobile.md))

## SMS verification bypass via arbitrary OTP
- BBH-00240: My First Bug Bounty From Bug Bounty Platform redstorm.io ([misc](volumes/misc.md))

## Client-side authorization bypass via response manipulation chained to CSRF
- BBH-00263: Unhiding the hidden ([misc](volumes/misc.md))

## Safari Reader Mode SOP and permission bypass
- BBH-00266: My Hacking Adventures With Safari Reader Mode ([misc](volumes/misc.md))

## Local file disclosure via Safari Web Share API
- BBH-00269: Stealing local files using Safari Web Share API ([graphql-api](volumes/graphql-api.md))

## Location tracking and de-anonymization via Waze API
- BBH-00271: Waze: How I Tracked Your Mother ([misc](volumes/misc.md))

## P1 LFI via recon — open port plus directory brute force
- BBH-00273: How I was able to find easy P1 just by doing Recon ([recon-methodology](volumes/recon-methodology.md))

## Unauthenticated email sending API abused to spoof invoices
- BBH-00279: A perfect duplicate or how to send an email with a spoofed invoice’s content ([misc](volumes/misc.md))

## Leaked GitHub credentials escalated to organization takeover via self-hosted chat
- BBH-00281: Escalating a GitHub leak to takeover entire organization ([ato](volumes/ato.md))

## Cloud SQL export chain — SQLi file write + mysqldump parameter injection to RCE and metadata-spoofing host escape
- BBH-00283: How to contact Google SRE: Dropping a shell in cloud SQL ([cloud-supply](volumes/cloud-supply.md))

## Leaked FCM server key in APK enables broadcast push notifications to all app users
- BBH-00287: Firebase Cloud Messaging Service Takeover: A small research that led to 30k$+ in bounties ([cloud-supply](volumes/cloud-supply.md))

## P2P handshake DoS via minimum-size protobuf message flood
- BBH-00290: Witnet Network Bug Bounty: DOS Bug from Harsh Jain ([misc](volumes/misc.md))

## Open redirect in SharePoint appredirect.aspx chained to CVE
- BBH-00297: Crowdsource Success Story: From an Out-of-Scope Open Redirect to CVE-2020-1323 ([open-redirect](volumes/open-redirect.md))

## Application-wide CSRF via leaked token
- BBH-00303: Journey to my First Bug Hunt\(\) ([misc](volumes/misc.md))

## SQL injection via redirect parameter
- BBH-00307: How I made $2000 with URL REDIRECTION? ([open-redirect](volumes/open-redirect.md))

## Print Spooler EoP via patch bypass (TOCTOU junction)
- BBH-00308: CVE-2020-1337 – PrintDemon is dead, long live PrintDemon! ([misc](volumes/misc.md))

## Page admin ID disclosure via Instagram WebSocket
- BBH-00309: How I was able to find page/personal account disclosure on Instagram ([misc](volumes/misc.md))

## Group admin moderation failure via linked Page posts
- BBH-00310: Group Admin Can’t Able to Moderate Comments When Posted Through Page : Facebook Bug Bounty 2020 ([misc](volumes/misc.md))

## CSP bypass in Chromium (CVE-2020-6519)
- BBH-00312: CSP Bypass Vulnerability in Google Chrome Discovered - Almost Every Website In The World Was At Risk ([misc](volumes/misc.md))

## Facebook Page admin disclosure via IDOR
- BBH-00313: My 2nd 4digit Bug Bounty From Facebook ([misc](volumes/misc.md))

## Zoom infrastructure and Linux client vulnerabilities
- BBH-00315: Hacking Zoom: Uncovering Tales of Security Vulnerabilities in Zoom ([misc](volumes/misc.md))

## Google Maps API key restriction bypass via Android headers
- BBH-00316: Bypassing Google Maps API Key Restrictions ([graphql-api](volumes/graphql-api.md))

## Android SMS Sender ID spoofing
- BBH-00322: Smear phishing: a new Android vulnerability ([mobile](volumes/mobile.md))

## Tomcat sample servlet cookie disclosure via clickjacking
- BBH-00326: Apache Example Servlet leads to \(\) ([misc](volumes/misc.md))

## Apple Touch ID OAuth redirect_uri validation flaw
- BBH-00330: Vulnerability in new TouchID feature put iCloud accounts at risk of being breached ([cloud-supply](volumes/cloud-supply.md))

## Account takeover via Unicode domain collision in password recovery
- BBH-00332: Account takeover in cups.mail.ru ([ato](volumes/ato.md))

## macOS LPE chain via three logic bugs
- BBH-00337: CVE-2020–9854: “Unauthd” - (three) logic bugs ftw! ([race-logic](volumes/race-logic.md))
- BBH-00338: Unauthd - Logic bugs FTW ([race-logic](volumes/race-logic.md))

## ClickOnce manifest NTLM hash disclosure and code execution
- BBH-00344: One Click to Compromise – Fun With ClickOnce Deployment Manifests ([misc](volumes/misc.md))

## Zoom meeting password brute-force via missing rate limiting
- BBH-00345: Zoom Security Exploit – Cracking private meeting passwords ([misc](volumes/misc.md))

## Account takeover via homoglyph company name
- BBH-00346: THE NOOB WAY OF TAKING OVER ACCOUNTS ([misc](volumes/misc.md))

## CSRF + open redirect to account takeover via secondary email
- BBH-00354: CSRF + Open Redirect To Account Takeover ([csrf](volumes/csrf.md))

## macOS TCC bypass via launchctl HOME
- BBH-00355: CVE-2020–9934: Bypassing the macOS Transparency, Consent, and Control (TCC) Framework for unauthorized access to sensitive user data ([misc](volumes/misc.md))

## macOS file quarantine bypass via .terminal file
- BBH-00356: Exploiting popular macOS apps with a single “.terminal” file. ([misc](volumes/misc.md))

## Open redirect via load balancer www-strip bug
- BBH-00357: An unreproducable bug due to the load balancer, an unusual Open Redirect bug ([open-redirect](volumes/open-redirect.md))

## Page admin disclosure via FBLite messaging
- BBH-00379: The Story of My first 4 digit bounty from Facebook ([misc](volumes/misc.md))

## Algolia admin API key misconfiguration
- BBH-00384: How An API Misconfiguration Can Lead To Your Internal Company Data ([graphql-api](volumes/graphql-api.md))

## Open redirect via go parameter tab-character bypass
- BBH-00386: Bug Bounty Experience: Unvalidated Redirection Vulnerability ([misc](volumes/misc.md))

## IDN homograph password reset account takeover
- BBH-00387: How I was able to change victim’s password using IDN Homograph Attack ([misc](volumes/misc.md))

## OTP validation bypass via URL path manipulation
- BBH-00389: Phone number validation bypass through url path manipulation . ([misc](volumes/misc.md))

## Facebook Hackercup recruitment-preference disclosure
- BBH-00391: See whether a Hackercup Facebook participant allows recruitment contact ([misc](volumes/misc.md))

## Android global URI grant permission bypass (CVE-2018-9492)
- BBH-00394: Global grant uri in Android 8.0-9.0 (2018 year) ([mobile](volumes/mobile.md))

## Hardcoded cloud credentials in Android app leading to bucket takeover
- BBH-00395: From N/A to Resolved For BackBlaze Android App[Hackerone Platform] Bucket Takeover ([mobile](volumes/mobile.md))

## CORS misconfiguration leading to account takeover and data theft
- BBH-00410: EN | Account Takeover and Sensitive Data Leakage via CORS Misconfiguration ([csrf](volumes/csrf.md))

## CSRF via missing token on bank-linking endpoint
- BBH-00411: CSRF Attack!!! ([csrf](volumes/csrf.md))

## SSRF chained with command injection to RCE and SSH shell
- BBH-00413: Video ([misc](volumes/misc.md))

## Facebook verified page admin and support employee disclosure
- BBH-00418: Admin disclosure of Facebook verified pages/ Disclose Facebook employee assigned to help a verified page. ([misc](volumes/misc.md))

## Arbitrary image deletion via IDOR in poll creation
- BBH-00494: Another image removal vulnerability on Facebook ([misc](volumes/misc.md))

## Exposed credentials via GitHub code search
- BBH-00496: How I got my first big bounty payout with Tesla ([misc](volumes/misc.md))

## SSRF in Kubernetes GlusterFS provisioner
- BBH-00500: When it’s not only about a Kubernetes CVE… ([cloud-supply](volumes/cloud-supply.md))

## Error-based XXE via jar protocol
- BBH-00504: h1{Error based XXE - bug bounty writeup} ([xxe](volumes/xxe.md))

## Sign in with Apple JWT email forgery
- BBH-00509: Zero-day in Sign in with Apple ([misc](volumes/misc.md))

## Fuzzing Windows fontsub.dll (CVE-2020-0687)
- BBH-00510: Microsoft’s first bug ([misc](volumes/misc.md))

## Stored XSS in Outlook web and Android app via email HTML
- BBH-00515: XSS Stored On Messages In [ Outlook Web — Outlook Android App ] ([xss](volumes/xss.md))

## Private video uploader identity disclosure via Facebook Rights Manager
- BBH-00517: How I was able to see Private Video Uploader Via Facebook Rights Manager.[Responsible Disclosure] ([misc](volumes/misc.md))

## Clickjacking to account takeover via drag-and-drop email change
- BBH-00519: Clickjacking to Account Takeover ([csrf](volumes/csrf.md))

## XSS cross-page DOM parsing to steal token
- BBH-00532: Parsing the DOM elements of Other pages via XSS: A Bug Bounty Story ([xss](volumes/xss.md))

## Short-URL destination overwrite via missing authorization
- BBH-00535: Change any link at https://fbwat.ch/ ([misc](volumes/misc.md))

## Unauthenticated admin password reset via exposed route
- BBH-00540: Teradici and CVE-2020-10965: An issue of routing. ([misc](volumes/misc.md))

## Arbitrary file delete via privileged service symlink redirection
- BBH-00542: CVE-2020–1088 — Yet another arbitrary delete EoP ([misc](volumes/misc.md))

## Account takeover via multiple registration and password-reset flaws
- BBH-00543: Multiple flaws leads to Account Takeover within an Application ([ato](volumes/ato.md))

## Account takeover via duplicate registration, cookie secrets, and OTP brute force
- BBH-00545: Tale of Account Takeovers (Part-2) ([ato](volumes/ato.md))

## Sensitive data disclosure via parameter fuzzing on API
- BBH-00547: One Param => $10k ([misc](volumes/misc.md))

## Wave 3 families (seeded 2026-11-19)

## Coupon discount reuse via unexpired payment hash
- BBH-00417: Price Tampering due to Improper checks on applying Coupon ([race-logic](volumes/race-logic.md))

## Paid-feature bypass via client-side disabled fieldset edit
- BBH-00428: Using Inspect Element to Bypass Security restrictions | Bug Bounty POC ([misc](volumes/misc.md))

## Subdomain takeover chained to OAuth-style token theft
- BBH-00431: Taking over Azure DevOps Accounts with 1 Click ([cloud-supply](volumes/cloud-supply.md))

## Account takeover via reusable email verification code in social-login linking
- BBH-00435: How i hacked worldwide ZOOM users ([misc](volumes/misc.md))

## API token theft via clickjacking and clipboard paste
- BBH-00442: API Token Hijacking Through Clickjacking ([graphql-api](volumes/graphql-api.md))

## Chained recon to internal Okta via unauthenticated Slack invite
- BBH-00443: How i was able to chain bugs and gain access to internal okta instance ([info-disclosure](volumes/info-disclosure.md))

## Information disclosure via recovery-flow parameter flip
- BBH-00447: How did i find information Disclosure on Facebook-Writeup ([info-disclosure](volumes/info-disclosure.md))

## BFF proxy path traversal to internal Microsoft Graph exposing 100M customer records
- BBH-00449: Hacking Starbucks and Accessing Nearly 100 Million Customer Records ([misc](volumes/misc.md))

## MFA bypass via unauthenticated-by-MFA EWS endpoint with leaked GitHub credentials
- BBH-00450: From Recon to Bypassing MFA Implementation in OWA by Using EWS Misconfiguration ([recon-methodology](volumes/recon-methodology.md))

## SMTP header injection via CRLF in G Suite custom subject to spoof @google.com
- BBH-00461: SMTP Injection in Gsuite ([nosql-injection](volumes/nosql-injection.md))

## Internal dashboard exposed by missing authorization check
- BBH-00467: Disclose internal files related to testing of some Facebook tools ([recon-methodology](volumes/recon-methodology.md))

## Internal directory enumeration via redirect status-code oracle
- BBH-00469: Internal directories enumeration in www ([info-disclosure](volumes/info-disclosure.md))

## Race condition on single-use tokens, coupons, and invites
- BBH-00476: Race Conditions - Exploring the Possibilities ([race-logic](volumes/race-logic.md))

## Phone number linkified in order confirmation email
- BBH-00482: The “P5” Link Injection Story ([nosql-injection](volumes/nosql-injection.md))

## Unauthenticated SaaS knowledge base enumeration
- BBH-00489: Multiple Information exposed due to misconfigured Service-now ITSM instances ([info-disclosure](volumes/info-disclosure.md))

## postMessage origin check bypass to XSS and password change
- BBH-00490: Account takeover via postMessage ([csrf](volumes/csrf.md))

## GitHub secret hunting with code-search dorks and GitHound
- BBH-00561: How I made $10K in bug bounties from GitHub secret leaks ([info-disclosure](volumes/info-disclosure.md))

## DOM XSS via postMessage URL sink in login plugin
- BBH-00563: $20000 Facebook DOM XSS ([xss](volumes/xss.md))

## XSS via template-literal escape bypass in Rails escape_javascript
- BBH-00564: I Found XSS Security Flaws in Rails – Here’s What Happened. ([xss](volumes/xss.md))

## Large-scale subdomain takeover sweep
- BBH-00565: How we Hijacked 26+ Subdomains ([recon-methodology](volumes/recon-methodology.md))

## DOM XSS source-to-sink walkthrough with postMessage eval
- BBH-00566: DOM XSS Walkthrough ([xss](volumes/xss.md))

## DOM XSS via unauthenticated postMessage to iframe src sink in Gmail
- BBH-00570: DOM XSS in Gmail with a little help from Chrome ([xss](volumes/xss.md))

## XSS via polymorphic image surviving upload reprocessing
- BBH-00580: Researching Polymorphic Images for XSS on Google Scholar ([xss](volumes/xss.md))

## Indirect UXSS via deep link javascript scheme in in-app browser
- BBH-00584: Indirect UXSS issue on a private Android target app ([xss](volumes/xss.md))

## Outdated third-party app (Splunk) info disclosure via public exploit
- BBH-00585: Recon to Sensitive Information Disclosure in Minutes ([recon-methodology](volumes/recon-methodology.md))

## ATO via subdomain takeover and GIF image load
- BBH-00588: Beware of the GIF: Account Takeover Vulnerability in Microsoft Teams ([ato](volumes/ato.md))

## CORS wildcard-subdomain trust chained with subdomain XSS
- BBH-00591: Fun With CORS Misconfiguration — II ([csrf](volumes/csrf.md))

## Internal portal takeover via registration email-domain bypass
- BBH-00593: From Recon to P1 (Critical) — An Easy Win ([recon-methodology](volumes/recon-methodology.md))

## Race condition on single-use referral coupon
- BBH-00599: Exploiting a Race Condition Vulnerability ([race-logic](volumes/race-logic.md))

## CSRF token leak via CORS misconfiguration on 404 page
- BBH-00600: CORS bug on GOOGLE’s 404 page REWARDED!!! ([csrf](volumes/csrf.md))

## Google Maps API authentication bypasses (Referer, wildcard, client-side)
- BBH-00602: Google Maps API (Not the Key) Bugs That I Found Over the Years ([graphql-api](volumes/graphql-api.md))

## ATO via cache poisoning and OAuth JWT theft
- BBH-00603: Abusing HTTP Path Normalization and Cache Poisoning to steal Rocket League accounts ([cache-smuggling](volumes/cache-smuggling.md))

## OAuth access token leak via postMessage misconfiguration
- BBH-00611: $55,000 Facebook token leak vs Funny Airline token leak. ([auth-session](volumes/auth-session.md))

## Content deletion via report-spam threshold abuse
- BBH-00612: Business Logic Errors - A New Look ([race-logic](volumes/race-logic.md))

## OSS-Fuzz integration finding memory corruption in LibreSSL
- BBH-00616: The story of a fuzzing integration reward ([recon-methodology](volumes/recon-methodology.md))

## Exposed Elasticsearch data dump
- BBH-00620: $3K Bounty For Elastic-Search Takeover ([ato](volumes/ato.md))

## TURN server open relay into internal AWS infrastructure
- BBH-00621: How we abused Slack’s TURN servers to gain access to internal services ([info-disclosure](volumes/info-disclosure.md))

## iOS biometric bypass via Frida boolean flip
- BBH-00626: Touch ID Authentication Bypass on Evernote and Dropbox IOS Apps ([auth-session](volumes/auth-session.md))

## Password reset token leaked in response
- BBH-00631: Account Take Over without user Interaction ([ato](volumes/ato.md))








- BBH-03129: Account takeover vulnerability that resulted in $2500 bounty! ([ato](volumes/ato.md))

## OTP brute force due to missing rate limiting
- BBH-00641: OTP Bruteforce- Account Takeover ([auth-session](volumes/auth-session.md))

## Helpdesk API access-control chain to RCE via Twig deserialization
- BBH-00642: Attacking HelpDesks Part 1: RCE Chain on DeskPro, with Bitdefender as a Case Study ([rce](volumes/rce.md))

## Open redirect via prefix-match allowlist bypass on login next parameter
- BBH-00646: 1st Bug Bounty Write-Up — Open Redirect Vulnerability on Login Page ([open-redirect](volumes/open-redirect.md))

## Unauthenticated file upload to RCE (CVE-2018-15961 ColdFusion)
- BBH-00649: Exploitation of the CVE-2018-15961 – Unrestricted File Upload in Adobe ColdFusion ([upload-traversal](volumes/upload-traversal.md))

## Subdomain takeover via dangling CNAME to Readme.io
- BBH-00653: API DOCS takeover on Readme.io ([graphql-api](volumes/graphql-api.md))

## Blind XXE exfiltration chained with HTTP request smuggling
- BBH-00657: XXE-scape through the front door: circumventing the firewall with HTTP request smuggling ([xxe](volumes/xxe.md))

## Password reset poisoning via Host header injection
- BBH-00664: How I earned $800 for Host Header Injection Vulnerability ([cache-smuggling](volumes/cache-smuggling.md))


- BBH-00765: How I was able to take over any users account with host header injection ([cache-smuggling](volumes/cache-smuggling.md))






- BBH-01969: Don’t Trust the Host Header for Sending Password Reset Emails ([auth-session](volumes/auth-session.md))

















- BBH-06243: Drupal Insecure Default Leads To Password Reset Poisoning ([auth-session](volumes/auth-session.md))

## Exposed Jupyter Notebook leaking GCP service account key
- BBH-00667: What is your GCP infra worth?…about ~$700 [Bugbounty] ([cloud-supply](volumes/cloud-supply.md))

## OTP bypass via client-side hardcoded check
- BBH-00676: OTP Bypass - Developer’s Check ([auth-session](volumes/auth-session.md))

## Inter-application PII leak via shared backend keyed by email
- BBH-00679: Vulnerable design leads to personal data leakage- yet another case of an inter-application vulnerability… ([info-disclosure](volumes/info-disclosure.md))

## JSON CSRF via HTTP method override
- BBH-00685: How I exploit the JSON CSRF with method override technique ([csrf](volumes/csrf.md))

## ATO via Unicode case-mapping collision in password reset
- BBH-00687: Got Bounty with Account takeover (ATO ) Unicode-Case Mapping Collision ! ([ato](volumes/ato.md))

## Arbitrary file upload via module-parameter check bypass (CVE-2019-8394)
- BBH-00692: ManageEngine ServiceDesk Plus: Arbitrary File Upload ([upload-traversal](volumes/upload-traversal.md))

## Pre-signed S3 URL bypass via empty object key
- BBH-00704: Write-up: AWS Document Signing Security Control Bypass ([cloud-supply](volumes/cloud-supply.md))

## ATO via forgot-password parameter manipulation
- BBH-00712: Tale of Account Takeovers (Part-1) ([ato](volumes/ato.md))

## Hardcoded SMS API credentials in Android app
- BBH-00715: Hacking SMS API Service Provider of a Company |Android App Static Security Analysis | Bug Bounty POC ([graphql-api](volumes/graphql-api.md))

## Insecure Firebase Realtime Database rules (public read/write)
- BBH-00745: Exploiting Insecure Firebase Database! ([cloud-supply](volumes/cloud-supply.md))

## Broken link hijacking of a LinkedIn company page
- BBH-00752: How I was able to takeover the company’s LinkedIn Page ([ato](volumes/ato.md))

## Cross-site WebSocket hijacking via local-IP Origin allowlist
- BBH-00764: Cross-Site Websocket Hijacking bug in Facebook that leads to account takeover ([graphql-api](volumes/graphql-api.md))

## Publicly writable S3 bucket found via upload response and Android app
- BBH-00779: How I earn $500 from Razer open S3 bucket ([cloud-supply](volumes/cloud-supply.md))

## DOM fuzzing of a new Chrome feature to heap use-after-free
- BBH-00782: Google Chrome display locking fuzzing ([recon-methodology](volumes/recon-methodology.md))

## HTML injection in login email via X-Forwarded-For header reflection
- BBH-00785: HTML Injection(Unique Exploitation) ([nosql-injection](volumes/nosql-injection.md))

## ATO via TE.CL request smuggling and session theft
- BBH-00789: Account takeover via HTTP Request Smuggling ([cache-smuggling](volumes/cache-smuggling.md))

## Mobile PIN bypass via deleting local SharedPreferences file
- BBH-00791: Bypass Mobile PIN Verification ([mobile](volumes/mobile.md))

## HTML injection in comment notification email via presentation title
- BBH-00793: Exploiting HTML Injection in Email ([nosql-injection](volumes/nosql-injection.md))

## Subdomain takeover via unclaimed Pantheon site
- BBH-00803: Subdomain takeover via pantheon ([recon-methodology](volumes/recon-methodology.md))

## GraphQL IDOR via unguarded user-id argument
- BBH-00810: GraphQL IDOR leads to information disclosure ([graphql-api](volumes/graphql-api.md))

## Cloud Shell container escape via exposed host Docker socket
- BBH-00825: 4 Google Cloud Shell bugs explained ([cloud-supply](volumes/cloud-supply.md))

## WebLogic console access via default credentials and path bypass
- BBH-00890: A simple post auth bypass leads to unauthorized web server access ([auth-session](volumes/auth-session.md))

## OAuth authorization bypass via HEAD request method confusion
- BBH-00891: Bypassing GitHub’s OAuth flow ([auth-session](volumes/auth-session.md))

## Android NFC Beam bypass of install-unknown-apps prompt
- BBH-00908: NFC Beaming Bypasses Security Controls in Android [CVE-2019-2114] ([mobile](volumes/mobile.md))

## Path traversal from customer portal to admin data export (CVE-2019-14994)
- BBH-00940: Analysis of CVE-2019-14994 – Jira Service Desk Path Traversal leads to Massive Information Disclosure ([upload-traversal](volumes/upload-traversal.md))

## ATO via OAuth account-linking parameter tampering
- BBH-00946: [Case Study] OAuth Misconfiguration leads to Account Takeover ([auth-session](volumes/auth-session.md))

## Remote app crash via ghost account with empty username in group thread
- BBH-00963: How two dead accounts allowed remote crash of any instagram android user ([mobile](volumes/mobile.md))

## Stored XSS chained with SQLi to WordPress admin takeover
- BBH-00973: H1-4420: From Quiz to Admin - Chaining Two 0-Days to Compromise An Uber Wordpress ([race-logic](volumes/race-logic.md))

## Mobile browser address-bar spoofing via rapid reload loop
- BBH-00991: Address bar spoofing in Firefox Lite for Android …and the idiocy that followed ([mobile](volumes/mobile.md))

## FLAG_SECURE bypass via unprotected fragments/dialogs leaking secrets to screen capture
- BBH-00999: One Bug To Rule Them All: Modern Android Password Managers and FLAG_SECURE Misuse ([mobile](volumes/mobile.md))

## Blind XXE exfiltration via internal endpoint and PHP wrappers
- BBH-01025: Exploiting Out Of Band XXE using internal network and php wrappers ([xxe](volumes/xxe.md))

## Electron open redirect chain to phishing and code execution
- BBH-01028: Vulnerability in Hangouts Chat: from open redirect to code execution ([rce](volumes/rce.md))

## Unauthenticated partner/retailer portal via guessable retailer_id
- BBH-01038: Access portal of Facebook mobile retailers and see earnings and referrals reports. ([mobile](volumes/mobile.md))

## Solr injection via quote-parity error in search suggestion parameter
- BBH-01050: Solr Injection by abusing Local Parameters on Zomato.com ([nosql-injection](volumes/nosql-injection.md))

## HTML injection in signature-request email via signatory name fields
- BBH-01063: Not a fancy bug, just HTML Injection in Clause - clause.io (Write Up) ([nosql-injection](volumes/nosql-injection.md))

## Open redirect in sign-out flow chained to credential phishing via spoofed login
- BBH-01067: Microsoft ID Open Redirect ([open-redirect](volumes/open-redirect.md))

## Page admin identity disclosure via event co-host notification
- BBH-01087: Facebook Bug bounty page admin disclose bug {Facebook Android app} ([mobile](volumes/mobile.md))

## Exposed Jenkins with open signup to RCE via Terminal plugin
- BBH-01089: Story of my Biggest Bounty ever : Command Execution on Jenkin ([rce](volumes/rce.md))

## Squirrel updater uncontrolled URL to arbitrary code execution
- BBH-01110: Nuget/Squirrel uncontrolled endpoints leads to arbitrary code execution ([rce](volumes/rce.md))

## MitM RCE via disabled TLS verification and eval of server response
- BBH-01124: About a Sucuri RCE…and How Not to Handle Bug Bounty Reports ([rce](volumes/rce.md))

## LFI via Lucee error-template path after origin-IP WAF bypass
- BBH-01142: Bug Bounty - Information Disclosure through error message + WAF Bypass led to Local File Inclusion ([upload-traversal](volumes/upload-traversal.md))

## Browser extension host permission bypass via javascript: URI
- BBH-01157: Microsoft Edge Extensions Host Permission Bypass (CVE-2019-0678) ([idor-access](volumes/idor-access.md))

## Arbitrary file read chaining template traversal with leftover import symlink
- BBH-01161: Chaining multiple low-impact bugs to arbitrary file read in GitLab ([upload-traversal](volumes/upload-traversal.md))

## LFI on Google production servers via debug dashboard file parameter
- BBH-01174: Google bug bounty: LFI on production servers in “springboard.google.Com” — $13,337 USD ([upload-traversal](volumes/upload-traversal.md))

## Read-only user performing write actions via missing authorization check
- BBH-01182: Google Adwords(Privilege Escalation): Read-only user able to add YouTube channels via Linked accounts ([idor-access](volumes/idor-access.md))

## Edge URL protocol handler to RCE via script-file associations
- BBH-01207: Remote code execution On Microsoft edge using URL Protocol ([rce](volumes/rce.md))

## Impersonated posting to a private group via email spoofing
- BBH-01212: Broken Access: Posting to Google private groups through any user in the group ([idor-access](volumes/idor-access.md))

## Stale access after group removal via direct project membership
- BBH-01230: Responsible disclosure: improper access control in Gitlab private project. ([idor-access](volumes/idor-access.md))

## IDOR via email parameter after stripping auth parameters
- BBH-01236: A $5000 IDOR… ([idor-access](volumes/idor-access.md))

## Web cache deception leaking user info
- BBH-01325: Web Cache Deception Attack leads to user info disclosure ([cache-smuggling](volumes/cache-smuggling.md))

## Web cache deception via username file extension
- BBH-01367: Cache Deception: How I discovered a vulnerability in Medium and helped them fix it ([cache-smuggling](volumes/cache-smuggling.md))

## Blind XXE via local DTD repurposing
- BBH-01469: Exploiting XXE with local DTD files ([xxe](volumes/xxe.md))

## Open redirect via HTTP parameter pollution with comma-joined duplicate next values
- BBH-01471: [Open redirect] Developers are lazy(or maybe busy) ([open-redirect](volumes/open-redirect.md))

## Blind XXE escalated to root file read via internal Confluence SSRF proxy
- BBH-01473: From blind XXE to root-level file read access ([xxe](volumes/xxe.md))

## XSS in PDF converter wrapper chained to XXE file read and SSRF
- BBH-01489: XSS to XXE in Prince v10 and below (CVE-2018-19858) ([xxe](volumes/xxe.md))

## In-band XXE in SAP store API
- BBH-01515: An interesting XXE in SAP. ([xxe](volumes/xxe.md))

## Blind XXE in MDM action endpoint exfiltrated over FTP
- BBH-01579: XXE in IBM’s MaaS360 Platform ([xxe](volumes/xxe.md))

## Blind SQLi via IN-clause boolean oracle with CASE exfiltration
- BBH-01727: Making a Blind SQL Injection a Little Less Blind ([sqli](volumes/sqli.md))

## Boolean SQLi extraction through a randomly-blocking WAF
- BBH-01731: SQL Injection and A silly WAF ([sqli](volumes/sqli.md))

## Open redirect in Electron app with no address bar chained to credential phishing
- BBH-01733: Vulnerability in Hangouts Chat a.k.a. how Electron makes open redirect great again ([open-redirect](volumes/open-redirect.md))

## Unvalidated redirect via button link and affiliate click tracker
- BBH-01783: Unvalidated Open Redirect Bol.com ([open-redirect](volumes/open-redirect.md))

## CSRF on OAuth callback steals wallet backup
- BBH-01992:  Stealing bitcoin wallet backups from blockchain.info  ([web3](volumes/web3.md))

## CRLF injection to reflected XSS via API header reflection
- BBH-02000: CRLF injection in blockchain.info ([web3](volumes/web3.md))

## SSRF via third-party open redirect in proxied chat API
- BBH-02136: Airbnb – Chaining Third-Party Open Redirect into Server-Side Request Forgery (SSRF) via LivePerson Chat ([ssrf](volumes/ssrf.md))

## SSRF via media preview with metadata endpoint access
- BBH-02212: ESEA Server-Side Request Forgery and Querying AWS Meta Data ([ssrf](volumes/ssrf.md))

## Uninitialized UUPS proxy implementation leading to self-destruct bricking
- BBH-02319: [web3] Wormhole Uninitialized Proxy Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Feb, 2022 | Medium ([web3](volumes/web3.md))

## Infinite mint via delegatecall to bridge exit precompile
- BBH-02320: [web3] Aurora Infinite Spend Bugfix Review ($6m Payout). This is a postmortem of a vulnerability… | by Immunefi | Apr, 2022 | Medium ([web3](volumes/web3.md))

## Infinite money duplication via SELFDESTRUCT balance accounting bug
- BBH-02321: [web3] Optimism: Infinite Money Duplication Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Feb, 2022 | Medium ([web3](volumes/web3.md))

## Delegatecall impersonation of precompile ERC-20 approvals
- BBH-02322: [web3] Critical bug in Moonbeam found by pwning.eth worth 1M+50k ([web3](volumes/web3.md))

## Integer truncation lets phantom deposit drain wrapped tokens
- BBH-02323: [web3] Critical bug in Polkadot Frontier EVM found by pwning.eth worth 1M ([web3](volumes/web3.md))

## Fraud-proof bypass slashes honest vaults and hides theft
- BBH-02324: [web3] Critical bug in Interlay found by pwning.eth worth 200k ([web3](volumes/web3.md))

## Cross-protocol reentrancy inflates exchange rate to over-redeem shares
- BBH-02325: [web3] Critical bug in Sherlock Yield Strategy found by GothicShanon89238 worth 250k ([web3](volumes/web3.md))

## Stored XSS via bookmark import that reflected fetched page titles
- BBH-02465: Came looking for SSRF and found XSS ([ssrf](volumes/ssrf.md))

## SSRF to GCP metadata token via __host parameter
- BBH-02478: Story of a $1k Bounty- SSRF | by Hacking articles ([ssrf](volumes/ssrf.md))

## Unauthenticated SSRF proxy to internal Solr RCE in SageCRM
- BBH-02542: Directory Traversal, SQL Injection and Server-Side Request Forgery ([ssrf](volumes/ssrf.md))

## SSRF via PDF export (HTML injection into PDF renderer)
- BBH-02723: The PDF Trojan Horse: Leveraging HTML Injection for SSRF and Internal Resource Access ([ssrf](volumes/ssrf.md))

## Blind SSRF via DNS rebinding to AWS IMDSv2
- BBH-02727: A story of a nice SSRF vulnerability. ([ssrf](volumes/ssrf.md))

## Out-of-band (OAST) SQLi in asynchronously executed queries
- BBH-02790: Super Blind SQL Injection- $20000 bounty | Thousands of targets still vulnerable ([sqli](volumes/sqli.md))

## SQLi to RCE via CMS source review and JSON API sink
- BBH-02831: Hacking Apple - SQL Injection to Remote Code Execution ([sqli](volumes/sqli.md))

## Blind Oracle SQLi under a 120-character length filter
- BBH-02946: Defeating Length Filters to Dump the Database - SQLi ([sqli](volumes/sqli.md))

## Second-order SQLi via crafted email in GDPR data export
- BBH-02976: CVE-2024-0685 Ninja Contact Forms Data Export SQLi ([sqli](volumes/sqli.md))

## Union-based SQLi on PostgreSQL with file read/write
- BBH-03043: SQL Injection on PostgreSQL ([sqli](volumes/sqli.md))

## Blind boolean SQLi via status-code oracle (200 vs 301)
- BBH-03103: A  Straight 5-hour Escalation! Exploiting Boolean-Based SQL Injection.👽 ([sqli](volumes/sqli.md))

## Blind boolean SQLi via regex-extracted URL-path value
- BBH-03105: Blind Boolean Based SQLi By Manipulating URL ([sqli](volumes/sqli.md))

## WebRTC TURN open relay and Coturn/XMPP flaws
- BBH-00455: Bug bounty bout report 0x01 - WebRTC edition ([misc](volumes/misc.md))

## iCloud phishing with real-time 2FA replay
- BBH-00464: Another “Fappening” on the Horizon? ([misc](volumes/misc.md))

## Instagram account linked to Facebook user disclosure via GraphQL
- BBH-00468: Disclose the Instagram account linked to a Facebook user account or page ([misc](volumes/misc.md))

## DoS via missing rate limiting and pagination
- BBH-00474: DoS and BugBounties :A series of DoS attacks on HackerOne ([misc](volumes/misc.md))

## Google Ad Manager CSRF token bypass by one-character change
- BBH-00486: How i earned $500 from google by change one character . ([misc](volumes/misc.md))

## bbPress privilege escalation via bbp-forums-role parameter
- BBH-00512: Analysis of CVE-2020-13693 ([misc](volumes/misc.md))

## Stored XSS via unescaped nickname in browser extension chat
- BBH-00610: Netflix Party — XSS Vulnerabilities ([xss](volumes/xss.md))

## Stored XSS in Google Nest store
- BBH-00619: Stored XSS in Google Nest ([xss](volumes/xss.md))

## Self-XSS escalated to stored XSS via login CSRF
- BBH-00630: Always escalate! From Self-XSS to Persistent XSS on Login Portal ([xss](volumes/xss.md))

## DOM XSS via reflected referrer_id on Google Pay subdomain
- BBH-00634: $3133.7 Google Bug Bounty Writeup- XSS Vulnerability! ([xss](volumes/xss.md))

## Stored XSS via dashboard note in Google Ads
- BBH-00684: Google Ads Self-XSS & Html Injection $5000 ([xss](volumes/xss.md))

## Stored XSS via short payload under 20-character limit
- BBH-00701: The Tricky XSS ([xss](volumes/xss.md))

## Instagram account takeover via OAuth linking CSRF
- BBH-00702: Facebook CSRF bug which lead to Instagram Partial account takeover. ([csrf](volumes/csrf.md))

## WordPress wp-config backup file exposure
- BBH-00706: How I Get my first P1 (Sensitive Information Disclosure) using WPScan ([info-disclosure](volumes/info-disclosure.md))

## Account takeover via CSRF on password reset
- BBH-00738: Using CSRF I Got Weird Account Takeover ([csrf](volumes/csrf.md))

## CSRF via unprotected GET endpoints and Referer bypass
- BBH-00747: CSRF CSRF CSRF… ([csrf](volumes/csrf.md))

## Zendesk email spoofing to Slack takeover
- BBH-00763: The unexpected bounty: A story of Zendesk takeover on REDACTED.com ([ato](volumes/ato.md))

## PayPal XSSI credential disclosure via captcha validation
- BBH-00783: The Bug That Exposed Your PayPal Password ([info-disclosure](volumes/info-disclosure.md))

## Java dependency MITM via HTTP
- BBH-00784: Update: Want to take over the Java ecosystem? All you need is a MITM! ([ato](volumes/ato.md))

## Facebook page role ID disclosure in video page source
- BBH-00798: Facebook Bug bounty Story: $X000 for an Information Disclosure Bug ([info-disclosure](volumes/info-disclosure.md))

## S3 subfolder takeover via broken link
- BBH-00813: From broken link to subfolder takeover on Bukalapak ([ato](volumes/ato.md))

## Subdomain takeover via unclaimed Azure CDN profile
- BBH-00824: How I Took Over 2 Subdomains with Azure CDN Profiles ([recon-methodology](volumes/recon-methodology.md))

## Fuzzing Chrome portal element for memory corruption
- BBH-00842: Google Chrome portal element fuzzing ([recon-methodology](volumes/recon-methodology.md))

## IDOR via WebSocket operation replay
- BBH-00857: IDOR via Websockets ([graphql-api](volumes/graphql-api.md))

## Git commit shorthash collision DoS
- BBH-00882: How I accidentally took down GitHub Actions ([cloud-supply](volumes/cloud-supply.md))

## Django admin panel bypass via shared user accounts
- BBH-00930: REST framework Admin Panel bypass and how I recon for this vulnerability ([recon-methodology](volumes/recon-methodology.md))

## GraphQL introspection leading to sensitive data disclosure
- BBH-00931: GraphQL Introspection leads to Sensitive Data Disclosure. ([graphql-api](volumes/graphql-api.md))

## Internal tools leaked via employee Facebook Live video
- BBH-00967: Facebook employee internal tool and conversations leaked in Facebook video ([recon-methodology](volumes/recon-methodology.md))

## Content injection via previewUrl URL construction
- BBH-00987: Google Cloud Blog platform vulnerability ([cloud-supply](volumes/cloud-supply.md))

## Cookie-based XSS to reflected XSS
- BBH-00998: Cookie worth a fortune ([auth-session](volumes/auth-session.md))

## Business employee identity disclosure via Rights Manager Graph API
- BBH-01000: Rights Manager Graph API Disclosure of business employee to non business employee ([graphql-api](volumes/graphql-api.md))

## 2FA bypass on account reactivation
- BBH-01001: Instagram account is reactivated without entering 2FA ($500) ([auth-session](volumes/auth-session.md))

## Race condition bypass of minimum-deposit limit
- BBH-01026: BugBounty WriteUp — Creative thinking is our everything (Race Condition + Business Logic Error) ([race-logic](volumes/race-logic.md))

## Missing rate limiting leading to mass data disclosure
- BBH-01031: No Rate limiting eligible for bounty ? ([auth-session](volumes/auth-session.md))

## Instagram GraphQL exception path disclosure
- BBH-01037: Internal path disclosure in Instagram server ([info-disclosure](volumes/info-disclosure.md))

## S3 bucket takeover via leaked AWS credentials
- BBH-01094: Information Disclosure via Misconfigured AWS to AWS Bucket Takeover ([cloud-supply](volumes/cloud-supply.md))

## Stored XSS in mobile mail client via javascript: iframe
- BBH-01121: How I Hacked the Microsoft Outlook Android App and Found CVE-2019-1105 ([mobile](volumes/mobile.md))

## Loyalty points manipulation via API parameter pollution
- BBH-01135: Parameter Pollution issue in API resulting $XXX ([graphql-api](volumes/graphql-api.md))

## Session cookie theft via modified JavaScript
- BBH-01141: Stealing Cookies to Login in any Account ([auth-session](volumes/auth-session.md))

## WordPress config disclosure via crafted path
- BBH-01146: Admin Account total Information Disclosure ([info-disclosure](volumes/info-disclosure.md))

## Race condition leaking checkout card details
- BBH-01149: Chaining Improper Authorization To Race Condition To Harvest Credit Card Details : A Bug Bounty Story ([race-logic](volumes/race-logic.md))

## CSP bypass via policy injection in reflected parameter
- BBH-01159: Bypassing CSP with policy injection ([nosql-injection](volumes/nosql-injection.md))

## Brute-force protection bypass via Frida
- BBH-01172: How did I bypass a Custom Brute Force protection and why that solution is not a good idea? ([auth-session](volumes/auth-session.md))

## Facebook internal CDN file disclosure via lookaside endpoint
- BBH-01173: Disclose files content from Facebook internal CDNs ([info-disclosure](volumes/info-disclosure.md))

## Subdomain takeover to cookie theft via document.domain
- BBH-01180: Escalating subdomain takeovers to steal cookies by abusing document.domain ([auth-session](volumes/auth-session.md))

## LFI via path traversal in static asset URL
- BBH-01183: Local File Inclusion in peering.google.com ([upload-traversal](volumes/upload-traversal.md))

## LFI via debug dashboard file parameter
- BBH-01185: WRITE UP – GOOGLE BUG BOUNTY: LFI ON PRODUCTION SERVERS in “springboard.google.com” – $13,337 USD ([upload-traversal](volumes/upload-traversal.md))

## Cloud credential leak via public GitHub dotfile repos
- BBH-01221: Getting access to Zendesk’s Google Cloud and Artifactory from GitHub dotfile repos ([cloud-supply](volumes/cloud-supply.md))

## Facebook internal JavaScript module disclosure
- BBH-01226: Disclose the content of internal Facebook Javascript modules. ([info-disclosure](volumes/info-disclosure.md))

## Local file path traversal to code execution in Evernote
- BBH-01233: Code execution - Evernote ([rce](volumes/rce.md))

## Google Groups authorization bypass via GWT parameter manipulation
- BBH-01240: Google Groups Authorization Bypass ([idor-access](volumes/idor-access.md))

## Unauthenticated command injection in Dell KACE crash handler
- BBH-01250: Dell KACE K1000 Remote Code Execution — the Story of Bug K1–18652 ([rce](volumes/rce.md))

## IDOR in Edmodo comments and file library
- BBH-01269: EdM0d0 IDOR Vulnerabilities ([idor-access](volumes/idor-access.md))

## Integer overflow DoS in TLS record layer
- BBH-01288: Denial of service in Facebook Fizz due to integer overflow (CVE-2019-3560) ([race-logic](volumes/race-logic.md))

## WebPageTest zero-day chain to RCE on Mozilla AWS
- BBH-01289: Discovering a zero day and getting code execution on Mozilla’s AWS Network ([rce](volumes/rce.md))

## WordPress CSRF to stored XSS to RCE
- BBH-01299: WordPress 5.1 CSRF to Remote Code Execution ([rce](volumes/rce.md))












































- BBH-06862: WordPress 5.1 CSRF to Remote Code Execution ([rce](volumes/rce.md))

## Quora UID overwrite via args parameter
- BBH-01322: Horizontal Privilege Escalation on Quora which can compromise all users on Quora ([idor-access](volumes/idor-access.md))

## FBCTF IDOR on inactive flag attachments
- BBH-01335: Bug Writeup: FBCTF IDOR ([idor-access](volumes/idor-access.md))

## Third-party app exfiltrating platform data to public storage
- BBH-01351: Third Party Android App Storing Facebook Data Insecurely (Facebook Data Abuse Program) ([mobile](volumes/mobile.md))

## Path traversal in Device Metadata Authoring Wizard cabinet extraction
- BBH-01368: Remote Code Execution via Path Traversal in the Device Metadata Authoring Wizard ([rce](volumes/rce.md))

## Reverse RDP attack on RDP clients
- BBH-01372: Reverse RDP Attack: Code Execution on RDP Clients ([rce](volumes/rce.md))

## LFI via SCSS @import in Apigee portal
- BBH-01375: LFI in Apigee portals ([upload-traversal](volumes/upload-traversal.md))

## GCP organization impersonation via displayName update
- BBH-01377: $7.5k Google Cloud Platform organization issue ([cloud-supply](volumes/cloud-supply.md))

## Magento low-privilege admin RCE via layout XML path traversal
- BBH-01390: Magento – RCE & Local File Read with low privilege admin rights ([rce](volumes/rce.md))

## LFI via rogue MySQL server (LOAD DATA LOCAL)
- BBH-01414: Abusing MySQL clients to get LFI from the server/client ([upload-traversal](volumes/upload-traversal.md))

## Deep-link file download without type validation
- BBH-01427: Facebook Android Application ([mobile](volumes/mobile.md))

## WebDAV unauthenticated file write RCE on Asus subdomain
- BBH-01445: From Hunting for a Laptop to Hunting down Remote Code Execution ([rce](volumes/rce.md))

## Mobile API account takeover via OTP disclosure and unguarded password reset
- BBH-01490: Complete User Account Takeover on an Android Application ([mobile](volumes/mobile.md))

## Host header injection to password reset token theft
- BBH-01497: Love Story Of A Account Takeover (Chaining Host Header Injection To Takeover Someones Account) ([cache-smuggling](volumes/cache-smuggling.md))

## Arbitrary file read via hidden JSON parameter
- BBH-01616: Arbitrary File Read in one of the largest CRMs ([upload-traversal](volumes/upload-traversal.md))

## LFI via mPDF annotation tag in PDF template
- BBH-01626: Local file inclusion at IKEA.com ([upload-traversal](volumes/upload-traversal.md))

## XXE via crafted XLSX upload reads server files
- BBH-01644: XXE at Bol.com ([xxe](volumes/xxe.md))

## AOSP content provider auth check after write, blind SQLi exfiltration
- BBH-01717: Discovering and Exploiting a Vulnerability in Android’s Personal Dictionary (CVE-2018-9375) ([mobile](volumes/mobile.md))

## CRLF injection into server-side cURL request to forge internal API calls
- BBH-01721: CRLF Injection Into PHP’s cURL Options ([nosql-injection](volumes/nosql-injection.md))

## Unrestricted file upload via public S3 bucket
- BBH-01770: How I hacked Apple.com (Unrestricted File Upload) ([upload-traversal](volumes/upload-traversal.md))

## Open redirect bypass via URL parser differentials
- BBH-01850: Three Cases, Three Open Redirect Bypasses ([open-redirect](volumes/open-redirect.md))

## Race condition invisible member in Facebook group chat
- BBH-01912: The Fuzz…The Bug..The Action – A Race Condition bug in Facebook Chat Groups leads to spy on conversations! ([race-logic](volumes/race-logic.md))

## MITM content injection into WebView app via HTTP first load
- BBH-01960: Content Injection in DuoLingo’s TinyCards App for Android [CVE-2017-16905] ([nosql-injection](volumes/nosql-injection.md))

## Open redirect via missing Referer header check
- BBH-01978: Story of bypassing Referer Header to make open redirect ([open-redirect](volumes/open-redirect.md))

## Open redirect via protocol-relative URL
- BBH-01980: Amazon Bypass Open Redirect ([open-redirect](volumes/open-redirect.md))

## Open redirect via history manipulation and backstep parameter
- BBH-02042: Phishing with history.back() open redirect ([open-redirect](volumes/open-redirect.md))

## Open redirect via unvalidated redirect_uri on login
- BBH-02077: Open Redirect In Flock | My First Swag pack ([open-redirect](volumes/open-redirect.md))

## OOB XXE in Code42 backup appliance via SAMLResponse
- BBH-02155: 0day writeup: XXE in uber.com  ([xxe](volumes/xxe.md))

## DeFi logic error inflating share price via double-counted withdrawal
- BBH-02326: [web3] Belt Finance Logic Error Bug Fix Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Sep, 2021 | Medium ([web3](volumes/web3.md))

## Flash-loan price manipulation draining protocol-controlled value
- BBH-02327: [web3] Fei Protocol Flashloan Vulnerability Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Aug, 2021 | Medium ([web3](volumes/web3.md))

## Uninitialized proxy after upgrade allows re-initialization and deposit theft
- BBH-02328: [web3] Hackers in Arbitrum’s Inbox. I found a critical vulnerability in… | by riptide | Sep, 2022 | Medium ([web3](volumes/web3.md))

## Duplicate claims in one transaction drain Merkle rewards
- BBH-02329: [web3] Critical bug in Balancer found by riptide worth 50 ETH ([web3](volumes/web3.md))

## Missing allowance check on external token transfer
- BBH-02331: [web3] BeanStalk Logic Error Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Aug, 2022 | Medium ([web3](volumes/web3.md))

## Missing access control on AMM callback lets anyone poison oracle
- BBH-02332: [web3] Sense Finance Access Control Issue Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Aug, 2022 | Medium ([web3](volumes/web3.md))

## Reward state machine desync freezes batched rewards
- BBH-02333: [web3] Breaking Fluidity for Glory (and $50k) | Trust ([web3](volumes/web3.md))

## XXE to LFI in Zimbra Autodiscover (CVE-2019-9670)
- BBH-02562: The Hunt for XXE to LFI: How I Uncovered CVE-2019–9670 in a Bug Bounty Program ([xxe](volumes/xxe.md))

## Web cache exploitation via URL parser discrepancies
- BBH-02620: Gotta cache 'em all: bending the rules of web cache exploitation ([cache-smuggling](volumes/cache-smuggling.md))

## TE.0 HTTP request smuggling on GCP load balancer
- BBH-02691: Unveiling TE.0 HTTP Request Smuggling: Discovering a Critical Vulnerability in Thousands of Google Cloud Websites ([cache-smuggling](volumes/cache-smuggling.md))

## Web cache poisoning via unkeyed parameters
- BBH-02746: Exploiting Cache Poisoning via Unkeyed Parameters and Headers in a Drupal Application ([cache-smuggling](volumes/cache-smuggling.md))

## Nested deserialization reaches SimpleXMLElement XXE in Magento
- BBH-02756: Why nested deserialization is harmful: Magento XXE (CVE-2024-34102) ([xxe](volumes/xxe.md))

## Next.js cache poisoning DoS
- BBH-02761: Next.js and cache poisoning: a quest for the black hole ([cache-smuggling](volumes/cache-smuggling.md))

## LibXSLT document() XXE in mobile and desktop browsers
- BBH-02817: Getting XXE in Web Browsers using ChatGPT ([xxe](volumes/xxe.md))

## SSRF in Next.js image optimizer and Server Actions
- BBH-02827: Digging for SSRF in NextJS apps ([ssrf](volumes/ssrf.md))

## GitHub Actions cache poisoning / cache blasting
- BBH-02837: The Monsters in Your Build Cache – GitHub Actions Cache Poisoning ([cache-smuggling](volumes/cache-smuggling.md))

## HTTP/2 CONTINUATION Flood DoS
- BBH-02890: HTTP/2 CONTINUATION Flood: Technical Details ([cache-smuggling](volumes/cache-smuggling.md))

## SSRF and CSP bypass to credential theft via image resizer
- BBH-02904: The story of exposed service, SSRF, CSP bypass and credentials stealing via XSS ([ssrf](volumes/ssrf.md))

## XXE in OpenOlat draw.io SVG parsing
- BBH-02921: OpenOlat - XML external entity (XXE) injection (CVE-2024-28198) ([xxe](volumes/xxe.md))

## Web cache deception via GraphQL cache key
- BBH-02961: Cache Deception Without Path Confusion ([cache-smuggling](volumes/cache-smuggling.md))

## Wildcard web cache deception on ChatGPT
- BBH-02988: ChatGPT Account Takeover - Wildcard Web Cache Deception ([cache-smuggling](volumes/cache-smuggling.md))

## SSRF via headless browser PDF export to DevTools token leak
- BBH-02991: SSRF on a Headless Browser Becomes Critical! ([ssrf](volumes/ssrf.md))

## Error-based XXE exfiltration via server log exceptions
- BBH-03021: XML External Entity injection with error-based data exfiltration ([xxe](volumes/xxe.md))

## SSRF hunting methodology for PDF generators
- BBH-03092: Hunting for SSRF Bugs in PDF Generators ([ssrf](volumes/ssrf.md))

## Blind OOB XXE exfiltration via FTP
- BBH-03114: Exploiting a difficult Out-Of-Band XXE via FTP connections. ([xxe](volumes/xxe.md))

## Automated blind SSRF discovery with AutoRepeater
- BBH-03159: How I Automatically Discovered SSRF in Hackerone Program ([ssrf](volumes/ssrf.md))

## SQLi admin-panel login bypass
- BBH-03226: Blog Post: Bypassing an Admin Panel with SQL Injection ([sqli](volumes/sqli.md))

## SQLi to NTLM hash theft via xp_dirtree
- BBH-03240: Behind the Query: Unearthing NTLM Hashes with SQL Injection ([sqli](volumes/sqli.md))

## Error-based SQLi via UPDATEXML/XPath
- BBH-03269: XPATH Injection - Exploiting Error-based SQL Injection ([sqli](volumes/sqli.md))

## Manual SQLi hunting with Burp Repeater
- BBH-03298: How I Got 4 SQLI Vulnerabilities At One Target Manually Using The Repeater Tab ([sqli](volumes/sqli.md))

## SQLite blind error-based SQLi via json()
- BBH-03372: Implement a Blind Error-Based SQLMap payload for SQLite ([sqli](volumes/sqli.md))

## InfluxDB NoSQL injection to SSRF and XSS
- BBH-03387: InfluxDB NoSQL Injection ([sqli](volumes/sqli.md))

## SQLi in cloud subdomain parameter
- BBH-03397: My first Critical on hackerone with a $6,400 bounty — SQL Injection ([sqli](volumes/sqli.md))

## SSRF leaking service tokens for privilege escalation
- BBH-03449: Escalating Privileges With SSRF ([ssrf](volumes/ssrf.md))

## SQLi to RCE in MOVEit Transfer (CVE-2023-36934)
- BBH-03451: CVE-2023-36934: Progress Software MOVEit Transfer SQL Injection Remote Code Execution Vulnerability ([sqli](volumes/sqli.md))

## Blind error-based MSSQL injection with WAF bypass
- BBH-03462: Blind SQL injection with a little WAF ([sqli](volumes/sqli.md))

## Targeted credential hunt finds leaked Phabricator token
- BBH-00557: $3000 Bug Bounty Award from Mozilla for a successful targeted Credential Hunt ([misc](volumes/misc.md))

## GraphQL mutation changes any Facebook page profanity filter
- BBH-00559: Change the profanity filter for any Facebook page ([misc](volumes/misc.md))

## DOM XSS via javascript: form action
- BBH-00719: How We Found Another XSS in Google with Acunetix ([xss](volumes/xss.md))

## WebSocket XSS and CSRF
- BBH-00721: Exploiting WebSocket [Application Wide XSS / CSRF] ([xss](volumes/xss.md))

## Reflected XSS via unfiltered parameter
- BBH-00788: XSS on Sony subdomain ([xss](volumes/xss.md))

## Self-XSS escalated via IDOR
- BBH-00796: Exploiting a Self Stored XSS with an IDOR ([xss](volumes/xss.md))

## CSRF via state-changing GET to delete media
- BBH-00837:  Media deletion CSRF vulnerability on Instagram ([csrf](volumes/csrf.md))

## CORS misconfiguration chained to account takeover
- BBH-00854: CORS Misconfiguration to Account TakeOver [Out of scope to grab items In-Scope] ([csrf](volumes/csrf.md))

## CSRF with brute-forced dynamic parameter
- BBH-00921: An inconsistent CSRF ([csrf](volumes/csrf.md))

## Open redirect via GitHub recon
- BBH-00969: How does my recon win $250 in 15 minutes ([recon-methodology](volumes/recon-methodology.md))

## Shodan ssl filter to SQLi admin login
- BBH-00990: Shodan is your friend!!! If you ignore him you will lose many… ([recon-methodology](volumes/recon-methodology.md))

## Source-map disclosure via JS analysis
- BBH-00992: How to look for JS files Vulnerability for fun and profit? ([recon-methodology](volumes/recon-methodology.md))

## GitHub secret to SMS OTP account takeover
- BBH-00997: From Github Recon To Account Takeover ([recon-methodology](volumes/recon-methodology.md))

## CORS origin validation bypass via suffix match
- BBH-01040: Bypassing CORS ([csrf](volumes/csrf.md))

## PayPal secondary-user IDOR to unauthorized money transfer
- BBH-01044: Paypal bug $10K - All Secondary users account takeover leads to unauthorized money transfer from paypal business accounts ([ato](volumes/ato.md))

## OAuth signup identity merge via shared email
- BBH-01086: Account takeover on Airbnb acquisition | An Unusual Bug Part-2 🐛 ([ato](volumes/ato.md))

## Fullscreen API phishing in Facebook in-app browser
- BBH-01144: Fullscreen API Attack’s Revisited and the FaceBook NA Story ([graphql-api](volumes/graphql-api.md))

## Fixed authorization token API abuse
- BBH-01175: Multiple API issues due to Fixed Authorization token. ([graphql-api](volumes/graphql-api.md))

## CSRF token and JWT leak via open redirect
- BBH-01193: You do not need to run 80 reconnaissance tools to get access to user accounts ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover with CSS exfiltration proof
- BBH-01202: Subdomain takeover [Awarded $200] ([recon-methodology](volumes/recon-methodology.md))

## 2FA bypass via OTP re-routing to attacker phone
- BBH-01211: Two-Factor Authentication Bypass ([auth-session](volumes/auth-session.md))

## 2FA rate-limit bypass via X-Forwarded-For
- BBH-01214: How to bypass a 2FA with a HTTP header ([auth-session](volumes/auth-session.md))

## Missing authorization check on Facebook Marketing API
- BBH-01216: Missing Authorization check while deleting App Review for Marketing API ([graphql-api](volumes/graphql-api.md))

## Leaked Salesforce API token at IKEA
- BBH-01262: Leaked Salesforce API access token at IKEA.com ([graphql-api](volumes/graphql-api.md))

## JWT late expiration chained to admin takeover
- BBH-01319: A simple Account takeover misusing JWT late expiration ([auth-session](volumes/auth-session.md))

## Unverified email account exposes recent emails
- BBH-01344: Facebook/Workplace Bug Exposed Offsite Employee Events, Sensitive emails Putting Employees at Risk ([info-disclosure](volumes/info-disclosure.md))

## Internal path disclosure via chunked upload exception
- BBH-01363: Internal paths disclosure due to improper exception handling ([info-disclosure](volumes/info-disclosure.md))

## IDOR in profile update API
- BBH-01374: How I was able to Extract Information of Other Users- Exploiting IDOR ([idor-access](volumes/idor-access.md))

## 2FA session persistence after password change
- BBH-01389: How I abused 2FA to maintain persistence after a password change (Google, Microsoft, Instagram, Cloudflare, etc) ([auth-session](volumes/auth-session.md))

## Privilege escalation via roleId tampering
- BBH-01392: Privilege Escalation to Highest Admin Privileges ([idor-access](volumes/idor-access.md))

## Broken access control on team leaderboard roles
- BBH-01439: Bypassing Access Control in a Program on Hackerone !! ([idor-access](volumes/idor-access.md))

## IDOR delete in Google Gallery API
- BBH-01440: How I was able to delete Google Gallery Data [IDOR] ([idor-access](volumes/idor-access.md))

## S3 upload policy abuse to overwrite files
- BBH-01441: Abusing ACL Permissions to Overwrite other User’s Uploaded Files/Videos on s3 Bucket ([cloud-supply](volumes/cloud-supply.md))

## Outdated Drupal RCE on Nokia subdomain
- BBH-01446: RCE in nokia.com ([rce](volumes/rce.md))

## WordPress privilege escalation via post type nonce bypass
- BBH-01457: WordPress Privilege Escalation through Post Types ([idor-access](volumes/idor-access.md))

## Pickle session forgery RCE on Facebook Sentry
- BBH-01463: Remote Code Execution on a Facebook server ([rce](volumes/rce.md))

## HubL expression language injection to RCE
- BBH-01486: RCE in Hubspot with EL injection in HubL ([rce](volumes/rce.md))

## GitHub Desktop URI handler path traversal RCE
- BBH-01493: GitHub Desktop RCE (OSX) ([rce](volumes/rce.md))

## SCP command injection via unescaped paths
- BBH-01494: Digging in to SCP Command Injection ([rce](volumes/rce.md))

## Cross-site search inference via iframe counting
- BBH-01539: Patched Facebook Vulnerability Could Have Exposed Private Information About You and Your Friends ([info-disclosure](volumes/info-disclosure.md))

## WooCommerce file deletion to admin takeover and RCE
- BBH-01546: WordPress Design Flaw Leads to WooCommerce RCE ([rce](volumes/rce.md))

## Unauthenticated RSFTP to SYSTEM command execution
- BBH-01550: Unauthenticated RSFTP to Command Injection ([rce](volumes/rce.md))

## Credentials leaked in public GitHub repo lead to account takeover
- BBH-01555: P1 Like a Boss | Information Disclosure via Github leads to Employee Account Takeover | Bug Bounty POC ([info-disclosure](volumes/info-disclosure.md))

## Edge wshfile URI handler to RCE (CVE-2018-8495)
- BBH-01586: Microsoft Edge Remote Code Execution ([rce](volumes/rce.md))

## Facebook Business Manager API exposes friends' email and phone
- BBH-01603: Facebook Bug Bounty: Email Id, Phone Number Can be exposed Through Business Manager ([info-disclosure](volumes/info-disclosure.md))

## SSRF via Atlassian OAuth plugin to AWS metadata
- BBH-01768: How I got access to local AWS info via Jira ([cloud-supply](volumes/cloud-supply.md))

## Over-permissive AWS managed policy privilege escalation
- BBH-01816: AWS Security Flaw which can grant admin access! ([cloud-supply](volumes/cloud-supply.md))

## Remote Instagram crash via ghost user in group thread
- BBH-01919: How I was able to remotely crash any android user’s instagram app and was paid a mere 500$ for it. ([mobile](volumes/mobile.md))

## Block and follow simultaneously on Instagram
- BBH-02068: Business Logic Vulnerabilities Series: How I became invisible and immune to blocking on Instagram! ([race-logic](volumes/race-logic.md))

## Facebook Linkshim bypass via iOS Chrome URI scheme
- BBH-02075: Rolling around and Bypassing Facebook’s Linkshim protection on iOS ([mobile](volumes/mobile.md))

## Abusing invitation systems on Facebook
- BBH-02083: Business Logic Vulnerabilities Series: A brief on Abusing Invitation Systems ([race-logic](volumes/race-logic.md))

## Cloud-service LFI affecting multiple tenants
- BBH-02124: One Cloud-based Local File Inclusion = Many Companies affected ([upload-traversal](volumes/upload-traversal.md))

## CSV injection to RCE via video title
- BBH-02183: CSV Injection -> Meterpreter on Pornhub ([nosql-injection](volumes/nosql-injection.md))

## Race conditions across Facebook, Cobalt, Mega and Keybase
- BBH-02191: Race conditions on the web ([race-logic](volumes/race-logic.md))

## Stored CSS injection via Yahoo login seal color
- BBH-02213: Yahoo Login Protection Seal – Stored CSS Injection ([nosql-injection](volumes/nosql-injection.md))

## Race condition promo-code and review inflation
- BBH-02242: Race conditions on Facebook, DigitalOcean and others (fixed) ([race-logic](volumes/race-logic.md))

## Open redirect via regex protocol validation bypass on Google mobile feedback
- BBH-02245: Google.com – Mobile Feedback URL Redirect Regex/Validation Flaw ([open-redirect](volumes/open-redirect.md))

## Arbitrary file upload bypass via SWF MIME type
- BBH-02276: Waze arbitrary file upload ([upload-traversal](volumes/upload-traversal.md))

## LFI via file:// URL in maps service
- BBH-02284: LFI in Nokia maps ([upload-traversal](volumes/upload-traversal.md))

## Email injection via PayPaltech PHP mail()
- BBH-02288: PayPal Bug Bounty: PayPaltech.com E-Mail Injection ([nosql-injection](volumes/nosql-injection.md))

## Liquidation seizing non-collateral assets
- BBH-02338: [web3] Crit: Compound Liquidators May Seize Assets Not Held As Collateral (Closed as Known Issue) | Trust ([web3](volumes/web3.md))

## Excess gas in reward distribution
- BBH-02342: [web3] Low: ANKR User Gets More Gas Than Supposed to When Distributing Rewards | Trust ([web3](volumes/web3.md))

## Sign confusion in position valuation
- BBH-02344: [web3] Crit: Brahma.fi L2 Position Handler Miscalculates Position Value, Leading to Severe Risks | Trust ([web3](volumes/web3.md))

## Facebook dialog open redirect with user-interaction bypass
- BBH-02528: Multiple Open URL Redirection Vulnerability in Facebook Worth $1500 ([open-redirect](volumes/open-redirect.md))

## Points farming and account lockout via like/unlike
- BBH-02536: Logic Flaw: I Can Block You from Accessing Your Own Account ([race-logic](volumes/race-logic.md))

## LFI via path traversal in image thumbnail handler
- BBH-02558: IIS welcome page to source code review to LFI! ([upload-traversal](volumes/upload-traversal.md))

## Copilot prompt injection to PII exfiltration via ASCII smuggling
- BBH-02574: Microsoft Copilot: From Prompt Injection to Exfiltration of Personal Information ([nosql-injection](volumes/nosql-injection.md))

## GitHub Actions artifact token leak race (ArtiPACKED)
- BBH-02608: ArtiPACKED: Hacking Giants Through a Race Condition in GitHub Actions Artifacts ([race-logic](volumes/race-logic.md))

## Workspace limit bypass via race condition
- BBH-02630: Race Condition About The User Version and Ignored ([race-logic](volumes/race-logic.md))

## Single-packet race attack beyond the 65KB limit
- BBH-02643: Beyond the Limit: Expanding single-packet race condition with a first sequence sync for breaking the 65,535 byte limit ([race-logic](volumes/race-logic.md))

## Pre-auth path traversal in Oracle Retail Xstore
- BBH-02656: Oracle Retail Xstore Suite: Pre-authenticated Path Traversal ([upload-traversal](volumes/upload-traversal.md))

## Persistent ChatGPT DoS via poisoned memory
- BBH-02714: Sorry, ChatGPT Is Under Maintenance: Persistent Denial of Service through Prompt Injection and Memory Attacks ([nosql-injection](volumes/nosql-injection.md))

## Open redirect via substring allowlist bypass with URL fragment
- BBH-02742: Story of a 1000$ Open Redirect ([open-redirect](volumes/open-redirect.md))

## Zip Slip arbitrary file write in Artifactory
- BBH-02765: Zip Slip meets Artifactory: A Bug Bounty Story ([upload-traversal](volumes/upload-traversal.md))

## Local privilege escalation in Zscaler Client Connector
- BBH-02812: ZSATrayManager Arbitrary File Deletion (CVE-2023-41969) ([upload-traversal](volumes/upload-traversal.md))

## Android intent redirection in Element (PIN bypass, credential theft, file leak)
- BBH-02867: Element Android CVE-2024-26131, CVE-2024-26132 - Never Take Intents From Strangers ([mobile](volumes/mobile.md))

## Open redirect via unvalidated Android deep link
- BBH-02913: How did we find the same vulnerability in 9 Android Apps ([mobile](volumes/mobile.md))

## CRLF injection arbitrary file write in .NET FTP
- BBH-02927: CVE-2023-36049: Microsoft .NET CRLF Injection Arbitrary File Write/deletion Vulnerability ([upload-traversal](volumes/upload-traversal.md))

## PAX POS privilege escalation to root (bootloader and binder flaws)
- BBH-03081: Android-based PAX POS vulnerabilities (Part 1) ([mobile](volumes/mobile.md))

## AJP request smuggling to F5 BIG-IP admin creation (CVE-2023-46747)
- BBH-03233: Refresh: Compromising F5 BIG-IP With Request Smuggling | CVE-2023-46747 ([cache-smuggling](volumes/cache-smuggling.md))

## Samsung account takeover via QR sign-in flow abuse
- BBH-03290: Uncovering a Critical Vulnerability in Samsung Mobile Security: A Bug Bounty Journey ([mobile](volumes/mobile.md))

## XXE in ColdFusion WDDX
- BBH-03323: Exploiting CVE-2017-11286 Six Years Later: XXE in ColdFusion via WDDX Packet ([xxe](volumes/xxe.md))

## XXE in Kirby Xml::parse (CVE-2023-38490)
- BBH-03341: Kirby < 3.9.6 XML External Entity (XXE) vulnerability — CVE-2023-38490 ([xxe](volumes/xxe.md))

## iOS app pentesting case studies (insecure library and broken SSL pinning)
- BBH-03345: Part 3: Learning iOS App Pentesting and Application Security with Real-World Case Studies ([mobile](volumes/mobile.md))

## Web cache deception via 404 page PII leak
- BBH-03350: Uncovering Web Cache Deception: A Missed Vulnerability in the Most Unexpected Places ([cache-smuggling](volumes/cache-smuggling.md))

## MySQL type-coercion SQLi via zero
- BBH-03486: Unexpected Zero in MySQL Injection ([sqli](volumes/sqli.md))

## MOVEit Transfer unauthenticated SQLi via session variables
- BBH-03492: CVE-2023-36934 Analysis: MOVEit Transfer SQL Injection ([sqli](volumes/sqli.md))

## MSSQL stacked-query WAF bypass via EXEC
- BBH-03563: AWS WAF Clients Left Vulnerable to SQL Injection Due to Unorthodox MSSQL Design Choice ([sqli](volumes/sqli.md))

## SQLi in custom HTTP header
- BBH-03586: SQL Injection in The HTTP Custom Header ([sqli](volumes/sqli.md))

## WAF bypass for blind SQLi via non-standard whitespace
- BBH-03635: Bypassing An Industry-Leading WAF and Exploiting SQLi ([sqli](volumes/sqli.md))

## Stored iframe injection to permanent open redirect on Discourse
- BBH-03679: Stored Iframe Injection & Permanent Open Redirection - Zero Day ([open-redirect](volumes/open-redirect.md))

## Cache-poisoned DoS via unkeyed headers
- BBH-03686: DOS via cache poisoning ([cache-smuggling](volumes/cache-smuggling.md))

## SSRF via proxy parameter found with dirsearch
- BBH-03794: My First Case of SSRF Using Dirsearch ([ssrf](volumes/ssrf.md))

## SSRF and LFI via URL-fetching src parameter
- BBH-03865: Found SSRF and LFI in Just 10 minutes of using burp! ([ssrf](volumes/ssrf.md))

## Epic Games open redirect via //// bypass
- BBH-03878: My First Bug, Open redirect at Epic Games → $500 Bounty ([open-redirect](volumes/open-redirect.md))

## SSRF to AWS metadata via invoice endpoint
- BBH-03894: How I got access to Essilor International company customer PII INFO by AWS metadata access through SSRF ([ssrf](volumes/ssrf.md))

## SSRF filter bypass via cross-protocol redirect
- BBH-03909: SSRF Cross Protocol Redirect Bypass ([ssrf](volumes/ssrf.md))

## Host-header SSRF to AWS metadata at scale
- BBH-03920: Finding Hundreds of SSRF Vulnerabilities on AWS ([ssrf](volumes/ssrf.md))

## SSRF chained to command injection via PDF download
- BBH-03933: The story of how I was able to chain SSRF with Command Injection Vulnerability ([ssrf](volumes/ssrf.md))

## Web cache poisoning via unkeyed headers and cache-key exclusions
- BBH-03979: Web Cache Poisoning - Capability to disable/deface the app.██████████.com (A tale of poisoning through the layers of caching) ([cache-smuggling](volumes/cache-smuggling.md))

## Authenticated XXE in IBM TWS (CVE-2022-38389)
- BBH-04019: Authenticated XXE vulnerability in IBM Tivoli Workload Scheduler CVE-2022-38389 ([xxe](volumes/xxe.md))

## SSRF via ffmpeg HLS playlist in video upload
- BBH-04021: Exploits Explained: Using APIs to Execute a Server-Side Request Forgery ([ssrf](volumes/ssrf.md))

## Web cache deception on ChatGPT session endpoint
- BBH-04056: Shockwave Identifies Web Cache Deception and Account Takeover Vulnerability affecting OpenAI's ChatGPT ([cache-smuggling](volumes/cache-smuggling.md))

## XXE in install4j auto-update
- BBH-04087: XXE with Auto-Update in install4j ([xxe](volumes/xxe.md))

## XXE in C# XML parsers (BlogEngine.NET)
- BBH-04089: Vulnerabilities due to XML files processing: XXE in C# applications in theory and in practice ([xxe](volumes/xxe.md))

## Web cache poisoning via X-Forwarded-Host reflection
- BBH-04254: Web-Cache Poisoning $$$? Worth it? ([cache-smuggling](volumes/cache-smuggling.md))

## XXE to Stored XSS via template upload (CVE-2022-42710)
- BBH-04312: CVE-2022-42710: A journey through XXE to Stored-XSS ([xxe](volumes/xxe.md))

## Second-order XXE via stored XML
- BBH-04565: Second Order XXE Exploitation ([xxe](volumes/xxe.md))

## Blind XXE in PDF generator (CVE-2019-12154)
- BBH-04724: Data Exfiltration through Blind XXE on PDF Generator ([xxe](volumes/xxe.md))

## Privileged NTP XSS to browser EoP
- BBH-00804: Microsoft Edge (Chromium) - EoP via XSS to Potential RCE ([xss](volumes/xss.md))

## DOM XSS via controllable location.pathname
- BBH-00809: Bugbounty | A Dom Xss ([xss](volumes/xss.md))

## Blind XSS with WAF bypass and cookie exfiltration
- BBH-00833: Blind Xss (A mind game to win the battle) ([xss](volumes/xss.md))

## Stored XSS in Outlook for Android via email iframe
- BBH-00849: XSS Stored On [ Outlook Web — Outlook Android App ] ([xss](volumes/xss.md))

## Reflected XSS via MIME sniffing on graph.facebook.com
- BBH-00850: Reflected XSS in graph.facebook.com leads to account takeover in IE/Edge ([xss](volumes/xss.md))

## JSON CSRF chained with stored XSS to admin account takeover
- BBH-01099: Account Takeover Using CSRF(json-based) ([csrf](volumes/csrf.md))

## Clickjacking data theft via framable API endpoints
- BBH-01123: $1800 worth Clickjacking ([csrf](volumes/csrf.md))

## Account takeover via clickjacking email change
- BBH-01130: Account Takeover with Clickjacking ([csrf](volumes/csrf.md))

## CSRF to account takeover via email change
- BBH-01167: My First CSRF to Account Takeover worth $750 ([csrf](volumes/csrf.md))

## CORS origin reflection with credentials on mobile API
- BBH-01171: An unexploited CORS misconfiguration reflecting further issues. ([csrf](volumes/csrf.md))

## Account takeover via password-reset token leak through HTML injection in email
- BBH-01245: Unauthenticated Account Takeover Through HTTP Leak ([ato](volumes/ato.md))

## CSRF mass user deletion via ID brute force
- BBH-01305: Brute Forcing User IDS via CSRF To Delete all Users with CSRF attack. ([csrf](volumes/csrf.md))

## CSRF protection bypass via dialog_DONOTUSE endpoint
- BBH-01354: Facebook CSRF protection bypass which leads to Account Takeover ([csrf](volumes/csrf.md))

## Instagram password brute-force via missing rate limiting
- BBH-01401: Bruteforce Instagram account’s passwords (lack of rate limiting protection). ([auth-session](volumes/auth-session.md))

## OAuth account linking CSRF via missing state parameter
- BBH-01408: Oauth Misconfiguration lead to complete account takeover ([auth-session](volumes/auth-session.md))

## SQLi to stored XSS chain in YOURLS
- BBH-01422: Tips for bug bounty beginners from a real life experience ([recon-methodology](volumes/recon-methodology.md))

## Password reset token leaked in API response
- BBH-01438: Tale of a Misconfiguration in Password Reset ([auth-session](volumes/auth-session.md))













- BBH-05992: [$5K] Misconfigured Reset password that leads to Account Takeover (No user Interaction ATO) ([ato](volumes/ato.md))

## IDOR on sequential user IDs leading to account and admin takeover
- BBH-01443: How I Was Able To Takeover All User Account And Admin Panel ([ato](volumes/ato.md))

## OAuth scope misrepresentation via leaked API keys and PIN flow
- BBH-01465: $3k Bug Bounty - Twitter’s OAuth Mistakes ([auth-session](volumes/auth-session.md))

## Account takeover via subdomain takeover chained with OAuth redirect trust
- BBH-01475: Microsoft Account Takeover Vulnerability Affecting 400 Million Users ([ato](volumes/ato.md))

## Open redirect chained to XSS
- BBH-01511: My Journey To The Google Hall Of Fame ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via unclaimed third-party store
- BBH-01542: #bugbounty How I Takeover Microsoft Store. ([ato](volumes/ato.md))

## JWT privilege escalation via predictable UUID
- BBH-01562: Privilege Escalation like a Boss ([idor-access](volumes/idor-access.md))

## API user data leak via identifier substitution
- BBH-01563: How Misconfigured API leaked user private information? ([graphql-api](volumes/graphql-api.md))

## IDOR in dashboard image export
- BBH-01591: Get as image function pulls any Insights/NRQL data from any New Relic account (IDOR) ([idor-access](volumes/idor-access.md))

## Android cert pinning and anti-tamper bypass
- BBH-01611: Hacking the Subway Android app ([mobile](volumes/mobile.md))

## Subdomain takeover via writable S3 bucket
- BBH-01619: Subdomain Takeover via Unsecured S3 Bucket Connected to the Website ([recon-methodology](volumes/recon-methodology.md))

## IDOR in social login account linking
- BBH-01635: IDOR User Account Takeover By Connecting My Facebook Account with victims Account ([idor-access](volumes/idor-access.md))

## Unauthenticated Jenkins admin to RCE
- BBH-01657: RCE Unsecure Jenkins Instance | Bug Bounty POC ([rce](volumes/rce.md))

## IDOR in Facebook Top Fans opt-in
- BBH-01677: IDOR FACEBOOK: malicious person add people to the “Top Fans” ([idor-access](volumes/idor-access.md))
- BBH-01735: IDOR FACEBOOK: malicious person add people to the “Top Fans” ([idor-access](volumes/idor-access.md))

## Leaked third-party API key enabling quota and billing abuse
- BBH-01685: API key: The real goldmine ([graphql-api](volumes/graphql-api.md))

## IDOR comment deletion
- BBH-01688: YAHOO IDOR -elimination of any comment ([idor-access](volumes/idor-access.md))

## IDOR plus OTP brute-force account takeover
- BBH-01690: IDOR leads to account takeover ([idor-access](volumes/idor-access.md))

## Path normalization and Seam EL injection chain to RCE
- BBH-01696: How I Chained 4 Bugs(Features?) into RCE on Amazon Collaboration System ([rce](volumes/rce.md))

## Unrotated API credentials from prior disclosure still valid
- BBH-01703: My Disclosed Report about Basic auth Api details at Reverb.com ([graphql-api](volumes/graphql-api.md))

## Excessive data exposure leading to account takeover
- BBH-01707: From data leak to account takeover ([info-disclosure](volumes/info-disclosure.md))

## Rails secret token leak via debug page to RCE
- BBH-01738: RCE due to ShowExceptions ([rce](volumes/rce.md))

## Hardcoded API key in public GitHub repository
- BBH-01743: Hey Developer, Give me your API keys.!! ([graphql-api](volumes/graphql-api.md))

## JSONP-style data exposure via public JavaScript endpoint
- BBH-01763: This popular Facebook app publicly exposed your data for years ([info-disclosure](volumes/info-disclosure.md))

## Server-side formula injection to RCE
- BBH-01785: Server-Side Spreadsheet Injection – Formula Injection to Remote Code Execution ([rce](volumes/rce.md))

## Expression Language injection information disclosure
- BBH-01791: How I was able to list some internal information from PayPal #BugBounty ([info-disclosure](volumes/info-disclosure.md))

## Unrestricted Jenkins via Shodan to RCE
- BBH-01808: How I got hall of fame in two fortune 500 companies — An RCE story… ([rce](volumes/rce.md))

## Publicly exposed Tomcat configuration with clear-text database password
- BBH-01830: Asus Control Center – An Information Disclosure and a database connection Clear-Text password leakage Vulnerability ([info-disclosure](volumes/info-disclosure.md))

## IDOR in internal API via sequential account numbers
- BBH-01961: Abusing internal API to achieve IDOR in New Relic ([graphql-api](volumes/graphql-api.md))

## CORS origin reflection leaking user details and tokens
- BBH-02017: Exploiting Insecure Cross Origin Resource Sharing ( CORS ) | api.artsy.net ([graphql-api](volumes/graphql-api.md))

## GraphQL CSRF via GET mutation on Instagram Business
- BBH-02021: Facebook GraphQL CSRF ([graphql-api](volumes/graphql-api.md))

## DNS zone takeover via orphaned managed DNS
- BBH-02158: The Orphaned Internet – Taking Over 120K Domains via a DNS Vulnerability in AWS, Google Cloud, Rackspace and Digital Ocean ([cloud-supply](volumes/cloud-supply.md))

## Login token theft via wreply URL parsing bypass
- BBH-02215: Obtaining Login Tokens for an Outlook, Office or Azure Account ([cloud-supply](volumes/cloud-supply.md))

## Reflected XSS on Google Cloud Platform Live
- BBH-02254: Google Bug Bounty: Nice Catch on Google Cloud Platform Live ([cloud-supply](volumes/cloud-supply.md))

## DeFi automation command privilege confusion
- BBH-02346: [web3] The Story of the 0-Day Crit That Wasn't | Trust ([web3](volumes/web3.md))

## AMM ratio manipulation to drain liquidity controller
- BBH-02347: [web3] Tokemak: Liquidity Operator Can Steal Funds | Trust ([web3](volumes/web3.md))

## Expired veNFT reward claim freeze
- BBH-02348: [web3] The Bug that CodeArena Missed , Twice - zzykxx's blog ([web3](volumes/web3.md))

## Timelock confirmChange admin brick
- BBH-02349: [web3] Dacian: $28k Bounty: Admin Brick Forced Revert ([web3](volumes/web3.md))

## veNFT merge supply inflation
- BBH-02352: [web3] A Very Helpful Sign - zzykxx's blog ([web3](volumes/web3.md))

## Account takeover via AWS Cognito custom attribute overwrite
- BBH-02472: Account Take Over Due to AWS Cognito Misconfiguration | by Deshine ([cloud-supply](volumes/cloud-supply.md))

## OTP verification confusion to pre-account takeover
- BBH-02652: Interesting Business Logic Error leads to Pre-Account Takeover via Verification bypass on GoogleVRP ([race-logic](volumes/race-logic.md))

## LLM prompt injection data exfiltration via image rendering
- BBH-02783: GitHub Copilot Chat: From Prompt Injection to Data Exfiltration ([nosql-injection](volumes/nosql-injection.md))

## Relative Path File Injection (RPFI)
- BBH-02833: Relative Path File Injection: The Next Evolution in RPO ([nosql-injection](volumes/nosql-injection.md))

## Azure Health Bot injection and vm2 sandbox escape
- BBH-02835: Lethal Injection: How We Hacked Microsoft's Healthcare Chat Bot ([nosql-injection](volumes/nosql-injection.md))

## Race condition bypassing verification limits
- BBH-02883: The Fast and the Curious: Finding a Race Condition in Worldcoin ([race-logic](volumes/race-logic.md))

## LLM prompt injection mass data exfiltration via image rendering
- BBH-02885: Google AI Studio Data Exfiltration via Prompt Injection - Possible Regression and Fix ([nosql-injection](volumes/nosql-injection.md))

## CRLF injection detection and request splitting
- BBH-02920: CRLF Injection Shenanigans ([nosql-injection](volumes/nosql-injection.md))

## Kubernetes operator YAML injection
- BBH-02974: Exploiting Kubernetes through Operator Injection ([nosql-injection](volumes/nosql-injection.md))

## Python eval() code injection in Zyxel NAS
- BBH-03016: CVE-2023-5372 - Post-auth blind Python code injection vulnerabilities in Zyxel’s NAS326 and NAS542 devices ([nosql-injection](volumes/nosql-injection.md))

## Business logic bugs in team plan limits
- BBH-03071: 1 Program, 4 Business Logic Bugs and Cashing in 2300$. ([race-logic](volumes/race-logic.md))

## Client-side path traversal to CSRF and XSS
- BBH-03124: The power of Client-Side Path Traversal: How I found and escalated 2 bugs through “../” ([upload-traversal](volumes/upload-traversal.md))

## Client-side path traversal to account takeover
- BBH-03152: From an Innocent Client-Side Path Traversal to Account Takeover ([upload-traversal](volumes/upload-traversal.md))

## RFI to LFI escalation via file logging
- BBH-03202: Unmasking an RFI to LFI Escalation ([upload-traversal](volumes/upload-traversal.md))

## Race condition via HTTP pipelining
- BBH-03221: Race Conditions with pipelining ([race-logic](volumes/race-logic.md))

## DOM race condition via connection pool exhaustion
- BBH-03229: DOM-based race condition: racing in the browser for fun ([race-logic](volumes/race-logic.md))

## Zip Slip arbitrary file write to RCE
- BBH-03277: Unzipping Dangers: OpenRefine Zip Slip Vulnerability ([upload-traversal](volumes/upload-traversal.md))

## Tar extraction directory traversal in embedded OS
- BBH-03300: Wind River VxWorks tarExtract directory traversal vulnerability (CVE-2023-38346) ([upload-traversal](volumes/upload-traversal.md))

## Android anti-tamper bypass (root, emulator, Frida, SSL pinning)
- BBH-03369: Bypassing Hardened Android Applications ([mobile](volumes/mobile.md))

## Authenticated path traversal arbitrary file download
- BBH-03394: Authenticated Arbitrary File Download (Path Traversal) ([upload-traversal](volumes/upload-traversal.md))

## Single-packet race attack and email verification misrouting
- BBH-03408: Smashing the state machine: the true potential of web race conditions ([race-logic](volumes/race-logic.md))

## LFI to RCE via PHP base64 filter bypass
- BBH-03450: One LFI bypass to rule them all (using base64) ([upload-traversal](volumes/upload-traversal.md))

## JIT integer overflow to OOB read/write
- BBH-03452: Shifting boundaries: Exploiting an Integer Overflow in Apple Safari ([race-logic](volumes/race-logic.md))

## Lockout bypass via concurrent login race
- BBH-03475: Security Feature Bypass In ASP.NET and Visual Studio – Race Condition ([race-logic](volumes/race-logic.md))

## Android client-side OTP generation account takeover
- BBH-03527: How I get 1000$ bounty for Discovering Account Takeover in Android Application ([mobile](volumes/mobile.md))

## Hardcoded secrets in iOS apps
- BBH-03541: iOS App Pentesting and Security with Real-World Case Studies Part 2 ([mobile](volumes/mobile.md))

## Android applock bypass via client-side PIN storage
- BBH-03552: One mistake, Three bugs: Comprehensive android pentesting. ([mobile](volumes/mobile.md))

## Android permission group confusion privilege escalation
- BBH-03568: Leveraging Android Permissions: A Solver Approach ([mobile](volumes/mobile.md))

## Arbitrary file write via crafted LibreOffice database
- BBH-03575: LibreOffice Arbitrary File Write (CVE-2023-1883) ([upload-traversal](volumes/upload-traversal.md))

## iOS URL scheme and UIWebView exploitation
- BBH-03590: Learning iOS App Pentesting and Security Part 1 ([mobile](volumes/mobile.md))

## Privileged arbitrary file creation via TOCTOU in antivirus restore
- BBH-03694: Avast Anti-Virus privileged arbitrary file create on virus restore (CVE-2023-1586) ([upload-traversal](volumes/upload-traversal.md))

## Android intent redirection in antivirus app
- BBH-03872: Attacking Android Antivirus Applications ([mobile](volumes/mobile.md))

## SQL injection via spoofed Client-IP header
- BBH-03916: IP spoofing and SQL injection in Textcube ([sqli](volumes/sqli.md))

## WAF bypass via XML functions in SQL injection
- BBH-04078: SQL Injection: Utilizing XML Functions in Oracle and PostgreSQL to bypass WAFs ([sqli](volumes/sqli.md))

## Blind time-based SQL injection
- BBH-04080: Blind Time-based SQL injection vulnerability in an Indian government website ([sqli](volumes/sqli.md))

## SSRF in Azure services
- BBH-04207: How Orca Found Server-Side Request Forgery (SSRF) Vulnerabilities in Four Different Azure Services ([ssrf](volumes/ssrf.md))

## Client-side SSRF to GCP project takeover
- BBH-04224: Client-Side SSRF to Google Cloud Project Takeover [Google VRP] ([ssrf](volumes/ssrf.md))

## SSRF to DoS via JDBC lock
- BBH-04236: The SSRF that Brought down a Server ([ssrf](volumes/ssrf.md))

## Authenticated blind SQL injection in Sage XRT
- BBH-04288: Multiple authenticated blind SQL Injections in Sage XRT Business Exchange application ([sqli](volumes/sqli.md))

## Unauthenticated SSRF in Cisco BroadWorks
- BBH-04295: Cisco BroadWorks CommPilot Application Software Unauthenticated Server-Side Request Forgery (CVE-2022-20951) ([ssrf](volumes/ssrf.md))

## SQL injection with WAF bypass via cookie injection point
- BBH-04324: Exploiting an SQL injection with WAF bypass ([sqli](volumes/sqli.md))

## SQL injection via survey parameter
- BBH-04349: A03:2021 — [Injection] SQL Injection through internal directory disclose ([sqli](volumes/sqli.md))

## SQL injection to RCE on Intel DCM
- BBH-04374: From Zero to Hero Part 2: From SQL Injection to RCE on Intel DCM (CVE-2022-21225) ([sqli](volumes/sqli.md))

## SSRF and RCE in Apache Batik
- BBH-04513: Vulnerabilities In Apache Batik Default Security Controls – SSRF And RCE Through Remote Class Loading ([ssrf](volumes/ssrf.md))

## Client-side desync (CL.0) request smuggling
- BBH-04531: Client Side Desync Attack (CL.0 Request Smuggling) — Bounty of $150 ([cache-smuggling](volumes/cache-smuggling.md))

## HTTP request smuggling via hop-by-hop Content-Length leading to worldwide cache poisoning
- BBH-04649: Worldwide Server-side Cache Poisoning on All Akamai Edge Nodes ($50K+ Bounty Earned) ([cache-smuggling](volumes/cache-smuggling.md))

## HTTP desync (CL.TE) request smuggling logging mass user requests
- BBH-04716: HTTP Desync Attack (Request Smuggling) - Mass Account Takeover at a Cryptocurrency based asset and 121 other websites ([cache-smuggling](volumes/cache-smuggling.md))

## Blind XXE to OOB file exfiltration
- BBH-04760: Exploiting Out-of-Band XXE in the Wild ([xxe](volumes/xxe.md))

## Web cache poisoning via URL parser confusion (dot segments)
- BBH-04775: Caching the Un-cacheables - Abusing URL Parser Confusions (Web Cache Poisoning Technique) ([cache-smuggling](volumes/cache-smuggling.md))

## Open redirect via unvalidated URL parameter
- BBH-04858: Open Redirect at Nvidia ([open-redirect](volumes/open-redirect.md))

## HTTP/2-to-HTTP/1 conversion anomalies via grammar-based fuzzing
- BBH-04886: FRAMESHIFTER: Security Implications of HTTP/2-to-HTTP/1 Conversion Anomalies ([cache-smuggling](volumes/cache-smuggling.md))

## Web cache deception at scale via marker-free detection
- BBH-04897: Web Cache Deception Escalates! ([cache-smuggling](volumes/cache-smuggling.md))

## Browser-powered desync attacks (client-side and pause-based)
- BBH-04900: Browser-Powered Desync Attacks: A New Frontier in HTTP Request Smuggling ([cache-smuggling](volumes/cache-smuggling.md))

## Open redirect filter bypass with triple slash
- BBH-04913: Simple Open Redirect Bypass. ([open-redirect](volumes/open-redirect.md))

## Open redirect re-bypass after incomplete fixes
- BBH-04991: How i was able to bypass Open Redirect 3 times on same program. ([open-redirect](volumes/open-redirect.md))

## Open redirect via browser URL debouncing
- BBH-05043: How I find open redirect in Facebook ([open-redirect](volumes/open-redirect.md))

## Open redirect in forgotten legacy endpoint
- BBH-05048: How I found Open redirect on Bug crowd public program in 2 day ([open-redirect](volumes/open-redirect.md))

## Open redirect found via Google dork
- BBH-05055: A swag for a Open Redirect — Google Dork — Bug Bounty ([open-redirect](volumes/open-redirect.md))

## Unauthenticated XXE to RCE in ManageEngine ADAudit Plus
- BBH-05062: CVE-2022-28219: Unauthenticated XXE to RCE and Domain Compromise in ManageEngine ADAudit Plus ([xxe](volumes/xxe.md))

## Open redirect via WhatsApp domain field to password reset theft
- BBH-05174: How an Open Redirection Leads to an Account Takeover? ([open-redirect](volumes/open-redirect.md))

## XXE to NTLM hash capture via SMB coercion
- BBH-05801: A journey from XML External Entity (XXE) to NTLM hashes! ([xxe](volumes/xxe.md))

## Backslash-based bypass (partial fetch — introduction only)
- BBH-00560: Magic of the Back Slash ([misc](volumes/misc.md))

## DOM clobbering XSS in Gmail AMP4Email
- BBH-00868: XSS in GMail’s AMP4Email via DOM Clobbering ([xss](volumes/xss.md))

## DOM XSS via innerHTML search sink
- BBH-00887: DOM-Based XSS | Bug Bounty Writeup ([xss](volumes/xss.md))

## XSS filter bypass case studies
- BBH-00893: XSS will never die ([xss](volumes/xss.md))

## Reflected XSS via SSID in desktop antivirus popup
- BBH-00898: 5,000 USD XSS Issue at Avast Desktop AntiVirus for Windows (Yes, Desktop!) ([xss](volumes/xss.md))

## Reflected XSS in PayPal button generator size parameter
- BBH-00911: How PayPal helped me to generate XSS ([xss](volumes/xss.md))

## Uppercase filter bypass via JSFuck
- BBH-00924: Bypass Uppercase filters like a PRO (XSS Advanced Methods) ([xss](volumes/xss.md))

## Clickjacking on Google CSE
- BBH-01357: I Found Clickjacking on Google CSE. Is This Important? ([csrf](volumes/csrf.md))

## CSRF bypass via cross-frame scripting chain
- BBH-01358: Csrf Bypass Using Cross Frame Scripting ([csrf](volumes/csrf.md))

## Access-token generation via object-type confusion (page_id as user id)
- BBH-01402: Generate Access Tokens for any Facebook user ([auth-session](volumes/auth-session.md))

## CORS misconfiguration leaking private posts
- BBH-01407: A Simple CORS Misconfig Leaked Private Post Of Twitter, Facebook & Instagram ([csrf](volumes/csrf.md))

## Clickjacking in Facebook mobile share dialog
- BBH-01451: How I accidentally found a clickjacking “feature” in Facebook
 ([csrf](volumes/csrf.md))

## Email verification bypass via verification link leaked in API response
- BBH-01485: How I was Able To Bypass Email Verification ([auth-session](volumes/auth-session.md))

## 2FA bypass via Facebook Business account linking
- BBH-01505: Instagram Multi-factor authentication Bypass ([auth-session](volumes/auth-session.md))

## Clickjacking via CSP bypass on Google MyAccount
- BBH-01541: Clickjacking on Google MyAccount Worth 7,500$ ([csrf](volumes/csrf.md))

## CSRF bypass by changing POST to GET
- BBH-01564: A very useful technique to bypass the CSRF protection for fun and profit. ([csrf](volumes/csrf.md))

## ATO via OAuth identity keyed on mutable username
- BBH-01575: A possibility of Account Takeover in Medium ([ato](volumes/ato.md))

## Auth bypass via hardcoded encryption key in password-reset token
- BBH-01588: Symantec Messaging Gateway authentication bypass ([auth-session](volumes/auth-session.md))

## Facebook Business takeover via unprotected admin-import endpoint
- BBH-01590: Facebook Business Takeover ([ato](volumes/ato.md))

## Firebase Dynamic Links subdomain creation auth bypass
- BBH-01623: Bypassing Firebase authorization to create custom goo.gl subdomains ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via Netlify
- BBH-01639: Subdomain Takeover worth 200$ ([recon-methodology](volumes/recon-methodology.md))

## Large-scale subdomain takeover via Shopify
- BBH-01645: How to do 55.000+ Subdomain Takeover in a Blink of an Eye ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via Azure Traffic Manager
- BBH-01701: Subdomain Takeover: Yet another Starbucks case ([recon-methodology](volumes/recon-methodology.md))

## PrestaShop session cookie crypto flaws to privilege escalation
- BBH-01746: CVE-2018-13784: PrestaShop 1.6.x Privilege Escalation ([idor-access](volumes/idor-access.md))

## ATO via password-reset link leaked in API response
- BBH-01767: Account Take over via reset password ([ato](volumes/ato.md))

## Google App Engine sandbox escape via internal RPC
- BBH-01819: $36k Google App Engine RCE ([rce](volumes/rce.md))

## IDOR via payment_id enumeration leaking other users' bookings
- BBH-01859: IDOR (at Private Bug Bounty Program) that could Leads to Personal Data Leaks ([idor-access](volumes/idor-access.md))

## API key leaked in error message leading to database disclosure
- BBH-01861: From an error message to DB disclosure ([info-disclosure](volumes/info-disclosure.md))

## Internal admin panel access via Data Saver proxy and empty credentials
- BBH-01911: Bypassing Google’s authentication to access their Internal Admin panels ([info-disclosure](volumes/info-disclosure.md))

## IDOR endpoint catalogue — posts and profile pictures
- BBH-01932: Hunting Insecure Direct Object Reference Vulnerabilities for Fun and Profit (PART-1) ([idor-access](volumes/idor-access.md))

## Internal IP disclosure via Exchange Autodiscover 401 realm
- BBH-01933: Internal IPs disclosure ([info-disclosure](volumes/info-disclosure.md))

## Unrestricted file upload to RCE via extension bypass
- BBH-01968: Unrestricted File Upload to RCE | Bug Bounty POC ([rce](volumes/rce.md))

## Command injection via shell_exec in purchase flow
- BBH-01974: Getting a RCE — CTF Way ([rce](volumes/rce.md))

## Sensitive data exposure via alternate content type (.atom)
- BBH-02010: Sensitive data exposure by requesting a resource with a different content type ([info-disclosure](volumes/info-disclosure.md))

## API privilege escalation via unscoped access token
- BBH-02093: Fabric.io API permission apocalypse – Privilege Escalations ([graphql-api](volumes/graphql-api.md))

## Admin panel access via case-sensitive path bypass
- BBH-02131: Critical information disclosure on Wappalyzer.com ([info-disclosure](volumes/info-disclosure.md))

## postMessage origin validation missing leading to token theft
- BBH-02139: Hacking Slack using postMessage and WebSocket-reconnect to steal your precious token ([graphql-api](volumes/graphql-api.md))

## CSRF in API Explorer forcing API calls
- BBH-02246: Flickr API Explorer – Force users to execute any API request. ([graphql-api](volumes/graphql-api.md))

## DEX swap ETH locking via missing input validation
- BBH-02350: [web3] Low bug in Warden Swap found by ABDul Rehman worth 1k ([web3](volumes/web3.md))

## Order book overwrite via shared mapping keys
- BBH-02351: [web3] Critical bug in Hourglass (old) found by ABDul Rehman worth Not Paid ([web3](volumes/web3.md))

## ERC777 reentrancy vault theft via router
- BBH-02353: [web3] Stealing in motion: Immunefi bounty hunting from different Angle. Those familiar with DeFi know that there… | by deliriusz.eth | May, 2023 | Medium ([web3](volumes/web3.md))

## Unprotected ownerWithdraw drains dispenser
- BBH-02356: [web3] Medium bug in Ocean found by Shanmuga Bharathi. N worth 5k ([web3](volumes/web3.md))

## Public ICO function drains token timelocks
- BBH-02357: [web3] Critical bug in Betverse found by Shanmuga Bharathi. N worth 1K ([web3](volumes/web3.md))

## Ethermint gas refund theft via missing ExtensionOptions
- BBH-02358: [web3] Cronos: Theft of Transactions Fees Bugfix Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Sep, 2022 | Medium ([web3](volumes/web3.md))

## Lending liquidation logic error drains collateral
- BBH-02359: [web3] Port Finance Logic Error Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | May, 2022 | Medium ([web3](volumes/web3.md))

## Unprotected init() lets anyone seize pool NFTs
- BBH-02360: [web3] 88mph Function Initialization Bug Fix Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Oct, 2021 | Medium ([web3](volumes/web3.md))

## Azure APIM Reader to Contributor privilege escalation
- BBH-02537: Escalating From Reader To Contributor In Azure API Management ([graphql-api](volumes/graphql-api.md))

## PyPI package revival hijack
- BBH-02551: Revival Hijack – PyPI hijack technique exploited in the wild, puts 22K packages at risk ([cloud-supply](volumes/cloud-supply.md))

## Unauthenticated API + BFLA leading to admin takeover
- BBH-02593: How 1 Exposed Honeywell API Gave us Control Over an Internal Engineering System ([graphql-api](volumes/graphql-api.md))

## AWS OIDC trust policy missing subject condition
- BBH-02600: Addressed AWS defaults risks: OIDC, Terraform and Anonymous to AdministratorAccess ([cloud-supply](volumes/cloud-supply.md))

## Azure AD PTA credential validation bypass
- BBH-02602: Double Agent: Exploiting Pass-through Authentication Credential Validation in Azure AD ([cloud-supply](volumes/cloud-supply.md))

## AWS shadow resource S3 bucket squatting
- BBH-02617: Bucket Monopoly: Breaching AWS Accounts Through Shadow Resources ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions Dependabot workflow exploitation
- BBH-02629: Github Actions Exploitation: Dependabot ([cloud-supply](volumes/cloud-supply.md))

## Unauthenticated APIs in React SPA via fake JWT
- BBH-02648: Plug Security Holes in React Apps That Can Lead to API Exploitation ([graphql-api](volumes/graphql-api.md))

## GCP privilege escalation via open Google Groups
- BBH-02651: Escalating Privileges in Google Cloud via Open Groups ([cloud-supply](volumes/cloud-supply.md))

## GraphQL broken authentication via user-controlled username
- BBH-02675: Exploiting Broken Authentication Control In GraphQL ([graphql-api](volumes/graphql-api.md))

## AWS Organization ID disclosure via VPC endpoint policy
- BBH-02680: NO_WILDCARD: How I discovered the Organization ID of any AWS Account ([cloud-supply](volumes/cloud-supply.md))

## Exposed AWS keys in web app HTTP traffic
- BBH-02685: Capturing Exposed AWS Keys During Dynamic Web Application Tests ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions self-hosted runner exploitation
- BBH-02689: GitHub Actions Exploitation: Self Hosted Runners ([cloud-supply](volumes/cloud-supply.md))

## Leaked AWS credentials in Android app API via DAST
- BBH-02748: Finding Hidden Threats: How I Found Leaked AWS Credentials in an Android App API Using DAST ([graphql-api](volumes/graphql-api.md))

## Lucene injection in Auth0 user search exposes other tenants
- BBH-03151: Apache Lucene Injection on Auth0 Integration ([nosql-injection](volumes/nosql-injection.md))

## Argument injection to unauthenticated root (CVE-2023-6269)
- BBH-03187: Argument injection vulnerability in multiple Atos Unify OpenScape products ([nosql-injection](volumes/nosql-injection.md))

## Indirect prompt injection exfiltrating Bard chat history
- BBH-03223: Hacking Google Bard - From Prompt Injection to Data Exfiltration ([nosql-injection](volumes/nosql-injection.md))

## XWiki Invitation app code injection (CVE-2023-35150)
- BBH-03375: CVE-2023-35150: Arbitrary Code Injection In XWiki.Org XWiki ([nosql-injection](volumes/nosql-injection.md))

## GitHub Actions environment injection via workflow_run artifact
- BBH-03513: How We Found Another GitHub Action Environment Injection Vulnerability in a Google Project ([nosql-injection](volumes/nosql-injection.md))

## CRLF header injection in PHP libcurl
- BBH-03533: Libcurl CRLF ([nosql-injection](volumes/nosql-injection.md))

## Jasper Reports template expression code injection
- BBH-03595: Jasper Reports Library Code Injection ([nosql-injection](volumes/nosql-injection.md))

## TOCTOU arbitrary file delete in Avast quarantine to SYSTEM
- BBH-03758: Avast Anti-Virus privileged arbitrary file create on virus quarantine (CVE-2023-1585 and CVE-2023-1587) ([upload-traversal](volumes/upload-traversal.md))

## Business logic bypass via payment callback manipulation
- BBH-03764: Methodological approach to find business logic bugs ([race-logic](volumes/race-logic.md))

## Adobe sandbox escape via Windows Crypto Provider integer overflow
- BBH-03834: Escaping Adobe Sandbox: Exploiting an Integer Overflow in Microsoft Windows Crypto Provider ([race-logic](volumes/race-logic.md))

## Unrestricted file upload via double extension and Content-Type
- BBH-03854: Bug Bounty: como encontrei o bug Unrestricted File Upload ([upload-traversal](volumes/upload-traversal.md))

## LFI via filename parameter to read WEB-INF/web.xml
- BBH-03915: LFI - An Interesting Tweak ([upload-traversal](volumes/upload-traversal.md))

## Android app exfiltrating clipboard contents
- BBH-03968: Protecting Android clipboard content from unintended exposure ([mobile](volumes/mobile.md))

## Account takeover via OAuth contact invite link
- BBH-03995: How I Earned $1800 for finding a (Business Logic) Account Takeover Vulnerability? ([race-logic](volumes/race-logic.md))

## In-flight WiFi bypass via MAC spoofing and unverified phone number
- BBH-04031: Exploit Airlines that use T-Mobile for Free WiFi ([mobile](volumes/mobile.md))

## GPU cache-coherency information leak (CVE-2022-25664)
- BBH-04032: The code that wasn’t there: Reading memory on an Android device by accident ([mobile](volumes/mobile.md))

## Unprotected deeplink unlocks paid subscription features
- BBH-04040: Access Twitter blue features using deeplink without a subscription. ([mobile](volumes/mobile.md))

## SUID readline INPUTRC file disclosure
- BBH-04060: Readline crime: exploiting a SUID logic bug ([race-logic](volumes/race-logic.md))

## Arbitrary file write via Group Policy File Preference symlink
- BBH-04064: EoP via Arbitrary File Write/Overwite in Group Policy Client “gpsvc” – CVE-2022-37955 ([upload-traversal](volumes/upload-traversal.md))

## Reversing UK rail mobile tickets and unauthenticated ticket-tracking API
- BBH-04145: Reversing UK mobile rail tickets ([mobile](volumes/mobile.md))

## Race condition voucher limit overrun
- BBH-04173: Easy 2000$ Race Condition ([race-logic](volumes/race-logic.md))

## Headless deeplink disables Instagram message requests
- BBH-04252: Instagram vulnerability : Turn off all type of message requests using deeplink (Android) ([mobile](volumes/mobile.md))

## Directory traversal in Huawei HG255s router
- BBH-04307: Directory Traversal Vulnerability in Huawei HG255s Products ([upload-traversal](volumes/upload-traversal.md))

## Directory traversal via XAR symlink extraction
- BBH-04326: CVE-2019–6238: Apple XAR directory traversal vulnerability ([upload-traversal](volumes/upload-traversal.md))

## Race condition trial limit bypass in Azure Video Indexer
- BBH-04347: Race Condition vulnerability in Azure Video Indexer allowed trial account users use Advance / Premium feature ([race-logic](volumes/race-logic.md))

## Zip Slip in Drupal H5P module on Windows
- BBH-04361: Drupal H5P Module <= 2.0.0 (isValidPackage) Zip Slip Vulnerability ([upload-traversal](volumes/upload-traversal.md))

## VLC VNC integer overflow
- BBH-04379: VLC : Integer overflow in vnc module <= 3.0.18 CVE-2022-41325 ([race-logic](volumes/race-logic.md))

## Multiple Android app flaws in Airtel Thanks (Play Core RCE, WebView host validation, DB theft)
- BBH-04391: Multiple Vulnerabilities found in Airtel Android Application ([mobile](volumes/mobile.md))

## SQL injection in ManageEngine resource type handling
- BBH-04413: CVE-2022-40300: SQL Injection In Manageengine Privileged Access Management ([sqli](volumes/sqli.md))

## SQL injection to RCE in Cisco Secure Manager Appliance
- BBH-04462: SSD Advisory – Cisco Secure Manager Appliance remediation_request_utils SQL Injection Remote Code Execution ([sqli](volumes/sqli.md))

## SSRF to AWS metadata and SSM RCE
- BBH-04524: AWS SSRF to Root on production instance — A bug worth 1.75Lacs ([ssrf](volumes/ssrf.md))

## SSRF via screenshot feature to AWS metadata
- BBH-04535: SSRF Bug Leads To AWS Metadata Exposure ([ssrf](volumes/ssrf.md))

## Post-auth SSRF in SharePoint ExecuteRemoteLOB
- BBH-04538: Microsoft SharePoint Server Post-Authentication Server-Side Request Forgery vulnerability ([ssrf](volumes/ssrf.md))

## SQL injection in GraphQL sort parameter
- BBH-04598: SQL Injection in GraphQL ([sqli](volumes/sqli.md))

## SQL injection to RCE in ZKSecurityBio
- BBH-04623: CVE-2022–36635 — A SQL Injection in ZKSecurityBio to RCE ([sqli](volumes/sqli.md))

## Full-read SSRF in Appsmith REST and Elasticsearch
- BBH-04633: Appsmith Patches Full-Read SSRF Vulnerabilities Reported by CloudSEK ([ssrf](volumes/ssrf.md))

## SSRF via Apache mod_proxy CVE-2021-40438 to AWS metadata
- BBH-04708: SSRF Attack Leading To AWS Metadata ([ssrf](volumes/ssrf.md))

## Web cache vulnerability testing methodology (Akamai/Cloudflare)
- BBH-04980: How I Test For Web Cache Vulnerabilities + Tips And Tricks ([cache-smuggling](volumes/cache-smuggling.md))

## ATO via Host header injection in password-reset link
- BBH-05611: Host Header Injection Lead To Account Takeovers ([cache-smuggling](volumes/cache-smuggling.md))

## Cache poisoning at scale via unkeyed headers and parser differentials
- BBH-05656: Cache Poisoning at Scale ([cache-smuggling](volumes/cache-smuggling.md))

## Open redirect via unrestricted QR code scanner
- BBH-05685: Open Redirection - QR Code Magic ([open-redirect](volumes/open-redirect.md))

## Open redirect via URL-encoded next parameter (Zapier)
- BBH-05748: Open Redirect Vulnerability On Zapier: An Accidental Find ([open-redirect](volumes/open-redirect.md))

## HTTP request smuggling detection via differential fuzzing (T-Reqs)
- BBH-05764: T-Reqs: HTTP Request Smuggling with Differential Fuzzing ([cache-smuggling](volumes/cache-smuggling.md))

## Request smuggling (CL.TE) chained with open redirect to full ATO
- BBH-05968: I owe your Request | HTTP Request Smuggling leads to Full Accounts takeover ([cache-smuggling](volumes/cache-smuggling.md))

## Blind XXE to internal port scanning via SSRF
- BBH-06054: Blind XXE Leads to Internal Port Scanning Through SSRF ([xxe](volumes/xxe.md))

## XXE case studies across file formats
- BBH-06077: XXE Case Studies ([xxe](volumes/xxe.md))

## Blind OOB XXE data exfiltration
- BBH-06291: My first OOB XXE exploitation ([xxe](volumes/xxe.md))

## WordPress XXE via WAV iXML metadata
- BBH-06301: WordPress 5.7 XXE Vulnerability ([xxe](volumes/xxe.md))

## Open redirect in Instagram professional-account conversion
- BBH-06498: Open redirect in Instagram.com ([open-redirect](volumes/open-redirect.md))

## Open redirect in password reset leaks token to account takeover
- BBH-06553: How I chained P4 To P2 [Open Redirection To Full Account Takeover] ([open-redirect](volumes/open-redirect.md))

## Open redirect on YouTube to phishing
- BBH-06887: Youtube - Open redirection ([open-redirect](volumes/open-redirect.md))

## Facebook open redirect bypass via fb.me short links
- BBH-07076: How I discovered a 1000$ open redirect in Facebook ([open-redirect](volumes/open-redirect.md))

## GraphQL error messages leaking Facebook object types
- BBH-00575: Exposure of Facebook object type by knowing the object ID ([misc](volumes/misc.md))

## IDOR in video captions plus path disclosure
- BBH-00576: Add draft subtitles to any Facebook video and Full Path Disclosure ([misc](volumes/misc.md))

## IDOR in mobile wallet API behind request signatures
- BBH-00579: Hacking Razer Pay Ewallet App ([misc](volumes/misc.md))

## SSRF case studies and testing methodology
- BBH-00587: Piercing the Veal: Short Stories to Read with Friends ([misc](volumes/misc.md))

## WAF bypass via null byte in reflected XSS
- BBH-00589: Bitrix WAF bypass ([misc](volumes/misc.md))

## Over-privileged guest user in Messenger Rooms
- BBH-00595: Messenger Rooms Bug Bounty Write-up ([misc](volumes/misc.md))

## Clickjacking Google Docs voice typing
- BBH-01598: Clickjacking in Google Docs and Voice typing feature. ([csrf](volumes/csrf.md))

## Current-password check bypass via credential pair
- BBH-01659: Simple Login Brute Force / Current Password Requirement Bypass ([auth-session](volumes/auth-session.md))

## Clickjacking frame-busting bypass via sandboxed iframe
- BBH-01728: Binary.com ClickJacking Vulnerability — Exploiting HTML5 Security Features ([csrf](volumes/csrf.md))

## reCAPTCHA bypass via unchecked response parameter
- BBH-01761: Bug Bounty: Tumblr reCAPTCHA vulnerability write up ([auth-session](volumes/auth-session.md))

## Subdomain takeover via dangling Azure resource
- BBH-01766: Subdomain Takeover: Starbucks points to Azure ([recon-methodology](volumes/recon-methodology.md))

## reCAPTCHA bypass via HTTP parameter pollution
- BBH-01810: reCAPTCHA bypass via HTTP Parameter Pollution ([auth-session](volumes/auth-session.md))

## Password reset with static shared hash
- BBH-01822: How i HACKED admin account via password reset IDOR function of one private currency exchanger site ([auth-session](volumes/auth-session.md))

## IDOR with CSRF token bypass on profile photo
- BBH-01857: Ribose — IDOR with Simple CSRF Bypass — Unrestricted Changes and Deletion to other Photo Profile ([csrf](volumes/csrf.md))

## Clickjacking across Google services
- BBH-01902: Clickjackings in Google worth 12644.7$ ([csrf](volumes/csrf.md))

## Clickjacking to leak Instagram app tokens
- BBH-01907: Re-dressing Instagram – Leaking Application Tokens via Instagram ClickJacking Vulnerability! ([csrf](volumes/csrf.md))

## IDOR in report viewing via response interception
- BBH-01928: How I found IDOR on Twitter’s Acquisition – Mopub.com ([idor-access](volumes/idor-access.md))

## Debug interface exposed via staging subdomain
- BBH-01935: Getting access to prompt debug dialog and serialized tool on main website facebook.com ([recon-methodology](volumes/recon-methodology.md))

## JSON CSRF via text/plain form encoding
- BBH-01938: JSON CSRF attack on a Social Networking Site[Hackerone Platform] ([csrf](volumes/csrf.md))

## CORS takeover via single-use SockJS sockets
- BBH-01940: Full Account Takeover through CORS with connection Sockets ([csrf](volumes/csrf.md))

## CSRF in Oculus-Facebook account linking
- BBH-01953: Hacking Facebook accounts using CSRF in Oculus-Facebook integration ([csrf](volumes/csrf.md))

## IDOR via postid and userid parameter tampering
- BBH-01958: Hunting Insecure Direct Object Reference Vulnerabilities for Fun and Profit (PART-1) ([idor-access](volumes/idor-access.md))

## OAuth token validation misconfiguration
- BBH-01966: Account Takeover Due to Misconfigured Login with Facebook/Google ([ato](volumes/ato.md))

## Facebook QR login CSRF
- BBH-01970: How I was able to takeover Facebook account ([ato](volumes/ato.md))

## Wildcard subdomain takeover via Heroku
- BBH-01982: UBER Wildcard Subdomain Takeover | BugBounty POC ([recon-methodology](volumes/recon-methodology.md))

## IDOR in ad takeover via mobile API
- BBH-02009: Taking over every Ad on OLX (automated), an IDOR story ([idor-access](volumes/idor-access.md))

## Privilege escalation via role and owner ID tampering
- BBH-02030: Luminate Internal Privilege Escalation — Admin to Owner ([idor-access](volumes/idor-access.md))

## IDOR in hacker review posting
- BBH-02045: IDOR on HackerOne Hacker Review “What Program Say” ([idor-access](volumes/idor-access.md))

## IDOR in app install statistics via app token
- BBH-02052: Developer Luminate IDOR ([idor-access](volumes/idor-access.md))
- BBH-02053: Developer Luminate IDOR ([idor-access](volumes/idor-access.md))

## RCE via unauthenticated HTTP PUT file upload
- BBH-02078: May the Shells be with You - A Star Wars RCE Adventure! ([rce](volumes/rce.md))

## RCE via Rails string interpolation in API
- BBH-02134: Airbnb – Ruby on Rails String Interpolation led to Remote Code Execution ([rce](volumes/rce.md))

## SSRF via DNS lookup tool exposing internal DNS
- BBH-02138: Ok Google, Give Me All Your Internal DNS Information! ([info-disclosure](volumes/info-disclosure.md))

## Command injection without spaces via shell variable
- BBH-02166: Command Injection Without Spaces ([rce](volumes/rce.md))

## OAuth missing state parameter account takeover
- BBH-02171:  Bug Bounty : Account Takeover Vulnerability POC ([ato](volumes/ato.md))

## Email interception via SendGrid domain claim without verification
- BBH-02175: Reading Uber’s Internal Emails [Uber Bug Bounty report worth $10,000] ([info-disclosure](volumes/info-disclosure.md))

## Node.js code injection via Dust.js eval and array parameter
- BBH-02179: [demo.paypal.com] Node.js code injection (RCE) ([rce](volumes/rce.md))

## RCE via AEM Dispatch filter bypass and default credentials
- BBH-02186: Remote Code Execution (RCE) on Microsoft’s ‘signout.live.com’ ([rce](volumes/rce.md))

## CSRF email change to account takeover
- BBH-02205: Fiverr.com Full Accounts Takeover – A Vulnerability Puts $50 Million Company At Risk ([ato](volumes/ato.md))






































- BBH-01637: How I hijacked your account when you opened my cat picture ([misc](volumes/misc.md))

## Uninitialized proxy implementation selfdestruct
- BBH-02361: [web3] High Risk Vulnerability Disclosed to Ondo Finance ([web3](volumes/web3.md))

## Missing access control on whitelist function
- BBH-02362: [web3] Alchemix Access Control Bug Fix Debrief. This is a postmortem of a vulnerability… | by Immunefi | Sep, 2021 | Medium ([web3](volumes/web3.md))

## Unprotected mint-state function bricks minting
- BBH-02363: [web3] Critical bug in pxMythics found by Ashiq Amien ([web3](volumes/web3.md))

## Broken transferFrom allows token theft
- BBH-02364: [web3] Critical bug in abwagmi found by Ashiq Amien ([web3](volumes/web3.md))

## Denial of service in Polygon StakeManagerProxy
- BBH-02365: [web3] Critical bug in Polygon found by Ashiq Amien ([web3](volumes/web3.md))

## Uninitialized UUPS logic contract selfdestruct
- BBH-02366: [web3] Critical bug in OpenZeppelin found by Ashiq Amien ([web3](volumes/web3.md))

## Griefing via royalties receiver ransom contract
- BBH-02367: [web3] Charged Particles Griefing Bug Fix Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Nov, 2021 | Medium ([web3](volumes/web3.md))

## Double spend via repeated cancel of on-hold transfers
- BBH-02368: [web3] Mt Pelerin Double Transaction Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | May, 2022 | Medium ([web3](volumes/web3.md))

## Logic error inflates exchange amount via wrong variable
- BBH-02369: [web3] Synthetix Logic Error Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Jun, 2022 | Medium ([web3](volumes/web3.md))

## OTP rate-limit bypass via spoofed IP header
- BBH-02453: How I can Account Take Over Any Account! | by omarzu ([ato](volumes/ato.md))

## Stored XSS in support chatbot leading to agent account takeover
- BBH-02526: Story of a Information Disclosure and an Account Takeover | by Karthi ([info-disclosure](volumes/info-disclosure.md))

## Exposed backup archive with source code and credentials
- BBH-02683: Information Disclosure that made me $2000 in under 5 minutes ([info-disclosure](volumes/info-disclosure.md))

## Spring Boot Actuator exposure and 401 bypass
- BBH-02684: How I Found and Bypassed a Spring Boot Actuator Information Disclosure Bug ([info-disclosure](volumes/info-disclosure.md))

## AI platform tenant isolation escape
- BBH-02692: SAPwned: SAP AI vulnerabilities expose customers’ cloud environments and private AI artifacts ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions repo jacking and env manipulation
- BBH-02707: GitHub Actions Exploitation: Repo Jacking And Environment Manipulation ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions Pwn Request supply chain attack
- BBH-02733: RoguePuppet – A Critical Puppet Forge Supply Chain Vulnerability ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions untrusted input injection
- BBH-02736: Github Actions Exploitation: Untrusted Input ([cloud-supply](volumes/cloud-supply.md))

## CocoaPods supply chain takeover
- BBH-02740: Vulnerabilities In CocoaPods Open The Door To Supply Chain Attacks Against Thousands Of iOS And MacOS Applications ([cloud-supply](volumes/cloud-supply.md))

## iCloud web access restriction bypass via response manipulation
- BBH-02767: Bypassing iCloud Web Access Restriction ([cloud-supply](volumes/cloud-supply.md))

## DNS exfiltration from restricted AWS Lambda
- BBH-02785: What’s in a Name? Writing custom DNS tunnelling protocol, exploiting unexpected AWS Lambda misconfiguration – in a web app Pen test (Part 1) ([cloud-supply](volumes/cloud-supply.md))

## JavaScript supply chain sandbox bypass
- BBH-02789: Supply Chain Attacks: A New Era ([cloud-supply](volumes/cloud-supply.md))

## Azure Service Tag firewall bypass
- BBH-02796: These Services Shall Not Pass: Abusing Service Tags to Bypass Azure Firewall Rules (Customer Action Required) ([cloud-supply](volumes/cloud-supply.md))

## Cross-site WebSocket hijacking
- BBH-02937: MeshCentral Cross-Site Websocket Hijacking Vulnerability (CVE-2024-26135) ([graphql-api](volumes/graphql-api.md))

## CSS injection to SSRF and local file read via PDF generator
- BBH-03035: Unleashing the power of CSS injection: The access key to an internal API ([graphql-api](volumes/graphql-api.md))

## Windows privilege escalation via XAML diagnostics API
- BBH-03096: Privilege escalation using the XAML diagnostics API (CVE-2023-36003) ([graphql-api](volumes/graphql-api.md))

## Leaked API key abuse
- BBH-03122: From Disclosure to High Severity: Leveraging Dyte API Key for Maximum Impact ([graphql-api](volumes/graphql-api.md))

## API XXE to exfiltrate artifacts and abuse banking API
- BBH-03143: That time I broke into an API and became a billionaire ([graphql-api](volumes/graphql-api.md))

## Missing API authentication login bypass
- BBH-03147: CVE-2023-6483: Improper/missing API authentication in ADiTaaS v5.1 ([graphql-api](volumes/graphql-api.md))

## SOP bypass via Navigation API history leak
- BBH-03260: CVE-2022-4908: SOP bypass in Chrome using Navigation API ([graphql-api](volumes/graphql-api.md))

## gRPC-Web payload manipulation and hidden SQLi
- BBH-03301: Hacking into gRPC-Web ([graphql-api](volumes/graphql-api.md))

## Parallels guest-to-host escape via plist injection and TOCTOU
- BBH-03717: Escaping Parallels Desktop with Plist Injection ([nosql-injection](volumes/nosql-injection.md))

## Git config injection via long submodule URL
- BBH-03760: Git Arbitrary Configuration Injection (CVE-2023-29007) ([nosql-injection](volumes/nosql-injection.md))

## CRLF injection in Location header for cookie injection
- BBH-03805: From payload to 300$ bounty: A story of CRLF injection and responsible disclosure on HackerOne ([nosql-injection](volumes/nosql-injection.md))

## HQL injection in ORDER BY via error-based inline queries
- BBH-03861: Exploiting Hibernate Injection in "Order by" Clause (Oracle database) ([nosql-injection](volumes/nosql-injection.md))

## Remote code execution via dynamic-linking injection and LOLBAS
- BBH-03877: Dynamic Linking Injection and LOLBAS Fun ([nosql-injection](volumes/nosql-injection.md))

## CRLF to XSS via hop-by-hop header stripping
- BBH-03993: Abusing Hop-by-Hop Header to Chain A CRLF Injection Vulnerability ([nosql-injection](volumes/nosql-injection.md))

## CSV formula injection exfiltrating local machine info
- BBH-04001: [Tips & Tricks] Exfiltrating User's Data Through CSV Injection ([nosql-injection](volumes/nosql-injection.md))

## Magic-link token theft via dangling markup HTML injection
- BBH-04043: Exploiting an HTML injection with dangling markup ([nosql-injection](volumes/nosql-injection.md))

## Unauthenticated arbitrary file write via filename traversal
- BBH-04382: Unrestricted file upload in Rocket TRUfusion Enterprise <= 7.9.6.0 ([upload-traversal](volumes/upload-traversal.md))

## iOS backup TCC bypass via custom backup location
- BBH-04463: CVE-2022-32929 - Bypass iOS backup's TCC protection ([mobile](volumes/mobile.md))

## Path traversal to WEB-INF via leading ../
- BBH-04464: Path Traversal Vulnerability in Payara Platform ([upload-traversal](volumes/upload-traversal.md))

## Quiz score manipulation via answer reveal and cache replay
- BBH-04487: How we ‘hacked’ Telenet’s cybersecurity quiz ([race-logic](volumes/race-logic.md))

## Client-side path traversal to CSS injection
- BBH-04494: Practical Client Side Path Traversal Attacks ([upload-traversal](volumes/upload-traversal.md))

## Siri audio eavesdropping via AirPods DoAP BLE service
- BBH-04532: SiriSpy - iOS bug allowed apps to eavesdrop on your conversations with Siri ([mobile](volumes/mobile.md))

## Error-based SQL injection with WAF bypass via string concatenation
- BBH-04630: Error based SQL Injection with WAF bypass manual Exploit 100% ([sqli](volumes/sqli.md))

## Boolean-based blind SQL injection via hidden parameters
- BBH-04687: How I Found Multiple SQL Injections in 5 Minutes in Bug Bounty ([sqli](volumes/sqli.md))

## SQL injection via prototype pollution in ORM
- BBH-04692: TypeORM Prototype Pollution Leading To SQL Injection (CVE-2022-36531) ([sqli](volumes/sqli.md))

## File upload bypass chain to EXIF data disclosure
- BBH-04719: How I abused the file upload function to get a high severity vulnerability in Bug Bounty ([upload-traversal](volumes/upload-traversal.md))

## Android kernel compromise via QSEE TrustZone whitelist corruption
- BBH-04721: Attacking the Android kernel using the Qualcomm TrustZone ([mobile](volumes/mobile.md))

## SSRF via API gateway proxy to cloud storage
- BBH-04733: SSRF(g/vrp) for 5000$ ([ssrf](volumes/ssrf.md))

## Blind SSRF via pingback TOCTOU DNS rebinding
- BBH-04761: WordPress Core - Unauthenticated Blind SSRF ([ssrf](volumes/ssrf.md))

## SSRF to AWS metadata via redirect to RCE
- BBH-04773: How I found my first SSRF to RCE! ([ssrf](volumes/ssrf.md))

## SQL injection in internal employee login
- BBH-04779: How can i get SQL Injection ([sqli](volumes/sqli.md))

## TikTok account takeover via deeplink-to-WebView JS bridge
- BBH-04788: Vulnerability in TikTok Android app could lead to one-click account hijacking ([mobile](volumes/mobile.md))

## Arbitrary file write as SYSTEM via VPN client backup
- BBH-04791: CVE-2022-26113: FortiClient Arbitrary File Write As SYSTEM ([upload-traversal](volumes/upload-traversal.md))

## SQL injection found via Google dork and sqlmap
- BBH-04795: Found SQL Injection Vulnerability on Government Organization Website! ([sqli](volumes/sqli.md))

## Authenticated path traversal in Zyxel admin CGIs
- BBH-04831: Useless path traversals in Zyxel admin interface (CVE-2022-2030) ([upload-traversal](volumes/upload-traversal.md))

## SSRF via open-source code to deployed endpoint
- BBH-04832: SSRF & Google HOF(Hall of Fame) ([ssrf](volumes/ssrf.md))

## iOS VPN traffic leak outside tunnel
- BBH-04837: VPNs on iOS are a scam ([mobile](volumes/mobile.md))

## Ring account takeover via exported deeplink activity and JS bridge
- BBH-04841: Amazon Quickly Fixed A Vulnerability In Ring Android App That Could Expose Users’ Camera Recordings ([mobile](volumes/mobile.md))

## Super-app identity confusion in WebView app-in-app ecosystems
- BBH-04895: Identity Confusion in WebView-based Mobile App-in-app Ecosystems ([mobile](volumes/mobile.md))

## SQL injection to arbitrary file write and RCE via Postgres large objects
- BBH-04929: (ZOHO) Manage Engine Desktop Central – SQL Injection / Arbitrary File Write ([sqli](volumes/sqli.md))

## Path traversal arbitrary file write via application name
- BBH-04930: Path Traversal / Arbitrary File Write ([upload-traversal](volumes/upload-traversal.md))

## Discount coupon retained after cart value drops below threshold
- BBH-04943: Business logic vulnerabilities ([race-logic](volumes/race-logic.md))

## Blind SQL injection exploited via stored XSS
- BBH-04975: WordPress Transposh: Exploiting a Blind SQL Injection via XSS - RCE Security ([sqli](volumes/sqli.md))

## Email address denial of service via unverified signup and account deletion
- BBH-05005: Business logic error ([race-logic](volumes/race-logic.md))

## Full-read SSRF via document-signing integration
- BBH-05027: Write Up 1: Hellosign Integration [Full Read SSRF] ([ssrf](volumes/ssrf.md))

## SSRF via Jira Mobile Plugin batch API
- BBH-05079: Abusing functionality to exploit a super SSRF in Jira Server (CVE-2022-26135) ([ssrf](volumes/ssrf.md))

## Blocked device bypass on Android app
- BBH-05189: A business Logic issue worth $1500 ([race-logic](volumes/race-logic.md))

## Premium purchase with Stripe test cards in test-mode gateway
- BBH-05240: Business Logic Errors - Art of Testing Cards ([race-logic](volumes/race-logic.md))

## Internal instance admin via sponsor email validation bypass and role tampering
- BBH-05618: Accessing GoDaddy internal instance through an email logic bug. ([race-logic](volumes/race-logic.md))

## HTTP request smuggling to harvest ActiveSync credentials
- BBH-06326: Harvesting Active Directory credentials via HTTP Request Smuggling ([cache-smuggling](volumes/cache-smuggling.md))

## H2C smuggling bypass of reverse proxy controls
- BBH-06405: H2C Smuggling in the Wild ([cache-smuggling](volumes/cache-smuggling.md))

## Host header poisoning of password reset links
- BBH-06474: Hijacking Reset Password Link in https://www.niteflirt.com/ via Host Header Poising (Write Up) ([cache-smuggling](volumes/cache-smuggling.md))
- BBH-06736: How I earned $800 for Host Header Injection Vulnerability ([cache-smuggling](volumes/cache-smuggling.md))

## Cache poisoning XSS chained to OAuth account takeover
- BBH-06480: Web Cache Poisoning to Account Takeover ([cache-smuggling](volumes/cache-smuggling.md))

## OOB XXE via internal network and php:// wrappers
- BBH-06829: Exploiting Out Of Band XXE using internal network and php wrappers ([xxe](volumes/xxe.md))

## XSS to XXE in PDF converter (Prince)
- BBH-06882: XSS to XXE in Prince v10 and below (CVE-2018-19858) ([xxe](volumes/xxe.md))

## Email verification race condition chained to blind XSS
- BBH-00597: From P5 to P2, from nothing to 1000+$ ([misc](volumes/misc.md))

## OTP brute force via missing rate limiting
- BBH-00614: Hacking a Telecommunication company(MTN) ([misc](volumes/misc.md))

## Clickjacking-chained stored XSS
- BBH-01019: Clickjacking DOM XSS on Google.org ([xss](volumes/xss.md))

## Cache poisoning to stored XSS via unkeyed header
- BBH-01049: Chaining Cache Poisoning To Stored XSS ([xss](volumes/xss.md))

## Cookie theft via CRLF injection and permissive CORS
- BBH-01962: Stealing $10,000 Yahoo Cookies! ([auth-session](volumes/auth-session.md))

## SAML authentication bypass via missing audience validation
- BBH-02007: Slack SAML authentication bypass ([auth-session](volumes/auth-session.md))

## Subdomain takeover via unclaimed Fastly service
- BBH-02016: Bugcrowd’s Domain & Subdomain Takeover vulnerability! ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via expired CloudFront distribution
- BBH-02019: Subdomain Takeover Through Expired Cloudfront Distribution ([recon-methodology](volumes/recon-methodology.md))















- BBH-06999: Subdomain Takeover Through Expired Cloudfront Distribution | live.lamborghini.co ([recon-methodology](volumes/recon-methodology.md))

## Chained CSRF via HTML injection and open redirect
- BBH-02063: Chain the vulnerabilities and take your report impact on the moon (CSRF to HTML INJECTION which results OPEN REDIRECT and could steal USER CREDENTIALS) ([csrf](volumes/csrf.md))

## Internal console exposure via subdomain enumeration (Yahoo YQL)
- BBH-02091: How to find internal subdomains? YQL, Yahoo! and bug bounty. ([recon-methodology](volumes/recon-methodology.md))

## IDOR in support request via user id parameter
- BBH-02096: How a simple IDOR become a $4K User Impersonation vulnerability ([idor-access](volumes/idor-access.md))

## SSO authentication bypass via subdomain takeover and shared-cookie theft
- BBH-02106: Authentication bypass on Uber’s Single Sign-On via subdomain takeover ([auth-session](volumes/auth-session.md))

## OAuth token theft via login CSRF and Referer-based open redirect
- BBH-02110: Authentication bypass on Airbnb via OAuth tokens theft ([auth-session](volumes/auth-session.md))

## Admin authentication bypass via login-substring path check
- BBH-02117: From JS to another JS files lead to authentication bypass ([auth-session](volumes/auth-session.md))

## IDOR in notification API via object_id enumeration
- BBH-02129: Airbnb – Web to App Phone Notification IDOR to view Everyone’s Airbnb Messages ([idor-access](volumes/idor-access.md))

## CSRF in password reset confirmation link
- BBH-02152: Cross Site Request Forgery in Facebook ([csrf](volumes/csrf.md))

## RCE via exposed Werkzeug debugger
- BBH-02176: RCE In AddThis ([rce](volumes/rce.md))

## Site-wide CSRF (missing token check)
- BBH-02184: Messenger.com Site-Wide CSRF ([csrf](volumes/csrf.md))

## CSRF in OAuth device login flow
- BBH-02189: Stealing Facebook access_tokens using CSRF in device login flow ([csrf](volumes/csrf.md))

## Clickjacking via sandboxed iframe frame-busting bypass
- BBH-02200: Microsoft Yammer Clickjacking – Exploiting HTML5 Security Features ([csrf](volumes/csrf.md))

## CSRF bypass via Lead Ads Continued Flow
- BBH-02203: How I bypassed Facebook CSRF once again! ([csrf](volumes/csrf.md))

## Clickjacking on Find My Device service
- BBH-02206: FirefoxOS Find My Device Service Clickjacking Bug results in Changing PINs, Wiping and Locking Phones! ([csrf](volumes/csrf.md))

## RCE via Java deserialization (ysoserial)
- BBH-02226: [manager.paypal.com] Remote Code Execution Vulnerability ([rce](volumes/rce.md))

## ERC-20 allowance confusion in custom transferFrom
- BBH-02370: [web3] Redacted Cartel Custom Approval Logic Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Jun, 2022 | Medium ([web3](volumes/web3.md))

## Delegation check bypassed on token burn
- BBH-02371: [web3] APWine Incorrect Check of Delegations Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Jul, 2022 | Medium ([web3](volumes/web3.md))

## Flashloan price-oracle manipulation via token balance
- BBH-02372: [web3] Enzyme Finance Price Oracle Manipulation Bug Fix Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Nov, 2021 | Medium ([web3](volumes/web3.md))

## Double-counted free collateral via bitmap currency change
- BBH-02373: [web3] Notional: Double Counting Free Collateral Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Apr, 2022 | Medium ([web3](volumes/web3.md))

## Unlimited token mint via missing admin check on credit endpoint
- BBH-02374: [web3] Bitswift Unlimited Mint Bugfix Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Dec, 2021 | Medium ([web3](volumes/web3.md))

## Consensus bypass via double-subtracted delegated stake
- BBH-02375: [web3] Polygon Consensus Bypass Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Jul, 2022 | Medium ([web3](volumes/web3.md))

## Manager fund theft via unchecked intermediate swap tokens
- BBH-02376: [web3] Critical bug in dHEDGE found by Quantish worth 500 ([web3](volumes/web3.md))

## Flashloan logic error via vault-only callback callable by anyone
- BBH-02378: [web3] Mushrooms Finance Logic Error Bug Fix Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Sep, 2021 | Medium ([web3](volumes/web3.md))

## IDOR via secondary identifier in add-user flow
- BBH-02463: IDOR Vulnerability: A Journey to Full Account Takeover ([idor-access](volumes/idor-access.md))

## Authenticated RCE via TALES expression sandbox escape (Plone)
- BBH-02468: Plone Authenticated RCE (CVE-2021-32633) - A Bug Bounter's Journey ([rce](volumes/rce.md))

## Team role escalation via role-id tampering and self-approval
- BBH-02486: Full Team Takeover | by Hacking articles ([ato](volumes/ato.md))

## Pre-auth RCE via .NET deserialization (Sitecore)
- BBH-02494: How I get Pre-Auth Remote Code Execution (CVE-2021–42237) on one of the Vendors ([rce](volumes/rce.md))

## Password reset poisoning via Host header colon trick
- BBH-02539: Interesting Story of an Account Takeover Vulnerability ([ato](volumes/ato.md))

## TLS CA subversion via expired TLD WHOIS domain
- BBH-02541: We Spent $20 To Achieve RCE And Accidentally Became The Admins Of .MOBI ([rce](volumes/rce.md))

## Unauthenticated RCE via .NET deserialization gadget (Veeam)
- BBH-02543: Getting code execution on Veeam through CVE-2023-27532 ([rce](volumes/rce.md))

## Pre-auth RCE via eval on upload field names (SPIP BigUp)
- BBH-02550: Spip Preauth RCE 2024: Part 2, A Big Upload ([rce](volumes/rce.md))

## Account takeover via email verification race condition and email normalisation mismatch
- BBH-02605: Account takeover on 8 years old public program ([ato](volumes/ato.md))

## Admin takeover via leaked password-reset token
- BBH-02609: Breaking the Barrier: Admin Panel Takeover Worth $3500 ([ato](volumes/ato.md))

## Zero-click account takeover via GraphQL SSO-flag auth bypass chained with IDOR
- BBH-02623: The Butterfly Effect: Turning Overlooked - Misconfigurations into Zero Click Account Takeover ([ato](volumes/ato.md))

## Account takeover via invitation acceptance bypass
- BBH-02632: $500 for Cracking Invitation Code For Unauthorized Access & Account Takeover ([ato](volumes/ato.md))
- BBH-02720: $500 for Cracking Invitation Code For Unauthorized Access & Account Takeover ([ato](volumes/ato.md))

## Account takeover via unbound client-generated login challenge
- BBH-02646: Account Takeover via Broken Authentication Workflow: Free Lifetime Streaming! ([ato](volumes/ato.md))

## Email verification bypass via autoresponder reply-to chain
- BBH-02791: Abusing auto mail responders to access internal workplaces ([info-disclosure](volumes/info-disclosure.md))

## Pwn Request in GitHub Actions
- BBH-02802: Compromising ByteDance’s Rspack using GitHub Actions Vulnerabilities ([cloud-supply](volumes/cloud-supply.md))

## Memory corruption in logging endpoint (Fluent Bit CVE-2024-4323)
- BBH-02820: Linguistic Lumberjack: Attacking Cloud Services via Logging Endpoints (Fluent Bit - CVE-2024-4323) ([cloud-supply](volumes/cloud-supply.md))

## Secrets in public AMIs
- BBH-02834: AWS CloudQuarry: Digging For Secrets In Public AMIs ([cloud-supply](volumes/cloud-supply.md))

## OAuth reply-URL takeover (Azure tenant takeover)
- BBH-02854: Arbitrary 1-click Azure tenant takeover via MS application ([cloud-supply](volumes/cloud-supply.md))

## Kubernetes bootstrap token abuse in AKS
- BBH-02858: So I Became A Node: Exploiting Bootstrap Tokens In Azure Kubernetes Service ([cloud-supply](volumes/cloud-supply.md))

## Dependency confusion in archived project
- BBH-02861: Dependency Confusion Vulnerability Found in an Archived Apache Project ([cloud-supply](volumes/cloud-supply.md))

## Secrets in public Docker images
- BBH-02865: How i Manage to Get Sensitive Informations via docker image ([cloud-supply](volumes/cloud-supply.md))

## Amplify IAM role takeover via Cognito trust policy
- BBH-02875: Amplified exposure: How AWS flaws made Amplify IAM roles vulnerable to takeover (CVE-2024-28056) ([cloud-supply](volumes/cloud-supply.md))

## E2EE passphrase reset logic flaw
- BBH-02884: Hacking Swisscom’s End-to-End Encrypted Cloud Storage for $4,000 ([cloud-supply](volumes/cloud-supply.md))

## Session fixation via cookie tossing (FlowFixation)
- BBH-02901: FlowFixation: AWS Apache Airflow Service Takeover Vulnerability and Why Neglecting Guardrails Puts Major CSPs at Risk ([cloud-supply](volumes/cloud-supply.md))

## Unauthenticated admin access via exposed SSRS and response manipulation
- BBH-02936: Bypassing a login page and getting full admin access on an internal training platform ([info-disclosure](volumes/info-disclosure.md))

## Internal path access via X-Accel-Redirect response splitting
- BBH-03091: (Response) Splitting Up Reverse Proxies To Reach Internal Only Paths ([info-disclosure](volumes/info-disclosure.md))

## CSRF against localhost API (Podman TCP)
- BBH-03393: Podman API service listening on TCP can be used from websites ([graphql-api](volumes/graphql-api.md))

## NTLM relay to SCCM AdminService API
- BBH-03401: Site Takeover via SCCM’s AdminService API ([graphql-api](volumes/graphql-api.md))

## API privesc via Nginx traffic mirroring
- BBH-03411: My secret to API privesc: Tapping compromised web servers ([graphql-api](volumes/graphql-api.md))

## API access control flaws found in JS source
- BBH-03436: How I found two api vulnerabilities by analyzing JS source code ([graphql-api](volumes/graphql-api.md))

## GraphQL introspection to unauthorized mutations
- BBH-03554: GraphQL API Hacking! ([graphql-api](volumes/graphql-api.md))

## Socket.IO DoS via object event name (CVE-2023-32695)
- BBH-03578: [CVE-2023-32695] Socket.IO DoS Trought Javascript Property Manipulation on WebSockets ([graphql-api](volumes/graphql-api.md))

## Password reset API without token (Honda dealer platform)
- BBH-03617: Compromising Honda’s power equipment / marine / lawn & garden dealer eCommerce platform through a vulnerable password reset API ([graphql-api](volumes/graphql-api.md))

## GraphQL IDOR via injected variables
- BBH-03663: From Response To Request, Adding Your Own Variables Inside Of GraphQL Queries For Account Take Over ([graphql-api](volumes/graphql-api.md))

## Conditional Access tampering via legacy Graph API
- BBH-03664: Tampering with Conditional Access Policies Using Azure AD Graph API ([graphql-api](volumes/graphql-api.md))

## MapUrlToZone bypass in Outlook patch (CVE-2023-29324)
- BBH-03710: From One Vulnerability to Another: Outlook Patch Analysis Reveals Important Flaw in Windows API ([graphql-api](volumes/graphql-api.md))

## SSH key injection via delimiter confusion in GCP SSH-in-browser
- BBH-04222: SSH key injection in Google Cloud Compute Engine [Google VRP] ([nosql-injection](volumes/nosql-injection.md))

## SQLite injection via broken prepared statement in building management
- BBH-04260: CVE-2022-38627: A journey through SQLite Injection to compromise the whole enterprise building ([nosql-injection](volumes/nosql-injection.md))

## CRLF injection to cookie bomb and WAF block
- BBH-04281: CRLF Injection — xxx$ — How was it possible for me to earn a bounty with the Cloudflare WAF? ([nosql-injection](volumes/nosql-injection.md))

## Cypher injection in Neo4j search leading to SSRF
- BBH-04359: The most underrated injection of all time — CYPHER INJECTION. How I found and exploited it ? ([nosql-injection](volumes/nosql-injection.md))

## CSS injection via reflected style attribute
- BBH-04526: A 250$ CSS Injection — My First Finding on Hackerone! ([nosql-injection](volumes/nosql-injection.md))

## Code injection via _discriminator eval in Sophos Firewall
- BBH-04568: CVE-2022-3236: Sophos Firewall User Portal and Web Admin Code Injection ([nosql-injection](volumes/nosql-injection.md))

## SSRF to AWS metadata via URL proxy parameter
- BBH-04807: SSRF leads to access AWS metadata. ([ssrf](volumes/ssrf.md))

## In-app browser JavaScript injection and tracking
- BBH-04906: iOS Privacy: Instagram and Facebook can track anything you do on any website in their in-app browser ([mobile](volumes/mobile.md))

## SQLi in Basic auth token (base64 username:password)
- BBH-05034: Exploiting SQL Injection at Authorization token ([sqli](volumes/sqli.md))

## Unrar symlink traversal to pre-auth RCE in Zimbra
- BBH-05068: Unrar Path Traversal Vulnerability affects Zimbra Mail ([upload-traversal](volumes/upload-traversal.md))

## SNMPv3 exposed on network and broadcast addresses despite ACL
- BBH-05081: Bug: Cisco IOS SNMPv3 ACL Issues ([mobile](volumes/mobile.md))

## Argument injection to arbitrary file read/write in firewall CLI
- BBH-05088: CVE-2022-31749: WatchGuard Authenticated Arbitrary File Read/Write (Fixed) ([upload-traversal](volumes/upload-traversal.md))

## iOS app IDOR via email UID and PIN brute force account takeover
- BBH-05093: Exploiting vulnerabilities in iOS Application ([mobile](volumes/mobile.md))

## Android kernel UAF race in Qualcomm GPU driver to root
- BBH-05109: The Android kernel mitigations obstacle race ([mobile](volumes/mobile.md))

## SSRF to session theft via domain-wide cookies
- BBH-05152: Another vision for SSRF ([ssrf](volumes/ssrf.md))

## SQLi to RCE via xp_cmdshell (MSSQL)
- BBH-05160: SQL injection to Remote Command Execution (RCE) ([sqli](volumes/sqli.md))

## SSRF via avatar upload-from-URL redirect
- BBH-05172: DNN CMS Server-Side Request Forgery (CVE-2021-40186) ([ssrf](volumes/ssrf.md))

## Boolean blind SQLi via dual-query oracle (sqlmap wrangling)
- BBH-05233: Advanced sqlmap Case Study ([sqli](volumes/sqli.md))

## SSRF to IMDSv2 credential theft via method and header control
- BBH-05250: Exploitation of an SSRF vulnerability against EC2 IMDSv2 ([ssrf](volumes/ssrf.md))

## Pre-auth SSRF via hardcoded encryption key in proxy handler
- BBH-05254: Encrypting our way to SSRF in VMWare Workspace One UEM (CVE-2021-22054) ([ssrf](volumes/ssrf.md))

## File upload path traversal via username-as-filename
- BBH-05269: Exploiting a File Upload Vulnerability — A Directory Traversal Attack ([upload-traversal](volumes/upload-traversal.md))

## Blind time-based SQLi with OOB exfiltration (MSSQL xp_dirtree)
- BBH-05311: How a YouTube Video lead to pwning a web application via SQL Injection worth $4324 bounty ([sqli](volumes/sqli.md))

## SSRF via substring URL validation in Sheets import + XSS to ATO
- BBH-05315: SSRF and Account Takeover via XSS in ERPNext (0-day) ([ssrf](volumes/ssrf.md))

## SQLi in SAML SSO handler (MOVEit)
- BBH-05325: CVE-2021-38159: MOVEit Transfer SQL Injection Analysis ([sqli](volumes/sqli.md))

## NoSQL injection via OData $filter operator swap
- BBH-05327: NoSQL Injection in Plain Sight ([sqli](volumes/sqli.md))

## SSRF via PDF export screenshot feature
- BBH-05334: Exploiting a double-edged SSRF for server and client-side impact ([ssrf](volumes/ssrf.md))

## SSRF via base64 asset path with fragment extension bypass
- BBH-05346: Critical SSRF on Evernote ([ssrf](volumes/ssrf.md))

## Zip Slip in TAR extraction (CVE-2022-23793)
- BBH-05352: Joomla! <= 4.1.0 (Tar.php) Zip Slip Vulnerability ([upload-traversal](volumes/upload-traversal.md))

## Arbitrary file/folder delete to SYSTEM via Windows Installer rollback
- BBH-05386: Abusing Arbitrary File Deletes To Escalate Privilege And Other Great Tricks ([upload-traversal](volumes/upload-traversal.md))

## Cross-tenant directory traversal on shared hosting
- BBH-05406: How I access other domains in infinityfree.net using Directory Traversal ([upload-traversal](volumes/upload-traversal.md))

## PJL directory traversal to root RCE via ABRT hook (Lexmark)
- BBH-05478: Analyzing a PJL directory traversal vulnerability – exploiting the Lexmark MC3224i printer (part 2) ([upload-traversal](volumes/upload-traversal.md))

## Business logic backdoor via lingering report URL after role removal
- BBH-05631: Abusing Business Logic of an Application to create backdoor in a form APP ([race-logic](volumes/race-logic.md))

## Price manipulation via integer overflow
- BBH-05727: Price Manipulation Bypass Using Integer Overflow Method ([race-logic](volumes/race-logic.md))

## Referral reward abuse via refund after paid-plan activation
- BBH-05743: A business logic error bug worth 600$ ([race-logic](volumes/race-logic.md))

## Invite limit bypass via array parameter
- BBH-05830: Business Logic Errors - A Logic Destruction ([race-logic](volumes/race-logic.md))

## Vote count manipulation via unvalidated vote parameter
- BBH-05943: Business Logic Errors - Must Vote ([race-logic](volumes/race-logic.md))

## Rating skew via out-of-range rating values
- BBH-05986: Business Logic Ratings Bug ([race-logic](volumes/race-logic.md))

## Race condition vote generation in Woobox contests
- BBH-06156: Generate online votes using Race Condition Vulnerability in Woobox Web Application (Write Up) ([race-logic](volumes/race-logic.md))

## Second-order race condition reusing one OTP and captcha verification
- BBH-06189: Second Order Race Condition ([race-logic](volumes/race-logic.md))

## Cache-poisoned denial of service via cacheable error pages
- BBH-06795: Responsible denial of service with web cache poisoning ([cache-smuggling](volumes/cache-smuggling.md))

## Cache-poisoned denial of service (HHO/HMC/HMO)
- BBH-06796: CPDoS: Cache Poisoned Denial of Service ([cache-smuggling](volumes/cache-smuggling.md))

## HTTP request smuggling CL.TE with front-end header leakage
- BBH-06811: HTTP Request Smuggling CL.TE ([cache-smuggling](volumes/cache-smuggling.md))

## Cache poisoning countermeasure bypass via duplicate headers
- BBH-06908: Bypassing Web Cache Poisoning Countermeasures ([cache-smuggling](volumes/cache-smuggling.md))

## Web cache poisoning via unkeyed headers
- BBH-06927: Practical Web Cache Poisoning ([cache-smuggling](volumes/cache-smuggling.md))

## XXE in AMF parsing
- BBH-07067: AMF parsing and XXE ([xxe](volumes/xxe.md))

## Safari camera hijack via origin confusion
- BBH-00627: iPhone Camera Hack ([misc](volumes/misc.md))

## Outlook XSS via SVG attachment and vCalendar URL
- BBH-01068: Microsoft Office 365 - Outlook XSS ([xss](volumes/xss.md))

## Cookie-based XSS chained with DOM XSS and open redirect
- BBH-01071: Сookie-based XSS exploitation | $2300 Bug Bounty story ([xss](volumes/xss.md))

## Lockout bypass via client-side disabled control
- BBH-02128: Inspect Element leads to Stripe Account Lockout Authentication Bypass ([auth-session](volumes/auth-session.md))

## OTP bypass via smartotpflag parameter
- BBH-02141: How I bypassed State Bank of India OTP. ([auth-session](volumes/auth-session.md))

## SSO bypass via subdomain takeover and shared cookies
- BBH-02159: Authentication bypass on Ubiquity’s Single Sign-On via subdomain takeover ([auth-session](volumes/auth-session.md))

## Clickjacking on messaging web client
- BBH-02209: WhatsApp Clickjacking Vulnerability – Yet another web client failure! ([csrf](volumes/csrf.md))
- BBH-02210: Official Telegram Web Client ClickJacking Vulnerability – When crypto is strong and client is weak ([csrf](volumes/csrf.md))

## Clickjacking on social platform
- BBH-02211: Facebook ClickJacking – How we put a new dress on Facebook UI ([csrf](volumes/csrf.md))

## CSRF protection bypass via missing Referer
- BBH-02221: Ubiquiti Bug Bounty: UniFi v3.2.10 Generic CSRF Protection Bypass ([csrf](volumes/csrf.md))

## CSRF token bypass via internal request primitive
- BBH-02243: How I bypassed Facebook CSRF Protection ([csrf](volumes/csrf.md))

## CSRF account takeover via contact importer
- BBH-02287: Facebook CSRF leading to full account takeover (fixed) ([csrf](volumes/csrf.md))

## Facebook OAuth token theft via double submit
- BBH-02297: Stealing Facebook Access Tokens with a Double Submit ([auth-session](volumes/auth-session.md))

## Arbitrary call data in Zap contract drains LP tokens
- BBH-02379: [web3] Zapper Arbitrary Call Data Bug Fix Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Oct, 2021 | Medium ([web3](volumes/web3.md))

## Staking reward logic error overpays rewards
- BBH-02380: [web3] Tidal Finance Logic Error Bug Fix Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Nov, 2021 | Medium ([web3](volumes/web3.md))

## Arbitrary method call via bridge drains misdirected funds
- BBH-02381: [web3] xDai Stake Arbitrary Call Method Bug Postmortem. This is a postmortem of a vulnerability… | by Immunefi | Sep, 2021 | Medium ([web3](volumes/web3.md))

## Missing forwarder check in GSN paymaster drains vault
- BBH-02383: [web3] Enzyme Finance Missing Privilege Check Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Aug, 2022 | Medium ([web3](volumes/web3.md))

## Rounding error mints LP tokens for zero deposit
- BBH-02387: [web3] DFX Finance Rounding Error Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Sep, 2022 | Medium ([web3](volumes/web3.md))

## Account takeover via access token leaked in Referer
- BBH-02455: Account Takeover via Access Token Leakage | by M’BAREK Imad ([auth-session](volumes/auth-session.md))

## CSRF account takeover via email change
- BBH-02459: Account Takeover via CSRF | by Hacking articles | Infosec Writeups ([csrf](volumes/csrf.md))

## IDOR in Google Data Studio report persistence
- BBH-02524: Google VRP: Insecure Direct Object Reference ($3133.70) | by Caesar Evan ([idor-access](volumes/idor-access.md))

## Dependency confusion RCE via unclaimed npm package
- BBH-02533: [2,500$ Bug Bounty Write-Up] Remote Code Execution (RCE) via unclaimed Node package ([rce](volumes/rce.md))

## Privilege escalation via SQL Server credential hijacking
- BBH-02544: Hijacking SQL Server Credentials using Agent Jobs for Domain Privilege Escalation  ([idor-access](volumes/idor-access.md))

## IDOR in saved payment methods
- BBH-02552: Zomatoooo! IDOR in Saved Payments ([idor-access](volumes/idor-access.md))

## LSASS PPL bypass via BYOVDLL and UAF
- BBH-02556: Part 2: From Byovdll To Arbitrary Code Execution In Lsass ([rce](volumes/rce.md))

## LFI to RCE via debug-mode monitoring
- BBH-02568: $15k RCE Through Monitoring Debug Mode ([rce](volumes/rce.md))

## Local privilege escalation via 3CX config credentials
- BBH-02570: 3CX Phone System Local Privilege Escalation Vulnerability ([idor-access](volumes/idor-access.md))

## Moodle calculated-question eval() RCE
- BBH-02573: Back To School - Exploiting A Remote Code Execution Vulnerability In Moodle ([rce](volumes/rce.md))

## GiveWP PHP object injection POP chain to RCE
- BBH-02575: WordPress GiveWP POP to RCE (CVE-2024-5932) ([rce](volumes/rce.md))

## Log4Shell RCE in Apple App Store
- BBH-02577: How I got $24000 Bounty from a Log4j RCE in Apple App Store. ([rce](volumes/rce.md))

## Unrestricted file upload RCE on dev test endpoint
- BBH-02578: Hitting the jackpot with RCE! ([rce](volumes/rce.md))

## Authorization bypass via shared cache
- BBH-02587: Authorization bypass due to cache misconfiguration ([idor-access](volumes/idor-access.md))

## Password reset callback URL hijack
- BBH-02821: How a Single Parameter Led to Two ATO Cases ([ato](volumes/ato.md))

## MuranoPL format-string config leak to admin takeover
- BBH-02902: OpenStack Admin Account Takeover due to Unsafe Environment Handling in MuranoPL ([ato](volumes/ato.md))

## OAuth flaws in AI plugin ecosystems
- BBH-02916: Security Flaws within ChatGPT Ecosystem Allowed Access to Accounts On Third-Party Websites and Sensitive Data ([info-disclosure](volumes/info-disclosure.md))

## SCCM passive site server NTLM relay takeover
- BBH-02948: SCCM Hierarchy Takeover with High Availability ([ato](volumes/ato.md))

## Password reset user-id parameter takeover
- BBH-02966: Account Takeover [It Looked Secure at First] ([ato](volumes/ato.md))

## AWS metadata enumeration via IAM condition oracle
- BBH-02981: Conditional Love for AWS Metadata Enumeration ([cloud-supply](volumes/cloud-supply.md))

## Azure Pipelines pipeline-trigger permission confusion
- BBH-03000: Azure Devops Zero-Click CI/CD Vulnerability ([cloud-supply](volumes/cloud-supply.md))

## Leaky Vessels container breakout (runc/BuildKit)
- BBH-03003: Leaky Vessels: Docker and runc container breakout vulnerabilities ([cloud-supply](volumes/cloud-supply.md))

## GKE system:authenticated group cluster takeover
- BBH-03038: Sys:All: How A Simple Loophole in Google Kubernetes Engine Puts Clusters at Risk of Compromise ([cloud-supply](volumes/cloud-supply.md))

## Indirect prompt injection data exfiltration via markdown links
- BBH-03057: AWS Fixes Data Exfiltration Attack Angle in Amazon Q for Business ([cloud-supply](volumes/cloud-supply.md))

## GitLab password reset email array takeover (CVE-2023-7028)
- BBH-03069: Understanding GitLab EE/CE Account TakeOver (CVE-2023-7028) ([ato](volumes/ato.md))

## MavenGate dependency hijack via lapsed domain
- BBH-03070: Introducing MavenGate: a supply chain attack method for Java and Android applications ([cloud-supply](volumes/cloud-supply.md))

## TensorFlow supply chain via self-hosted runner (PPE)
- BBH-03080: TensorFlow Supply Chain Compromise via Self-Hosted Runner Attack ([cloud-supply](volumes/cloud-supply.md))

## PyTorch supply chain via self-hosted runner (PPE)
- BBH-03095: Playing With Fire – How We Executed A Critical Supply Chain Attack On Pytorch ([cloud-supply](volumes/cloud-supply.md))

## AWS Cognito user enumeration via SignUp
- BBH-03108: Bypass Cognito Account Enumeration Controls ([info-disclosure](volumes/info-disclosure.md))

## Cognito case-sensitivity account takeover
- BBH-03111: How I was able to takeover any account (Zero-click ATO) ([ato](volumes/ato.md))

## Order disclosure via reusable mail token
- BBH-03112: How I Prevented a Mass Data Breach - $15,000 bounty - @bxmbn ([info-disclosure](volumes/info-disclosure.md))

## Cloudflare Pages wrangler version command injection
- BBH-03131: Hacking Cloudflare Pages part 2 ([cloud-supply](volumes/cloud-supply.md))

## Exposed wp-config backup file
- BBH-03132: Out-of-Scope, Not Out-of-Impact: Unveiling Significant Sensitive Information Disclosure ([info-disclosure](volumes/info-disclosure.md))

## Default superuser password state disclosure
- BBH-03137: Advisory CVE-2023-43042 – IBM Backup Products Superuser Information Disclosure ([info-disclosure](volumes/info-disclosure.md))

## GitHub runner-images supply chain via self-hosted runner (PPE)
- BBH-03139: One Supply Chain Attack to Rule Them All ([cloud-supply](volumes/cloud-supply.md))

## IDOR leaking customer email addresses
- BBH-03179: How i got $15000 Reward by Apple - Information Disclosure ([info-disclosure](volumes/info-disclosure.md))

## PII leak via payment summary API
- BBH-03198: PII Disclosure Worth $750 ([info-disclosure](volumes/info-disclosure.md))

## Private Instagram posts via oEmbed and mobile user agent
- BBH-03255: How I Exposed Instagram's Private Posts by Blocking Users ([info-disclosure](volumes/info-disclosure.md))

## Over-permissive Azure SAS token exposing storage account
- BBH-03308: 38TB of data accidentally exposed by Microsoft AI researchers ([info-disclosure](volumes/info-disclosure.md))

## SSRF and path traversal in Azure API Management
- BBH-03729: When Good APIs Go Bad: Uncovering 3 Azure API Management Vulnerabilities ([graphql-api](volumes/graphql-api.md))

## Exposed API key with full CRUD
- BBH-03763: API Misconfiguration - Algolia API Key ([graphql-api](volumes/graphql-api.md))

## IDOR in Gmail API attachment retrieval
- BBH-03793: How Material Security Uncovered a Vulnerability in the Gmail API ([graphql-api](volumes/graphql-api.md))

## Account takeover via exposed API and weak reset
- BBH-03825: Account Take Over (Via an API) ([graphql-api](volumes/graphql-api.md))

## PII leak via exposed loyalty API key
- BBH-03860: From an Innocent api-key to PII data ([graphql-api](volumes/graphql-api.md))

## GraphQL denial of service via directive overloading
- BBH-03867: CVE-2022-37734: graphql-java Denial-of-Service ([graphql-api](volumes/graphql-api.md))

## AWS account ID leak via undocumented Amplify API
- BBH-03879: Using an Undocumented Amplify API to Leak AWS Account IDs ([graphql-api](volumes/graphql-api.md))

## IDOR in Facebook GraphQL business data sources
- BBH-03966: Accessing to Data Sources of any Facebook Business account via IDOR in GraphQL ([graphql-api](volumes/graphql-api.md))

## GraphQL introspection to unauthenticated users table
- BBH-03967: Exposing Users Table From a Leaky GraphQL Query ([graphql-api](volumes/graphql-api.md))

## HTTP header injection to request smuggling / response queue poisoning
- BBH-04686: Making HTTP header injection critical via response queue poisoning ([nosql-injection](volumes/nosql-injection.md))

## CI/CD environment injection via GITHUB_ENV
- BBH-04780: Google & Apache Found Vulnerable to GitHub Environment Injection ([nosql-injection](volumes/nosql-injection.md))

## Argument injection via VS Code git clone deep link
- BBH-04823: Securing Developer Tools: Argument Injection in Visual Studio Code ([nosql-injection](volumes/nosql-injection.md))

## Jiffle code injection to RCE in GeoServer
- BBH-04880: Exploiting CVE-2022-24816: A Code Injection In The Jt-jiffle Extension Of Geoserver ([nosql-injection](volumes/nosql-injection.md))

## macOS process injection via saved-state deserialization
- BBH-04883: Process injection: breaking all macOS security layers with a single vulnerability ([nosql-injection](volumes/nosql-injection.md))

## CRLF to account takeover via cookie-based XSS chain
- BBH-05003: CRLF to Account takeover (chaining bugs) ([nosql-injection](volumes/nosql-injection.md))

## Android lock screen bypass via user-switch race condition
- BBH-05089: Lock Screen Bypass Exploit of Android Devices (CVE-2022–20006) ([mobile](volumes/mobile.md))

## SSRF via headless Chrome origin spoofing
- BBH-05428: Circumventing Browser Security Mechanisms For SSRF ([ssrf](volumes/ssrf.md))

## Second-order SQLi in Moodle badge criteria
- BBH-05438: Moodle 2nd Order Sqli ([sqli](volumes/sqli.md))

## Time-based blind SQLi in government search filters
- BBH-05457: How I Hacked the Dutch Government with SQLi and Won the Famous T-Shirt? ([sqli](volumes/sqli.md))

## In-app passcode brute force via ADB key events
- BBH-05460: Write Up – Android Application Screen Lock Bypass Via ADB Brute Forcing ([mobile](volumes/mobile.md))

## Internal deep link launch via unvalidated landing_page
- BBH-05461: Facebook android vulnerability: Launching internal/tighten deeplink onbehalf of user ([mobile](volumes/mobile.md))

## SQLi via mysqljs/mysql escape type confusion
- BBH-05464: Finding an unseen SQL Injection by bypassing escape functions in mysqljs/mysql ([sqli](volumes/sqli.md))

## BigQuery SQL injection cheat sheet
- BBH-05492: BigQuery SQL Injection Cheat Sheet ([sqli](volumes/sqli.md))

## SSRF to Oracle cloud metadata via Apiary
- BBH-05507: Oracle Server Side Request Forgery (SSRF) Metadata ([ssrf](volumes/ssrf.md))

## Internal deep link via Facebook Call to Action button
- BBH-05532: Abusing Facebooks `Call To Action` To Launch Internal Deeplinks ([mobile](volumes/mobile.md))

## SSRF protection bypass via chained redirects
- BBH-05558: Multiple HTTP Redirects to Bypass SSRF Protections ([ssrf](volumes/ssrf.md))

## SSRF via DNS rebinding in LarkSuite
- BBH-05561: Bypassing SSRF Protection to Exfiltrate AWS Metadata from LarkSuite ([ssrf](volumes/ssrf.md))

## VMware kernel driver reversing (URL/title mismatch)
- BBH-05563: Stealing administrative JWT's through post auth SSRF (CVE-2021-22056) ([ssrf](volumes/ssrf.md))

## Path traversal via file-read parameters
- BBH-05577: Path Traversal Paradise ([upload-traversal](volumes/upload-traversal.md))

## Post-auth SSRF stealing admin JWT in Workspace ONE Access
- BBH-05590: Stealing administrative JWT's through post auth SSRF (CVE-2021-22056) ([ssrf](volumes/ssrf.md))

## SSRF via URL parser differential in Google Cloud proxy
- BBH-05633: Fixing the Unfixable: Story of a Google Cloud SSRF ([ssrf](volumes/ssrf.md))

## Deleted WhatsApp contacts retained via security code history
- BBH-05638: WhatsApp for Android Retains Deleted Contacts Locally ([mobile](volumes/mobile.md))

## Path traversal via Nginx alias off-by-slash
- BBH-05646: Common Nginx Misconfiguration leads to Path Traversal ([upload-traversal](volumes/upload-traversal.md))

## SSRF via open-redirect chaining in Websphere Portal
- BBH-05650: Turning bad SSRF to good SSRF: Websphere Portal ([ssrf](volumes/ssrf.md))

## Grafana CVE-2021-43798 path traversal
- BBH-05695: CVE-2021-43798 - Path Traversal Vulnerability In Grafana ([upload-traversal](volumes/upload-traversal.md))
- BBH-05696: How I found the Grafana zero-day Path Traversal exploit that gave me access to your logs ([upload-traversal](volumes/upload-traversal.md))

## Arbitrary file write via archive symlink traversal
- BBH-05802: Apple XAR – Arbitrary File Write (CVE-2021-30833) ([upload-traversal](volumes/upload-traversal.md))

## Path traversal to directory listing and RXSS via CSRF
- BBH-06018: Why u should use burp to test Path Traversal Vulnerability and also get RXSS ([upload-traversal](volumes/upload-traversal.md))

## File upload filename collision overwrites user content
- BBH-06161: Exploiting File Upload Functionality in Unique Way. ([upload-traversal](volumes/upload-traversal.md))

## Arbitrary file read/write via Asciidoctor Kroki attributes
- BBH-06222: GitLab Arbitrary File Read & Write through Kroki - CVE-2021-22203 ([upload-traversal](volumes/upload-traversal.md))

## Race condition in GKE Autopilot policy provisioning
- BBH-06377: GKE Autopilot Node Compromise via Race Condition ([race-logic](volumes/race-logic.md))

## SMS validation bypass via registration step confusion
- BBH-06424: Business Logic Error on Registration Leads to SMS Validation Bypass ([race-logic](volumes/race-logic.md))

## Coupon reuse race condition / price tampering
- BBH-06685: Price Tampering due to Improper checks on applying Coupon ([race-logic](volumes/race-logic.md))

## Integer overflow DoS in Facebook Fizz TLS
- BBH-06861: Facebook Fizz integer overflow vulnerability (CVE-2019-3560) ([race-logic](volumes/race-logic.md))

## Recon via vulnerability analytics panel
- BBH-00663: Using Vulnerability Analytics Feature Like a Boss ([misc](volumes/misc.md))

## CDN signature generation oracle for private photos
- BBH-00670: Generate valid signatures for FBCDN urls ([misc](volumes/misc.md))

## CDN signature generation oracle for private files
- BBH-00673: Generate valid signatures for files hosted in Facebook CDNs ([misc](volumes/misc.md))

## Current-password bypass via security-question creation flow
- BBH-00675: How I was able to bypass the current password? ([misc](volumes/misc.md))

## Reflected XSS to persistent account takeover via token theft
- BBH-01128: How a classical XSS can lead to persistent ATO Vulnerability? ([xss](volumes/xss.md))

## Oracle phase translation freeze in Perennial
- BBH-02388: [web3] A bug in Perennial found by Zach Obront ([web3](volumes/web3.md))

## Interest rate manipulation via donation in Silo
- BBH-02389: [web3] Critical bug in Silo found by kankodu worth 100k ([web3](volumes/web3.md))

## Double voting via delegation and unlock in Q Blockchain
- BBH-02390: [web3] Striking Gold at 30,000 feet: Uncovering a Critical Vulnerability in Q Blockchain for $50,000 | by Blockian | Jun, 2023 | Medium ([web3](volumes/web3.md))

## Governance DoS via share rounding in Astroport staking
- BBH-02391: [web3] A bug in Astroport found by ChainLight ([web3](volumes/web3.md))

## Flash loan callback unchecked token address in BendDAO
- BBH-02392: [web3] Sewer Pass Flash-claim Vulnerability & Fix. A bug in the Sewer Pass claiming contract… | by BendDAO | Feb, 2023 | Medium ([web3](volumes/web3.md))

## Lockup delegation and lockupEnd manipulation in Eco
- BBH-02394: [web3] Critical bug in Eco found by merkle_bonsai ([web3](volumes/web3.md))

## Array input validation bypass inflating voting weight
- BBH-02395: [web3] Arrays as input in smart contracts: things you should know. Smart contracts are computer programs that… | by Thiago | Medium ([web3](volumes/web3.md))

## OTP leakage in HTTP response
- BBH-02456: Behind the Scenes: Discovering an OTP Leakage Bug in a Leading Broadband Services Website ([auth-session](volumes/auth-session.md))

## Free coffee via MIFARE Classic smart card cloning
- BBH-02473: [No Bounty] [Nespresso] A story of how I almost got free coffee for life ([auth-session](volumes/auth-session.md))

## IDOR mass image enumeration
- BBH-02499: Story of a $1,500 worth IDOR ([idor-access](volumes/idor-access.md))

## CSRF bypass via domain confusion
- BBH-02569: CSRF Bypass Using Domain Confusion Leads To ATO ([csrf](volumes/csrf.md))

## Path traversal to RCE via file upload
- BBH-02582: Traccar 5 Remote Code Execution Vulnerabilities ([rce](volumes/rce.md))

## 2FA bypass via unprotected backup code retrieval
- BBH-02584: Instagram and Meta 2FA Bypass by Unprotected Backup Code Retrieval in Accounts Center ([auth-session](volumes/auth-session.md))

## PHP object injection to RCE via POP chain
- BBH-02592: $4,998 Bounty Awarded and 100,000 WordPress Sites Protected Against Unauthenticated Remote Code Execution Vulnerability Patched in GiveWP WordPress Plugin ([rce](volumes/rce.md))

## Unauthenticated RCE via template eval
- BBH-02598: Spip Preauth RCE 2024: Part 1, The Feather ([rce](volumes/rce.md))

## 2FA bypass via IDN homograph email normalization
- BBH-02603: 2FA Bypass - IDN Mischief ([auth-session](volumes/auth-session.md))

## Command injection via git-sync configuration
- BBH-02618: Git-Syncing into Trouble: Exploring Command Injection Flaws in Kubernetes ([rce](volumes/rce.md))

## Email parser discrepancy access control bypass
- BBH-02625: Splitting the email atom: exploiting parsers to bypass access controls ([idor-access](volumes/idor-access.md))

## Entra ID privilege escalation via Microsoft service principals
- BBH-02626: UnOAuthorized: Privilege Elevation Through Microsoft Applications ([auth-session](volumes/auth-session.md))

## Broken access control in Vestaboard
- BBH-02627: Vestaboard: Exploring Broken Access Controls and Privilege Escalation ([idor-access](volumes/idor-access.md))

## RCE via chatbot workflow code execution
- BBH-02635: Unveiling Remote Code Execution in AI chatbot workflows 💵 ([rce](volumes/rce.md))
- BBH-02637: Unveiling Remote Code Execution in AI chatbot workflows 💵 ([rce](volumes/rce.md))

## MITM and signature-check bypass on Xbox 360 dashboard
- BBH-02654: MITMing the Xbox 360 Dashboard for Fun and RCE ([rce](volumes/rce.md))

## Path traversal to code execution via DLL loading
- BBH-02666: Path Traversal and Code Execution in CSLA.NET (CVE-2024-28698) ([rce](volumes/rce.md))

## GCP Cloud Functions privilege escalation (ConfusedFunction)
- BBH-02671: ConfusedFunction: A Privilege Escalation Vulnerability Impacting GCP Cloud Functions ([idor-access](volumes/idor-access.md))

## IDOR via HTTP parameter pollution
- BBH-02709: Bypassing ACLs – IDOR exploitation via HPP ([idor-access](volumes/idor-access.md))

## WhatsUp Gold admin password reset privilege escalation
- BBH-02716: WhatsUp Gold SetAdminPassword Privilege Escalation (CVE-2024-5009) ([idor-access](volumes/idor-access.md))

## CSPT to CSRF
- BBH-02735: Exploiting Client-Side Path Traversal to Perform Cross-Site Request Forgery - Introducing CSPT2CSRF ([csrf](volumes/csrf.md))

## GCP Cloud Build privilege escalation
- BBH-02768: Exploiting GCP Cloud Build for Privilege Escalation ([idor-access](volumes/idor-access.md))

## IDOR on inactive HackerOne embedded submission form
- BBH-02772: IDOR on HackerOne Embedded Submission Form ([idor-access](volumes/idor-access.md))

## JSON CSRF via text/plain form
- BBH-02977: JSON CSRF in Microsoft Bing Maps Collections ([csrf](volumes/csrf.md))

## CSRF privilege escalation on setup endpoint
- BBH-02993: LedgerSMB – CVE-2024-23831: Privilege escalation through CSRF attack on “setup.pl” ([csrf](volumes/csrf.md))

## CORS misconfiguration abuse vs tracking protection
- BBH-03031: Bypassing browser tracking protection for CORS misconfiguration abuse ([csrf](volumes/csrf.md))

## Self-XSS chained to account takeover
- BBH-03141: Duplicate CSRF… Leads to ([csrf](volumes/csrf.md))

## Unauthenticated GCP Dataproc HDFS access
- BBH-03169: Unauthenticated Access to GCP Dataproc Can Lead to Data Leak ([cloud-supply](volumes/cloud-supply.md))

## pfSense XSS chained to command injection RCE
- BBH-03171: pfSense Security: Sensing Code Vulnerabilities with SonarCloud ([cloud-supply](volumes/cloud-supply.md))

## CORS origin reflection PII leak
- BBH-03177: CORS Misconfiguration -> PII Leak ([csrf](volumes/csrf.md))

## ownCloud auth bypass via empty URL-signing key
- BBH-03191: Owncloud: details about CVE-2023-49103 and CVE-2023-49105 ([cloud-supply](volumes/cloud-supply.md))

## VS Code npm integration argument injection
- BBH-03205: Visual Studio Code Security: Finding New Vulnerabilities in the NPM Integration (3/3) ([cloud-supply](volumes/cloud-supply.md))

## Azure CLI secret leakage in CI logs
- BBH-03210: All the Small Things: Azure CLI Leakage and Problematic Usage Patterns ([cloud-supply](volumes/cloud-supply.md))

## GitLab shared runner compromise via docker-in-docker
- BBH-03211: OMGCICD - Attacking GitLab CI/CD Via Shared Runners ([cloud-supply](volumes/cloud-supply.md))

## AWS Security Hub confused deputy finding injection
- BBH-03224: The Deputy Is Confused About AWS Security Hub ([cloud-supply](volumes/cloud-supply.md))

## Web cache deception chained to CSRF
- BBH-03235: A web cache deception chained to a CSRF, the recipe ([csrf](volumes/csrf.md))

## ConnectedIO 4G router cloud takeover via MQTT
- BBH-03265: The Path to the Cloud is Filled with Holes: Exploiting 4G Edge Routers ([cloud-supply](volumes/cloud-supply.md))

## Cloudflare WAF bypass via cross-tenant origin trust
- BBH-03274: Using Cloudflare To Bypass Cloudflare ([cloud-supply](volumes/cloud-supply.md))

## TeamCity auth bypass via RPC2 path wildcard
- BBH-03278: Source Code at Risk: Critical Code Vulnerability in CI/CD Platform TeamCity ([cloud-supply](volumes/cloud-supply.md))

## SCCM hierarchy takeover via site database write
- BBH-03280: SCCM Hierarchy Takeover ([ato](volumes/ato.md))

## Account takeover via forged client-side auth token
- BBH-03307: Insecure Authentication Tokens leading to Account Takeover ([ato](volumes/ato.md))

## Unauthenticated PII leak via ID + birthday brute-force
- BBH-03319: Unauthenticated Massive PII Leak ([info-disclosure](volumes/info-disclosure.md))

## PII leak via user-listing API endpoint
- BBH-03364: PII at Your Fingertips: How I Stumbled Upon an Easy-to-Find Data Leakage Vulnerability @ Swisscom ([info-disclosure](volumes/info-disclosure.md))

## Stored XSS chained to admin account takeover
- BBH-03379: ATO | How I exploited security issue to take over admin account ([ato](volumes/ato.md))

## Password reset token brute-force via UUIDv1 sandwich attack
- BBH-03400: 0 Click ATO with the Sandwich Attack ([ato](volumes/ato.md))

## CSRF against localhost debug adapter leading to RCE
- BBH-03435: CSRFing VS Code's Debug Adapter Protocol ([info-disclosure](volumes/info-disclosure.md))

## Session token enumeration via low-entropy numeric tokens
- BBH-03454: Session Token Enumeration in RWS WorldServer ([info-disclosure](volumes/info-disclosure.md))

## PII leak and account takeover via embedded SDK secrets
- BBH-03472: Major Security Flaws in Popular QuickBlox Chat And Video Framework Expose Sensitive Data Of Millions ([info-disclosure](volumes/info-disclosure.md))

## Mass account takeover via broken private cache and reflected XSS
- BBH-03474: How Private Cache Can Lead to Mass Account Takeover – pentest case ([ato](volumes/ato.md))

## User enumeration chained to password spray and internal access
- BBH-03497: PenTales: “User enumeration is not a vulnerability” – I beg to differ ([info-disclosure](volumes/info-disclosure.md))

## Account takeover via CDN bypass and host header injection
- BBH-03546: A Classical Account Takeover Case via Multiple Bypasses ([ato](volumes/ato.md))

## Invoice PII leak via unauthenticated IDOR
- BBH-03570: How I Unveiled a Critical Vulnerability: Exposing All Buyers’ Invoices PII with a Single Trick ([info-disclosure](volumes/info-disclosure.md))

## Unauthenticated GraphQL introspection
- BBH-04015: Unauthenticated GraphQL Introspection and API calls ([graphql-api](volumes/graphql-api.md))

## GraphQL authorization validation bypass
- BBH-04035: Insufficient GraphQL API vulnerability due to lack of validation of Authorization Bearer token ([graphql-api](volumes/graphql-api.md))

## API restriction bypass via dashboard headers
- BBH-04109: Bypassing API Restrictions for Fun and Profit ([graphql-api](volumes/graphql-api.md))

## API token leak via exposed error log
- BBH-04203: From Error_Log File(P4) To Company Account Takeover(P1) and Unauthorized Actions On API ([graphql-api](volumes/graphql-api.md))

## CloudTrail bypass via undocumented IAM API
- BBH-04209: AWS CloudTrail vulnerability: Undocumented API allows CloudTrail bypass ([graphql-api](volumes/graphql-api.md))

## LFI to .NET assembly theft and code audit
- BBH-04269: Hacking a .NET API in the real world ([graphql-api](volumes/graphql-api.md))

## GraphQL IDOR leaking credit card data
- BBH-04302: [GraphQL IDOR]Leaking credit card information of 1000s of users ([graphql-api](volumes/graphql-api.md))

## HTML and hyperlink injection via shared notebook invite
- BBH-05074: HTML and Hyperlink Injection via Share Option In Microsoft Onenote Application ([nosql-injection](volumes/nosql-injection.md))

## Memcache injection credential theft in Zimbra
- BBH-05120: Zimbra Email - Stealing Clear-Text Credentials via Memcache injection ([nosql-injection](volumes/nosql-injection.md))

## jQuery selector injection leaking CSRF token
- BBH-05465: What an injection into jQuery-selector can lead to ([nosql-injection](volumes/nosql-injection.md))

## WordPress SQL injection via WP_Query taxonomy
- BBH-05587: CVE-2022-21661: Exposing Database Info Via Wordpress SQL Injection ([sqli](volumes/sqli.md))

## Time-based SQL injection via upload filename
- BBH-05621: SQL Injection - The File Upload Playground ([sqli](volumes/sqli.md))

## Blind SSRF via URL parameter in smart-auth flow
- BBH-05684: A story about a not-so-direct SSRF ([ssrf](volumes/ssrf.md))

## CSV formula injection via Azure Portal export
- BBH-05703: Microsoft Azure Portal – CSV Injection ([nosql-injection](volumes/nosql-injection.md))

## SSRF to GCP metadata via webhook redirect
- BBH-05704: SSRF vulnerability in AppSheet - Google VRP ([ssrf](volumes/ssrf.md))

## SQL injection in seller admin via sqlmap
- BBH-05715: Easy SQLi in Amazon subsidiary using Sqlmap ([sqli](volumes/sqli.md))

## CSV formula injection via Teams attendance report
- BBH-05719: Microsoft Teams – CSV Injection ([nosql-injection](volumes/nosql-injection.md))

## HTTP header injection via SAML RelayState
- BBH-05721: HTTP Header Injection In Citrix ADC And Citrix Gateway (CVE-2020-8300, CVE-2021-22927) ([nosql-injection](volumes/nosql-injection.md))

## Unauthenticated file read and SSRF in vCenter provider logo
- BBH-05722: VMware vCenter earlier versions (7.0.2.00100) has unauthorized arbitrary file read + ssrf + xss vulnerability ([ssrf](volumes/ssrf.md))

## SSRF to AWS metadata via DNS rebinding in Concrete CMS
- BBH-05737: Multiple Vulnerabilities In Concrete CMS – Part2 (PrivEsc/SSRF/etc) ([ssrf](volumes/ssrf.md))

## Blind SQL injection via Moodle MNet keepalive
- BBH-05742: Moodle Blind SQL injection via MNet authentication ([sqli](volumes/sqli.md))

## SSRF via URL whitelist bypass in Google Cloud proxy
- BBH-05755: Reacting to myself finding an SSRF vulnerability in Google Cloud ([ssrf](volumes/ssrf.md))

## Exploded messages retained via background/sleep transitions
- BBH-05759: Keybase App Vulnerability: Incomplete Cleanup of Messages In Keybase for Android/iOS, CVE-2021-34421 ([mobile](volumes/mobile.md))

## SSRF and RCE via ImageMagick upload (ImageTragick)
- BBH-05775: Unrestricted File Upload Leads to SSRF and RCE ([ssrf](volumes/ssrf.md))

## SQL injection discovery via FFUF parameter brute-force
- BBH-05782: How I Found multiple SQL Injection with FFUF and Sqlmap in a few minutes ([sqli](volumes/sqli.md))

## Error-based SQL injection on login and image endpoints
- BBH-05817: How i Got 3 SQL injection in just 10 minutes. ([sqli](volumes/sqli.md))

## Request forgery via deep-link path traversal
- BBH-05824: Exploiting Request forgery on Mobile Applications. ([mobile](volumes/mobile.md))

## WAF bypass via MySQL scientific notation parser bug
- BBH-05825: A Scientific Notation Bug in MySQL left AWS WAF Clients Vulnerable to SQL Injection ([sqli](volumes/sqli.md))

## N1QL injection via Spring @Query SpEL interpolation
- BBH-05865: Improper Spring @Query Usage Allows N1QL Injection ([nosql-injection](volumes/nosql-injection.md))

## First-party access token theft by co-installed Android app
- BBH-05869: Multiple bugs allowed malicious Android Applications to takeover Facebook/Workplace accounts ([mobile](volumes/mobile.md))

## Path traversal via unsanitized filename in MobileSafari
- BBH-06242: Path Traversal in MobileSafari ([upload-traversal](volumes/upload-traversal.md))

## LFI via Lucee error mapping
- BBH-06346: Bug Bounty - Information Disclosure through error message + WAF Bypass led to Local File Inclusion ([upload-traversal](volumes/upload-traversal.md))

## File upload filter bypass to XSS
- BBH-06456: Bragging Rights: Killing File Uploads softly ([upload-traversal](volumes/upload-traversal.md))

## Electron webview arbitrary file read
- BBH-06538: Facebook Messenger Desktop App Arbitrary File Read ([upload-traversal](volumes/upload-traversal.md))

## Authenticated arbitrary file actions in OpenEMR
- BBH-06619: OpenEMR 5.0.1.3 Arbitrary File Actions ([upload-traversal](volumes/upload-traversal.md))

## File upload extension bypass via trailing dot in Bolt CMS
- BBH-06691: Bypassing file upload filter by source code review in Bolt CMS ([upload-traversal](volumes/upload-traversal.md))

## cmd.exe path traversal command hijack
- BBH-06698: Cmd Hijack - a command/argument confusion with path traversal in cmd.exe ([upload-traversal](volumes/upload-traversal.md))

## Logic flaws in web-of-trust identity verification
- BBH-06968: An analysis of logic flaws in web-of-trust services ([race-logic](volumes/race-logic.md))

## Cloudinary image transformation parameter abuse (MAID)
- BBH-00453: Hackerone Bug Bounty Report: Hinge ([misc](volumes/misc.md))

## URL parser differential bypassing domain whitelist
- BBH-00681: The unexpected Google wide domain check bypass ([misc](volumes/misc.md))

## Race condition and logic flaws in CTF platform
- BBH-00682: Breaking the Competition (Bug Bounty Write-up) ([misc](volumes/misc.md))

## Slack session theft via unencrypted local cookies
- BBH-00689: Abusing Slack for Offensive Operations ([misc](volumes/misc.md))

## Discord embed URL spoofing via percent-encoding
- BBH-00696: Discord embed spoofing ([misc](volumes/misc.md))

## Titan M StrongBox AES-GCM predictable ciphertext
- BBH-00698: A mysterious bug in the firmware of Google’s Titan M chip (CVE-2019-9465) ([misc](volumes/misc.md))

## Reflected XSS via split payload across parameters
- BBH-01133: Reflected XSS in Tokopedia Train Ticket ([xss](volumes/xss.md))

## Blind XSS via file-upload content-type confusion
- BBH-01145: XSSing Google Employees — Blind XSS on googleplex.com ([xss](volumes/xss.md))

## javascript: URI XSS via open redirect parameter
- BBH-01165: Story of a uri based xss with some simple google dorking ([xss](volumes/xss.md))

## DeFi share-price inflation via direct token donation
- BBH-02398: [web3] Yield Protocol Logic Error Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Apr, 2023 | Medium ([web3](volumes/web3.md))

## Reentrancy via unchecked external call plus frontrunning
- BBH-02400: [web3] High bug in - found by Driver worth 20K ([web3](volumes/web3.md))

## Fee-on-transfer token draining DEX liquidity
- BBH-02401: [web3] $10k Bug Bounty on DFX Finance ([web3](volumes/web3.md))

## Governance vote accounting manipulation freezing funds
- BBH-02402: [web3] Critical bug in Beluga Protocol found by MiloTruck ([web3](volumes/web3.md))

## Staking share precision-loss theft
- BBH-02403: [web3] Informational bug in GYSR found by MiloTruck ([web3](volumes/web3.md))

## L2 sequencer rate-limit censorship via cross-chain replay
- BBH-02404: [web3] Optimism Censorship Bug Disclosure ([web3](volumes/web3.md))

## Bridge double-mint via malicious token callback
- BBH-02405: [web3] L2 WormholeGateway Vulnerability Post-Mortem ([web3](volumes/web3.md))

## MLOps attack surface — malicious models, datasets, and unauthenticated pipelines
- BBH-02590: From MLOps to MLOops: Exposing the Attack Surface of Machine Learning Platforms ([recon-methodology](volumes/recon-methodology.md))

## SAML authentication bypass via unsigned response tampering
- BBH-02647: SAML Authentication Bypass Leading to Admin Panel Access ([auth-session](volumes/auth-session.md))

## First-party token theft via Facebook Login for Devices abuse
- BBH-02653: Stealing First Party Access Token of Facebook Users: Meta Bug Bounty ([auth-session](volumes/auth-session.md))

## Brute-forceable password reset token with no rate limiting
- BBH-02661: Unlocking the Weak Spot: Exploiting Insecure Password Reset Tokens ([auth-session](volumes/auth-session.md))

## HTTP parsing discrepancy attacks via guided differential fuzzing (Gudifu)
- BBH-02667: Gudifu: Guided Differential Fuzzing for HTTP Request Parsing Discrepancies ([recon-methodology](volumes/recon-methodology.md))

## RCE via Groovy script filter in Kafka UI
- BBH-02677: 3 ways to get Remote Code Execution in Kafka UI ([rce](volumes/rce.md))

## JNDI injection RCE via Tomcat MemoryUserDatabaseFactory path manipulation
- BBH-02682: JNDI Injection Remote Code Execution via Path Manipulation in MemoryUserDatabaseFactory ([rce](volumes/rce.md))

## Electron RCE via PDF.js font injection chained to IPC BrokerBridge
- BBH-02706: Evernote RCE: From PDF.js font-injection to All-platform Electron exposed ipcRenderer with listened BrokerBridge Remote-Code Execution ([rce](volumes/rce.md))

## Gogs argument injection and file deletion escalated to RCE via Git repo confusion
- BBH-02711: Securing Developer Tools: Unpatched Code Vulnerabilities in Gogs (2/2) ([recon-methodology](volumes/recon-methodology.md))

## Pre-auth RCE via unauthenticated WCF WriteDataFile path traversal in WhatsUp Gold
- BBH-02717: WhatsUp Gold Pre-Auth RCE WriteDataFile Primitive (CVE-2024-4883) ([rce](volumes/rce.md))

## Pre-auth RCE via SSRF-driven file write in WhatsUp Gold recurring reports
- BBH-02718: WhatsUp Gold Pre-Auth RCE GetFileWithoutZip Primitive (CVE-2024-4885) ([rce](volumes/rce.md))

## Universal code execution via browser extension message chaining to native messaging
- BBH-02721: Universal Code Execution by Chaining Messages in Browser Extensions ([rce](volumes/rce.md))

## Role deletion bypass via PATCH then DELETE
- BBH-02724: How I Discovered Authentication Bypass That Blocks Users from Accessing the Website ? ([auth-session](volumes/auth-session.md))

## Unauthenticated RCE via signal handler race in OpenSSH (regreSSHion)
- BBH-02743: regreSSHion: Remote Unauthenticated Code Execution Vulnerability in OpenSSH server ([rce](volumes/rce.md))

## Unauthenticated RCE via brute-forced password reset chained to demo-mode command injection in Logsign
- BBH-02744: Getting Unauthenticated Remote Code Execution On The Logsign Unified Secops Platform ([rce](volumes/rce.md))

## Unauthenticated path traversal to Jinja SSTI RCE in Docassemble
- BBH-02745: CVE-2024-27292: docAssembling exploits for RCE ([rce](volumes/rce.md))

## iOS OAuth code theft via URL scheme hijacking in ASWebAuthenticationSession
- BBH-02777: Mobile OAuth Attacks - iOS URL Scheme Hijacking Revamped ([auth-session](volumes/auth-session.md))

## macOS privileged helper XPC abuse to root
- BBH-02787: How Twitch Helper Can Be Used for Privilege Escalation ([idor-access](volumes/idor-access.md))

## Zoom session takeover via cookie tossing XSS and OAuth Dirty Dancing
- BBH-02792: Zoom Session Takeover - Cookie Tossing Payloads, OAuth Dirty Dancing, Browser Permissions Hijacking, and WAF abuse ([auth-session](volumes/auth-session.md))

## macOS PackageKit zshenv privilege escalation
- BBH-02799: CVE-2024-27822: macOS PackageKit Privilege Escalation ([idor-access](volumes/idor-access.md))

## Windows RPC cache collision plus DLL hijack to SYSTEM
- BBH-02811: Cache Me If You Can: Local Privilege Escalation in Zscaler Client Connector (CVE-2023-41973) ([idor-access](volumes/idor-access.md))

## IDOR account takeover via timestamp-only token validation
- BBH-02851: How I was able to discover ATO Via IDOR vulnerability ([idor-access](volumes/idor-access.md))

## Unauthenticated JMX to root via MLet
- BBH-02855: Local Privilege Escalation Vulnerability in Ant Media Server (CVE-2024-32656) ([idor-access](volumes/idor-access.md))

## VirtualBox log rotation junction attack to SYSTEM
- BBH-02856: CVE-2024-21111 – Local Privilege Escalation in Oracle VirtualBox ([idor-access](volumes/idor-access.md))

## OAuth signup email parameter takeover (0-click ATO)
- BBH-02891: Oauth Misconfiguration Leads to 0-Click ATO ([auth-session](volumes/auth-session.md))

## IDOR bypass via method override and body/path ID confusion
- BBH-02905: Bypassing an IDOR A couple of times — $$$$ ([idor-access](volumes/idor-access.md))

## Pre-auth admin creation via path traversal auth bypass
- BBH-02911: Broken access control in GoAnywhere Admin portal ([idor-access](volumes/idor-access.md))

## Session hijacking via shared signing secret across sibling sites
- BBH-02924: Securing the Computer Security Course: Discovering a Session Hijacking Vulnerability in EPFL's COM-301 Website ([auth-session](volumes/auth-session.md))

## GitHub Actions worm via dependency tree and repojacking
- BBH-03315: The GitHub Actions Worm: Compromising GitHub Repositories Through the Actions Dependency Tree ([cloud-supply](volumes/cloud-supply.md))

## Azure Function App master key decryption via Storage Account
- BBH-03399: What the Function: Decrypting Azure Function App Keys  ([cloud-supply](volumes/cloud-supply.md))

## Synology QuickConnect device impersonation and credential theft
- BBH-03404: A Pain in the NAS: Exploiting Cloud Connectivity to PWN your NAS: Synology DS920+ Edition ([cloud-supply](volumes/cloud-supply.md))

## WD MyCloud device impersonation via GUID enumeration and tunnel theft
- BBH-03405: A Pain in the NAS: Exploiting Cloud Connectivity to PWN your NAS: WD PR4100 Edition ([cloud-supply](volumes/cloud-supply.md))

## Client-side desync on Azure Front Door
- BBH-03428: Knocking on the Front Door (client side desync attack on Azure CDN) ([cloud-supply](volumes/cloud-supply.md))

## GitHub OIDC trust policy misconfiguration allowing any repo to assume AWS roles
- BBH-03438: No keys attached: Exploring GitHub-to-AWS keyless authentication flaws ([cloud-supply](volumes/cloud-supply.md))

## AWS WAF bypass via duplicate JSON keys and Unicode escapes
- BBH-03440: AWS WAF Bypass: invalid JSON object and unicode escape sequences ([cloud-supply](volumes/cloud-supply.md))

## Cloud account hijack via malicious PR to cloud CI/CD builds
- BBH-03445: Hijacking Cloud CI/CD Systems for Fun and Profit ([cloud-supply](volumes/cloud-supply.md))

## Cross-VPC exposure via EKS VPC CNI IAM over-permission
- BBH-03461: Absuing Amazon VPC CNI Plugin For Kubernetes ([cloud-supply](volumes/cloud-supply.md))

## SSRF to cloud metadata via wkhtmltopdf and Host header injection
- BBH-03503: Chaining for Critical: Unauthorized to Cloud Administrator ([cloud-supply](volumes/cloud-supply.md))

## XSS in href attribute chained to OAuth code theft
- BBH-03627: Breaking TikTok: Our Journey to Finding an Account Takeover Vulnerability ([ato](volumes/ato.md))

## Misconfigured Lotus Domino server exposing PII and AD data
- BBH-03629: How a misconfigured Lotus Domino Server can lead to Disclosure of PII Data of Employees, Configuration Details about the Active Directory, etc ([info-disclosure](volumes/info-disclosure.md))

## ASP.NET Trace.axd exposing credentials
- BBH-03656: Ericsson Sensitive Data Exposure via Trace.axd ([info-disclosure](volumes/info-disclosure.md))

## IPv6 DNS takeover via mitm6 with NTLM relay
- BBH-03719: IPv6 DNS Takeover via mitm6 (Write Up) ([ato](volumes/ato.md))

## CSS injection keylogger via postMessage
- BBH-03724: CSS Injection via PostMessages to stealing Credit Card Info ([csrf](volumes/csrf.md))

## EMF color space OOB read leaking memory via WebDAV/SMB
- BBH-03734: The Art of Information Disclosure: A Deep Dive into CVE-2022-37985, a Unique Information Disclosure Vulnerability in Windows Graphics Component ([info-disclosure](volumes/info-disclosure.md))

## Auth bypass via semicolon path trick on Grails Spring Security
- BBH-03802: A Big company Admin Panel takeover $4500 ([ato](volumes/ato.md))

## Post-account takeover via dual IdP email reuse
- BBH-03843: Post Account Takeover? Account Takeover of Internal Tesla Accounts ([info-disclosure](volumes/info-disclosure.md))

## Exposed .git directory leaking database credentials
- BBH-03852: Lenovo database of root user credentials exposed ([info-disclosure](volumes/info-disclosure.md))






























- BBH-01509: From CTFs to Bug Bounty Booty ([misc](volumes/misc.md))

## AAD multi-tenant misconfiguration leading to CMS takeover and XSS
- BBH-03870: BingBang: The AAD misconfiguration that led to Bing.com results manipulation and account takeover explained ([ato](volumes/ato.md))

## curl @ file-read via copy-as-curl command
- BBH-03876: The curl quirk that exposed Burp Suite & Google Chrome ([info-disclosure](volumes/info-disclosure.md))

## OTP verification email swap to victim account
- BBH-03888: Story of a Beautiful Account Takeover. ([ato](volumes/ato.md))

## Pre-account takeover via unverified email change
- BBH-03936: Account Takeover: An Epic Bug Bounty Story ([ato](volumes/ato.md))

## Reflected XSS in href attribute via javascript scheme bypass
- BBH-03941: Rxss inside href attribute - Bypassing lots of weird checks to takeover accounts! ([ato](volumes/ato.md))

## Account takeover via login response manipulation and user_id leak
- BBH-03956: [Account Takeover] Don’t Send a Message to anyone Before Reading This [External Audit] ([ato](volumes/ato.md))

## Unauthenticated production API via dev app tampering
- BBH-03964: Insecure Toyota CRM exposed Mexican customer information ([info-disclosure](volumes/info-disclosure.md))

## Sensitive data in JavaScript files
- BBH-03972: JS file enumeration for bug bounty hunters ([info-disclosure](volumes/info-disclosure.md))

## CORS misconfiguration on internal networks via typosquatting
- BBH-04251: Bypass firewalls with of-CORs and typo-squatting ([csrf](volumes/csrf.md))

## Unauthenticated IDOR leaking password hashes via SSO API
- BBH-04317: Unprotected API endpoint at HAwebsso.nl leads to data leak of +15k medical doctor usernames & password hashes ([graphql-api](volumes/graphql-api.md))

## CORS plus HTTP override headers leading to XST
- BBH-04401: Exploiting CORS Misconfigurations ([csrf](volumes/csrf.md))

## Header spoofing via GraphQL batching
- BBH-04426: Header spoofing via a hidden parameter in Facebook Batch GraphQL APIs ([graphql-api](volumes/graphql-api.md))

## Cookieless CSRF against REST API leading to admin takeover
- BBH-04484: Compromising Plesk Via Its REST API ([graphql-api](volumes/graphql-api.md))

## CSRF account deletion via token reuse and Referer check bypass
- BBH-04495: CSRF Leads to Delete User Account ([csrf](volumes/csrf.md))

## HTML Sanitizer bypass via SVG use element
- BBH-05061: Bypassing Firefox's HTML Sanitizer API ([graphql-api](volumes/graphql-api.md))

## OAuth credentials hardcoded in Android app
- BBH-05340: Write Up – Finapi (Open Banking API) Oauth Credentials Exposed In Plain Text In Android App ([graphql-api](volumes/graphql-api.md))

## Unauthenticated GraphQL user enumeration
- BBH-05436: CVE-2021-4191: GitLab GraphQL API User Enumeration (FIXED) ([graphql-api](volumes/graphql-api.md))

## Stored XSS in Moodle feedback leading to blind SSRF
- BBH-05819: Moodle - Stored XSS and blind SSRF possible via feedback answer text ([ssrf](volumes/ssrf.md))

## Time-based SQLi in header to RCE via xp_cmdshell
- BBH-05829: How I Escalated a Time-Based SQL Injection to RCE ([sqli](volumes/sqli.md))

## Pre-auth SSRF on Exchange to full mailbox access
- BBH-05860: Pre-Auth SSRF To Full MailBox Access (Microsoft Exchange Server Exploit) ([ssrf](volumes/ssrf.md))

## Blind SSRF revealing origin IP behind Cloudflare, chained to SQLi
- BBH-05977: SSRF External Service Interaction for Find Real IP CloudFlare and Leads to SQL Injection ([ssrf](volumes/ssrf.md))

## ATO via injected email parameter on profile update
- BBH-06021: Simple HTML Injection to $250 ([nosql-injection](volumes/nosql-injection.md))

## Blind SSRF in URL validator via redirect chaining
- BBH-06027: Blind SSRF in URL Validator ([ssrf](volumes/ssrf.md))

## Messenger message modification via message_id reuse
- BBH-06048: Facebook Messenger for android indirect thread deletion vulnerability. ([mobile](volumes/mobile.md))

## SSRF via Telegram link preview abused for DoS
- BBH-06074: Telegram Report: SSRF leads to DOS attack [Reports that didn't make it] ([ssrf](volumes/ssrf.md))

## Xiaomi app WebView hijacking and JS bridge abuse
- BBH-06098: Hacking Xiaomi'S Android Apps - Part 1 ([mobile](volumes/mobile.md))

## Blind SQLi found via manual browsing and Burp history
- BBH-06109: How I found Blind SQL Injection just by browsing and getting a unique URL ([sqli](volumes/sqli.md))

## Stored HTML injection in Chrome profile name (rejected, local-only)
- BBH-06167: HTML Injection and a dream in Google Chrome for Linux (Write Up) ([nosql-injection](volumes/nosql-injection.md))

## Unauthenticated SSRF via GitLab CI Lint remote includes
- BBH-06173: Unauthenticated Gitlab SSRF ([ssrf](volumes/ssrf.md))

## CRLF injection to X-Accel-Redirect file disclosure (Synology NAS)
- BBH-06210: CVE-2021-29084: Exploiting CRLF Header Injection in Synology NAS for Unauthenticated File Downloads ([nosql-injection](volumes/nosql-injection.md))

## ATO via reflected iframe injection and phishing login form
- BBH-06215: Account Takeover via iFrame Injection ([nosql-injection](volumes/nosql-injection.md))

## Time-based blind SQLi in Android app JSON API
- BBH-06238: Time-Based SQL Injection to Dumping the Database ([sqli](volumes/sqli.md))

## Facebook Page role lockout via account deactivation
- BBH-06312: Page Owners Can’t remove or change page roles of deactivated users (or if Attacker blocks the page owner) in Facebook Lite, Facebook for Android and touch.facebook.com ([mobile](volumes/mobile.md))

## Facebook internal mobile builds via mobile_builds endpoint
- BBH-06378: Download Facebook internal mobile builds ([mobile](volumes/mobile.md))

## Stored HTML injection in email notifications via signatory name
- BBH-06837: Not a fancy bug, just HTML Injection in Clause - clause.io (Write Up) ([nosql-injection](volumes/nosql-injection.md))

## ESI injection via implementation-specific features (inline fragment, XSLT RCE, Host header SSRF)
- BBH-06852: ESI Injection Part 2: Abusing specific implementations ([nosql-injection](volumes/nosql-injection.md))

## LFI in shared cloud platform affecting multiple tenants
- BBH-07024: One Cloud-based Local File Inclusion = Many Companies affected ([upload-traversal](volumes/upload-traversal.md))

## Arbitrary file upload in Google Nest exposing customer data
- BBH-07065: Arbitary File Upload Vulnerability in Google Nest (Write Up) ([upload-traversal](volumes/upload-traversal.md))

## Application DoS via overlong string input
- BBH-00705: Long String DoS ([misc](volumes/misc.md))

## Unreleased product data via cookie tampering and unauthorised API parameter
- BBH-00713: Hunting Tesla Model Y Secrets in the Parts Catalog ([misc](volumes/misc.md))

## CSRF-driven host discovery via Jira POP3 test connection (CVE-2019-20099)
- BBH-00714: Exploiting Jira for Host Discovery ([misc](volumes/misc.md))

## XXE chained with Zip Slip to web shell via custom file upload
- BBH-00716: A Tale of Two Formats: Exploiting Insecure XML and ZIP File Parsers to Create a Web Shell ([misc](volumes/misc.md))

## Self-XSS in Google Translate input
- BBH-00718: My First Bounty From Google. ([misc](volumes/misc.md))

## Billing credit via replayed plan-change request
- BBH-00720: Plan Change Logic in Google Fiber (Webpass) ([misc](volumes/misc.md))

## Rounding error in linear pool drained via flash swap
- BBH-02406: [web3] Balancer Rounding Error Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Sep, 2023 | Medium ([web3](volumes/web3.md))

## Audit fix regression in debt auction
- BBH-02407: [web3] A bug in RAI found by vnmrtz.eth ([web3](volumes/web3.md))

## XSS via NFT provider redirect to WalletConnect abuse
- BBH-02410: [web3] None bug in Ocean Protocol found by merkle_bonsai ([web3](volumes/web3.md))

## Ocean Protocol DDO file confusion
- BBH-02411: [web3] Critical bug in Ocean Protocol found by merkle_bonsai ([web3](volumes/web3.md))

## Unrestricted token setter freezes staked funds
- BBH-02412: [web3] Critical bug in Talent Protocol found by okkothejawa & 𝗌𝗂𝗀𝗁 ([web3](volumes/web3.md))

## Argument injection to RCE in Gogs SSH server
- BBH-02732: Securing Developer Tools: Unpatched Code Vulnerabilities in Gogs (1/2) ([recon-methodology](volumes/recon-methodology.md))

## Prompt injection to RCE via LLM-generated code execution
- BBH-02752: When Prompts Go Rogue: Analyzing a Prompt Injection Code Execution in Vanna.AI ([rce](volumes/rce.md))

## Path traversal to RCE in AI inference server
- BBH-02760: Probllama: Ollama Remote Code Execution Vulnerability (CVE-2024-37032) – Overview and Mitigations ([rce](volumes/rce.md))

## Invite-flow name injection locking victims out of registration
- BBH-02763: New 100$ Bug in My Methodology! ([recon-methodology](volumes/recon-methodology.md))

## Patch bypass SQLi to RCE via mass assignment and plugin LFI
- BBH-02769: From a GLPI patch bypass to RCE ([rce](volumes/rce.md))

## Preauth RCE in AI inference server via log config
- BBH-02771: Preauth RCE on NVIDIA Triton Server ([rce](volumes/rce.md))

## XSS plus path traversal to RCE in mail server
- BBH-02774: Re-moo-te Code Execution in Mailcow: Always Sanitize Error Messages ([rce](volumes/rce.md))

## glibc iconv overflow to RCE in Roundcube via direct iconv()
- BBH-02778: Iconv, Set The Charset To RCE: Exploiting The Glibc To Hack The PHP Engine (Part 2) ([rce](volumes/rce.md))

## Terminal escape sequence injection to RCE in iTerm2
- BBH-02780: Abusing title reporting and tmux integration in iTerm2 for code execution ([rce](volumes/rce.md))

## CloudTrail bypass via AWS non-production endpoints
- BBH-02806: Non-Production Endpoints as an Attack Surface in AWS ([recon-methodology](volumes/recon-methodology.md))

## glibc iconv overflow to RCE via php://filter file read
- BBH-02810: Iconv, Set The Charset To RCE: Exploiting The Glibc To Hack The PHP Engine (Part 1) ([rce](volumes/rce.md))

## Command injection via URL parameter in shell command
- BBH-02814: Wikimedia/svgtranslate 2.0.1 Remote Code Execution ([rce](volumes/rce.md))

## URL scheme argument injection to RCE in terminal emulators
- BBH-02818: Abusing url handling in iTerm2 and Hyper for code execution ([rce](volumes/rce.md))

## Open Docker registry exposing source code and API keys
- BBH-02852: How A Blackbox Target Turned To Whitebox With Recon ([recon-methodology](volumes/recon-methodology.md))

## Mass recon pipeline exposing database credentials
- BBH-02862: How i Find Database Credentials via Mass Recon & Recon Scoping on Gcash ([recon-methodology](volumes/recon-methodology.md))

## Cloud CLI leaking serverless secrets into build logs
- BBH-02871: LeakyCLI: AWS and Google Cloud Command-Line Tools Can Expose Sensitive Credentials in Build Logs ([recon-methodology](volumes/recon-methodology.md))

## Predictable time-based reset token to account takeover
- BBH-02895: Unsecure time-based secret and Sandwich Attack - Analysis of my research and release of the “Reset Tolkien” tool ([recon-methodology](volumes/recon-methodology.md))

## Subdomain fuzzing to twin host, redirect bypass to RCE
- BBH-02912: Subdomain Fuzzing worth 35k bounty! ([recon-methodology](volumes/recon-methodology.md))

## SSO login bypass via client-side authorization and exposed API key
- BBH-02928: Angular-ing for AuthZ, Problematic anti-patterns in Single Sign On Systems ([idor-access](volumes/idor-access.md))

## Auth bypass via jsp parameter in TeamCity
- BBH-02932: CVE-2024-27198 and CVE-2024-27199: JetBrains TeamCity Multiple Authentication Bypass Vulnerabilities ([auth-session](volumes/auth-session.md))

## Terraform state tampering for pipeline code execution
- BBH-02938: Hacking Terraform State for Privilege Escalation ([idor-access](volumes/idor-access.md))

## Automated monitoring catching exposed internal portal with default credentials
- BBH-02947: How Automation Detected Default Admin Credential Worth $500 ([recon-methodology](volumes/recon-methodology.md))

## Auth bypass via DOCUMENT_ROOT file disclosure on TP-Link cameras
- BBH-02949: SSD Advisory – TP-LINK NCXXX Authentication Bypass ([auth-session](volumes/auth-session.md))

## Privilege escalation by fuzzing object codes on a generic search API
- BBH-02971: How I Got Multiple Privilege Escalations - The Easy Trick? ([idor-access](volumes/idor-access.md))

## Azure HDInsight privilege escalation via Oozie XXE and Ambari JDBC injection
- BBH-02983: Azure HDInsight: The Sequel – Unveiling 3 New Vulnerabilities That Could Have Led to Privilege Escalations and Denial of Service ([idor-access](volumes/idor-access.md))

## Email verification bypass via stale tab and HTML injection in support emails
- BBH-02994: Misconfiguration lead to company identity theft via bypass email verification. ([auth-session](volumes/auth-session.md))

## Auth bypass via SAML signature SSRF to internal REST server
- BBH-02998: Auth Bypass Round Two ([auth-session](volumes/auth-session.md))

## Auth bypass via path traversal to initial setup page
- BBH-03041: CVE-2024-0204: Fortra GoAnywhere MFT Authentication Bypass Deep-Dive ([auth-session](volumes/auth-session.md))

## Linux kernel n_gsm race-condition UAF to root via GSM mux restart
- BBH-03075: Linux Kernel GSM Multiplexing Race Condition Local Privilege Escalation Vulnerability (CVE-2023-6546) ([idor-access](volumes/idor-access.md))

## WAF bypass via unfiltered DOM event (onbeforetoggle XSS)
- BBH-03100: Fuzzing and Bypassing the AWS WAF ([recon-methodology](volumes/recon-methodology.md))

## Persistent access via non-Gmail Google account on corporate email
- BBH-03158: Google OAuth is broken (sort of) ([auth-session](volumes/auth-session.md))

## OAuth login via unverified client-supplied email
- BBH-03166: How OAuth Implicit Flow Led To Hundreds Of User Accounts Being Accessed?  ([auth-session](volumes/auth-session.md))

## OAuth account takeover via custom URL scheme hijacking
- BBH-03170: One Scheme to Rule Them All: OAuth Account Takeover ([auth-session](volumes/auth-session.md))

## OAuth code theft via reverse proxy and state path traversal
- BBH-03206: Hijacking OAuth Code via Reverse Proxy for Account Takeover ([auth-session](volumes/auth-session.md))

## AWS takeover via leaked credentials and CloudFormation abuse
- BBH-03516: How Abusing AWS CloudFormation Led to a Total Takeover of an AWS Environment ([cloud-supply](volumes/cloud-supply.md))

## Container-to-cluster takeover in Azure Service Fabric
- BBH-03559: Gaps in Azure Service Fabric’s Security Call for User Vigilance ([cloud-supply](volumes/cloud-supply.md))

## Domain Admin via Cloud Kerberos Trust SID rewriting
- BBH-03599: Obtaining Domain Admin from Azure AD by abusing Cloud Kerberos Trust ([cloud-supply](volumes/cloud-supply.md))

## Kubernetes load balancer bypass via direct node access
- BBH-03603: Kubernetes pentest — Bypassing load balancer ([cloud-supply](volumes/cloud-supply.md))

## Confused deputy via unvalidated OAuth code in CASB integrations
- BBH-03608: Confused Deputy Vulnerability in Cloudflare CASB ([cloud-supply](volumes/cloud-supply.md))

## EKS cluster takeover via metadata service and node role
- BBH-03628: AWS Chain Attack- Thousands of Vulnerable EKS Clusters ([cloud-supply](volumes/cloud-supply.md))

## Docker Desktop extension command injection and persistence
- BBH-03642: an offensive look at docker desktop extensions ([cloud-supply](volumes/cloud-supply.md))

## Exam/lab breakout via EC2 metadata and user-data
- BBH-03660: Unintended Path to Exam Domination - AWS EC2 Meta-Data ([cloud-supply](volumes/cloud-supply.md))

## DNS takeover via lame delegation mining
- BBH-03988: Mining Takeovers for Fun and Profit ([ato](volumes/ato.md))

## Broken-link hijacking and CDN takeover
- BBH-03996: Broken links hijacking and CDN takeover ([ato](volumes/ato.md))

## Account takeover via OAuth/password registration collision
- BBH-04012: Account Takeover worth of $5 ([ato](volumes/ato.md))

## Full business takeover via physical network access and password spraying
- BBH-04090: A tale of a full Business Takeover — Red Team Diaries ([ato](volumes/ato.md))

## Account takeover via hidden href parameter in magic login link
- BBH-04092: HubSpot Full Account Takeover in Bug Bounty ([ato](volumes/ato.md))

## PII enumeration via unauthenticated user-search API
- BBH-04096: Information disclosure or GDPR breach? A Google tale… ([info-disclosure](volumes/info-disclosure.md))

## PII leak by omitting the password field at login
- BBH-04126: A weird bug that leaked PII ([info-disclosure](volumes/info-disclosure.md))

## Mass account takeover via 2FA bypass with user-ID parameter
- BBH-04144: Mass Account takeover by bypassing 2 FA ([ato](volumes/ato.md))

## Facebook account takeover via postMessage origin check bypass in Canvas Compat
- BBH-04157: Account Takeover in Canvas Apps served in Comet due to failure in Cross-Window-Message Origin validation ([ato](volumes/ato.md))

## Phishing via user-defined SAML IdP URL and internal mailing lists
- BBH-04219: Exploiting Application Logic to Phish Internal Mailing Lists ([info-disclosure](volumes/info-disclosure.md))

## CSRF via redirectable captcha form action
- BBH-04581: Facebook SMS Captcha Was Vulnerable to CSRF Attack ([csrf](volumes/csrf.md))

## Zero-click account deletion via CSRF chained with stored HTML injection
- BBH-04640: CSRF Attack — 0 click account delete - 1st write-up ([csrf](volumes/csrf.md))

## CSRF chain minting an admin account via emailed credentials
- BBH-04731: Bug Bounty - Cross-site request forgery is a thing ([csrf](volumes/csrf.md))

## CSRF protection bypass in csurf via cookie tossing and self-minted tokens
- BBH-04805: CSRF Vulnerability In The NodeJS Ecosystem ([csrf](volumes/csrf.md))

## OAuth redirect_uri traversal chained with wildcard postMessage token leak
- BBH-05462: OAuth and PostMessage - Chaining misconfigurations for your access token. ([csrf](volumes/csrf.md))

## Same-site CSRF against Grafana via Content-Type smuggling
- BBH-05512: CVE-2022-21703: cross-origin request forgery against Grafana ([csrf](volumes/csrf.md))

## NGINX Plus API exposure via secondary-context path traversal with write access
- BBH-05619: Breaking Parser Logic: Gain Access To NGINX Plus API — Read/Write Upstreams. ([graphql-api](volumes/graphql-api.md))

## Authenticated path traversal in Grafana plugin markdown API
- BBH-05675: GHSL-2021-1053: Path traversal in Grafana REST API - CVE-2021-43813, CVE-2021-43815 ([graphql-api](volumes/graphql-api.md))

## Internal CrowdTangle deletion API exposed via public GraphQL query
- BBH-06038: Access to CrowdTangle Deletion Framework API ([graphql-api](volumes/graphql-api.md))

## Deterministic unsalted card encryption exposed via GraphQL enabling rainbow-table recovery
- BBH-06157: Cracking Encrypted Credit Card Numbers Exposed By API ([graphql-api](volumes/graphql-api.md))

## SSRF via leaked endpoint to AWS metadata
- BBH-06196: How Github recon help me to find NINE FULL SSRF Vulnerability with AWS metadata access ([ssrf](volumes/ssrf.md))

## SSRF to AWS metadata to user PII
- BBH-06209: Escalating SSRF to Accessing all user PII information by aws metadata ([ssrf](volumes/ssrf.md))

## NoSQL injection via MongoDB operators
- BBH-06240: NoSQL Injections in Rocket.Chat 3.12.1: How A Small Leak Grounds A Rocket ([sqli](volumes/sqli.md))

## SQL injection in JSON API field
- BBH-06249: MSSQL Injection In JSON Request ([sqli](volumes/sqli.md))

## SSRF chained with open redirect to AWS metadata
- BBH-06311: AWS internal metadata accessed through SSRF by Chaining an Open Redirect bug ([ssrf](volumes/ssrf.md))

## SSRF via CFML file functions treating URLs as paths
- BBH-06316: SSRF in ColdFusion/CFML Tags and Functions ([ssrf](volumes/ssrf.md))

## SQL injection WAF bypass with MySQL comments
- BBH-06339: Fun sql injection — mod_security bypass ([sqli](volumes/sqli.md))

## CSRF on YouTube Leanback API leaking private and unlisted videos via fake TV
- BBH-06361: CSRF in YouTube Leanback API ([graphql-api](volumes/graphql-api.md))

## MDM account enumeration via hardcoded keys and lockout oracle
- BBH-06396: MobileIron MDM Contains Static Key Allowing Account Enumeration ([mobile](volumes/mobile.md))

## Time-based blind SQL injection probe
- BBH-06419: How I Found Sql Injection on 8x8 , Cengage,Comodo,Automattic,20 company ([sqli](volumes/sqli.md))

## Address bar spoofing in mobile browser via port redirect and reload
- BBH-06446: Microsoft Edge Browser For IOS - Address Bar Spoofing Vulnerability ([mobile](volumes/mobile.md))

## SQL injection via archived URLs to admin access
- BBH-06455: Admin Panel Accessed Via SQL Injection… (Ezy Boooom…😅) ([sqli](volumes/sqli.md))

## Predictable OTP via Math.random and race condition
- BBH-06483: Is Math.random() Safe? from missing rate limit to bypass 2fa and possible sqli ([sqli](volumes/sqli.md))

## Internal deeplink launch via unvalidated intent extra in Facebook for Android
- BBH-06556: Launching Internal & Non-Exported Deeplinks On Facebook ([mobile](volumes/mobile.md))

## Request forgery via deeplink path traversal in mobile apps
- BBH-06608: Exploiting new-era of Request forgery on mobile applications ([mobile](volumes/mobile.md))

## Address bar spoofing in mobile browsers
- BBH-06635: Multiple Address Bar Spoofing Vulnerabilities In Mobile Browsers ([mobile](volumes/mobile.md))

## LAN intent triggering via malicious SSDP response in Firefox for Android
- BBH-06647: Firefox for Android: LAN Based Intent Triggering ([mobile](volumes/mobile.md))

## VPN bypass via pre-existing connections surviving in iOS
- BBH-06731: VPN bypass vulnerability in Apple iOS ([mobile](volumes/mobile.md))

## Cross-image data leak via progressive JPEG splicing in Reddit Android app
- BBH-06794: Android Reddit App leaks images ([mobile](volumes/mobile.md))

## Use-after-free race in Android MediaCasService ClearKey plugin (CVE-2018-9539)
- BBH-06893: CVE-2018-9539: Use-after-free vulnerability in privileged Android service ([mobile](volumes/mobile.md))

## IAST-assisted discovery of JIRA META-INF exposure (CVE-2019-8442)
- BBH-00737:  How I Made $600 in Bug Bounty in 15 Minutes with Contrast CE – CVE- 2019-8442  ([misc](volumes/misc.md))

## Short-link hijack via missing authorization on link mapping
- BBH-00740: Hijacking shared report links in Google Data Studio ([misc](volumes/misc.md))

## WhatsApp Desktop file read via chained XSS (CVE-2019-18426)
- BBH-00743: Critical Security Flaw Found in WhatsApp Desktop Platform Allowing Cybercriminals Read From The File System Access ([misc](volumes/misc.md))

## Stored XSS via MIME sniffing
- BBH-01194: Is MIME Sniffing XSS a real thing? [The story of weird Google bug bounties] ([xss](volumes/xss.md))

## Wormable stored XSS via Twitter cards and JSONP CSP bypass
- BBH-01204: Tale of a Wormable Twitter XSS ([xss](volumes/xss.md))

## Reflected XSS executed by Googlebot to poison search index
- BBH-01206: XSS attacks on Googlebot allow search index manipulation ([xss](volumes/xss.md))

## Reflected XSS to admin account creation
- BBH-01209: From Reflected XSS to Account Takeover — Showing XSS Impact ([xss](volumes/xss.md))

## Stored XSS exfiltrating localStorage session token
- BBH-01217: Stealing local storage data through XSS ([xss](volumes/xss.md))

## Stored XSS in poll via polyglot
- BBH-01238: Just 5 minute to get my 2nd stored XSS on Edmodo.com ([xss](volumes/xss.md))

## ZK-circuit soundness bug via unconstrained linear combination
- BBH-02413: [web3] Uncovering a zk-EVM Soundness Bug in zkSync Era. During our security research on zk-rollups… | by ChainLight | Sep, 2023 | Medium ([web3](volumes/web3.md))

## Staking accounting desync via skipped checkpoint
- BBH-02414: [web3] Critical bug in Tranchess found by Flora worth 200K ([web3](volumes/web3.md))

## Bribe balance inflation via silent no-op withdraw
- BBH-02415: [web3] High bug in Retro+Thena+`unknown protocol` found by deadrosesxyz ([web3](volumes/web3.md))

## Integer truncation in EVM precompile drains liquidity pool
- BBH-02416: [web3] Finding a Critical Vulnerability in Astar Network's dApp Staking ([web3](volumes/web3.md))

## Cross-chain bridge halt via nonce desync and supply overflow
- BBH-02417: [web3] Cronos Gravity Bridge Bugs ([web3](volumes/web3.md))

## Yul not vs iszero logic bug
- BBH-02418: [web3] Low bug in Nomad found by Nikita Stupin ([web3](volumes/web3.md))

## Unvalidated Well address enables free token minting
- BBH-02419: [web3] Beanstalk: Insufficient Input Validation Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Jan, 2024 | Medium ([web3](volumes/web3.md))

## Prompt injection to RCE via LLM agent exec()
- BBH-02838: LLM Pentest: Leveraging Agent Integration For RCE ([rce](volumes/rce.md))

## Code injection via template expressions in .NET
- BBH-02849: Code Injection to RCE with .NET ([rce](volumes/rce.md))

## Authenticated command injection in Kemp LoadMaster
- BBH-02870: CVE-2024-2448: Authenticated Command Injection In Progress Kemp LoadMaster ([rce](volumes/rce.md))

## Unauthenticated command injection in Kemp LoadMaster
- BBH-02909: CVE-2024-1212: Unauthenticated Command Injection In Progress Kemp LoadMaster ([rce](volumes/rce.md))

## Out-of-bounds write in FortiGate SSL VPN chunked parser (CVE-2024-21762)
- BBH-02914: Two Bytes is Plenty: FortiGate RCE with CVE-2024-21762 ([rce](volumes/rce.md))

## RCE via malicious Lucee extension upload
- BBH-02915: I Love Lucee: Building Lucee Extensions for Remote Code Execution ([rce](volumes/rce.md))

## RCE via Outlook custom form sync and COM hijack (CVE-2024-21378)
- BBH-02923: CVE-2024-21378 — Remote Code Execution in Microsoft Outlook ([rce](volumes/rce.md))

## Unauthenticated RCE on Mitel IP phone via auth bypass and stack overflow (CVE-2024-31963–31967)
- BBH-02941: Exploiting embedded mitel phones for unauthenticated remote code execution ([rce](volumes/rce.md))

## RCE via Jiffle script injection in GeoServer (CVE-2022-24816)
- BBH-02975: How I Hacked the Dutch Government: Exploiting an Innocent Image for Remote Code Execution ([rce](volumes/rce.md))

## Pre-auth LFI to RCE via PEAR pearcmd config write in Form Tools
- BBH-02978: Form Tools Remote Code Execution: We Need To Talk About PHP ([rce](volumes/rce.md))

## Privileged service DACL reset via junction to SYSTEM
- BBH-03089: CVE-2024-20656 – Local Privilege Escalation in the VSStandardCollectorService150 Service ([idor-access](volumes/idor-access.md))

## Entra ID federation abuse via non-Global-Admin roles
- BBH-03101: Roles allowing to abuse Entra ID federation for persistence and privilege escalation ([idor-access](volumes/idor-access.md))

## Remote heap out-of-bounds write via malicious game model (CS:GO MDL parser)
- BBH-03106: Exploring Counter-strike: Global Offensive Attack Surface ([recon-methodology](volumes/recon-methodology.md))

## Android system-service fuzzing to privilege escalation
- BBH-03134: Hunting for Android Privilege Escalation with a 32 Line Fuzzer ([idor-access](volumes/idor-access.md))

## Client-side prototype pollution to XSS with manual gadget hunting
- BBH-03153: When not to rely on Automated Tools ([recon-methodology](volumes/recon-methodology.md))

## 0-click RCE in Frigate via CSRF + unsafe YAML deserialization (CVE-2023-45670)
- BBH-03168: Securing our home labs: Frigate code review ([recon-methodology](volumes/recon-methodology.md))

## Home Assistant team audit — OAuth token theft, companion-app XSS/CSRF, Supervisor SSRF
- BBH-03195: Securing our home labs: Home Assistant code review ([recon-methodology](volumes/recon-methodology.md))

## Mass assignment via argumentCollection in ColdFusion
- BBH-03208: Critical Variable Mass Assignment Vulnerability in Adobe ColdFusion (CVE-2023-44350) ([idor-access](volumes/idor-access.md))

## ChromeOS filesystem URL origin confusion to extension sandbox escape
- BBH-03215: Uncovering a crazy privilege escalation from Chrome extensions ([idor-access](volumes/idor-access.md))

## OAuth account takeover via unverified access token reuse
- BBH-03238: Oh-Auth - Abusing OAuth to take over millions of accounts ([auth-session](volumes/auth-session.md))

## OAuth account takeover via redirect URI path confusion / parameter pollution
- BBH-03243: OAuth 2.0 Redirect URI Validation Falls Short, Literally ([auth-session](volumes/auth-session.md))

## Building custom research scanners (race-condition detection via single-packet attack)
- BBH-03264: How to build custom scanners for web security research automation ([recon-methodology](volumes/recon-methodology.md))

## OAuth account takeover via unverified email claim (nOAuth)
- BBH-03268: nOAuth: Account Takeover via Microsoft Oauth ([auth-session](volumes/auth-session.md))

## SAML authentication bypass via forged response / signature check failure
- BBH-03291: How to break SAML if I have paws? ([auth-session](volumes/auth-session.md))

## 2FA bypass via password reset clearing 2FA
- BBH-03295: Tricky 2FA Bypass Leads to 4 digit Bounty $$$$ ([auth-session](volumes/auth-session.md))

## Subdomain takeover via dangling CNAME to Ideanote
- BBH-03343: Again? Subdomain takeover via ideanote.io ([recon-methodology](volumes/recon-methodology.md))

## IoT firmware 0-day discovery with Shambles (BOF and command injection)
- BBH-03376: Shambles: The Next-Generation IoT Reverse Engineering Tool to Discover 0-Day Vulnerabilities ([recon-methodology](volumes/recon-methodology.md))

## 2FA bypass via cross-product phone number transfer
- BBH-03380: Bypass Two-Factor Authentication of Facebook Accounts ($25,300) ([auth-session](volumes/auth-session.md))

## IIS auth bypass via cookieless session path confusion
- BBH-03410: Cookieless DuoDrop: IIS Auth Bypass & App Pool Privesc in ASP.NET Framework (CVE-2023-36899 & CVE-2023-36560) ([auth-session](volumes/auth-session.md))

## Internal SaaS access via email-gateway link unfurling (Atlassian/Netflix)
- BBH-03415: Phishing the anti-phishers: Exploiting anti-phishing tools for internal access ([recon-methodology](volumes/recon-methodology.md))

## OAuth code theft via custom connector token URL injection
- BBH-03419: Cross-Tenant Information Disclosure: Unraveling Microsoft Connections, Custom Connectors, and OAuth 2.0 in Power Automate ([auth-session](volumes/auth-session.md))

## CSRF via SameSite Lax bypass with method override
- BBH-03431: Bypassing Samesite Cookie Restrictions with Method Override ([auth-session](volumes/auth-session.md))

## Email verification bypass via token exposed in URL
- BBH-03433: Bypassing email verification of high-profile tech company ($$$) ([auth-session](volumes/auth-session.md))

## Supply chain attack via npm manifest confusion
- BBH-03536: The massive bug at the heart of the npm ecosystem ([cloud-supply](volumes/cloud-supply.md))

## Cloud privilege escalation via Cloud SQL role misconfiguration
- BBH-03661: GCP CloudSQL Vulnerability Leads to Internal Container Access and Data Exposure ([cloud-supply](volumes/cloud-supply.md))

## Subdomain takeover via dangling Azure DNS NS records
- BBH-03668: Azure DNS Takeover @ Swisscom ([cloud-supply](volumes/cloud-supply.md))

## Information disclosure via public iCloud Notes share links
- BBH-03674: Exposing iCloud user’s Name, phone numbers, and email addresses. ([cloud-supply](volumes/cloud-supply.md))

## RCE via Safemode sandbox bypass in Foreman templates
- BBH-03737: When you're so bored, you start debugging someone else's code: bug hunting in a random Cloud-Native project ([cloud-supply](volumes/cloud-supply.md))

## GCP service account takeover via unconstrained Workload Identity Federation
- BBH-03738: Exploiting misconfigured Google Cloud Service Accounts from GitHub Actions ([cloud-supply](volumes/cloud-supply.md))

## OAuth persistence via deleted GCP project ghost token
- BBH-03781: GhostToken – Exploiting GCP application infrastructure to create invisible, unremovable trojan app on Google accounts ([cloud-supply](volumes/cloud-supply.md))

## NAS RCE via FTP buffer overflow authentication bypass
- BBH-03786: CVE-2022-29844: A Classic Buffer Overflow On The Western Digital My Cloud Pro Series PR4100 ([cloud-supply](volumes/cloud-supply.md))

## Team takeover via unauthenticated join approval and role tampering
- BBH-04230: Full Team Takeover ([ato](volumes/ato.md))

## Exposed Stripe live secret key
- BBH-04343: STRIPE Live Key Exposed:: Bounty: $1000 ([info-disclosure](volumes/info-disclosure.md))

## Account takeover via leaked invitation token
- BBH-04363: Account Takeover - Inside The Tenant ([ato](volumes/ato.md))

## LFI via hardcoded client-side encryption key
- BBH-04375: Bypassing The Client Side Encryption To Read Internal Windows Server Files ([info-disclosure](volumes/info-disclosure.md))

## Directory and endpoint enumeration guide
- BBH-04407: Hacker's Guide to Directory/Endpoint Enumeration ([info-disclosure](volumes/info-disclosure.md))

## Account takeover via exported Android activity deeplink session leak
- BBH-04414: Account Takeover in KAYAK ([ato](volumes/ato.md))

## Account takeover via OTP brute force (no rate limit)
- BBH-04428: My Account Takeover Writeup: $5000 ([ato](volumes/ato.md))

## Account takeover via activation link leaked in response
- BBH-04435: From Static domain to Account Takeover ([ato](volumes/ato.md))

## Internal CI access via abused SCM webhooks
- BBH-04695: How we Abused Repository Webhooks to Access Internal CI Systems at Scale ([info-disclosure](volumes/info-disclosure.md))

## Public S3 bucket data leak
- BBH-04811: Zimbra Open Bucket Data Leak – Responsible Disclosure ([info-disclosure](volumes/info-disclosure.md))

## CSRF via missing Origin header with multipart parsing abuse
- BBH-05642: Story of a weird CSRF bug ([csrf](volumes/csrf.md))

## CSRF in outdated phpMyAdmin panel
- BBH-05852: CSRF to one tray Red-bull ([csrf](volumes/csrf.md))

## IDOR and CSRF on partner listing profile save
- BBH-05939: 2 CSRF 1 IDOR on Google Marketing Platform ([csrf](volumes/csrf.md))

## CSRF with OTP step automated via CORS
- BBH-06199: Executing CSRF With Phone Validation ([csrf](volumes/csrf.md))

## CORS origin reflection leaking auth token
- BBH-06228: CORS misconfig that worths USD200 ([csrf](volumes/csrf.md))

## Blind SSRF port scan via response timing
- BBH-06327: Blind SSRF to Port Scanning through response time ([ssrf](volumes/ssrf.md))

## Blind SSRF found via archived URLs
- BBH-06355: Chaining an Blind SSRF bug to Get an RCE ([ssrf](volumes/ssrf.md))

## SSRF via PDF generation endpoint
- BBH-06413: An unknown Linux secret that turned SSRF to OS Command injection ([ssrf](volumes/ssrf.md))

## SSRF via 0.0.0.0 bypass in uptime monitoring
- BBH-06430: Write Up – Google VRP N/A: SSRF Bypass With Quadzero In Google Cloud Monitoring ([ssrf](volumes/ssrf.md))

## Full-read SSRF to AWS metadata credentials
- BBH-06453: SSRF to fetch AWS credentials with full access to multiple services ([ssrf](volumes/ssrf.md))

## Unauthenticated GraphQL introspection leaking PII
- BBH-06458: Somebody Call The Plumber, GraphQL is Leaking Again… ([graphql-api](volumes/graphql-api.md))
- BBH-06465: Somebody Call The Plumber, GraphQL is Leaking Again… ([graphql-api](volumes/graphql-api.md))

## SSRF via URL parser differential
- BBH-06468: SSRF: Bypassing hostname restrictions with fuzzing ([ssrf](volumes/ssrf.md))

## Unauthenticated kubelet API leading to cluster takeover
- BBH-06505: I Own your Cloud Shell: Taking over “Azure Cloud Shell” Kubernetes Cluster Through Unsecured Kubelet API 30,000$ Bounty ([graphql-api](volumes/graphql-api.md))

## IDOR via WebSocket signup message leading to account takeover
- BBH-06514: IDOR via Websockets allow me to takeover any users account ([graphql-api](volumes/graphql-api.md))

## SSRF via open redirect in project import
- BBH-06517: [GITLAB] — Server Side Request Forgery in “Project Import” page. ([ssrf](volumes/ssrf.md))

## SSRF via Kubernetes API URL field
- BBH-06518: [GITLAB] — Just another SSRF issue. ([ssrf](volumes/ssrf.md))

## SSRF to RCE via AWS metadata and SSM
- BBH-06536: Escalating SSRF to RCE ([ssrf](volumes/ssrf.md))

## GraphQL IDOR leaking streamer earnings
- BBH-06618: GraphQL IDOR in Facebook streamer dashboard. ([graphql-api](volumes/graphql-api.md))

## Android HIDL 64-to-32-bit size truncation in MediaCasService (CVE-2018-9411)
- BBH-06901: CVE-2018-9411: New critical vulnerability in multiple high-privileged Android services ([mobile](volumes/mobile.md))

## Android DRM decrypt destination-buffer overflow (CVE-2017-13253)
- BBH-06961: CVE-2017-13253: Buffer overflow in multiple Android DRM services ([mobile](volumes/mobile.md))

## SQL injection in vBulletin ForumRunner module (rog.asus.com)
- BBH-06986: SQL Injection in rog.asus.com ([sqli](volumes/sqli.md))

## WhatsApp crash via malformed contact name (DoS)
- BBH-07011: WhatsApp — DoS Vulnerability In iOS & Android ([mobile](volumes/mobile.md))

## Android Browser SOP bypass via object javascript: URL
- BBH-07017: A Tale Of Another SOP Bypass In Android Browser < 4.4 ([mobile](volumes/mobile.md))

## Android Browser SOP bypass via null-byte javascript: URL (CVE-2014-6041)
- BBH-07018: Android Browser Same Origin Policy Bypass < 4.4 - CVE-2014-6041 ([mobile](volumes/mobile.md))

## PayPal mobile verification bypass via alternate login portal
- BBH-07020: Paypal Mobile Verification And Payment Restrictions Bypass ([mobile](volumes/mobile.md))

## Android Browser address-bar spoofing via 204 response (CVE-2015-3830)
- BBH-07022: Android Browser All Versions - Address Bar Spoofing Vulnerability - CVE-2015-3830 ([mobile](volumes/mobile.md))

## Error-based SQL injection via MySQL GROUP BY duplicate entry
- BBH-07032: Practical Exploitation of Error Based Sql Injection ([sqli](volumes/sqli.md))

## SQL injection in UPDATE query with ASCII exfiltration
- BBH-07033: SQL injection in an UPDATE query - a bug bounty story! ([sqli](volumes/sqli.md))

## PHP type juggling to object injection to SQL injection (ExpressionEngine)
- BBH-07034: Type Juggling and PHP Object Injection, and SQLi, Oh My! ([sqli](volumes/sqli.md))

## SMS content injection via reflected parameter in download link
- BBH-00761: Improper Input Validation | Add Custom Text and URLs In SMS send by Snapchat | Bug Bounty POC ([misc](volumes/misc.md))

## Hidden Community Manager role after Page category change
- BBH-00769: Facebook Vulnerability: Hidden “Community Manager” in Pages due to “Invitation Accept” logic ([misc](volumes/misc.md))

## Trusted-repo bypass skips Colab notebook warning
- BBH-00776: Adding a malicious notebook to be treated like a trusted notebook in Google Colab — 1337$ ([misc](volumes/misc.md))

## HTML-only injection chained to SSRF via headless browser
- BBH-00781: Hunting Good Bugs with only <HTML> ([misc](volumes/misc.md))

## Stored XSS via inconsistently sanitized group name
- BBH-01247: Multiple xss in *.skype.com ([xss](volumes/xss.md))

## Self-XSS escalation via duplicate session cookies and login CSRF
- BBH-01252: Obtaining XSS Using Moodle Features and Minor Bugs ([xss](volumes/xss.md))
- BBH-01253: Obtaining XSS Using Moodle Features and Minor Bugs ([xss](volumes/xss.md))

## Self-XSS to reflected XSS via QR-code input channel
- BBH-01272: How I was able to turn self xss into reflected xss ([xss](volumes/xss.md))

## Reflected XSS via URL parameter reflection
- BBH-01273: alert(“A tale of 3 XSS!”) ([xss](volumes/xss.md))

## EIP-2612 permit frontrunning griefing
- BBH-02420: [web3] Permission Denied | Trust ([web3](volumes/web3.md))

## Consensus system-transaction bypass for validator takeover
- BBH-02421: [web3] Critical bug in Oasys found by merkle_bonsai worth 200k ([web3](volumes/web3.md))

## ERC-1271 signature replay across smart accounts
- BBH-02422: [web3] High/Medium bug in 15+ projects found by curiousapple ([web3](volumes/web3.md))

## Unconstrained witness in ZK circuit allows proof forgery
- BBH-02423: [web3] zkSync: Insufficient Proof Verification Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Jan, 2024 | Medium ([web3](volumes/web3.md))

## Ethereum log type confusion for Heimdall consensus takeover
- BBH-02424: [web3] Critical bug in Polygon PoS found by Barracuda3172 ([web3](volumes/web3.md))

## Clarity VM unhandled exception crashes Stacks node
- BBH-02425: [web3] Stacks DoS Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Feb, 2024 | Medium ([web3](volumes/web3.md))

## LayerZero/Stargate bridge channel DoS via callback revert
- BBH-02426: [web3] Learning by Breaking: a LayerZero Case Study (Part 2) | Trust ([web3](volumes/web3.md))

## OGNL injection in Struts 2 showLogin.action
- BBH-02990: How I got RCE in one of Bugcrowd's Public Programs ([rce](volumes/rce.md))

## WSO2 CVE-2022-29464 file upload RCE bypassing Cloudflare
- BBH-02997: Remote Code Execution by Bypassing Cloudflare: CVE-2022–29464 Analysis ([rce](volumes/rce.md))

## Predictable reset code via leaked RNG seed chained to file-write RCE
- BBH-03001: Jumpserver Preauth RCE Exploit Chain ([rce](volumes/rce.md))

## Zyxel ZTP config chain to pre-auth root RCE
- BBH-03033: SSD Advisory – Zyxel VPN Series Pre-auth Remote Command Execution ([rce](volumes/rce.md))

## Confluence Velocity template OGNL injection RCE
- BBH-03048: Atlassian Confluence - Remote Code Execution (CVE-2023-22527) ([rce](volumes/rce.md))

## Ivanti Connect Secure auth bypass to command injection RCE
- BBH-03052: High Signal Detection and Exploitation of Ivanti's Pulse Connect Secure Auth Bypass & RCE (CVE-2023-46805 & CVE-2024-21887) ([rce](volumes/rce.md))

## Command injection in log scanner search field
- BBH-03056: Nokia vBMC — BMC Log Scanner Remote Code Execution ([rce](volumes/rce.md))

## Opera My Flow extension handlers abused via forgotten legacy page
- BBH-03079: “MyFlaw” — Cross Platform 0-Day RCE Vulnerability Discovered in Opera’s Browser ([rce](volumes/rce.md))

## ColdFusion JSON deserialization RCE via cfexecute injection
- BBH-03097: Unauthenticated RCE in Adobe Coldfusion – CVE-2023-26360 ([rce](volumes/rce.md))

## apktool arbitrary file write overwrites MobSF jadx binary
- BBH-03109: MobSF Remote code execution (via CVE-2024-21633) ([rce](volumes/rce.md))

## Privileged file move via symlink leading to sudoers injection
- BBH-03230: Turning a boring file move into a privilege escalation on Mac ([idor-access](volumes/idor-access.md))

## Privileged XML-driven arbitrary file write to SYSTEM
- BBH-03231: CVE-2023–4632: Local Privilege Escalation in Lenovo System Updater ([idor-access](volumes/idor-access.md))

## Admin IP allowlist omission exposing credential oracle
- BBH-03363: Technical Details for CVE-2023-29301: Adobe ColdFusion Access Control Bypass for a CFAdmin Authentication Component ([idor-access](volumes/idor-access.md))

## Library-list hijack in *OWNER program to *ALLOBJ
- BBH-03382: Technical Details of CVE-2023-30988 - IBM Facsimile Support Privilege Escalation ([idor-access](volumes/idor-access.md))

## IDOR in group invitation acceptance
- BBH-03384: An IDOR lead joins any group makes me $2,500 ([idor-access](volumes/idor-access.md))

## IDOR in shipping address via derived order ID
- BBH-03386: (IDOR) How do I find the first vulnerability with a $2500 bounty on hackerone. ([idor-access](volumes/idor-access.md))

## Unrestricted RPC method invocation to code execution
- BBH-03391: Privilege Escalation In Ibm Spectrum Virtualize ([idor-access](volumes/idor-access.md))

## Exposed .git repository via forced browsing past 403
- BBH-03416: PII-nacles of Discovery: Deep Recon, Fourth-Level Subdomains, and Abusing Exposed .git Repositories ([recon-methodology](volumes/recon-methodology.md))

## Zero-click ATO via chosen OTP and rate-limit bypass
- BBH-03494: Account Takeover via Custom OTP, No User Interaction Required! ([auth-session](volumes/auth-session.md))

## Struts2 OGNL injection (CVE-2017-5638) found via recon
- BBH-03538: Unleashing the Power of Recon: How I Earned $2500 in 5 Minutes ([recon-methodology](volumes/recon-methodology.md))

## SSO bypass via HTTP listener serving protected content
- BBH-03566: Bypassing Okta SSO=> HTTPS/HTTP ([auth-session](volumes/auth-session.md))

## Full ATO via Azure AD email-claim spoofing (nOAuth)
- BBH-03567: nOAuth: How Microsoft OAuth Misconfiguration Can Lead to Full Account Takeover ([auth-session](volumes/auth-session.md))

## OAuth access token leak via regex URL-validation bypass
- BBH-03602: googlesource.com access_token leak (Awarded $7500) ([auth-session](volumes/auth-session.md))

## White-box code audit of a Rails admin gem
- BBH-03624: A short white box code audit of avo ([recon-methodology](volumes/recon-methodology.md))

## Password reset token brute-force via spraying and HTTP pipelining
- BBH-03646: Hunting For Password Reset Tokens By Spraying And Using HTTP Pipelining ([auth-session](volumes/auth-session.md))

## OAuth token theft via Expo AuthSession proxy return-URL injection (CVE-2023-28131)
- BBH-03662: Salt Labs exposes a new vulnerability in popular OAuth framework, used in hundreds of online services ([auth-session](volumes/auth-session.md))

## Client-side premium check bypass in a mobile app
- BBH-03707: Hacking Chess.com: My Journey to Unlock Premium Bots on the Android App ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via dangling DNS to cookie theft and ATO
- BBH-03715: Subdomain Takeover leading to Full Account Takeover ([recon-methodology](volumes/recon-methodology.md))

## Fuzzing Android native system services via Binder (CVE-2022-39907/39908)
- BBH-03783: The Fuzzing Guide to the Galaxy: An Attempt with Android System Services ([recon-methodology](volumes/recon-methodology.md))

## AWS role assumption via GitHub OIDC trust policy missing sub check
- BBH-03799: Identifying vulnerabilities in GitHub Actions & AWS OIDC Configurations ([cloud-supply](volumes/cloud-supply.md))

## Web cache deception on auth endpoints exposing user data and API keys
- BBH-03800: How to narrow recon giving me $$$$ Bounty ([recon-methodology](volumes/recon-methodology.md))

## Cross-tenant config leak via unvalidated AccountId in App Runner APIs
- BBH-03851: Two Minor Cross-Tenant Vulnerabilities in AWS App Runner ([cloud-supply](volumes/cloud-supply.md))

## Self-XSS chained with CSRF in a Google OSS sample
- BBH-03858: Unveiling the Secrets: My Journey of Hacking Google’s OSS ([recon-methodology](volumes/recon-methodology.md))

## Unauthenticated Docker Registry dump and layer secret extraction
- BBH-03859: Exposed Docker Registries Server as Critical Reminder on Container Security ([cloud-supply](volumes/cloud-supply.md))

## RCE in Power Platform via .NET deserialization over Azure Relay
- BBH-03866: Riding the Azure Service Bus (Relay) into Power Platform ([cloud-supply](volumes/cloud-supply.md))

## Reader-to-RCE privilege escalation via Function App VFS API
- BBH-03886: Escalating Privileges with Azure Function Apps ([cloud-supply](volumes/cloud-supply.md))

## CloudTrail bypass via Service Catalog gamma endpoint
- BBH-03895: Bypassing CloudTrail in AWS Service Catalog, and Other Logging Research ([cloud-supply](volumes/cloud-supply.md))

## CSPM evasion via CIDR vs "Any" source mismatch in Defender for Cloud
- BBH-03927: Microsoft Defender for Cloud Management Port Exposure Confusion ([cloud-supply](volumes/cloud-supply.md))

## macOS TCC bypass via iCloud token theft from entitled apps
- BBH-03976: Bypass TCC via iCloud ([cloud-supply](volumes/cloud-supply.md))

## ATO via staging signup against shared account database
- BBH-04481: My First Account Takeover ([ato](volumes/ato.md))

## Org admin takeover via client-supplied organization id
- BBH-04597: Code flaws leads to Org/Admin Account Takeover ([ato](volumes/ato.md))

## Building takeover via exposed eMerge admin panel
- BBH-04624: Full Company Building Takeover ([ato](volumes/ato.md))

## Blind ATO via multi-email signup and shared activation link
- BBH-04668: Blind account takeover ([ato](volumes/ato.md))

## ATO via reflected XSS and session exfiltration past HttpOnly
- BBH-04905: Defeat the HttpOnly flag to achieve Account Takeover | RXSS ([ato](volumes/ato.md))

## Public debug keystore trusted for app identity leading to token theft
- BBH-04984: React debug.keystore key was trusted by Meta(Facebook) which caused to Instagram account takeover by malicious apps. ([info-disclosure](volumes/info-disclosure.md))

## Predictable order number with no rate limit discloses shipping PII
- BBH-05041: PII Disclosure of Apple Users ($10k) ([info-disclosure](volumes/info-disclosure.md))

## Salesforce guest Aura endpoint exposes internal documents
- BBH-05197: How I was able to access IBM internal documents ([info-disclosure](volumes/info-disclosure.md))

## Spoofed telemetry injection into Defender for Endpoint cloud ingestion
- BBH-05341: Debugging the undebuggable and finding a CVE in Microsoft Defender for Endpoint ([info-disclosure](volumes/info-disclosure.md))

## vCenter Postgres credentials disclosure leading to ESXi takeover
- BBH-05351: CVE-2022-22948: Sensitive Information Disclosure in VMware vCenter ([info-disclosure](volumes/info-disclosure.md))

## Clickjacking via unprotected embedded host
- BBH-06245: Clickjacking in Nearby Devices Dashboard ([csrf](volumes/csrf.md))

## CORS misconfiguration leaking auth token to account takeover
- BBH-06380: Missing CORS leads to Complete Account Takeover ([csrf](volumes/csrf.md))

## CORS-assisted IDOR leaking checkout PII
- BBH-06448: Exploiting CORS to perform an IDOR Attack leading to PII Information Disclosure ([csrf](volumes/csrf.md))

## postMessage origin/destination check failure in SSO
- BBH-06476: Security and Privacy of Social Logins (II): PostMessage Security in Single Sign-On  ([csrf](volumes/csrf.md))

## Predictable CSRF token via weak RNG
- BBH-06485: CSRF In JSF 2.0: Predicting CSRF Tokens For Apache MyFaces ([csrf](volumes/csrf.md))

## SSRF via automated URL-parameter fuzzing against cloud metadata
- BBH-06565: Finding SSRF BY Full Automation ([ssrf](volumes/ssrf.md))

## SSRF via PDF export to AWS metadata and IAM credentials
- BBH-06575: Story Behind Sweet SSRF. ([ssrf](volumes/ssrf.md))

## SSRF via LibreOffice OLE object to EC2 metadata
- BBH-06576: SSRF Exploitation in Libreoffice Spreadsheet File Converter ([ssrf](volumes/ssrf.md))

## Blind SSRF via JS-discovered internal request function (Facebook)
- BBH-06614: $10000 Facebook SSRF (Bug Bounty) ([ssrf](volumes/ssrf.md))

## Multi-tenant API IDOR via sequential group ID
- BBH-06653: Cloud firewall management API SNAFU put 500k SonicWall customers at risk ([graphql-api](volumes/graphql-api.md))

## Blind SSRF escalation attempts via node-fetch CRLF (negative result)
- BBH-06677: From . in regex to SSRF — part 3 ([ssrf](volumes/ssrf.md))

## SSRF in file-uploader companion via unvalidated download URL (Uppy)
- BBH-06740: SSRF vulnerability in Uppy, Detected by Shieldfy ([ssrf](volumes/ssrf.md))

## Site-wide CSRF on cookie-authenticated GraphQL endpoint
- BBH-06838: [TOKOPEDIA] Site-wide CSRF through GraphQL request ([graphql-api](volumes/graphql-api.md))

## GraphQL field smuggling bypassing account permissions
- BBH-06962: GraphQL abuse: Bypass account level permissions through parameter smuggling ([graphql-api](volumes/graphql-api.md))

## IDOR with hash patch bypass via cross-action leak
- BBH-07008: Hey UserID x, what’s your secret token? Broken API enables me to leak/modify any users personal information ([graphql-api](volumes/graphql-api.md))

## Leaked HockeyApp API token enables malware distribution to employees
- BBH-00786: Saying Goodbye to my Favorite 5 Minute P1 ([misc](volumes/misc.md))

## Reflected XSS via unfiltered HTML in Google Translate suggestions
- BBH-00797: How did I earn $3133.70 from Google Translator? ([misc](volumes/misc.md))

## DOM XSS via reflected URL fragment on Google Surveys error page
- BBH-00800: Drop the mic?! no! Drop the connection ;) ([misc](volumes/misc.md))

## Eligibility bypass via client-side response manipulation
- BBH-00802: Bypassing Brand Collabs Manager Eligibility on Facebook ([misc](volumes/misc.md))

## Chrome SOP bypass via SVG and browser cache
- BBH-00805: SOP Bypass via browser-cache ([misc](volumes/misc.md))

## WhatsApp group crash loop via malformed participant field
- BBH-00821: BreakingApp – WhatsApp Crash & Data Loss Bug ([misc](volumes/misc.md))

## Account deletion via verb confusion and missing authorization check
- BBH-00826: Authorization bug that every bug hunter missed on a popular program ([misc](volumes/misc.md))

## Stored XSS via SharePoint mail notification JSON injection
- BBH-01294: Target Finds Cross-Site Scripting in Microsoft SharePoint ([xss](volumes/xss.md))

## Stored XSS via javascript: hyperlink in legacy PowerPoint on Outlook iOS
- BBH-01298: Write up – $1,000 usd in 5 minutes, xss stored in outlook.com (ios browsers) ([xss](volumes/xss.md))

## Blind stored XSS via javascript: URI in form Website field
- BBH-01302: Hack Your Form-New vector for Blind XSS ([xss](volumes/xss.md))

## Signature replay to force liquidation in Deri Gateway
- BBH-02428: [web3] Critical bug in Deri found by riptide ([web3](volumes/web3.md))

## zkEVM proof forgery via unconstrained field conversion
- BBH-02429: [web3] Discovering and Fixing a Critical Vulnerability in Polygon zkEVM ([web3](volumes/web3.md))

## Reentrancy in staking pool token conversion to mint xTonic
- BBH-02430: [web3] Critical bug in Cronos found by 0xDjango worth 1.6K ([web3](volumes/web3.md))

## Rounding errors bypassing curation tax and staking lock in The Graph
- BBH-02431: [web3] The Graph Rounding Error Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Apr, 2024 | Medium ([web3](volumes/web3.md))

## Negative-value EVM transfer and ABCI panic in Sei V2
- BBH-02432: [web3] Sei Bug Report ([web3](volumes/web3.md))

## CLMM tick bitmap manipulation via unvalidated remaining account in Raydium
- BBH-02434: [web3] Raydium Tick Manipulation Bugfix Review. This is a postmortem of a vulnerability… | by Immunefi | Jun, 2024 | Medium ([web3](volumes/web3.md))

## RCE via unsanitized hostname in SSH ProxyCommand
- BBH-03138: SSH ProxyCommand == unexpected code execution (CVE-2023-51385) ([rce](volumes/rce.md))

## Outlook zero-click RCE via MapUrlToZone path-parsing bypass
- BBH-03149: Mute the Sound: Chaining Vulnerabilities to Achieve RCE on Outlook: Pt 1 ([rce](volumes/rce.md))

## RCE in Atlassian Companion via WebSocket trust abuse and.fileloc shortcut
- BBH-03160: CVE-2023-22524: RCE Vulnerability in Atlassian Companion for macOS ([rce](volumes/rce.md))

## RCE via terminal escape sequence injection in npm search output
- BBH-03161: npm search RCE? - Escape Sequence Injection ([rce](volumes/rce.md))

## Blind OS command injection in EV charging station connectivity check
- BBH-03164: OS Command Injection in cPH2 Charging Station <2.0.0 (CVE-2023-46359 and CVE-2023-46360) ([rce](volumes/rce.md))

## Unauthenticated VoIP phone provisioning leads to SSH access and root
- BBH-03176: Remote code execution and elevation of local privileges in Mitel Unify OpenStage and OpenScape VoIP phones ([rce](volumes/rce.md))

## Hardcoded dispatcher secret plus wget argument injection gives root RCE on SonicWall WXA
- BBH-03182: SonicWall WXA – Authentication Bypass and Remote Code Execution Vulnerability ([rce](volumes/rce.md))

## Steam Remote Play client RCE via path-traversal DLL plant
- BBH-03189: Achieving Remote Code Execution in Steam: a journey into the Remote Play protocol ([rce](volumes/rce.md))

## Write IDOR via tampered user identifier in bug report
- BBH-03420: Using Browser Tools For Bug Hunting: An Interesting 0$ Write IDOR On Instagram ([idor-access](volumes/idor-access.md))

## Ubuntu OverlayFS local privilege escalation via file capabilities
- BBH-03437: GameOver(lay): Easy-to-exploit local privilege escalation vulnerabilities in Ubuntu Linux affect 40% of Ubuntu cloud workloads ([idor-access](volumes/idor-access.md))

## ColdFusion admin access-control bypass via path canonicalization
- BBH-03457: CVE-2023-38205: Adobe ColdFusion Access Control Bypass [FIXED] ([idor-access](volumes/idor-access.md))

## GCP Cloud Build service-account impersonation to supply-chain attack
- BBH-03460: Bad.Build: A Critical Privilege Escalation Design Flaw in Google Cloud Build Enables a Supply Chain Attack ([idor-access](volumes/idor-access.md))

## ColdFusion admin access-control bypass via double-slash path
- BBH-03485: CVE-2023-29298: Adobe ColdFusion Access Control Bypass ([idor-access](volumes/idor-access.md))

## Missing role authorization — Viewer performs Editor update
- BBH-03487: Unveiling Access Control Flaws: How a Viewer Became an Editor ([idor-access](volumes/idor-access.md))

## AWS CodeBuild privilege escalation via writable S3 buildspec
- BBH-03489: AWS CodeBuild + S3 == Privilege Escalation ([idor-access](volumes/idor-access.md))

## macOS privileged helper XPC command injection to root
- BBH-03524: CVE-2023-33298 - Perimeter81 Local Privilege Escalation ([idor-access](volumes/idor-access.md))

## Sitecore IIS authorisation bypass to RCE
- BBH-03709: Bypass IIS Authorisation with this One Weird Trick - Three RCEs and Two Auth Bypasses in Sitecore 9.3 ([auth-session](volumes/auth-session.md))

## Cookie parsing smuggling and injection
- BBH-03727: Cookie Bugs - Smuggling & Injection ([auth-session](volumes/auth-session.md))

## AWS Identity Center privilege escalation
- BBH-03743: AWS Identity Center (formerly known as AWS SSO): A Guide to Privilege Escalation and Identity and Access Management ([auth-session](volumes/auth-session.md))

## SAML authentication bypass via pysaml2
- BBH-03755: Redash SAML Authentication Bypass ([auth-session](volumes/auth-session.md))

## GitHub Actions self-hosted runner token theft
- BBH-03773: Stealing GitHub staff's access token via GitHub Actions ([auth-session](volumes/auth-session.md))

## 2FA bypass via missing rate limiting
- BBH-03804: Bypassing the 2FA /MFA — An Easy win ([auth-session](volumes/auth-session.md))

## Password reset code brute force via rate limit bypass
- BBH-03902: Account Takeover with rate limit bypass ([auth-session](volumes/auth-session.md))

## Access token theft via Android deeplink WebView flaw
- BBH-03930: How I Leak Other’s Access Token by Exploiting Evil Deeplink Flaw ([auth-session](volumes/auth-session.md))

## Subdomain takeover via dangling S3 bucket on npm asset domain
- BBH-03954: Subdomain Takeover: How a Misconfigured DNS Record Could Lead to a Huge Supply Chain Attack ([recon-methodology](volumes/recon-methodology.md))

## Testing client-side-encrypted apps via Burp decrypt/re-encrypt proxy
- BBH-03963: Manipulating Encrypted Traffic for Manual and Automation ([recon-methodology](volumes/recon-methodology.md))

## Mura/Masa CMS authentication bypass via remember-me flaw
- BBH-03965: Authentication Bypass Vulnerability in Mura CMS and Masa CMS (CVE-2022-47003 and CVE-2022-47002) ([auth-session](volumes/auth-session.md))

## Privilege escalation via JS-exposed API endpoint and parameter fuzzing
- BBH-04027: How I Used JS files inspection and Fuzzing to do admins/supports stuff ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via trailing-space uniqueness bypass
- BBH-04029: How do I take over another user subdomain name worth $$$$ ([recon-methodology](volumes/recon-methodology.md))

## Google Cloud Shell container escape
- BBH-04042: Taking over “Google Cloud Shell” by utilizing capabilities and Kubelet ([cloud-supply](volumes/cloud-supply.md))

## Azure B2C refresh token forgery via RSA crypto misuse
- BBH-04068: Technical Advisory – Azure B2C – Crypto Misuse and Account Compromise ([cloud-supply](volumes/cloud-supply.md))

## Azure App Service managed identity abuse
- BBH-04069: Abusing Azure App Service Managed Identity Assignments ([cloud-supply](volumes/cloud-supply.md))

## Azure AD Kerberos pivot to cloud
- BBH-04102: Azure Ad Kerberos Tickets: Pivoting To The Cloud ([cloud-supply](volumes/cloud-supply.md))

## Large-scale automated bug bounty scanning playbook
- BBH-04120: How we made $120k bug bounty in a year with good automation ([recon-methodology](volumes/recon-methodology.md))

## Looker API credential leak to full access
- BBH-04182: How i was able to get critical bug on google by get full access on [Google Cloud BI Hackathon] ([cloud-supply](volumes/cloud-supply.md))

## AWS Cognito default attribute permissions privilege escalation
- BBH-04192: AWS Cognito pitfalls: Default settings attackers love (and you should know about) ([cloud-supply](volumes/cloud-supply.md))

## Google IAP CORS misconfiguration email disclosure
- BBH-04239: Identity-Aware Proxy Misconfiguration- Google Cloud Vulnerability ([cloud-supply](volumes/cloud-supply.md))

## Mass subdomain hijacking via claimable vendor routing prefix
- BBH-04259: Subdomain Hijacking Of Any Qwilr’s Customer ([recon-methodology](volumes/recon-methodology.md))

## Password reset poisoning via origin IP bypass
- BBH-05053: ($$$) Origin ip to account takeover ([ato](volumes/ato.md))

## Account takeover via chained IDORs
- BBH-05146: Account Takeover by Chaining Two IDORs ([ato](volumes/ato.md))

## Facebook account takeover via Gmail OAuth code theft
- BBH-05211: Multiple bugs chained to takeover Facebook Accounts which uses Gmail. ([ato](volumes/ato.md))

## PII leak via verbose error response on IDOR follow endpoint
- BBH-05372: Story about more than 3.5 million PII leakage in Yahoo!!! ([info-disclosure](volumes/info-disclosure.md))

## RCE via malicious git config in buried bare repo (fsmonitor)
- BBH-05391: Git honours embedded bare repos, and exploitation via core.fsmonitor in a directory's .git/config affects IDEs, shell prompts and Git pillagers ([info-disclosure](volumes/info-disclosure.md))

## Exchange XXE file disclosure via GetWacInfo
- BBH-05394: SSD Advisory – Exchange Server GetWacInfo Information Disclosure Vulnerability ([info-disclosure](volumes/info-disclosure.md))

## Internal mailing-list archive exposed via trailing-slash bypass
- BBH-05475: How I get my first SWAG from SIDN (Sensitive Data Exposer) ([info-disclosure](volumes/info-disclosure.md))

## Unauthenticated staging copy of private forums indexed by Google
- BBH-05542: Microsoft accidentally exposed their private Xbox game developer forums ([info-disclosure](volumes/info-disclosure.md))

## Valid credentials leaked in page source of subdomain
- BBH-05654: Information Disclosure leads to sensitive credential($$$) ([info-disclosure](volumes/info-disclosure.md))

## WordPress Redux Framework unauthenticated info disclosure (CVE-2021-38314)
- BBH-05736: Unauthenticated Sensitive Information Disclosure at [REDACTED] ([info-disclosure](volumes/info-disclosure.md))

## Version disclosure in error-page HTML comments
- BBH-05839: Pulse Secure version number disclosure in error messages ([info-disclosure](volumes/info-disclosure.md))

## Unauthenticated install of internal Slackbot via exposed OAuth flow
- BBH-05849: Accessing Apple’s internal UAT Slackbot for fun and non-profit ([info-disclosure](volumes/info-disclosure.md))

## Blind SSRF via redirect to internal services and cloud metadata
- BBH-06764: From . in regex to SSRF — part 2 ([ssrf](volumes/ssrf.md))

## CSRF via SameSite Lax+POST grace period
- BBH-06767: Bypass SameSite Cookies Default to Lax and get CSRF ([csrf](volumes/csrf.md))

## SSRF via regex whitelist bypass with lookalike domain
- BBH-06768: From . in regex to SSRF — part 1 ([ssrf](volumes/ssrf.md))

## SSRF via chat link preview with JS exfiltration
- BBH-06791: BugBounty | A Simple SSRF ([ssrf](volumes/ssrf.md))

## SSRF via webhook test feature
- BBH-06821: SSRF Vulnerability in https://app.[REDACTED].com ([ssrf](volumes/ssrf.md))

## Blind SSRF via SSDP discovery redirect on Windows
- BBH-06825: LAN-Based Blind SSRF Attack Primitive for Windows Systems (switcheroo) ([ssrf](volumes/ssrf.md))

## SSRF via uptime monitor with loopback alias bypass
- BBH-06859: DownNotifier SSRF ([ssrf](volumes/ssrf.md))

## Instagram password-reset device-ID reuse
- BBH-00828: How I was able to find a logical bug on Instagram? ([misc](volumes/misc.md))

## AirDrop share-popup denial of service
- BBH-00834: AirDoS: Remotely render any nearby iPhone or iPad unusable ([misc](volumes/misc.md))

## QR code javascript URL XSS in Firefox iOS
- BBH-00835: Get pwned by scanning QR Code ([misc](volumes/misc.md))

## Password-reset email misdelivery via Unicode case folding
- BBH-00848: Hacking GitHub with Unicode’s dotless ‘i’ ([misc](volumes/misc.md))

## Client-side paywall bypass via response rewriting
- BBH-00851: Getting access to disabled/hidden features with the help of Burpsuite Match and Replace settings ([misc](volumes/misc.md))

## Request smuggling to force likes on Tinder
- BBH-00852: How Did Tons of People Like Me on Tinder? ([misc](volumes/misc.md))

## Discord team application token acting as a user
- BBH-00853: Finding a security bug in Discord and what it taught me ([misc](volumes/misc.md))

## Facebook unconfirmed-account disable via IP-rotated code brute force
- BBH-00859: Disable Any Unconfirmed Account in Facebook ([misc](volumes/misc.md))

## WordPress load-scripts.php resource-exhaustion DoS
- BBH-00860: 700$ Denial of Service(DoS) vulnerability in script-loader.php (CVE-2018-6389) ([misc](volumes/misc.md))

## Stored XSS in marketplace fields
- BBH-01337: Multiple Stored XSS On Tokopedia ([xss](volumes/xss.md))

## Stored XSS in signup name fields
- BBH-01341: Stored XSS on Edmodo ([xss](volumes/xss.md))

## Cosmos module-account invariant break halts chain
- BBH-02437: [web3] $150,000 Evmos Vulnerability through Reading Documentation | by Jordan | Aug, 2024 | Medium ([web3](volumes/web3.md))

## Phantom ERC20 balance via missing extcodesize check
- BBH-02439: [web3] Critical bug in Balancer V2 found by kankodu worth 250k ([web3](volumes/web3.md))

## Cross-chain halt via forced validator deregistration
- BBH-02440: [web3] Axelar Network Cross-Chain Halt Vulnerability ([web3](volumes/web3.md))

## Block production halt via unbounded redeem-request loop
- BBH-02442: [web3] Acala Block Production Shutdown Bug Fix Review ([web3](volumes/web3.md))

## L2 halt via forced re-org claim (disputed)
- BBH-02443: [web3] Critical bug in Scroll found by Pavel Shabarkin worth 1k ([web3](volumes/web3.md))

## Bridge message spoofing mints tokens on L2
- BBH-02444: [web3] Report: Scroll Mainnet Emergency Upgrade on 2025-04-25 - General - Scroll ([web3](volumes/web3.md))

## Zyxel NAS post-auth blind command injection
- BBH-03193: CVE-2023-37927 & CVE-2023-37928 - Multiple post-auth blind OS command and Python code injection vulnerabilities in Zyxel’s NAS326 devices ([rce](volumes/rce.md))

## Zyxel NAS auth bypass via favicon.ico path plus command injection
- BBH-03194: CVE-2023-4473 & CVE-2023-4474 - Authentication bypass and multiple blind OS command injection vulnerabilities in Zyxel’s NAS326 devices ([rce](volumes/rce.md))

## Cosmovisor stdout-parsed upgrade RCE
- BBH-03218: Not Your Stdout Bug - RCE in Cosmos SDK ([rce](volumes/rce.md))

## MyConnection Server file write to RCE via rtaplugin JAR
- BBH-03234: Revisiting an Old Bug: File Upload to Code Execution ([rce](volumes/rce.md))

## ReportLab HTML-to-PDF Python code injection RCE
- BBH-03245: CVE-2023-33733 RCE via HTMLi in reportlab ([rce](volumes/rce.md))

## Command injection via upload filename
- BBH-03252: Uncovering a Command Injection, $2400 Bounty ([rce](volumes/rce.md))

## WordPress core POP chain to RCE
- BBH-03253: Finding A RCE Gadget Chain In WordPress Core ([rce](volumes/rce.md))

## ManageEngine ADManager Plus command injection via service credentials
- BBH-03266: [CVE-2023–38743] ManageEngine ADManager Command Injection ([rce](volumes/rce.md))

## WS_FTP Ad Hoc pre-auth deserialization RCE
- BBH-03270: RCE in Progress WS_FTP Ad Hoc via IIS HTTP Modules (CVE-2023-40044) ([rce](volumes/rce.md))

## SharePoint pre-auth RCE via JWT none-alg bypass plus BDC code injection
- BBH-03281: [P2O Vancouver 2023] SharePoint Pre-Auth RCE chain (CVE-2023–29357 & CVE-2023–24955) ([rce](volumes/rce.md))

## ServiceNow ChartDataProcessor access control bypass to admin
- BBH-03544: ServiceNow Insecure Access Control To Full Admin Takeover ([idor-access](volumes/idor-access.md))

## Netskope client chained LPE to SYSTEM
- BBH-03558: Netskope Client Service Local Privilege Escalation ([idor-access](volumes/idor-access.md))

## Teams external-tenant file-send IDOR
- BBH-03564: Advisory: IDOR in Microsoft Teams Allows for External Tenants to Introduce Malware ([idor-access](volumes/idor-access.md))

## AWS Directory Service missing PassRole check
- BBH-03611: Spotted: How we discovered Privilege Escalation, missing CloudTrail data and a race condition in AWS Directory Service ([idor-access](volumes/idor-access.md))

## Mass assignment email overwrite locking victim out
- BBH-03725: Mass Assignment leads to the victim’s account being inaccessible forever ([idor-access](volumes/idor-access.md))

## Integration misconfigurations to Tableau admin
- BBH-03730: Privilege Escalations through Integrations ([idor-access](volumes/idor-access.md))

## macOS updater TOCTOU race to root
- BBH-03733: CVE-2023-25394 - VideoStream Local Privilege Escalation ([idor-access](volumes/idor-access.md))

## Email verification token is base64 of email
- BBH-03985: Email Verification Bypass Worth $$$ ([auth-session](volumes/auth-session.md))

## OAuth redirect_uri path confusion plus open redirect ATO
- BBH-03987: Traveling with OAuth - Account Takeover on Booking.com ([auth-session](volumes/auth-session.md))

## SSO passwordless OTP username parameter tampering
- BBH-04052: Bypassing SSO Authentication from the Login Without Password Feature Lead to Account Takeover ([auth-session](volumes/auth-session.md))

## AWS Console login rate-limit bypass
- BBH-04117: Discovering a weakness leading to a partial bypass of the login rate limiting in the AWS Console ([auth-session](volumes/auth-session.md))

## Hardcoded JWT secret auth bypass (CVE-2023-22495)
- BBH-04127: Authentication Bypass in Izanami Docker image 1.10.22 CVE-2023-22495 ([auth-session](volumes/auth-session.md))

## Password reset unlocks locked account
- BBH-04161: Bypassing account lockout through password reset functionality ([auth-session](volumes/auth-session.md))

## Ransack query filter token brute-force ATO
- BBH-04168: Ransacking your password reset tokens ([auth-session](volumes/auth-session.md))

## 2FA code brute-force via missing rate limit
- BBH-04191: Two Factor Authentication Bypass On Facebook ([auth-session](volumes/auth-session.md))

## SAML XSLT transform RCE (CVE-2022-47966)
- BBH-04194: CVE-2022-47966 SAML ShowStopper ([auth-session](volumes/auth-session.md))

## Azure AD SAML persistence via on-behalf-of flow
- BBH-04198: Azure Active Directory Flaw Allowed SAML Persistence ([auth-session](volumes/auth-session.md))

## Leaked AWS keys in PyPI packages
- BBH-04240: I scanned every package on PyPi and found 57 live AWS keys ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions secret leakage via command injection
- BBH-04242: Leaking Secrets From GitHub Actions: Reading Files And Environment Variables, Intercepting Network/Process Communication, Dumping Memory ([cloud-supply](volumes/cloud-supply.md))

## Open sign-up on internal code portal via subdomain of subdomain
- BBH-04266: Unauthorized Sign-up on Subdomain of Subdomain leading to Organization takeover worth $2000 ([recon-methodology](volumes/recon-methodology.md))

## Google Cloud Shell XSS CSRF and token theft
- BBH-04271: [ GCP 2022 ] Few bugs in the google cloud shell ([cloud-supply](volumes/cloud-supply.md))

## Azure Cognitive Search cross-tenant network bypass
- BBH-04286: ACSESSED: Cross-tenant network bypass in Azure Cognitive Search ([cloud-supply](volumes/cloud-supply.md))

## Hardcoded AWS keys in public JS config
- BBH-04298: Owning half of a government assets through AWS ([cloud-supply](volumes/cloud-supply.md))

## Forced browsing with unvalidated team key
- BBH-04338: Scoring $$$ for a very simple bug : You don’t always need proxy tools ([recon-methodology](volumes/recon-methodology.md))

## IBM Cloud PostgreSQL supply-chain attack (Hell's Keychain)
- BBH-04376: Hell’s Keychain: Supply-chain vulnerability in IBM Cloud Databases for PostgreSQL allows potential for unauthorized database access ([cloud-supply](volumes/cloud-supply.md))

## Insecure Firebase Realtime Database rules
- BBH-04394: Firebase Exploit bug bounty ([cloud-supply](volumes/cloud-supply.md))

## REcollapse regex-bypass fuzzing
- BBH-04423: Till REcollapse - Fuzzing the web for mysterious bugs ([recon-methodology](volumes/recon-methodology.md))

## AWS AppSync confused deputy cross-account AssumeRole
- BBH-04425: A Confused Deputy Vulnerability in AWS AppSync ([cloud-supply](volumes/cloud-supply.md))

## Entra Connect SyncJacking hard-match ATO
- BBH-04437: SyncJacking: Hard Matching Vulnerability Enables Azure AD Account Takeover ([cloud-supply](volumes/cloud-supply.md))

## Differential fuzzing of JavaScript JIT engines
- BBH-04480: Jit-Picking: Differential Fuzzing of JavaScript Engines ([recon-methodology](volumes/recon-methodology.md))

## Account takeover via public urlscan.io scan leaks
- BBH-04509: urlscan.io's SOAR spot: Chatty security tools leaking private data ([recon-methodology](volumes/recon-methodology.md))

## Public S3 bucket plus dangling bucket takeover
- BBH-04527: Misconfigured AWS S3 Bucket (Information Disclosure & Subdomain Takeover) ([recon-methodology](volumes/recon-methodology.md))

## Email verification link session confusion ATO
- BBH-05316: Watch out the links : Account takeover! ([ato](volumes/ato.md))

## Android WebView URL validation bypass
- BBH-05369: When Equal is Not, Another WebView Takeover Story ([ato](volumes/ato.md))

## Facebook Canvas postMessage OAuth token theft
- BBH-05435: More secure Facebook Canvas Part 2: More Account Takeovers ([ato](volumes/ato.md))

## IDOR plus client-side session tampering ATO chain
- BBH-05514: Full Account takeover (ATO) — a tale of two bugs 🐛 ([ato](volumes/ato.md))

## Client-side template injection cookie theft ATO
- BBH-05602: C.S.T.I Lead To Account Takeover $$$ ([ato](volumes/ato.md))

## Source code archive leak to PII via APIs
- BBH-05854: How I got access to many PIIs through a source code leak ([info-disclosure](volumes/info-disclosure.md))

## Power Apps OData anonymous list exposure
- BBH-05994: By Design: How Default Permissions on Microsoft Power Apps Exposed Millions ([info-disclosure](volumes/info-disclosure.md))

## Public API leaking waiting-list PII
- BBH-06053: Bug bounty - PHI/PII critical data exposure ([info-disclosure](volumes/info-disclosure.md))

## Exposed S3 buckets and Azure blobs discovery
- BBH-06082: Easy Bounty With Exposed Buckets & Blobs ([info-disclosure](volumes/info-disclosure.md))

## Invoice lookup leaking customer PII
- BBH-06149: PII Leakage - Revealing Secrets ([info-disclosure](volumes/info-disclosure.md))

## GKE Autopilot node compromise via SSH metadata
- BBH-06438: GKE Autopilot Node Compromise via SSH Metadata ([info-disclosure](volumes/info-disclosure.md))

## CSRF token validation flaw chained with clickjacking
- BBH-06902: Improper CSRF token handling leads to site-wide CSRF issue, chained with clickjacking = woot! Multiple sites vulnerable ([csrf](volumes/csrf.md))

## SSRF to SMTP via gopher redirect
- BBH-06984: Hacking the Hackers: Leveraging an SSRF in HackerTarget ([ssrf](volumes/ssrf.md))

## CORS origin reflection via backtick subdomain
- BBH-06987: Tricky CORS Bypass in Yahoo! View ([csrf](volumes/csrf.md))

## CORS misconfiguration exploitation
- BBH-07044: Exploiting CORS misconfigurations for Bitcoins and bounties ([csrf](volumes/csrf.md))

## Missing CSRF token validation on partner portal
- BBH-07046: CSRF in partners.facebook.com ([csrf](volumes/csrf.md))

## Clickjacking to leak identity via access-request email
- BBH-07087: Google Docs 'ClickJacking' (Information Disclosure) ([csrf](volumes/csrf.md))

## Personal identity disclosure via GraphQL photo owner field
- BBH-00866: Disclose the owner of a recruiting manager in Jobs Beta ([misc](volumes/misc.md))

## Messenger user ranking disclosure and page admin identification
- BBH-00874: View the ranked messenger users for any page ([misc](volumes/misc.md))

## Facebook Page Tab takeover via lapsed third-party references
- BBH-00878: Taking over Facebook Page Tabs ([misc](volumes/misc.md))

## Mass XS-Search via error-based cache attack across Google products
- BBH-00881: Mass XS-Search using Cache Attack ([misc](volumes/misc.md))

## XSS via uploaded SWF file
- BBH-01409: XSS Through SWF file! ([xss](volumes/xss.md))

## Self-XSS to stored XSS via broken access control
- BBH-01416: Turning Self XSS to good XSS via access control ([xss](volumes/xss.md))

## Stored XSS via student name fired on delete
- BBH-01429: How I stumbled upon a Stored XSS(My first bug bounty story). ([xss](volumes/xss.md))

## Reflected XSS via tracking_id parameter
- BBH-01444: Reflected XSS on ws-na.amazon-adsystem.com(Amazon) ([xss](volumes/xss.md))

## XSS worm via attachment filename in webmail
- BBH-01452: XSS worm – A creative use of web application vulnerability ([xss](volumes/xss.md))

## DeFi rounding-convention exploit in liquidation
- BBH-02445: [web3] Rounding convention bug disclosure ([web3](volumes/web3.md))

## Cross-chain bridge self-relay bypass to steal relay refunds
- BBH-02446: [web3] High bug in Across V3 found by Zach Obront & deadrosesxyz ([web3](volumes/web3.md))

## DeFi flash-loan pool DoS via direct token transfer breaking balance invariant
- BBH-02513: [No Bounty] DoS Vulnerability in Smart Contracts | by Hacking articles ([web3](volumes/web3.md))

## Self-hosted GitHub runner takeover to tamper validator releases
- BBH-03050: Web3’s Achilles’ Heel: A Supply Chain Attack on Astar Network ([web3](volumes/web3.md))

## HTTP request smuggling bypass via obfuscated Transfer-Encoding
- BBH-03288: DoubleQlik: Bypassing the Fix for CVE-2023-41265 to Achieve Unauthenticated Remote Code Execution ([rce](volumes/rce.md))

## Electron XSS to RCE via parser differential and CSP bypass
- BBH-03296: Remote Code Execution in Tutanota Desktop due to Code Flaw ([rce](volumes/rce.md))

## Fileless PHP RCE via PHPRC and auto_prepend_file
- BBH-03302: Fileless Remote Code Execution on Juniper Firewalls ([rce](volumes/rce.md))

## Unauthenticated RCE via arbitrary object creation in CraftCMS
- BBH-03317: CraftCMS RCE ([rce](volumes/rce.md))

## Windows theme TOCTOU signature bypass to RCE
- BBH-03320: CVE-2023-38146: Arbitrary Code Execution via Windows Themes ([rce](volumes/rce.md))

## Kubernetes Windows node command injection via subPath PowerShell interpolation
- BBH-03322: Can't Be Contained: Finding a Command Injection Vulnerability in Kubernetes ([rce](volumes/rce.md))

## Authenticated admin RCE via PCRE backtrack-limit filter bypass
- BBH-03330: MyBB Admin Panel RCE CVE-2023-41362 ([rce](volumes/rce.md))

## Pre-auth RCE via Orbeon Forms sandbox XPL execute-processor
- BBH-03335: Orbeon Forms: The Final Form? On A Journey To RCE ([rce](volumes/rce.md))

## RCE via unconverted original file left in web-accessible upload directory
- BBH-03336: Unveiling RCE on Dutch Government Website ([rce](volumes/rce.md))

## Superset metadata-database takeover to pickle RCE
- BBH-03342: Apache Superset Part II: RCE, Credential Harvesting and More ([rce](volumes/rce.md))

## Privilege escalation via symlink in Group Policy processing
- BBH-03753: Privilege Escalation in Microsoft Windows ([idor-access](volumes/idor-access.md))

## IAP bypass via unauthenticated token issuance leading to account takeover
- BBH-03943: Clipchamp ( Microsoft Office Product) - Google IAP Authorization bypass allowed access to Internal Environment Leading to Zero Interaction Account takeover ([idor-access](volumes/idor-access.md))

## XS-Leaks deanonymization via iframe-resizer size oracle
- BBH-03945: Deanonymizing OpenSea NFT Owners via Cross-Site Search Vulnerability ([web3](volumes/web3.md))

## Privilege escalation via sudo ssh-keygen -D shared library loading
- BBH-03946: Leveraging ssh-keygen for Arbitrary Execution (and Privilege Escalation) ([idor-access](volumes/idor-access.md))

## IDOR invoice download chained with OTP disclosure to account takeover
- BBH-03989: How a simple IDOR impacted the data of thousands of customers of an Indian automotive giant ([idor-access](volumes/idor-access.md))

## Auth bypass via login response manipulation
- BBH-04276: Authentication Bypass in Nexus manager (version 3.37.3–02) ([auth-session](volumes/auth-session.md))

## Facebook ATO via recovery-flow parameter tampering
- BBH-04291: 0 click Facebook Account Takeover and Two-Factor Authentication Bypass ([auth-session](volumes/auth-session.md))

## Deactivated-account access via 2FA-only session issuance
- BBH-04392: 2FA Enabled Accounts Can Bypass Authentication & Access Account After Deactivation ([auth-session](volumes/auth-session.md))

## Rate-limit bypass via reCAPTCHA-disable header and token minting
- BBH-04393: Unique Rate limit bypass worth 1800$ ([auth-session](volumes/auth-session.md))

## Firebase OAuth origin bypass via hosts-file domain jacking
- BBH-04412: Dodging OAuth origin restrictions for Firebase spelunking ([auth-session](volumes/auth-session.md))

## Cloud storage quota bypass via mobile API
- BBH-04443: MEGA’s Unlimited Cloud Storage Vulnerability ([cloud-supply](volumes/cloud-supply.md))

## Firebase data breach via insecure security rules
- BBH-04460: Firebase: Insecure by Default (feat. that one time our classmates tried to sue us) ([cloud-supply](volumes/cloud-supply.md))

## Privilege escalation via hardcoded JWT secret
- BBH-04461: SSD Advisory – Cisco Secure Manager Appliance jwt_api_impl Hardcoded JWT Secret Elevation of Privilege ([auth-session](volumes/auth-session.md))

## TOTP backup insecurity in popular 2FA apps
- BBH-04470: Security and Privacy Failures in Popular 2FA Apps ([auth-session](volumes/auth-session.md))

## 2FA bypass via leaked pre-auth token and org switching
- BBH-04514: 2FA Bypass due to information disclosure & Improper access control. ([auth-session](volumes/auth-session.md))

## Supply-chain takeover via GitHub namespace retirement bypass
- BBH-04533: Attacking The Software Supply Chain With A Simple Rename ([cloud-supply](volumes/cloud-supply.md))

## Exchange NTLM relay between servers (ProxyRelay)
- BBH-04562: A New Attack Surface on MS Exchange Part 4 - ProxyRelay! ([recon-methodology](volumes/recon-methodology.md))
- BBH-04563: Alternative link ([misc](volumes/misc.md))

## AWS privilege escalation via SDK credential fallback to system role
- BBH-04574: The Danger of Falling to System Role in AWS SDK Client ([cloud-supply](volumes/cloud-supply.md))

## Private npm package disclosure via timing attack
- BBH-04603: Threat Alert: Private npm Packages Disclosed via Timing Attacks ([cloud-supply](volumes/cloud-supply.md))

## Subdomain takeover via SaaS custom-domain claim
- BBH-04611: Taking over the Medium subdomain using Medium ([recon-methodology](volumes/recon-methodology.md))

## Grammar-based snapshot fuzzing of a game server XML-RPC interface
- BBH-04635: Hacking TMNF: Part 1 - Fuzzing the game server ([recon-methodology](volumes/recon-methodology.md))

## Composer/Packagist argument injection supply chain attack
- BBH-04637: Securing Developer Tools: A New Supply Chain Attack on PHP ([recon-methodology](volumes/recon-methodology.md))

## Universal stored XSS via Netlify IPX header injection and cache poisoning
- BBH-04690: Exploiting Web3’s Hidden Attack Surface: Universal XSS on Netlify’s Next.js Library ([web3](volumes/web3.md))

## Cross-tenant cloud volume access via missing authorization check
- BBH-04698: AttachMe: critical OCI vulnerability allows unauthorized access to customer cloud storage volumes ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions abuse via provisioner process injection
- BBH-04704: How to hack Github Actions ([cloud-supply](volumes/cloud-supply.md))

## Pre-auth DoS via certificate chain loop in OPC UA server
- BBH-04720: Pwn2Own Miami 2022: Unified Automation C++ Demo Server DoS ([recon-methodology](volumes/recon-methodology.md))

## Firecracker microVM isolation weaknesses
- BBH-04738: Attacking Firecracker: AWS' microVM Monitor Written in Rust ([cloud-supply](volumes/cloud-supply.md))

## Unauthenticated admin password disclosure via hard-coded crypto keys
- BBH-04824: [CVE-2020-2733] JD Edwards EnterpriseOne Tools admin password not adequately protected ([recon-methodology](volumes/recon-methodology.md))

## VMware Workspace ONE local privilege escalation to root
- BBH-04923: CVE-2022-31660 and CVE-2022-31661 (FIXED): VMware Workspace ONE Access, Identity Manager, and vRealize Automation LPE ([recon-methodology](volumes/recon-methodology.md))

## Account takeover via Cognito email claim confusion
- BBH-05671: Flickr Account Takeover ([ato](volumes/ato.md))

## Zero-click ATO via stored XSS and IDOR password change
- BBH-05682: Zero Click To Account Takeover ([ato](volumes/ato.md))

## Domain takeover via TLD registrar SQL injection
- BBH-05720: Exploiting Vulnerabilities in a TLD Registrar to Takeover Tether, Google, and Amazon ([ato](volumes/ato.md))

## Pre-auth CI/CD takeover via unauthenticated add-on endpoints
- BBH-05805: Agent 007: Pre-Auth Takeover of Build Pipelines in GoCD ([ato](volumes/ato.md))

## JWT theft via host-suffix input validation flaw
- BBH-05812: Account Takeover via improper input validation ([ato](volumes/ato.md))

## Internal URL enumeration via cache-existence oracle
- BBH-06494: Enumerate internal cached URLs which lead to data exposure ([info-disclosure](volumes/info-disclosure.md))

## Internal CDN file access via substituted upload HANDLE
- BBH-06506: Access files uploaded by employees to internal CDNs / Regenerate URL signature of user uploaded content. ([info-disclosure](volumes/info-disclosure.md))

## Internal translation data leak via unauthorised API endpoint
- BBH-06510: Leak of internal categorySets names and employees test accounts. ([info-disclosure](volumes/info-disclosure.md))

## Internal data leak via leaked credentials and partial 2FA session
- BBH-06522: Leaked Credentials gives access to internalfb.com ([info-disclosure](volumes/info-disclosure.md))

## Staff PII disclosure via over-sharing ticket API response
- BBH-06573: Staff Information Disclosure on Support Ticketing System ($x,xxx) ([info-disclosure](volumes/info-disclosure.md))

## Username enumeration via marketing-consent API oracle
- BBH-06626: id.atlassian.com Username enumeration ([info-disclosure](volumes/info-disclosure.md))

## SSRF via open TURN relay to internal services and cloud metadata
- BBH-06725: How we abused Slack's TURN servers to gain access to internal services ([info-disclosure](volumes/info-disclosure.md))

## Covert exfiltration and anti-debugging via SourceMappingURL
- BBH-06777: Javascript Anti Debugging - Abusing SourceMappingURL ([info-disclosure](volumes/info-disclosure.md))

## GCP metadata service protection bypass via URL parsing quirks
- BBH-06846: v1 Instance Metadata Service protections bypass ([info-disclosure](volumes/info-disclosure.md))

## Payment amount tampering via PayPal POST parameters
- BBH-00884: How i Bought VPS, Hosting, Domain only $0.01 ([misc](volumes/misc.md))

## CSS attribute-selector keylogging via Slack custom themes
- BBH-00885: Keylogging users via Slack themes ([misc](volumes/misc.md))

## Null byte buffer overflow leaking server memory
- BBH-00894: Filling in the Blanks: Exploiting Null Byte Buffer Overflow for a $40,000 Bounty ([misc](volumes/misc.md))

## User enumeration via username-availability endpoint with empty query
- BBH-00901: [Leak] Can I take the user information, please?!! ([misc](volumes/misc.md))

## Confluence Widget Connector SSTI/RCE via _template parameter (CVE-2019-3396)
- BBH-00902: How I hacked 50+ Companies in 6 hrs ([misc](volumes/misc.md))

## RTLO filename extension spoofing in Opera Mini downloads (CVE-2019-18624)
- BBH-00904: Illegal Rendered at Download Feature in Several Apps (including Opera Mini) that Lead to Extension Manipulation (with RTLO) ([misc](volumes/misc.md))

## Session expiration bypass in Facebook Creator app via offline publish
- BBH-00906: Session Expiration Bypass in Facebook Creator App ([misc](volumes/misc.md))

## Self-XSS escalated to stored XSS via unauthenticated email link
- BBH-01461: Self XSS to Interesting Stored XSS ([xss](volumes/xss.md))

## Reflected XSS via META http-equiv refresh injection
- BBH-01520: XSS bypass using META tag in realestate.postnl.nl ([xss](volumes/xss.md))

## Unauthenticated RCE via Imagick SVG/MSL polyglot
- BBH-03348: Blog: CVE-2023-4634 - Tricky Unauthenticated RCE on Wordpress Media Library Assistant Plugin using a good old Imagick ([rce](volumes/rce.md))

## RCE via unauthenticated admin panel extension upload
- BBH-03354: RCE on Application’s Tracking Admin Panel ([rce](volumes/rce.md))

## Unauthenticated RCE via HTTP request tunneling + path traversal (ZeroQlik)
- BBH-03357: ZeroQlik: Achieving Unauthenticated Remote Code Execution via HTTP Request Tunneling and Path Traversal ([rce](volumes/rce.md))

## RCE via npm dependency confusion
- BBH-03361: Dependency Confusion Attack: A Route to RCE ([rce](volumes/rce.md))

## RCE via terminal escape-sequence stdin injection (iTerm2)
- BBH-03365: From Terminal Output to Arbitrary Remote Code Execution ([rce](volumes/rce.md))

## Unauthenticated RCE via J-Web file upload + PHPRC env injection
- BBH-03370: CVE-2023-36844 And Friends: RCE In Juniper Devices ([rce](volumes/rce.md))

## RCE via IDOR password reset to admin + PHP execution feature
- BBH-03371: RCE via Account Takeover ([rce](volumes/rce.md))

## Authenticated RCE via SQLite injection in certificate upload
- BBH-03377: (CVE-2023-32530) Trend Micro Apex Central 2019 (<= Build 6016) Authenticated RCE ([rce](volumes/rce.md))

## RCE via default credentials on SAP Commerce hac + Groovy console
- BBH-03402: How I got Two RCE at BBP Program @0xbartita ([rce](volumes/rce.md))

## RCE via race condition in GNSS auto-alignment kill command
- BBH-03406: Advisory | NetModule Router Software Race Condition Leads to Remote Code Execution ([rce](volumes/rce.md))

## NSPredicate code-signing bypass on macOS and iOS
- BBH-04045: Trellix Advanced Research Center Discovers a New Privilege Escalation Bug Class on macOS and iOS ([idor-access](volumes/idor-access.md))

## IDOR via user_id cookie in email-change flow
- BBH-04088: IDOR Leads to MASS Account Takeover ([idor-access](volumes/idor-access.md))

## Azure AD Access Panel group enumeration bypass
- BBH-04129: Azure security — Internal recon leveraging lack of access control ([idor-access](volumes/idor-access.md))

## IDOR via user_id in sessionStorage
- BBH-04133: IDOR - Inside the Session Storage ([idor-access](volumes/idor-access.md))

## IDOR hunting methodology — base64-encoded user ID in GraphQL
- BBH-04140: An IDOR vulnerability often hides many others ([idor-access](volumes/idor-access.md))

## Admin auth bypass via JWT realm manipulation and upload arbitrary file overwrite
- BBH-04561: 23000$ for Authentication Bypass & File Upload & Arbitrary File Overwrite ([auth-session](volumes/auth-session.md))

## FortiOS authentication bypass via spoofed Forwarded header (CVE-2022-40684)
- BBH-04596: FortiOS, FortiProxy, and FortiSwitchManager Authentication Bypass Technical Deep Dive (CVE-2022-40684) ([auth-session](volumes/auth-session.md))

## Auth bypass via credentials hardcoded in JavaScript bundle
- BBH-04621: Auth Bypass Via Exposed Credentials ([auth-session](volumes/auth-session.md))

## 2FA bypass via client-side response manipulation
- BBH-04639: My First And Second Bugs Are — 2FA Bypass ([auth-session](volumes/auth-session.md))

## Authentication bypass via business-logic flaws (five techniques)
- BBH-04659: Exploits Explained: 5 Unusual Authentication Bypass Techniques ([auth-session](volumes/auth-session.md))

## Account takeover via password reset token leaked in API response
- BBH-04705: Android Application Forgot Password Token Leakage Leading to Account Takeover ([auth-session](volumes/auth-session.md))

## API token disclosure via secrets in Android APK BuildConfig
- BBH-04732: Contentful Access Token Disclosure in Android APK ([auth-session](volumes/auth-session.md))

## Web3 payment parameter tampering — ticket count vs transaction hash mismatch
- BBH-04834: Blockchain Network is Secured! But not the apps and their Integrations ([web3](volumes/web3.md))

## 2FA bypass via mtoken parameter manipulation
- BBH-04855: 2FA Bypass Do Re Mi ([auth-session](volumes/auth-session.md))

## Email verification bypass via OTP brute-force and client-side sec parameter removal
- BBH-04876: An Unusual Tale of Email Verification Bypass ([auth-session](volumes/auth-session.md))

## Cloud tenant isolation failure via managed PostgreSQL privilege escalation
- BBH-04891: The cloud has an isolation problem: PostgreSQL vulnerabilities affect multiple cloud vendors ([cloud-supply](volumes/cloud-supply.md))

## WAF bypass via hex-encoded XSS payload
- BBH-04912: Bypassed Cloudflare’s Web Application Firewall (WAF) ([cloud-supply](volumes/cloud-supply.md))

## Email hijacking via Cloudflare Email Routing unverified zone overwrite
- BBH-04926: Hijacking email with Cloudflare Email Routing ([cloud-supply](volumes/cloud-supply.md))

## RCE and secret exfiltration via GitHub Actions workflow injection
- BBH-04952: Exploiting GitHub Actions on open source projects ([cloud-supply](volumes/cloud-supply.md))

## Broken OTP allowing registration with a victim's email
- BBH-04974: SecStory: How I Found Multiple P1 Vulnerabilities without Recon ([recon-methodology](volumes/recon-methodology.md))

## Silent data exfiltration via AWS S3 Replication rule abuse
- BBH-04982: Abusing the Replicator: Silently Exfiltrating Data with the AWS S3 Replication Service ([cloud-supply](volumes/cloud-supply.md))

## Credential disclosure via plaintext passwords in Azure Arc logs
- BBH-04990: Logging Passwords in Plaintext in Azure Arc ([cloud-supply](volumes/cloud-supply.md))

## Vhost discovery with ffuf
- BBH-05000: FFUF-ing RECON, or how to get to P1–P3 from a slightly different recon ([recon-methodology](volumes/recon-methodology.md))

## Sensitive account exposure via wayback URL mining
- BBH-05009: Good Recon Leads To Senssitive Accounts ([recon-methodology](volumes/recon-methodology.md))

## DLL hijacking via npm CLI OpenSSL provider loading (CVE-2022-32223)
- BBH-05025: CVE-2022-32223 Discovery: DLL Hijacking via npm CLI ([cloud-supply](volumes/cloud-supply.md))

## SSRF via image fetch proxy to cloud metadata
- BBH-05103: Hacking a NFT Platform ([web3](volumes/web3.md))

## Browser memory corruption via extension API fuzzing
- BBH-05135: A Story of a Bug Found Fuzzing ([recon-methodology](volumes/recon-methodology.md))

## Admin panel access via JS mining + origin IP discovery
- BBH-05163: How to find & access Admin Panel by digging into JS files…🥰 ([recon-methodology](volumes/recon-methodology.md))

## Wormable stored XSS in NFT marketplace profile
- BBH-05276: Palisade identifies Wormable Cross-Site Scripting Vulnerability affecting Rarible’s NFT Marketplace ([web3](volumes/web3.md))

## Account takeover via IDOR in profile edit (u_id swap)
- BBH-05313: Multiple vulnerability leading to account takeover in TikTok SMB subdomain. ([recon-methodology](volumes/recon-methodology.md))

## RCE via malicious Git local config (core.fsmonitor)
- BBH-05395: Securing Developer Tools: Git Integrations ([recon-methodology](volumes/recon-methodology.md))

## Account takeover via missing email ownership verification on signup
- BBH-05845: Account Takeover — Story of 2 same issues in a single program but different sub-domains. ([ato](volumes/ato.md))

## Account takeover via client-side phone number validation bypass
- BBH-05877: Improper phone number validation to account takeover ([ato](volumes/ato.md))

## Account takeover via Facebook flash-call recovery nonce brute-force
- BBH-05932: Facebook email disclosure and account takeover ([ato](volumes/ato.md))

## Organization takeover via exposed GitHub token in public scripts directory
- BBH-05937: Full structure takeover to many brands of company ([ato](volumes/ato.md))

## Facebook account takeover via Canvas postMessage origin validation flaws
- BBH-05946: More secure Facebook Canvas : Tale of $126k worth of bugs that lead to Facebook Account Takeovers ([ato](volumes/ato.md))

## RCE via build config leading to internal Docker registry access
- BBH-06932: How I could access your internal servers, steal and modify your image repository ([info-disclosure](volumes/info-disclosure.md))

## FBML DOM traversal leaking friends data
- BBH-07101: Facebook FBML DOM Traversal (Information Disclosure) ([info-disclosure](volumes/info-disclosure.md))

## Public log directory exposes plain-text credentials
- BBH-00907: How I earned \(\) by finding confidential customer data including plain-text passwords! ([misc](volumes/misc.md))

## Privilege escalation hunting with Autorize
- BBH-00912: Escalating Privileges like a Pro ([misc](volumes/misc.md))

## Public S3 bucket leaks chatbot credentials and message logs
- BBH-00915: 1-800-Flowers Credentials and message log leak via facebook.com/facebook ([misc](volumes/misc.md))

## 2FA bypass via phone-number ID swap in recovery code request
- BBH-00919: How I bypassed 2 Factor Authentication ([misc](volumes/misc.md))

## Whitehat test account acts as hidden Business Manager admin
- BBH-00923: Whitehat test accounts can act as Hidden Admin with Business manager / Ad Accounts. ([misc](volumes/misc.md))

## Hidden-input XSS via accesskey and onclick
- BBH-01526: XSS in hidden input fields ([xss](volumes/xss.md))

## Reflected XSS via javascript: URL in OIDC logout page across many subdomains
- BBH-01534: How I Discovered XSS that Affects around 20 Uber Subdomains ([xss](volumes/xss.md))

## Chained DOM XSS via CSRF-set cookie and clickjacking
- BBH-01540: Chain exploitation of XSS ([xss](volumes/xss.md))

## Malicious theme archive loads unsigned code in privileged Theme Manager
- BBH-03439: Huawei Theme Manager Arbitrary Code Execution ([rce](volumes/rce.md))

## Metabase pre-auth RCE via leaked setup token and H2 JDBC abuse
- BBH-03444: Chaining our way to Pre-Auth RCE in Metabase (CVE-2023-38646) ([rce](volumes/rce.md))

## OpenSSH forwarded ssh-agent RCE via PKCS#11 library side effects
- BBH-03448: CVE-2023-38408: Remote Code Execution in OpenSSH’s forwarded ssh-agent ([rce](volumes/rce.md))

## ColdFusion pre-auth RCE via WDDX deserialization and JNDI gadget
- BBH-03471: Adobe ColdFusion Pre-Auth RCE(s) ([rce](volumes/rce.md))

## Unauthenticated RCE in Aerohive AP via ah_acsd buffer overflow
- BBH-03478: Bee-yond Capacity: Unauthenticated RCE in Extreme Networks/Aerohive Wireless APs - CVE-2023-35803 ([rce](volumes/rce.md))

## Ghostscript pipe-device path validation bypass leads to code execution on file open
- BBH-03479: Proof of Concept Developed for Ghostscript CVE-2023-36664 Code Execution Vulnerability ([rce](volumes/rce.md))

## Foswiki path traversal overwrites AdminGroup then mail-program RCE
- BBH-03484: Critical Foswiki Vulnerablities: A Logic Error Turned Remote Code Execution ([rce](volumes/rce.md))

## Unauthenticated RCE in ACT! sync service via custom .NET Remoting channel
- BBH-03490: From Blackbox .NET Remoting to Unauthenticated Remote Code Execution ([rce](volumes/rce.md))

## Windows activation context cache poisoning LPE
- BBH-04179: Activation Context Cache Poisoning: Exploiting CSRSS For Privilege Escalation ([idor-access](volumes/idor-access.md))

## Azure CBA passwordless persistence and privilege escalation
- BBH-04290: Passwordless Persistence and Privilege Escalation in Azure ([idor-access](volumes/idor-access.md))

## Workspace plan downgrade deletes accounts and data
- BBH-04321: Privilege escalation leads to deleting other user’s account and company Workspace [Access Control] ([idor-access](volumes/idor-access.md))

## Low-entropy predictable session token brute force
- BBH-04969: How I Gained Access To A Finance Company’s Accounts (Session Hijacking) ([auth-session](volumes/auth-session.md))

## DLL hijacking in Azure Site Recovery service directory (CVE-2022-33675)
- BBH-05026: Microsoft Azure Site Recovery DLL Hijacking ([cloud-supply](volumes/cloud-supply.md))

## OAuth token theft via non-happy path and URL-leak gadgets
- BBH-05045: Account hijacking using "dirty dancing" in sign-in OAuth-flows ([auth-session](volumes/auth-session.md))

## Password reset token verified separately, never enforced on password change
- BBH-05056: Admin account takeover via weird Password Reset Functionality ([auth-session](volumes/auth-session.md))

## curl Set-Cookie flood denial of service (CVE-2022-32205)
- BBH-05078: CVE-2022-32205: Set-Cookie denial of service ([auth-session](volumes/auth-session.md))

## OTP sent to attacker number via inconsistent step validation
- BBH-05099: Account Takeover by OTP bypass ([auth-session](volumes/auth-session.md))

## Personal access token bundled in shipped Electron app
- BBH-05100: Personal Access Token Disclosure in Asana Desktop Application ([auth-session](volumes/auth-session.md))

## SynLapse Azure Synapse cross-tenant RCE and credential leak
- BBH-05123: SynLapse – Technical Details for Critical Azure Synapse Vulnerability ([cloud-supply](volumes/cloud-supply.md))

## Synapse Spark VM root escalation and hosts file poisoning
- BBH-05128: Microsoft Azure Synapse Pwnalytics ([cloud-supply](volumes/cloud-supply.md))

## JSON parser differential (NUL-byte duplicate key) auth bypass (CVE-2022-1040)
- BBH-05139: CVE-2022-1040 Sophos XG Firewall Authentication bypass ([auth-session](volumes/auth-session.md))

## Public S3 bucket exposing internal database backups
- BBH-05180: How I Found a company’s internal S3 Bucket with 41k Files ([cloud-supply](volumes/cloud-supply.md))

## Variant cloud analysis finds target missed from other vantage points
- BBH-05203: Variant Cloud Analysis ([cloud-supply](volumes/cloud-supply.md))

## Cloudflare Pages build worker escape steals cross-tenant secrets
- BBH-05229: Cloudflare Pages, part 1: The fellowship of the secret ([cloud-supply](volumes/cloud-supply.md))

## Cloudflare Pages build pipeline vulnerabilities (vendor account)
- BBH-05232: Cloudflare writeup ([cloud-supply](volumes/cloud-supply.md))

## GitHub Action artifact extraction overwrites workflow scripts
- BBH-05246: Vulnerable GitHub Actions Workflows Part 2: Actions That Open the Door to CI/CD Pipeline Attacks ([cloud-supply](volumes/cloud-supply.md))

## Origin IP discovery bypassing Cloudflare to weak-credential admin login
- BBH-05402: From Recon via Censys and DNSdumpster, to Getting P1 by Login Using Weak Password – “password” ([recon-methodology](volumes/recon-methodology.md))

## Cross-tenant token theft via unauthenticated local identity endpoint
- BBH-05429: AutoWarp: Critical Cross-Account Vulnerability in Microsoft Azure Automation Service ([recon-methodology](volumes/recon-methodology.md))

## Passive recon pivoting to overlooked duplicate hosting
- BBH-05473: Passive Recon with Spyse (Part-II) ([recon-methodology](volumes/recon-methodology.md))

## YouTube recon surfacing unlisted apps and subdomain takeover
- BBH-05479: Recon and YouTube, is that a thing? ([recon-methodology](volumes/recon-methodology.md))

## Dependency confusion via unclaimed internal package names
- BBH-05541: How I approached Dependency Confusion! ([recon-methodology](volumes/recon-methodology.md))

## Coverage-guided fuzzing of RDP client virtual channels
- BBH-05776: Fuzzing Microsoft's RDP Client using Virtual Channels: Overview & Methodology ([recon-methodology](volumes/recon-methodology.md))

## WordPress installer left enabled grants admin account
- BBH-05973: ATO of WordPress Website “4 digits €€€€ Bounty in 5 Minute!” ([ato](volumes/ato.md))

## Malicious e-book PDF chains to Kindle root takeover
- BBH-06041: Do you like to read? I can take over your Kindle with an e-book ([ato](volumes/ato.md))

## SQL dump plus broken password reset enables mass account takeover
- BBH-06081: Bug Chain leads to Mass Account Takeover! ([ato](volumes/ato.md))

## Multiple unauthenticated account takeover techniques
- BBH-06122: Account Takeovers — Believe the Unbelievable ([ato](volumes/ato.md))

## Password reset email array injection leaks victim reset token
- BBH-06160: Zero Click account Takeover ([ato](volumes/ato.md))

## EXIF geolocation retained in uploaded images
- BBH-00926: EXIF Geolocation Data Not Stripped From Uploaded Images ([misc](volumes/misc.md))

## CSRF account takeover via profile edit endpoint
- BBH-00929: How I made 1000$ with AT&T Bug Bounty(H1) ([misc](volumes/misc.md))

## OAuth redirect_uri subdomain acceptance in GitHub
- BBH-00949: Bug or Feature? GitHub Adventure #001 ([misc](volumes/misc.md))

## Open redirect leaking business ID via referrer
- BBH-00953: Business ID leak via Creative Hub redirect ([misc](volumes/misc.md))

## Stored XSS chaining to CSRF admin takeover in Dolibarr
- BBH-00954: Admin hijacked by Sea Surf Pirates ([misc](volumes/misc.md))

## LOAD DATA LOCAL INFILE file read via MySQL client feature
- BBH-00957: Client, not client! ([misc](volumes/misc.md))

## Referer leak of private document link via embedded site
- BBH-00958: Google Referer Leak Bug ([misc](volumes/misc.md))

## Full-page deface via charcode-encoded HTML injection
- BBH-01571: XSS with HTML and how to convert the HTML into charcode() ([xss](volumes/xss.md))

## Stored XSS via Ghost settings API PUT
- BBH-01576: XSS with PUT in Ghost Blog ([xss](volumes/xss.md))

## DOM XSS via Branch.io amp-iframe-redirect
- BBH-01592: DOM-XSS Bug Affecting Tinder, Shopify, Yelp, and More ([xss](volumes/xss.md))

## Stored XSS via unvalidated Open Graph embed
- BBH-01595: Persistent XSS (unvalidated Open Graph embed) at LinkedIn.com ([xss](volumes/xss.md))

## Stored XSS via unvalidated oEmbed MITM
- BBH-01601: Persistent XSS (Unvalidated oEmbed) at Medium.com ([xss](volumes/xss.md))

## RCE via allowed .class extension in Atlassian Companion
- BBH-03493: macOS Atlassian Companion Remote Code Execution ([rce](volumes/rce.md))

## Command injection via branch name in GitLab CLI browser launch
- BBH-03499: RCE In GitLab's CLI Tool ([rce](volumes/rce.md))

## RCE via default credentials on Tiny File Manager
- BBH-03501: Story Of My First RCE :) ([rce](volumes/rce.md))

## Unauthenticated RCE via AES padding oracle in ShareFile upload
- BBH-03507: Encrypted Doesn't Mean Authenticated: ShareFile RCE (CVE-2023-24489) ([rce](volumes/rce.md))

## Unauthenticated RCE via DDM auth bypass in IBM i
- BBH-03514: Technical Details of CVE-2023-30990 - Unauthenticated RCE in IBM i DDM Service ([rce](volumes/rce.md))

## Unauthenticated RCE via Java deserialization in Aria Operations for Logs
- BBH-03532: CVE-2023-20864: Remote Code Execution In VMware Aria Operations For Logs ([rce](volumes/rce.md))

## Auth bypass via leaked authUUID leading to admin takeover in ArcServe UDP
- BBH-03534: CVE-2023-26258 – Remote Code Execution in ArcServe UDP Backup ([rce](volumes/rce.md))

## Process injection via RWX DLL section (Mockingjay)
- BBH-03535: Process Mockingjay: Echoing RWX In Userland To Achieve Code Execution ([rce](volumes/rce.md))

## RCE via path traversal in OnlyOffice forum upload handler
- BBH-03569: RCE via Path Traversal vulnerability in Onlyoffice CommunityServer < 12.5.2 (CVE-2023-34939) ([rce](volumes/rce.md))

## IDOR chain via leaked resume share-link UID
- BBH-04365: 3 Step IDOR in HackerResume ([idor-access](volumes/idor-access.md))

## IDOR in AppSheet email template document ID
- BBH-04477: Google VRP (Acquisitions) — [Insecure Direct Object Reference] 2nd ([idor-access](volumes/idor-access.md))

## Unauthenticated API email send via Swagger UI
- BBH-04505: Improper Access Control — My Third Finding on Hackerone! ([idor-access](volumes/idor-access.md))

## Unauthenticated GraphQL team invite leading to admin takeover
- BBH-04604: Broken Access Control leads to full team takeover and privilege escalation ([idor-access](volumes/idor-access.md))

## Auth bypass via path traversal in ingress-nginx
- BBH-05166: External Authentication bypass in ingress-nginx ([auth-session](volumes/auth-session.md))

## Email verification bypass via reused confirm keys
- BBH-05169: Weird Email Verification Bypass ([auth-session](volumes/auth-session.md))

## OAuth token forgery via leaked client secret
- BBH-05214: Forging OAuth tokens using discovered client id and client secret ([auth-session](volumes/auth-session.md))

## OTP bypass via JSON array type confusion
- BBH-05223: Account verification code bypass lead to a $4000 bounty ([auth-session](volumes/auth-session.md))

## 2FA bypass via post-reset integration redirect
- BBH-05227: Its all about 2fa bypass, or Account Takeover ([auth-session](volumes/auth-session.md))

## Auth bypass via semicolon path parameter in Jira Seraph
- BBH-05235: CVE-2022-0540 - Authentication bypass in Seraph ([auth-session](volumes/auth-session.md))

## SAML response takeover via OAuth code pool confusion
- BBH-05244: CVE-2022-25262 | JetBrains Hub single-click SAML response takeover ([auth-session](volumes/auth-session.md))

## AWS Cognito email change to victim email with client-side verification check
- BBH-05247: ATO without any interaction [aws cognito misconfiguration] ([cloud-supply](volumes/cloud-supply.md))

## Cross-account database access via Azure PostgreSQL ExtraReplica
- BBH-05252: Wiz Research discovers "ExtraReplica"— a cross-account database vulnerability in Azure PostgreSQL ([cloud-supply](volumes/cloud-supply.md))

## Azure Monitor KQL adx() token exfiltration
- BBH-05256: Azure Monitor – Malicious KQL Query ([cloud-supply](volumes/cloud-supply.md))

## SSRF via ODoH relay to cloud metadata
- BBH-05265: Security issues with cloudflare/odoh-server-go and the ODoH RFC draft ([cloud-supply](volumes/cloud-supply.md))

## AWS MFA condition bypass via CloudShell ghost session keys
- BBH-05294: Threat Evasion for aws:multifactorAuthPresent condition using Cloudshell ([cloud-supply](volumes/cloud-supply.md))

## AWS RDS local file read via log_fdw validator removal
- BBH-05303: AWS RDS Vulnerability Leads to AWS Internal Service Credentials ([cloud-supply](volumes/cloud-supply.md))

## Azure AD consent bypass via preAuthorizedApplications
- BBH-05310: MSRC – Joint security research write up – Azure AD Consent bypass disclosure with Kim Jamia – Q1/2022 ([cloud-supply](volumes/cloud-supply.md))

## Azure AD internal info disclosure via Diagnostics API
- BBH-05317: Azure Active Directory Exposes Internal Information ([cloud-supply](volumes/cloud-supply.md))

## npm 2FA enumeration enabling supply-chain account takeover
- BBH-05320: New npm Flaws Let Attackers Better Target Packages for Account Takeover ([cloud-supply](volumes/cloud-supply.md))

## CloudKit share record leaks private file title
- BBH-05324: CloudKit Share Records leak the title of private iCloud files ([cloud-supply](volumes/cloud-supply.md))

## Custom wordlist fuzzing exposes sensitive endpoint
- BBH-05847: Power of Your Own Wordlist — Fuzz for Log File Leads to Information Leakage ([recon-methodology](volumes/recon-methodology.md))

## Google dorking exposes admin panel with plaintext passwords
- BBH-05900: From Google Dorking to Information Disclosure ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via Netlify chained to wildcard CORS CSRF
- BBH-06003: How I found my first Subdomain Takeover vulnerability ([recon-methodology](volumes/recon-methodology.md))

## Exchange ProxyLogon pre-auth RCE chain
- BBH-06007: A New Attack Surface on MS Exchange Part 1 - ProxyLogon! ([recon-methodology](volumes/recon-methodology.md))

## Exchange ProxyShell pre-auth RCE chain
- BBH-06010: From Pwn2Own 2021: A New Attack Surface On Microsoft Exchange - Proxyshell! ([recon-methodology](volumes/recon-methodology.md))

## Multi-bug recon methodology on Facebook assets
- BBH-06086: How I Found Multiple Bugs On FaceBook In 1 Month And a Part For My Methodology & Tools ([recon-methodology](volumes/recon-methodology.md))

## Reset token leak via open redirect in returnURL
- BBH-06306: From Wayback Machine To Account Takeover ([ato](volumes/ato.md))
- BBH-06309: From Wayback Machine To Account Takeover ([ato](volumes/ato.md))

## Password change without current password validation
- BBH-06332: Misconfiguration in Change-password Functionality Leads to Account Takeover ([ato](volumes/ato.md))

## Password reset flow leaks new password in response
- BBH-06350: Unauthenticated Account Takeover Through Forget Password ([ato](volumes/ato.md))

## OAuth code theft via ajaxpipe regex flaw
- BBH-06374: Facebook account takeover due to a wide platform bug in ajaxpipe responses ([ato](volumes/ato.md))

## Account takeover via DSAR impersonation
- BBH-06411: Abusing Data Protection Laws For D0xing & Account Takeovers ([ato](volumes/ato.md))

## Password reset token not bound to email
- BBH-06421: Account Takeover Via Reset Password Worth 2000$ ([ato](volumes/ato.md))

## Reflected XSS chained to session theft
- BBH-06425: Chain of Low Level Bugs and Misconfigurations Leads to Account Takeover ([ato](volumes/ato.md))

## Uber account takeover via UUID leak and token disclosure
- BBH-00962: I Could Have Hacked All Uber Accounts- But I Chose to Report it Instead ([misc](volumes/misc.md))

## JavaMelody monitoring exposure leaking admin sessions
- BBH-00964: Unauthorized access to all user information leaks ([misc](volumes/misc.md))

## Facebook page role assignment without invite consent
- BBH-00970: Add users to roles on Facebook pages without an invitation consent ([misc](volumes/misc.md))

## Facebook live join-request leak via MQTT subscription
- BBH-00972: Subscribe to the list of requesters to join a Facebook live video using MQTT ([misc](volumes/misc.md))

## Telegram delete-for-everyone leaves media on device
- BBH-00974: Telegram addresses another privacy issue ([misc](volumes/misc.md))

## OTP brute-force via missing rate limit (Oculus identity verification)
- BBH-00976: Oculus identity verification bypass through brute-force ([misc](volumes/misc.md))

## Stored XSS via profile name field
- BBH-01606: How i found Stored xss on your-domain.redacted.com ([xss](volumes/xss.md))

## Reflected XSS with CSP bypass via whitelisted JSONP
- BBH-01621: How I XSS’ed Uber and Bypassed CSP ([xss](volumes/xss.md))

## Stored XSS via MathJax plugin re-enable (cookie)
- BBH-01624: Another XSS in Google Colaboratory ([xss](volumes/xss.md))

## Reflected XSS via AEM debug mode with WAF bypass
- BBH-01631: Reflected XSS at Philips.com ([xss](volumes/xss.md))

## MiniDLNA heap overflow to RCE via tcache poisoning
- BBH-03574: chonked pt.2: exploiting cve-2023-33476 for remote code execution ([rce](volumes/rce.md))

## MOVEit Transfer SQL injection to RCE via deserialization
- BBH-03592: MOVEIt Transfer RCE Part Two (CVE-2023-34362) ([rce](volumes/rce.md))

## VMware vRNI pre-auth RCE via nginx bypass and command injection
- BBH-03596: Pre-Authenticated RCE In VMware VRealize Network Insight - CVE-2023-20887 ([rce](volumes/rce.md))

## FortiGate SSL VPN pre-auth RCE via XOR heap overflow
- BBH-03597: XORtigate: Pre-authentication Remote Code Execution on Fortigate VPN (CVE-2023-27997) ([rce](volumes/rce.md))

## Dynamic LINQ expression injection to RCE
- BBH-03598: Dynamic Linq Injection Remote Code Execution Vulnerability (CVE-2023-32571) ([rce](volumes/rce.md))

## ClickOnce trusted code execution via signed deployment backdooring
- BBH-03609: Less SmartScreen More Caffeine: (Ab)Using ClickOnce for Trusted Code Execution ([rce](volumes/rce.md))

## Roundcube markasjunk command injection via identity email
- BBH-03620: SSD Advisory –  Roundcube MarkAsJunk RCE ([rce](volumes/rce.md))

## Mozilla hg RCE via LDAP NULL-byte truncation
- BBH-03632: RCE via LDAP truncation on hg.mozilla.org ([rce](volumes/rce.md))

## Windows NFS RCE via failed allocation null-byte write
- BBH-03636: CVE-2023-24941: Microsoft Network File System Remote Code Execution ([rce](volumes/rce.md))

## IDOR on Medium draft stories
- BBH-04606: Critical IDOR Vulnerability on Medium? ([idor-access](volumes/idor-access.md))

## Banking app reverse engineering to expose API (broken access control setup)
- BBH-04613: [Hacking Banks] Broken Access Control Vulnerability in Banking application [PART I] ([idor-access](volumes/idor-access.md))

## Mass assignment to pre-account takeover via email change
- BBH-04693: Mass Assignment Leading to Pre Account Takeover ([idor-access](volumes/idor-access.md))

## IDOR on Apple consultants portal
- BBH-04699: 7,500$ – IDOR on Apple [consultants.apple.com] ([idor-access](volumes/idor-access.md))

## IDOR tagging users on another user's TikTok video
- BBH-04700: Tag Myself in Your Favorite TikTok Artist Video [IDOR] ([idor-access](volumes/idor-access.md))

## 2FA bypass via password reset flow
- BBH-05263: How I Bypassed 2FA while Resetting Password ([auth-session](volumes/auth-session.md))

## Rate limit bypass via trailing space in email
- BBH-05291: Bypass Rate Limit — A blank space leads to this random encounter! ([auth-session](volumes/auth-session.md))

## SSO access-control bypass via Apache semicolon path traversal
- BBH-05296: Bypass Apple Corp SSO on Apple Admin Panel ([auth-session](volumes/auth-session.md))

## Authentication bypass via wrapped/empty JSON object
- BBH-05370: Authentication bypass using root array ([auth-session](volumes/auth-session.md))

## Azure Logic App path traversal to Root Owner
- BBH-05420: Escalating from Logic App Contributor to Root Owner in Azure ([cloud-supply](volumes/cloud-supply.md))

## Privilege escalation via over-privileged password-reset TEMP token
- BBH-05444: Password Reset to Admin Access ([auth-session](volumes/auth-session.md))

## VMware auth bypass via Envoy normalization and SSRF to RCE
- BBH-05451: Catching bugs in VMware: Carbon Black Cloud Workload Appliance and vRealize Operations Manager ([cloud-supply](volumes/cloud-supply.md))

## First-party app access token leak via Bloks bundle
- BBH-05455: Instagram App Access Token ([auth-session](volumes/auth-session.md))

## GCP Cloud Armor 8KB WAF bypass
- BBH-05456: Piercing the Cloud Armor - The 8KB bypass in Google Cloud Platform WAF ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions secret theft via ghost branch shorthash
- BBH-05458: Stealing a few more GitHub Actions secrets ([cloud-supply](volumes/cloud-supply.md))

## 2FA bypass via mobile password-reset deep link
- BBH-05463: How I could’ve bypassed the 2FA security of Instagram once again? ([auth-session](volumes/auth-session.md))

## Cloudflare WAF bypass via double-encoded parenthesis XSS
- BBH-05470: Bypassing Cloudflare’s WAF! ([cloud-supply](volumes/cloud-supply.md))

## Unauthenticated VMware RCE via log-upload path traversal and update manifest injection
- BBH-05488: Hunting for bugs in VMware: View Planner and vRealize Business for Cloud ([cloud-supply](volumes/cloud-supply.md))

## npm package takeover via expired maintainer email domain
- BBH-05499: "Zero-Days" Without Incident - Compromising Angular via Expired npm Publisher Email Domains ([cloud-supply](volumes/cloud-supply.md))

## Oracle Cloud CLI unverified curl-pipe-bash installer
- BBH-05518: Insecure Bootstrap Process in Oracle Cloud CLI ([cloud-supply](volumes/cloud-supply.md))

## DevTools privilege escalation via extension
- BBH-06094: Guest Blog Post - Attacking the DevTools ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via Flywheel
- BBH-06151: Flywheel Subdomain Takeover ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via dangling CNAME
- BBH-06217: CafeBazaar and Subdomain Takeover ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via AWS Elastic Beanstalk
- BBH-06247: How i hijacked 12 Subdomains in one Program ([recon-methodology](volumes/recon-methodology.md))

## RCE via ExifTool DjVu eval (CVE-2021-22204)
- BBH-06304: CVE-2021-22204 - Recreating a critical bug in ExifTool, no Perl smarts required. ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover PoC via AWS Elastic Beanstalk
- BBH-06402: Subdomain Takeover in AWS: making a PoC ([recon-methodology](volumes/recon-methodology.md))

## Secret leakage in JavaScript files via automation
- BBH-06426: Finding Basic Authtoken in JAVASCRIPT file BY Full Automation ([recon-methodology](volumes/recon-methodology.md))

## ATO via JSON null token login
- BBH-06469: Account Takeover - Smoking with ‘null’ ([ato](volumes/ato.md))

## 2FA bypass via response manipulation
- BBH-06484: Account Takeover via Response Manipulation worth 1800$.. ([ato](volumes/ato.md))

## ATO via hidden uid parameter in change-password
- BBH-06507: Full account takeover worth $1000 Think out of the box ([ato](volumes/ato.md))

## ATO via re-registration overwriting existing account
- BBH-06562: Weird functionality leads to Account Takeover (Millions of Users affected) ([ato](volumes/ato.md))

## Network takeover via unauthenticated RCE chain (Cisco vManage)
- BBH-06617: SD-PWN — Part 3 — Cisco vManage — Another Day, Another Network Takeover ([ato](volumes/ato.md))

## HTTP request smuggling (CL.TE) to hijack victim responses
- BBH-00979: Write up of two HTTP Requests Smuggling ([misc](volumes/misc.md))

## Report title leak via remove-participant email
- BBH-00980: Finding Gem in Someone’s Report: Instant $500USD at HackerOne Platform ([misc](volumes/misc.md))

## Instagram account takeover via shared device ID in password reset
- BBH-00994: How I Hacked Instagram Again ([misc](volumes/misc.md))

## Facebook page analyst creates Watch Party poll via GraphQL
- BBH-00996: Create living room polls as a Facebook page analyst ([misc](volumes/misc.md))

## Facebook page analyst sends messages as page via stale Lite session
- BBH-01002: Sending Message as page being an analyst/ advertiser? ([misc](volumes/misc.md))

## Privilege escalation via unprotected admin API in JS bundle
- BBH-01004: How I upgraded my privileges to the administrator of Odnoklassniki’s url shortener ([misc](volumes/misc.md))

## Remove any Facebook user's profile picture via GraphQL mutation
- BBH-01007: Removing profile pictures for any Facebook user ([misc](volumes/misc.md))

## Add users to Facebook page roles without invitation consent
- BBH-01008: Add users to roles on Facebook pages without an invitation consent (revisited) ([misc](volumes/misc.md))

## DOM XSS in ad-tech iframe busters
- BBH-01632: XSS Vulnerabilities in Multiple iFrame Busters Affecting Top Tier Sites ([xss](volumes/xss.md))

## Reflected XSS in Google Code Jam scoreboard
- BBH-01653: Reflected XSS in Google Code Jam ([xss](volumes/xss.md))

## Stored XSS in Yahoo iOS Mail app via SVG attachment leading to cache.db theft
- BBH-01658: Write-up - Love story, from closed as informative to $3,500 USD, XSS stored in Yahoo! iOS MaiL app ([xss](volumes/xss.md))

## Unauthenticated RCE in Wavlink router via live_api.cgi command injection
- BBH-03637: Anatomy of an IoT Exploit, from Hands-On to RCE ([rce](volumes/rce.md))

## ReportLab sandbox escape to RCE via crafted HTML color attribute (CVE-2023-33733)
- BBH-03641: CVE-2023-33733 reportlab RCE ([rce](volumes/rce.md))

## VS Code RCE via unrestricted experiments URL in untrusted workspace
- BBH-03645: VSCode Remote Code Execution advisory ([rce](volumes/rce.md))

## Windows RPC runtime RCE via integer overflow in dynamic array growth
- BBH-03653: Exploring Three Remote Code Execution Vulnerabilities in RPC Runtime ([rce](volumes/rce.md))

## RCE chained to cloud takeover via GitLab CI/CD
- BBH-03667: Red team: Journey from RCE to have total control of cloud infrastructure ([rce](volumes/rce.md))

## VMware guest-to-host escape via virtual Bluetooth
- BBH-03677: Blind OS Command Injection via Activation Request ([rce](volumes/rce.md))

## Blind OS command injection via activation form
- BBH-03678: Blind OS Command Injection via Activation Request ([rce](volumes/rce.md))

## RCE via crafted directory name executed by file-size function
- BBH-03690: Hardcore RCE via directory name for $3.000 ([rce](volumes/rce.md))

## Unauthenticated RCE in WAGO web interface license plugin
- BBH-03691: Unauthenticated Remote Command Execution in Multiple WAGO Products ([rce](volumes/rce.md))

## Azure Synapse Spark LPE via filesharemount race
- BBH-04782: Azure Synapse: Local Privilege Escalation Vulnerability in Spark ([idor-access](volumes/idor-access.md))

## PII leak via unauthenticated login username lookup
- BBH-04793: IDOR at Login function leads to leak user’s PII data ([idor-access](volumes/idor-access.md))

## Unsubscribe any user via IDOR in email link
- BBH-04804: Unsubscribe any user’s e-mail notifications via IDOR ([idor-access](volumes/idor-access.md))

## Price manipulation via product ID swap at checkout
- BBH-04862: Business Logic Vulnerability via IDOR ([idor-access](volumes/idor-access.md))

## Azure OMI LPE via predictable secretString seed (CVE-2022-29149)
- BBH-04922: Revisiting OMI: Analysis of CVE-2022-29149, a privilege escalation vulnerability in Azure OMI ([idor-access](volumes/idor-access.md))

## Email flooding via HTTP parameter pollution in invite array
- BBH-04954: HTTP Parameter Pollution - It’s Contaminated Again ([idor-access](volumes/idor-access.md))

## Zero-click ATO via Cognito email attribute rewrite
- BBH-05494: Hacking AWS Cognito Misconfiguration to Zero Click Account Takeover ([cloud-supply](volumes/cloud-supply.md))

## Password-reset ATO via email parameter type confusion
- BBH-05498: A tale of 0-Click Account Takeover and 2FA Bypass. ([auth-session](volumes/auth-session.md))

## Location history leak via locked-screen Assistant queries
- BBH-05519: Auth Bypass in Google Assistant ([auth-session](volumes/auth-session.md))

## Personal data leak via Bluetooth headphones on locked phone
- BBH-05520: Auth Bypass in com.google.android.googlequicksearchbox ([auth-session](volumes/auth-session.md))

## WAF bypass via request-body size limit
- BBH-05525: Bypassing the AWS WAF protection with an 8KB bullet ([cloud-supply](volumes/cloud-supply.md))

## OTP spam via missing rate limiting on OTP sending
- BBH-05536: No Rate Limiting on OTP sending ([auth-session](volumes/auth-session.md))

## ATO via IDOR invoice and weak password reset chaining
- BBH-05537: IDOR vulnerability on invoice and weak password reset leads to account take over ([auth-session](volumes/auth-session.md))

## 2FA bypass via HTTP method change
- BBH-05552: 2fa Bypass by changing Request method ([auth-session](volumes/auth-session.md))

## Auth bypass via ADOdb connection-string injection
- BBH-05566: Auth Bypass in ADOdb CVE-2021-3850 ([auth-session](volumes/auth-session.md))

## GitHub account takeover via verification-code brute force
- BBH-05572: How I was able to take over accounts in websites deal with Github as an SSO provider ([auth-session](volumes/auth-session.md))

## Firebase database exposed via open read rules
- BBH-05591: Write Up – Private Bug Bounty: Firebase Database Exposed By Misconfiguration – $2,000 USD ([cloud-supply](volumes/cloud-supply.md))

## Malicious code execution in CI via npm scripts and .npmrc
- BBH-05623: NPM might be executing malicious code in your CI without your knowledge ([cloud-supply](volumes/cloud-supply.md))

## GCP IAP bypass via shared OAuth client and redirect-token theft
- BBH-05637: Bypassing Identity-Aware Proxy - Google Cloud Vulnerability ([cloud-supply](volumes/cloud-supply.md))

## Source code leak via publicly exposed .git directory
- BBH-05660: NotLegit: Azure App Service vulnerability exposed hundreds of source code repositories ([cloud-supply](volumes/cloud-supply.md))

## Sensitive data exposure via public S3 bucket listing
- BBH-05693: From Finding AWS S3 Bucket to Sensitive Data Exposure ([cloud-supply](volumes/cloud-supply.md))

## Memory corruption in Telegram animated stickers (rlottie fuzzing)
- BBH-06502: Hunting for bugs in Telegram's animated stickers remote attack surface ([recon-methodology](volumes/recon-methodology.md))

## Subdomain takeover via unclaimed Azure services
- BBH-06629: Subdomain Takeover in Azure: making a PoC ([recon-methodology](volumes/recon-methodology.md))

## Hidden support-portal access via open Zendesk signup
- BBH-06668: Company’s zendesk subdomain lead to hidden access. ([recon-methodology](volumes/recon-methodology.md))

## Automated open-redirect hunting
- BBH-06792: Download this tool and you win ([recon-methodology](volumes/recon-methodology.md))

## ATO via password-reset link acting as login token
- BBH-06938: How re-signing up for an account lead to account takeover ([ato](volumes/ato.md))

## Password reset token reuse and email parameter tampering
- BBH-01009: How I was able to earn 1000$ with just 10 minutes of bug bounty? ([misc](volumes/misc.md))

## Deleted messages still searchable
- BBH-01011: Facebook Messenger exposing deleted messages using [Remove for Everyone] ([misc](volumes/misc.md))

## Stored XSS in email signature to admin takeover
- BBH-01016: How I XSSed Admin Account ([misc](volumes/misc.md))

## Jira default sharing exposes internal data
- BBH-01033: One Misconfig (JIRA) to Leak Them All- Including NASA and Hundreds of Fortune 500 Companies! ([misc](volumes/misc.md))

## Stored XSS via javascript: homepage URL chained to GitHub OAuth code theft
- BBH-01684: Liking GitHub repositories on behalf of other users — Stored XSS in WebComponents.org ([xss](volumes/xss.md))

## XSS via SVG upload and email field in chat/support
- BBH-01693: XSS at Hubspot and XSS in email areas. ([xss](volumes/xss.md))

## Pre-auth RCE via Supervisor integration auth bypass
- BBH-03714: PwnAssistant - Controlling /home's Via A Home Assistant RCE ([rce](volumes/rce.md))

## Directory listing + email-only login to RCE via PHP upload
- BBH-03720: How a simple Directory Listing leads to PII Data Leakage, Remote Code Execution and many more vulnerabilities on a HR management subdomain ([rce](volumes/rce.md))

## Heap overflow via nested DHCPv6 relay messages
- BBH-03741: CVE-2023-28231: RCE In The Microsoft Windows DHCPv6 Service ([rce](volumes/rce.md))

## Tar import path traversal overwriting root-loaded AV library
- BBH-03742: SSD Advisory –  KerioControl Remote Code Execution ([rce](volumes/rce.md))

## Solr RCE via core creation + temp upload + XSLT
- BBH-03745: Apache Solr 8.3.1 RCE from exposed administration interface ([rce](volumes/rce.md))

## CI/CD command injection via pipeline parameters
- BBH-03746: Azure Devops CICD Pipelines - Command Injection With Parameters, Variables And A Discussion On Runner Hijacking ([rce](volumes/rce.md))

## Pre-auth RCE via sanitize-before-decrypt order bug
- BBH-03750: Exploiting an Order of Operations Bug to Achieve RCE in Oracle Opera ([rce](volumes/rce.md))

## macOS alias + SMB mount to zsh code execution
- BBH-03759: Alias file to rule them all — One click code execution with alias file in macOS ([rce](volumes/rce.md))

## Default Flask secret key to admin session forgery
- BBH-03767: CVE-2023-27524: Insecure Default Configuration in Apache Superset Leads to Remote Code Execution ([rce](volumes/rce.md))

## Cloud container escape to registry supply-chain attack
- BBH-03792: #BrokenSesame: Accidental ‘write’ permissions to private registry allowed potential RCE to Alibaba Cloud Database Services ([rce](volumes/rce.md))

## Mass assignment via unfiltered request body
- BBH-04957: Hunting For Mass Assignment Vulnerabilities Using GitHub CodeSearch and grep.app ([idor-access](volumes/idor-access.md))

## IDOR fix bypass via path normalization
- BBH-04970: A Developer’s Nightmare: Story of a simple IDOR and some poor fixes worth $1125 ([idor-access](volumes/idor-access.md))

## IDOR on own locked objects via parameter swap
- BBH-04979: I mean, IDOR is NOT only about others ID ([idor-access](volumes/idor-access.md))

## SUID allow-list abuse to root via cron file overwrite
- BBH-04988: CVE-2022-30526 (Fixed): Zyxel Firewall Local Privilege Escalation ([idor-access](volumes/idor-access.md))

## IDOR on unauthenticated asset subdomain
- BBH-05036: An interesting idor that allowed me to See all projects ($$$$ Bounty) ([idor-access](volumes/idor-access.md))

## Privilege escalation via response manipulation
- BBH-05054: Vertical Privilege Escalation: The user can takeover an admin account via response manipulation ([idor-access](volumes/idor-access.md))

## Peer-admin password change via IDOR
- BBH-05071: Access control worth $2000 (everyone missed this IDOR+Access control between two admins.) ([idor-access](volumes/idor-access.md))

## Authentication bypass via StateFilter arbitrary forward to password-change servlet
- BBH-05583: ZohOwned :: A Critical Authentication Bypass on Zoho ManageEngine Desktop Central ([auth-session](volumes/auth-session.md))

## 2FA bypass via unauthenticated API method
- BBH-05612: 2FA bypass by reading the documentation ([auth-session](volumes/auth-session.md))

## Azure Automation Run As certificate exposed in App Registration manifest
- BBH-05756: CVE-2021-42306 CredManifest: App Registration Certificates Stored in Azure Active Directory ([cloud-supply](volumes/cloud-supply.md))

## Arbitrary local file read via zip symlinks in iOS Files app
- BBH-05757: Write Up – Apple N/A: PII Information, Full Contact List, Main Phone No. And Main Icloud Email Extracted; Bug Patched: Arbitrary Local File Read Via Zip File And Symlinks On Ios Files App. ([cloud-supply](volumes/cloud-supply.md))

## Supply-chain zero-day in Adaxes — AngularJS CSTI plus LFI to NTLM hash capture
- BBH-05760: Finding Zero-Day Vulnerabilities in the Supply Chain ([cloud-supply](volumes/cloud-supply.md))

## ChaosDB — Cosmos DB Jupyter container escape to cross-tenant primary keys
- BBH-05777: ChaosDB Explained: Azure's Cosmos DB Vulnerability Walkthrough ([cloud-supply](volumes/cloud-supply.md))

## HTTP header smuggling to bypass AWS IP restrictions and poison cache
- BBH-05778: Practical HTTP Header Smuggling: Sneaking Past Reverse Proxies to Attack AWS and Beyond ([cloud-supply](volumes/cloud-supply.md))

## S3 bucket access via leaked AWS keys in unauthenticated config file
- BBH-05798: How I was able to access a properly Configured S3 Bucket ([cloud-supply](volumes/cloud-supply.md))

## Stored XSS chained with Smarty template features and DWR session theft to admin takeover
- BBH-06813: Super Glamorous Recon with Intended Functionalities ([recon-methodology](volumes/recon-methodology.md))

## IDOR in bulk video update and playlist listing
- BBH-01043: Reposted [2019]: Hacking YouTube for #fun and #profit ([misc](volumes/misc.md))

## Price parameter tampering in shipping payment
- BBH-01054: Price Parameter Tampering On Bukalapak ([misc](volumes/misc.md))

## Typing-indicator subscription for arbitrary Instagram user
- BBH-01062: Subscribe to typing notifications for any Instagram user ([misc](volumes/misc.md))

## Page inbox notification subscription for arbitrary Facebook page
- BBH-01066: Get Page Inbox notifications for any Facebook page ([misc](volumes/misc.md))

## Reflected XSS in shop search parameter
- BBH-01712: Reflected XSS Primagames.com ([xss](volumes/xss.md))

## Blind stored XSS in Telegram iOS via HTML file
- BBH-01747: WRITE UP – TELEGRAM BUG BOUNTY – WHATSAPP N/A [“Blind” XSS Stored iOS in messengers twins, who really care about your security?] ([xss](volumes/xss.md))

## Dependency confusion RCE via squatted PyPI package
- BBH-03810: Remote Code Execution Vulnerability in Google They Are Not Willing To Fix ([rce](volumes/rce.md))

## Azure listKeys to Function App takeover and VM RCE
- BBH-03822: From listKeys to Glory: How We Achieved a Subscription Privilege Escalation and RCE by Abusing Azure Storage Account Keys ([rce](volumes/rce.md))

## Pre-auth RCE in Pentaho via SSTI auth bypass
- BBH-03846: Pentah0wnage: Pre-Auth RCE in Pentaho Business Analytics Server ([rce](volumes/rce.md))

## VPN client MITM to RCE and sudo LPE via command injection
- BBH-03848: CyberGhostVPN - the story of finding MITM, RCE, LPE in the Linux client ([rce](volumes/rce.md))

## RCE in Eta templating engine via varName injection
- BBH-03855: Finding RCE in NodeJS templating engine 'Eta' - CVE-2022-25967 ([rce](volumes/rce.md))

## Azure Pipelines RCE via logging-command injection in commit message
- BBH-03864: Remote Code Execution Vulnerability in Azure Pipelines Can Lead To Software Supply Chain Attack ([rce](volumes/rce.md))

## Stored XSS to RCE in LibreNMS via spoofed SNMP trap
- BBH-03869: It’s a (SNMP) Trap: Gaining Code Execution on LibreNMS ([rce](volumes/rce.md))

## Joomla! CVE-2023-23752 auth bypass to RCE
- BBH-03884: Joomla! CVE-2023-23752 to Code Execution ([rce](volumes/rce.md))

## AWS IAM role chaining via GetSessionToken
- BBH-05108: Chaining MFA-Enabled IAM Users with IAM Roles for Potential Privilege Escalation in AWS ([idor-access](volumes/idor-access.md))

## Local privesc via hotpatch race condition
- BBH-05113: Amazon Linux "log4j hotpatch" <1.3-5 local privilege escalation to root (race condition) ([idor-access](volumes/idor-access.md))

## AKS cluster-admin via ConfigMap-stored credentials
- BBH-05115: Privilege Escalation in AKS Clusters ([idor-access](volumes/idor-access.md))

## Payment fraud via unauthenticated Braintree nonce endpoint
- BBH-05191: PayPal IDOR via billing Agreement Token (closed Informative, payment fraud) ([idor-access](volumes/idor-access.md))

## Kubernetes privesc via excessive DaemonSet permissions
- BBH-05205: Kubernetes Privilege Escalation: Excessive Permissions in Popular Platforms ([idor-access](volumes/idor-access.md))

## Kubernetes RBAC privesc mitigations
- BBH-05206: Mitigating RBAC-Based Privilege Escalation in Popular Kubernetes Platforms ([idor-access](volumes/idor-access.md))

## AD CS privesc via duplicated DNS hostname
- BBH-05219: Certifried: Active Directory Domain Privilege Escalation (CVE-2022–26923) ([idor-access](volumes/idor-access.md))

## OAuth redirect XSS to session token theft
- BBH-05750: Exploiting OAuth: Journey to Account Takeover ([auth-session](volumes/auth-session.md))

## IDOR plus no rate limit for mass account takeover
- BBH-05771: chaining improper authentication to idor and no rate limit for mass account takeover ([auth-session](volumes/auth-session.md))

## 2FA revocation via OTP brute-force with IP rotation
- BBH-05813: How I was able to revoke your Instagram 2FA ([auth-session](volumes/auth-session.md))

## Branch protection bypass via Actions self-approval
- BBH-05837: Bypassing required reviews using GitHub Actions ([cloud-supply](volumes/cloud-supply.md))

## Voice assistant command execution via deeplink plus audio
- BBH-05846: Auth Bypass in Google Assistant ([auth-session](volumes/auth-session.md))

## OTP bypass via response manipulation
- BBH-05868: How I found bug on Google Cloud ([cloud-supply](volumes/cloud-supply.md))

## Hardcoded access token in shipped desktop app
- BBH-05885: Facebook Messenger for MacOS contained valid hardcoded FB access token (employee's token?) ([auth-session](volumes/auth-session.md))

## Arbitrary file write via node-tar path handling
- BBH-05894: 5 RCEs in npm for $15,000 ([cloud-supply](volumes/cloud-supply.md))

## Unauthenticated RCE in Azure OMI agent
- BBH-05912: OMIGOD: Critical Vulnerabilities in OMI Affecting Countless Azure Customers ([cloud-supply](volumes/cloud-supply.md))

## CloudKit public scope write and zone deletion
- BBH-05915: Hacking CloudKit - How I accidentally deleted your Apple Shortcuts ([cloud-supply](volumes/cloud-supply.md))

## Azure role escalation via Automation Account Run As
- BBH-05916: Escalating Azure Privileges with the Log Analytics Contributor Role ([cloud-supply](volumes/cloud-supply.md))

## GCP org policy bypass via notebook metadata
- BBH-05921: Bypassing GCP Org Policy with Custom Metadata ([cloud-supply](volumes/cloud-supply.md))

## Incomplete remediation via lingering auth cookie
- BBH-05922: GCP AI Notebooks Vulnerability - Remediation ([cloud-supply](volumes/cloud-supply.md))

## Cross-account container takeover via stolen service account token
- BBH-05927: Finding Azurescape – Cross-Account Container Takeover in Azure Container Instances ([cloud-supply](volumes/cloud-supply.md))

## GITHUB_TOKEN leak via symlink in Actions workflow
- BBH-05929: GitHub Actions check-spelling community workflow - GITHUB_TOKEN leakage via advice.txt symlink ([auth-session](volumes/auth-session.md))

## Router auth bypass via magic-string in request line
- BBH-05938: SSD Advisory – NETGEAR D7000 Authentication Bypass ([auth-session](volumes/auth-session.md))

## JWT theft via open redirect parameter smuggling
- BBH-05942: Eye for an eye: Unusual single click JWT token takeover ([auth-session](volumes/auth-session.md))

## Cloud Build internals research (no vulnerability found)
- BBH-05949: Google Cloud Build — under the hood ([cloud-supply](volumes/cloud-supply.md))

## Memory corruption via mutation fuzzing of XSLT engines
- BBH-07097: Mutation-based fuzzing of XSLT engines ([recon-methodology](volumes/recon-methodology.md))

## Missing rate limiting on email confirmation
- BBH-01074: Facebook Informative Bug From Triaged ([misc](volumes/misc.md))

## Simple bugs on hardened targets (IDOR, SSRF, CORS roundup)
- BBH-01079: The Bugs Are Out There, Hiding in Plain Sight ([misc](volumes/misc.md))

## Phishing via rendered HTML upload on trusted domain
- BBH-01080: 500$ bounty: Man in the Middle on Slack ([misc](volumes/misc.md))

## Password-reset code brute force via rate-limit bypass
- BBH-01083: How I Could Have Hacked Any Instagram Account ([misc](volumes/misc.md))

## Blind XSS via vehicle nickname in internal dashboard
- BBH-01084: Cracking my windshield and earning $10,000 on the Tesla Bug Bounty Program ([misc](volumes/misc.md))

## Premium paywall bypass via client-side blur
- BBH-01085: Hacking intoTinder’s Premium Model ([misc](volumes/misc.md))

## Rogue editor irreversibly commits Page to Community Action
- BBH-01093: A malicious editor of a page can support to a community action which can’t be unsupported by the admin! ([misc](volumes/misc.md))

## XSS and clickjacking via external-link redirector
- BBH-01759: The $12,000 Intersection between Clickjacking, XSS, and Denial of Service ([xss](volumes/xss.md))

## XSS via MathJax LaTeX injection and CSP bypass with Polymer script gadgets
- BBH-01771: XSS in Google Colaboratory + CSP bypass ([xss](volumes/xss.md))

## RCE via Host-header bypass loading remote report design
- BBH-03904: Remote code execution in BIRT Viewer ≤ 4.12.0 (CVE-2023-0100) ([rce](volumes/rce.md))

## FortiGate SSL-VPN heap overflow PoC via Content-Length integer overflow
- BBH-03922: Producing a POC for CVE-2022-42475 (Fortinet RCE) ([rce](volumes/rce.md))

## Jenkins RCE via stored XSS in plugin version metadata (CorePlague)
- BBH-03950: CorePlague: Severe Vulnerabilities in Jenkins Server Lead to RCE ([rce](volumes/rce.md))

## WAN-side router RCE via User-Agent command injection (PwnAgent)
- BBH-03952: PwnAgent: A One-Click WAN-side RCE in Netgear RAX Routers with CVE-2023-24749 ([rce](volumes/rce.md))

## Unauthenticated RCE via transaction_id command injection in PDF converter
- BBH-03980: CS-Cart PDF Plugin Unauthenticated Command Injection ([rce](volumes/rce.md))

## Workspace takeover via Cross-Site WebSocket Hijacking (Gitpod)
- BBH-03992: Gitpod remote code execution 0-day vulnerability via WebSockets ([rce](volumes/rce.md))

## Dirty file write to RCE via uWSGI ini polyglot
- BBH-03997: A New Vector For “Dirty” Arbitrary File Write to RCE ([rce](volumes/rce.md))

## Git argument injection — file truncation to RCE via fsmonitor
- BBH-03998: Empowering weak primitives: file truncation to code execution with Git ([rce](volumes/rce.md))

## RCE via unsafe Json.NET deserialisation over RabbitMQ (SolarWinds)
- BBH-03999: CVE-2022-38108: RCE In Solarwinds Network Performance Monitor ([rce](volumes/rce.md))

## Container escape via Log4Shell hot patch service
- BBH-05274: AWS's Log4Shell Hot Patch Vulnerable to Container Escape and Privilege Escalation ([idor-access](volumes/idor-access.md))

## Azure Automation privilege escalation via Hybrid Worker registration
- BBH-05289: Abusing Azure Hybrid Workers for Privilege Escalation – Part 2: An Azure PrivSec Story ([idor-access](volumes/idor-access.md))

## AWS VPN Client local privilege escalation via config race
- BBH-05297: CVE-2022-25165: Privilege Escalation to SYSTEM in AWS VPN Client ([idor-access](volumes/idor-access.md))

## Local privilege escalation via PowerShell module hijack
- BBH-05299: CVE-2022-24527: Microsoft Connected Cache Local Privilege Escalation (Fixed) ([idor-access](volumes/idor-access.md))

## macOS root privilege escalation via unguarded IPC routine
- BBH-05329: MacOS SUHelper Root Privilege Escalation Vulnerability: A Deep Dive Into CVE-2022-22639 ([idor-access](volumes/idor-access.md))

## GitHub Actions privilege escalation via workflow_run
- BBH-05333: Vulnerable GitHub Actions Workflows Part 1: Privilege Escalation Inside Your CI/CD Pipeline ([idor-access](volumes/idor-access.md))

## IDOR allowing experiments on other users' research data
- BBH-05361: Broken Access Control - IDOR ([idor-access](volumes/idor-access.md))

## Authentication bypass via delegated-auth confusion
- BBH-05967: Proxytoken: An Authentication Bypass In Microsoft Exchange Server ([auth-session](volumes/auth-session.md))

## Cloud tenant isolation failure via notebook feature
- BBH-05981: ChaosDB: Critical Vulnerability in Microsoft Azure Cosmos DB ([cloud-supply](volumes/cloud-supply.md))

## Timing attack on password reset token lookup
- BBH-06002: Timing Attack on SQL Queries Through Lobste.rs Password Reset ([auth-session](volumes/auth-session.md))

## Predictable sequential password reset token
- BBH-06042: Account Takeover (User + Admin) Via Password Reset ([auth-session](volumes/auth-session.md))

## Email verification bypass via hidden form field
- BBH-06045: How the use of hidden form fields lead to Email verification bypass ([auth-session](volumes/auth-session.md))

## Public S3 bucket with PII plus subdomain takeover
- BBH-06069: How I earned $$$$ by Amazon S3 Bucket misconfigurations? ([cloud-supply](volumes/cloud-supply.md))

## JWT account takeover via unsigned payload ID swap
- BBH-06073: Abusing JSON Web Token to steal accounts — 3000$ ([auth-session](volumes/auth-session.md))

## Password reset procedure measurement study
- BBH-06075: You’ve Got (a Reset) Mail: A Security Analysis of Email-Based Password Reset Procedures ([auth-session](volumes/auth-session.md))

## Pre-account takeover via sequential email verification token
- BBH-06090: Pre-Account Takeover by Reversing a Weak Email Verification Token Algorithm ([auth-session](volumes/auth-session.md))

## GCP VM takeover via DHCP flood and metadata impersonation
- BBH-06138: gcp-dhcp-takeover-code-exec ([cloud-supply](volumes/cloud-supply.md))

## Dependabot SSRF and npm command injection via package name
- BBH-06140: Diving into Dependabot along with a bug in npm ([cloud-supply](volumes/cloud-supply.md))

## Composer argument injection leading to Packagist RCE
- BBH-06294: PHP Supply Chain Attack on Composer ([cloud-supply](volumes/cloud-supply.md))

## Azure Functions privilege escalation and broken padding oracle
- BBH-06297: The False Oracle — Azure Functions Padding Oracle Issue ([cloud-supply](volumes/cloud-supply.md))

## Silent modification of published GitHub release assets
- BBH-06307: Supply Chain Attacks via GitHub.com Releases ([cloud-supply](volumes/cloud-supply.md))

## SSTI in password-reset email to RCE
- BBH-01103: Injecting {{6*200}} to $1200 ([misc](volumes/misc.md))

## Chrome download protection bypass via file extension
- BBH-01104: Another Download Protection Bypass in Google Chrome – BIN files in Mac OS ([misc](volumes/misc.md))

## Negative quantity price manipulation in e-commerce cart
- BBH-01108: One more Parameter manipulation bug (🤑) ([misc](volumes/misc.md))

## GraphQL over-exposure of trivia game payouts
- BBH-01112: View Facebook payouts for any Facebook Trivia Game ([misc](volumes/misc.md))

## Unauthorized GraphQL mutation toggles group rules setting
- BBH-01115: Toggle Group Rules Agreement as a non-member ([misc](volumes/misc.md))

## Unauthorized download of AR Studio effect source bundle
- BBH-01117: Download .arexport files for any public AR Studio Effect ([misc](volumes/misc.md))

## Stored XSS via referral username
- BBH-01780: The 2.5 BTC Stored XSS ([xss](volumes/xss.md))

## Reflected XSS in Netflix
- BBH-01782: Vulnerability Netflix (cross-site-scripting) XSS ([xss](volumes/xss.md))

## UXSS via DOM-XSS and clickjacking in Chrome extension
- BBH-01789: Steam, Fire, and Paste – A Story of UXSS via DOM-XSS & Clickjacking in Steam Inventory Helper ([xss](volumes/xss.md))

## LDAP injection found while hunting blind XSS
- BBH-01796: Searching for XSS found LDAP injection ([xss](volumes/xss.md))

## Stored XSS via comment, upload, notification, encoding, filter bypass
- BBH-01807: How I found 5 store XSS on a private program. Each worth “1,016.66$” ([xss](volumes/xss.md))

## RCE via exposed .git and shell_exec
- BBH-04006: $10.000 bounty for exposed .git to RCE ([rce](volumes/rce.md))

## Log4Shell RCE via Accept parameter
- BBH-04009: How did I found RCE on SHAREit which rewarded $$$ bounty ([rce](volumes/rce.md))

## OS command injection in code-execution platform leading to AWS credential leak
- BBH-04061: Facebook bug: A Journey from Code Execution to S3 Data Leak ([rce](volumes/rce.md))

## RCE via remote SCXML EL injection
- BBH-04118: Apache SCXML Remote Code Execution ([rce](volumes/rce.md))

## RCE via Memcached CRLF injection and pickle deserialization
- BBH-04123: Memcached Command Injections at Pylibmc ([rce](volumes/rce.md))

## Unauthenticated root RCE via unsigned firmware upgrade
- BBH-04130: WEEKEND DESTROYER - RCE in Western Digital PR4100 NAS ([rce](volumes/rce.md))

## Pre-auth RCE via YAML deserialization
- BBH-04135: Pre-Auth RCE in Aspera Faspex: Case Guide for Auditing Ruby on Rails ([rce](volumes/rce.md))

## Privilege escalation via Azure Hybrid Worker Run As certificates
- BBH-05387: Abusing Azure Hybrid Workers for Privilege Escalation – Part 1 ([idor-access](volumes/idor-access.md))

## HTTP parameter pollution in Discourse polls (CVE-2021-43793)
- BBH-05389: Parameter Pollution - Zero Day ([idor-access](volumes/idor-access.md))

## Local privilege escalation via weak service ACL (CVE-2022-24696)
- BBH-05416: CVE-2022-24696 – Glance By Mirametrix Privilege Escalation ([idor-access](volumes/idor-access.md))

## IDOR via unguarded image delete in support forum reply
- BBH-05439: IDOR in support.mozilla.org through Code Review ([idor-access](volumes/idor-access.md))

## Sensitive data exposure via directory listing of private jobs
- BBH-05469: Access Control Violation - Sensitive Data Exposure ([idor-access](volumes/idor-access.md))

## Account takeover via DNS poisoning of password reset email
- BBH-06092: Forgot password? Taking over user accounts Kaminsky style ([auth-session](volumes/auth-session.md))

## Rate limit bypass via query parameter on password reset
- BBH-06117: Trick to bypass rate limit of password reset functionality ([auth-session](volumes/auth-session.md))

## Pre-denial of service via 2FA setup on unverified account
- BBH-06118: Pre-Denial Of Service (set-up 2FA on unverified account) ([auth-session](volumes/auth-session.md))

## Account takeover via predictable session cookie value
- BBH-06134: Testing Cookies worth $500 ([auth-session](volumes/auth-session.md))

## Authentication bypass via indexed GitLab profile paths
- BBH-06172: Authentication Bypass | Easy P1 in 10 minutes ([auth-session](volumes/auth-session.md))

## 2FA bypass via OpenID acr_values downgrade to SMS
- BBH-06187: Bypassing 2FA using OpenID Misconfiguration ([auth-session](volumes/auth-session.md))

## Account takeover via OAuth redirect_uri path traversal
- BBH-06234: Oculus SSO “Account Linking” bug leads to account takeover on third party websites and inside VR Games/Apps ([auth-session](volumes/auth-session.md))

## Broken access control on Google Fast Pair device API
- BBH-06248: Auth Bypass in https://nearbydevices-pa.googleapis.com ([auth-session](volumes/auth-session.md))

## Public cloud storage bucket exposing sensitive files
- BBH-06358: Cloud Based Storage Misconfigurations -> Critical Bounties ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions pull-request workflow writes to upstream repo
- BBH-06367: Gain write permission of repositories with a bug in GitHub Actions ([cloud-supply](volumes/cloud-supply.md))

## Cloudflare Workers reverse proxy bypasses bot protection
- BBH-06387: How to bypass CloudFlare bot protection ? ([cloud-supply](volumes/cloud-supply.md))

## GitHub Actions secrets theft via PR base-ref manipulation
- BBH-06409: Stealing arbitrary GitHub Actions secrets ([cloud-supply](volumes/cloud-supply.md))

## Kubernetes MITM via unvalidated Service external IPs (CVE-2020-8554)
- BBH-06460: Kubernetes man in the middle using LoadBalancer or ExternalIPs (CVE-2020-8554) ([cloud-supply](volumes/cloud-supply.md))

## Container/VM escape via rogue IPv6 router advertisements
- BBH-06462: Host MITM attack via IPv6 rogue router advertisements (K8S CVE-2020-10749 / Docker CVE-2020-13401 / LXD / WSL2 / ...) ([cloud-supply](volumes/cloud-supply.md))

## Public S3 bucket list exposes user resumes
- BBH-06500: From AWS S3 Misconfiguration to Sensitive Data Exposure ([cloud-supply](volumes/cloud-supply.md))

## Cloud SQL config-file injection to RCE on managed DB host
- BBH-06501: Dropping a shell in Google’s Cloud SQL (the speckle-umbrella story) ([cloud-supply](volumes/cloud-supply.md))

## Azure Functions container escape via Mesh mount API
- BBH-06561: How We Escaped Docker in Azure Functions ([cloud-supply](volumes/cloud-supply.md))

## VeloCloud Orchestrator unauthenticated RCE chain (CVE-2020-4001/3984/4000)
- BBH-06616: SD-PWN Part 4 — VMware VeloCloud — The Last Takeover ([cloud-supply](volumes/cloud-supply.md))

## Typo-squatted support email registration
- BBH-01122: Catching support emails from my internet service provider ([misc](volumes/misc.md))

## Unremovable co-host via account deactivation
- BBH-01129: Facebook Vulnerability: Unremovable Co-Host in facebook group events ([misc](volumes/misc.md))

## Business Manager employee block-list privilege escalation
- BBH-01132: Business user Employees could have applied block list to all ad accounts listed in the business manager. ([misc](volumes/misc.md))

## Hidden feature access via Burp response rewriting (FALSE2TRUE)
- BBH-01134: Using Burp Suite match and replace settings to escalate your user privileges and find hidden features ([misc](volumes/misc.md))

## DoS via XSS filter crash in report submission
- BBH-01150: Redstrom Denial Of Service — Write Up ([misc](volumes/misc.md))

## XSS keylogger via payment gateway redirect
- BBH-01811: Persistent XSS to Steal Passwords – Paypal ([xss](volumes/xss.md))

## Stored XSS via comment field
- BBH-01823: Stored XSS in Yahoo and all subdomains! ([xss](volumes/xss.md))
- BBH-01843: Stored XSS in Yahoo! ([xss](volumes/xss.md))

## Reflected XSS in search field
- BBH-01824: Xss in Microsoft ([xss](volumes/xss.md))

## Reflected XSS via cookie parameter
- BBH-01842: Reflected XSS on Stack Overflow ([xss](volumes/xss.md))

## Reflected XSS via cookie with WAF bypass
- BBH-01847: XSS “403 forbidden” bypass write up ([xss](volumes/xss.md))

## RCE via WebDAV upload with User-Agent check
- BBH-04141: RCE in Avaya Aura Device Services ([rce](volumes/rce.md))

## RCE via path traversal in firmware extractor plugin
- BBH-04146: Remote Command Execution in binwalk ([rce](volumes/rce.md))

## Pre-auth RCE via PHP unserialize gadget chain
- BBH-04148: Unserializable, But Unreachable: Remote Code Execution On vBulletin ([rce](volumes/rce.md))

## Authenticated RCE via log path to Twig template injection
- BBH-04159: Froxlor v2.0.6 Remote Command Execution (CVE-2023-0315) ([rce](volumes/rce.md))

## RCE via use-after-free in PDF reader JavaScript
- BBH-04162: Adobe Acrobat Reader - resetForm - CAgg UaF - RCE Exploit - CVE-2023-21608 ([rce](volumes/rce.md))

## Unauthenticated RCE chain in EHR via XSS + LFI
- BBH-04169: OpenEMR - Remote Code Execution in your Healthcare System ([rce](volumes/rce.md))

## RCE via SQL injection to template eval
- BBH-04172: MyBB <= 1.8.31: Remote Code Execution Chain ([rce](volumes/rce.md))

## RCE via hardcoded keys auth bypass and JNDI injection
- BBH-04175: Exploiting Hardcoded Keys to achieve RCE in Yellowfin BI ([rce](volumes/rce.md))

## Kernel RCE via IPv6 ESP fragmentation OOB write (EvilESP)
- BBH-04186: Dissecting and Exploiting TCP/IP RCE Vulnerability “EvilESP” ([rce](volumes/rce.md))

## Unauthenticated RCE via ODBC agent GIOP buffer overflow
- BBH-04193: CVE-2022-35690: Unauthenticated RCE In Adobe ColdFusion ([rce](volumes/rce.md))

## Privilege escalation via empty search parameter leaking owner data
- BBH-05483: How I earned $9000 with Privilege escalations ([idor-access](volumes/idor-access.md))

## Windows Print Spooler privilege escalation via SpoolDirectory junction + UNC bypass (CVE-2022-21999)
- BBH-05510: SpoolFool: Windows Print Spooler Privilege Escalation (CVE-2022-21999) ([idor-access](volumes/idor-access.md))

## macOS local privilege escalation via XPC PID validation + permission retention
- BBH-05545: Microsoft OneDrive For Macos Local Privilege Escalation ([idor-access](volumes/idor-access.md))

## Sender impersonation via display-name validation bypass in Gmail
- BBH-05617: Authorization bypass — Gmail ([idor-access](volumes/idor-access.md))

## Full account takeover via IDOR on password reset
- BBH-05620: thisclosed_#1 - Full Account Takeover of ANY user via Insecure Direct Object Reference (IDOR) on reset password functionality ([idor-access](volumes/idor-access.md))

## IDOR on info endpoint leaking private user details
- BBH-05625: IDOR leads to leak Private Details ([idor-access](volumes/idor-access.md))

## IDOR on author_id/publisher_id in Facebook Linked Publications settings
- BBH-05641: [IDOR] add or remove the linked publications from Author Publisher settings — Facebook Bug Bounty ([idor-access](volumes/idor-access.md))

## 2FA bypass via parameter tampering
- BBH-06261: 2FA Verification Bypass in Shapeshift [shapeshift.com] (Write Up) ([auth-session](volumes/auth-session.md))

## Password reset code brute force via race condition
- BBH-06289: Password reset code brute-force vulnerability in AWS Cognito ([auth-session](volumes/auth-session.md))

## OAuth access token theft via open redirect in callback
- BBH-06290: Facebook account takeover due to unsafe redirects after the OAuth flow ([auth-session](volumes/auth-session.md))

## Android browser cookie theft via exposed FileProvider
- BBH-06313: Brave — Stealing your cookies remotely ([auth-session](volumes/auth-session.md))

## Real-time collaboration session hijack via leaked session ID
- BBH-06324: Auth Bypass in Google Workspace Real Time Collaboration ([auth-session](volumes/auth-session.md))

## Authentication bypass via client-side login check
- BBH-06359: Weird and very easy authentication bypass found with Google dorking ([auth-session](volumes/auth-session.md))

## OAuth account takeover via fallback_redirect_uri path check bypass
- BBH-06375: Facebook account takeover due to a bypass of allowed callback URLs in the OAuth flow ([auth-session](volumes/auth-session.md))

## Rate limit bypass via per-folder quota reset
- BBH-06394: Bypass rate limit to enumeration users through Google Drive ([auth-session](volumes/auth-session.md))

## Cross-tenant Cloud Function compromise via bucket squatting
- BBH-06643: Cross-tenant Cloud Function compromise via storage bucket squatting ([cloud-supply](volumes/cloud-supply.md))

## Bastion command-logging bypass
- BBH-06662: Amazon AWS Bastion - Logger Bypass ([cloud-supply](volumes/cloud-supply.md))

## Subdomain takeover to account takeover via OAuth reply_to
- BBH-06689: Taking over Azure DevOps Accounts with 1 Click ([cloud-supply](volumes/cloud-supply.md))

## Denial of service via spoofed X-Forwarded-For blacklisting
- BBH-06738: How I Reported a DoS Vulnerability to AWS ([cloud-supply](volumes/cloud-supply.md))

## S3 bucket misconfiguration — write access to authenticated users
- BBH-07026: AWS S3 bucket misconfiguration - Paytm ([cloud-supply](volumes/cloud-supply.md))

## Facebook /hacked friend removal bypass via deactivated account
- BBH-01152: Facebook Vulnerability: Non-unfriendable user in /hacked workflow ([misc](volumes/misc.md))

## Path traversal via null-byte bypass in file download
- BBH-01162: Simple PathTraversal bypass ([misc](volumes/misc.md))

## Account deactivation via JWT user_id tampering
- BBH-01166: Edmodo Account Deactivation Vulnerability ([misc](volumes/misc.md))

## Token leak in Travis CI build logs
- BBH-01178: Instagram GitHub Token with public_scope found In Travis CI Build Logs ([misc](volumes/misc.md))

## Payment receipt sent to stale email after email change
- BBH-01179: How I acquired $XXX bounty by investing 99 cents ([misc](volumes/misc.md))

## Facebook user identification from email via hash lookup
- BBH-01181: Determine a Facebook user from an email address ([misc](volumes/misc.md))

## DOM XSS via unencoded error message in JS library
- BBH-01849: DOM XSS in Google VRView library  ([xss](volumes/xss.md))

## Self-XSS to stored XSS via anonymous ticket submission
- BBH-01851: Turning Self-XSS into non-Self Stored-XSS via Authorization Issue at “PayPal Tech-Support and Brand Central Portal ([xss](volumes/xss.md))

## HttpOnly bypass via session echoed in login response body
- BBH-01873: Stealing HttpOnly Cookie via XSS ([xss](volumes/xss.md))

## CSRF to RCE via cloud SCM zip deploy
- BBH-04196: EmojiDeploy: Smile! Your Azure web service just got RCE’d ._. ([rce](volumes/rce.md))

## Electron deep-link allowlist bypass to RCE
- BBH-04211: 2022 Microsoft Teams RCE ([rce](volumes/rce.md))

## ZipSlip arbitrary file write to RCE
- BBH-04212: CVE-2022-21587 (Oracle E-Business Suite Unauthenticated RCE) ([rce](volumes/rce.md))

## Client-side-only auth bypass to root RCE
- BBH-04217: YAFPC — Unauthenticated Remote Code Execution ([rce](volumes/rce.md))

## Browser save-as extension confusion to code execution
- BBH-04218: How Browser’s Save As Feature might lead to Code Execution (CVE-2022–45415) ([rce](volumes/rce.md))

## Printer SSRF and FIFO command injection to root RCE
- BBH-04232: Lexmark MC3224adwe RCE exploit ([rce](volumes/rce.md))

## Hardcoded-secret auth bypass plus unauthenticated upload to RCE
- BBH-04241: PandoraFMS - Pre-Auth Remote Code Execution ([rce](volumes/rce.md))

## Spoofed proxy header auth bypass to command injection
- BBH-04246: Cacti: Unauthenticated Remote Code Execution ([rce](volumes/rce.md))

## DNS spoofing plus disabled TLS verification to WAN command injection
- BBH-04287: Puckungfu: A NETGEAR WAN Command Injection ([rce](volumes/rce.md))

## JSON deserialization via second unauthenticated endpoint
- BBH-04300: From PostAuth RCE to PreAuth RCE on Liferay Portal ([rce](volumes/rce.md))

## Account takeover via test phone numbers chained to IDOR
- BBH-05653: Massive Users Account Takeovers(Chaining Vulnerabilities to IDOR)😲 ([idor-access](volumes/idor-access.md))

## Broken access control on user-lookup API
- BBH-05674: Broken Access Control ([idor-access](volumes/idor-access.md))

## Privilege escalation in Microsoft Teams via invite API
- BBH-05699: Privilege Escalation in Microsoft Teams ([idor-access](volumes/idor-access.md))

## Broken access control hunting tip
- BBH-05768: Never leave this tip while you hunting Broken Access Control ([idor-access](volumes/idor-access.md))

## IDOR in Google Sites via ListScripts service
- BBH-05811: A 7500$ Google sites IDOR ([idor-access](volumes/idor-access.md))

## OAuth code replay within a short reuse window
- BBH-06401: OAuth Misconfiguration found in small time-window of attack ([auth-session](volumes/auth-session.md))

## Jira auth bypass via unrestricted Google OAuth
- BBH-06457: Jira Auth Bypass bug in Google Acquisition (Apigee) ([auth-session](volumes/auth-session.md))

## VPN SSO password disclosure via templated redirect
- BBH-06472: Stealing user passwords through a VPN’s SSO ([auth-session](volumes/auth-session.md))

## Facebook GraphQL data leak via batched requests with attacker token
- BBH-06496: Leaking Facebook user information to external websites / Setting some cookies values ([auth-session](volumes/auth-session.md))

## Hardcoded access token leaked in Android APK
- BBH-06552: Android apk leaks access token to takeover the whole infrastructure ([auth-session](volumes/auth-session.md))

## OTP brute force via X-Forwarded-For rate-limit bypass
- BBH-06559: OTP Bypass Account Takeover to Admin Panel — Ft. Header Injection ([auth-session](volumes/auth-session.md))

## OTP brute force via missing rate limit on 4-digit code
- BBH-06566: BMW Bug Bounty – Account Verification Bypass writeup ([auth-session](volumes/auth-session.md))

## HTML injection via base64-encoded error parameter
- BBH-01187: A base64 encoded parameter. ([misc](volumes/misc.md))

## Reflected XSS filter bypass inside script tag
- BBH-01188: XSSed my way to 1000$ ([misc](volumes/misc.md))

## Slack download hijacking via slack:// protocol handler
- BBH-01189: Stealing Downloads from Slack Users ([misc](volumes/misc.md))

## PayPal account data disclosure via WeChat OAuth binding
- BBH-01215: for PayPal security team,“get user balances and transaction details” is not a vulnerability! ([misc](volumes/misc.md))

## Stored XSS in Google AdWords conversation name
- BBH-01894: Google adwords 3133.7$ Stored XSS ([xss](volumes/xss.md))

## CORS data theft via XSS on subdomain
- BBH-01917: Exploiting CORS Miss configuration using XSS ([xss](volumes/xss.md))

## Stored XSS via business name in Snapchat Ads invite
- BBH-01922: Stored XSS on Snapchat ([xss](volumes/xss.md))

## XSS filter bypass via nested script tags
- BBH-01934: How I was able to Bypass XSS Protection on HackerOne’s Private Program ([xss](volumes/xss.md))

## Stored XSS via iframe data URI bypassing filter
- BBH-01975: DEV XSS Protection bypass made my quickest bounty ever!! ([xss](volumes/xss.md))

## UAF to RCE via JIT spraying in PDF reader
- BBH-04314: Foxit PDF Reader - Use after Free - Remote Code Execution Exploit - CVE-2022-28672 ([rce](volumes/rce.md))

## Unauthenticated RCE via ONLYOFFICE WebSocket chain
- BBH-04318: CVE-2021-43444 to 43449: Exploiting ONLYOFFICE Web Sockets for Unauthenticated Remote Code Execution ([rce](volumes/rce.md))

## Pre-auth RCE via CodeQL-found command injection in pgAdmin
- BBH-04368: Pre-Auth RCE with CodeQL in Under 20 Minutes ([rce](volumes/rce.md))

## Unauthenticated command injection via cookie in NAS firmware
- BBH-04373: Command Injection in Asus M25 NAS ([rce](volumes/rce.md))

## Zero-click RCE via stored XSS and CSRF plugin upload
- BBH-04418: CVE-2021-40662 Chamilo LMS 1.11.14 RCE ([rce](volumes/rce.md))

## RCE via DNS rebinding against local VPN API
- BBH-04419: CVE-2022-41924 - RCE in Tailscale, DNS Rebinding, and You ([rce](volumes/rce.md))

## Local privilege escalation via writable root-executed script (vCenter)
- BBH-05864: vScalation (CVE-2021-22015)- Local Privilege Escalation in VMware vCenter ([idor-access](volumes/idor-access.md))

## IDOR deleting other users' Dialogflow phone gateways
- BBH-05917: $3133.70 Google Dialogflow IDOR Vulnerability ([idor-access](volumes/idor-access.md))

## IDOR in support ticket URL (Mail.ru)
- BBH-05979: How I Scored 2K Bounty via an IDOR ([idor-access](volumes/idor-access.md))

## Privilege escalation via GraphQL role invitation
- BBH-06025: How we was able to takeover whole organization via Privilege Escalation ([idor-access](volumes/idor-access.md))

## IDOR privilege escalation via role parameter fuzzing
- BBH-06033: Fuzzing + IDOR = Admin TakeOver ([idor-access](volumes/idor-access.md))

## OTP brute force via X-Forwarded-For rate limit bypass
- BBH-06631: Rate Limit Bypassing Allowing Identity Spoofing ([auth-session](volumes/auth-session.md))

## MS Teams session hijacking via cleartext tokens in AppData
- BBH-06644: You can’t stop me. MS Teams session hijacking and bypass ([auth-session](volumes/auth-session.md))

## JWT signature verification bypass leading to account takeover
- BBH-06660: Exploiting JWT - Lack of Signature Verification ([auth-session](volumes/auth-session.md))

## MFA bypass via predictable password reset token
- BBH-06665: Multi-factor Auth Bypass with Password Reset Function ([auth-session](volumes/auth-session.md))

## IDOR in session cookie leading to mass account takeover
- BBH-06705: IDOR in session cookie leading to Mass Account Takeover ([auth-session](volumes/auth-session.md))

## 2FA bypass via unrate-limited account unlock
- BBH-06757: 2FA Bypass via Logical Rate Limiting Bypass ([auth-session](volumes/auth-session.md))

## OAuth token theft via Referer-based open redirect and login CSRF
- BBH-06840: OAuth authentication bypass on Airbnb acquisition using 1-char Open Redirect ([auth-session](volumes/auth-session.md))

## IP tracking via embedded image
- BBH-01220: A picture that steals data ([misc](volumes/misc.md))

## CSV formula injection via lead export
- BBH-01223: The neglected bug that can infect All Facebook users who pay for leads ads. ([misc](volumes/misc.md))

## Protected tweet exposure via search redirect oracle
- BBH-01229: Twitter - protected tweets exposure ([misc](volumes/misc.md))

## Office 365 group name phishing and mail leak
- BBH-01241: The Outlook Winner is Dash ([misc](volumes/misc.md))

## Reflected XSS in VMware VCDX login
- BBH-01981: VMware Official VCDX Reflected XSS ([xss](volumes/xss.md))

## Blind XSS + IDOR ticket takeover
- BBH-01990:  How I Pwned a company using IDOR & Blind XSS ([xss](volumes/xss.md))

## XSS in generated PDF to local file read
- BBH-01994:  Local File Read via XSS in Dynamically Generated PDF  ([xss](volumes/xss.md))

## DOM XSS via open-redirect scheme in Uber auth
- BBH-02013: DOM XSS – auth.uber.com ([xss](volumes/xss.md))

## Reflected XSS filter bypass on Yahoo Finance mobile
- BBH-02025: Filter Bypass to Reflected XSS on https://finance.yahoo.com (mobile version) ([xss](volumes/xss.md))

## Exchange PowerShell remoting type-confusion RCE
- BBH-04451: Control Your Types Or Get Pwned: Remote Code Execution In Exchange Powershell Backend ([rce](volumes/rce.md))

## vm2 sandbox escape RCE in Backstage
- BBH-04453: Remote Code Execution in Spotify’s Backstage via vm2 Sandbox Escape (CVSS Score of 9.8) ([rce](volumes/rce.md))

## Checkmk unauthenticated RCE chain (SSRF + line-feed injection)
- BBH-04456: Checkmk: Remote Code Execution by Chaining Multiple Bugs (1/3) ([rce](volumes/rce.md))

## Checkmk LQL blind exfiltration and NagVis auth bypass
- BBH-04457: Checkmk: Remote Code Execution by Chaining Multiple Bugs (2/3) ([rce](volumes/rce.md))

## Checkmk NagVis file read and watolib code injection RCE
- BBH-04458: Checkmk: Remote Code Execution by Chaining Multiple Bugs (3/3) ([rce](volumes/rce.md))

## Jenkins signup + weak password to Groovy RCE
- BBH-04503: Chaining Multiple Vulnerabilities Leads to Remote Code Execution (RCE) on One of the Payment Service Companies. ([rce](volumes/rce.md))

## Symfony profiler/fragment RCE via favicon hash
- BBH-04515: Old RCE worth $3362. ([rce](volumes/rce.md))

## Juniper JunOS Phar deserialization RCE
- BBH-04520: CVE-2022-22241: Juniper SSLVPN / JunOS RCE and Multiple Vulnerabilities ([rce](volumes/rce.md))

## BOLA multi-checkpoint API IDOR
- BBH-06034: What is BOLA? 3-digit bounty from Topcoder ($$$) ([idor-access](volumes/idor-access.md))

## IDOR via HTTP method tampering
- BBH-06050: ~/BugBounty/IDOR/”How I was able to exfiltrate any user’s credit coupons” ([idor-access](volumes/idor-access.md))

## IDOR in image attachment IDs
- BBH-06067: How I found my first IDOR in HackerOne ([idor-access](volumes/idor-access.md))

## Forced browsing to admin panel
- BBH-06112: Forced Browsing to Access Admin Panel ([idor-access](volumes/idor-access.md))

## IDOR in Google OAuth brand lookup
- BBH-06125: IDOR on clientauthconfig.googleapis.com ([idor-access](volumes/idor-access.md))

## IDOR discovery techniques
- BBH-06146: Some ways to find more IDOR ([idor-access](volumes/idor-access.md))

## JWT late expiration privilege escalation
- BBH-06863: A simple Account takeover misusing JWT late expiration ([auth-session](volumes/auth-session.md))

## Flask session cookie forgery via weak secret key
- BBH-06874: Baking Flask cookies with your secrets ([auth-session](volumes/auth-session.md))

## SAML authentication bypass via XML comment injection
- BBH-06934: Oracle WebLogic - Multiple SAML Vulnerabilities (CVE-2018-2998/CVE-2018-2933) ([auth-session](volumes/auth-session.md))

## SAML comment injection across libraries
- BBH-06963: Duo Finds SAML Vulnerabilities Affecting Multiple Implementations ([auth-session](volumes/auth-session.md))

## JWT refresh token binding failure
- BBH-06988: JWT Refresh Token Manipulation ([auth-session](volumes/auth-session.md))

## OAuth token theft via Referer leak
- BBH-06998: Yahoo Bug Bounty: Exploiting OAuth Misconfiguration To Takeover Flickr Accounts ([auth-session](volumes/auth-session.md))

## Account takeover via brute-forcing weak generated reset passwords
- BBH-01255: How I got a trip to amsterdam through bug bounty ([misc](volumes/misc.md))

## Path traversal to internal microservice leaking user access tokens
- BBH-01256: Old but GOLD Dot Dot Slash to Get the Flag — Uber Microservice ([misc](volumes/misc.md))

## Email content spoofing via user-controlled email fields
- BBH-01257: Email content spoofing at IKEA.com ([misc](volumes/misc.md))

## Burp upstream proxy leaks plaintext traffic without TLS
- BBH-01259: Scary Bug in Burp Suite Upstream Proxy Allows Hackers to Hack Hackers ([misc](volumes/misc.md))

## Page role changes hidden in /hacked flow after blocking victim
- BBH-01265: Facebook Vulnerability: Hiding from Facebook Page Admin(s) in /hacked workflow ([misc](volumes/misc.md))

## Untrusted search path loading rogue fzsftp binary
- BBH-01266: FileZilla Untrusted Search Path ([misc](volumes/misc.md))
- BBH-01267: FileZilla ‘fzsftp’ Untrusted Search Path ([misc](volumes/misc.md))

## Reflected XSS via unencoded parameter name
- BBH-02036: Story of a Parameter Specific XSS! ([xss](volumes/xss.md))

## Reflected XSS and open redirect via target parameter
- BBH-02043: Reflective XSS and Open Redirect on Indeed.com subdomain ([xss](volumes/xss.md))

## XSS to RCE via Electron webview sandbox escape
- BBH-04525: Visual Studio Code Jupyter Notebook RCE ([rce](volumes/rce.md))

## XStream deserialization RCE in VMware NSX Manager
- BBH-04541: Eat What You Kill :: Pre-authenticated Remote Code Execution in VMWare NSX Manager ([rce](volumes/rce.md))

## RCE via Spark SQL Java method invocation
- BBH-04544: Remote Code Execution by Abusing Apache Spark SQL ([rce](volumes/rce.md))

## SSRF to RCE via NTLM relay to ADCS
- BBH-04567: Microsoft Office Online Server Remote Code Execution ([rce](volumes/rce.md))

## PHP object injection RCE via Laminas popchain
- BBH-04573: Remote Code Execution in Melis Platform ([rce](volumes/rce.md))

## Command injection via Ruby string interpolation in document conversion
- BBH-04575: Basic recon to RCE III ([rce](volumes/rce.md))

## RCE via exposed unauthenticated JMX/RMI interface
- BBH-04577: CVE 2022–24082, RCE in the PEGA Platform — Discovery, Remediation & Technical Details (Long Live JMX!!!) ([rce](volumes/rce.md))

## RCE via Swing HTML object tag gadget in Cobalt Strike
- BBH-04579: Analysis of a Remote Code Execution (RCE) Vulnerability in Cobalt Strike 4.7.1 ([rce](volumes/rce.md))

## RCE via unsafe XAML deserialization in ICS software
- BBH-04580: Pwn2Own Miami 2022: ICONICS GENESIS64 Arbitrary Code Execution ([rce](volumes/rce.md))

## Role downgrade fails to revoke permissions
- BBH-06183: [Google VRP] Privilege escalation on https://dialogflow.cloud.google.com ([idor-access](volumes/idor-access.md))

## IDOR via numeric profile id in edit URL
- BBH-06190: Unexpected IDOR Vulnerability in [REDACTED] - [redacted].net (Write Up) ([idor-access](volumes/idor-access.md))

## Cloud metadata service MITM to root via injected SSH key
- BBH-06214: Metadata service MITM allows root privilege escalation (EKS / GKE) ([idor-access](volumes/idor-access.md))

## Azure Wire Server transport-cert validation failure leaks extension secrets
- BBH-06260: CVE-2021-27075: Microsoft Azure Vulnerability Allows Privilege Escalation and Leak of Private Data ([idor-access](volumes/idor-access.md))

## macOS cfprefsd incomplete patch allows root script planting
- BBH-06270: CVE-2021-1815 – MacOS Local Privilege Escalation Via Preferences ([idor-access](volumes/idor-access.md))

## IDOR via restaurant locationUUID in analytics GraphQL requests
- BBH-06283: IDOR Leads To Leak Any Uber Eats Restaurant Analytics ([idor-access](volumes/idor-access.md))

## Auth bypass via 'login' string in dashboard path
- BBH-07015: From JS to another JS files lead to authentication bypass ([auth-session](volumes/auth-session.md))

## Private Facebook friends list disclosure via registration with victim phone number
- BBH-01268: How I was able to get your facebook private friend list [Responsible Disclosure] ([misc](volumes/misc.md))

## Comma-free blind SQL injection in INSERT query
- BBH-01270: Comma is forbidden! No worries!! Inject in insert/update queries without it ([misc](volumes/misc.md))

## CSRF hijacking YouTube push notification endpoint
- BBH-01275: How I could have hijacked a victim’s YouTube notifications! (Google VRP Writeup) ([misc](volumes/misc.md))

## DoS via malformed URL breaking Twitter mobile timeline for all followers
- BBH-01277: Twitter Denial of Service bug or How i could prevent all followers from reading or accessing literally ANY tweets! ([misc](volumes/misc.md))

## Confidential Facebook call transcript exposed via internal short links
- BBH-01282: Facebook Marketing Confidential Call Transcript ([misc](volumes/misc.md))

## XS-Search on Google Books via XSS Auditor oracle
- BBH-01283: Google Books X-Hacking ([misc](volumes/misc.md))

## Slack announcement-only channel bypass via third-party app
- BBH-01286: Slack announcement-only channel post restriction bypass ([misc](volumes/misc.md))

## DoS via unbounded parameter length breaking Facebook Pages
- BBH-01290: DoS Across Facebook Endpoints ([misc](volumes/misc.md))

## JSONP host takeover via cookie
- BBH-02050: Uber XSS via Cookie  ([xss](volumes/xss.md))

## Reflected XSS in URL path segment
- BBH-02062: Reflected XSS on www.yahoo.com ([xss](volumes/xss.md))

## RCE via command injection in Snyk CLI scanning untrusted projects
- BBH-04647: How Scanning Your Projects for Security Issues Can Lead to Remote Code Execution ([rce](volumes/rce.md))

## Pre-auth RCE in WebPageTest via file write + phar deserialization
- BBH-04677: Pre-Auth Remote Code Execution - Web Page Test ([rce](volumes/rce.md))

## RCE in OneDev via webhook SSRF + X-Forwarded-For bypass + Git env injection
- BBH-04696: Securing Developer Tools: OneDev Remote Code Execution ([rce](volumes/rce.md))

## Pre-auth RCE in Bitbucket via null-byte argument injection in git archive
- BBH-04717: Breaking Bitbucket: Pre Auth Remote Command Execution (CVE-2022-36804) ([rce](volumes/rce.md))

## RCE via PHP webshell smuggled through theme import
- BBH-04729: LiveHelperChat - Remote Code Execution via Vulnerable Theme Upload Function ([rce](volumes/rce.md))

## CVE hunting for KRAMER VIAware RCE across subdomains
- BBH-04730: How I DIDN’T get an RCE in a $200 Billion company — Bug Bounty ([rce](volumes/rce.md))

## NTLM relay via DCOM activation to Domain Admin
- BBH-06303: Relaying Potatoes: Another Unexpected Privilege Escalation Vulnerability in Windows RPC Protocol ([idor-access](volumes/idor-access.md))

## Authorization bypass in Google Richmedia Studio
- BBH-06393: Multiple Authorization bypass issues in Google's Richmedia Studio ([idor-access](volumes/idor-access.md))

## Blind IDOR via set-default-address exposing customer PII
- BBH-06418: IDOR Vulenebility with empty response still exposing sensitive details of customers! ([idor-access](volumes/idor-access.md))

## Privilege escalation via leaked password-reset token to account takeover
- BBH-06459: Any Account Takeover Through Privilege Escalation ([idor-access](volumes/idor-access.md))

## Write IDOR changing another user's podcast episode metadata
- BBH-06516: Changing other users Episode title & description - IDOR Vulnerability in [REDACTED] (Write Up) ([idor-access](volumes/idor-access.md))

## Password manager trust-boundary flaw via server-controlled UI
- BBH-01292: Should you be concerned about LastPass uploading your passwords to its server? ([misc](volumes/misc.md))

## IDOR delete via sequential webhook id
- BBH-01295: How I was able to pwned 30000+ user’s webhook ([misc](volumes/misc.md))

## IDOR + null-byte file injection into victim archives
- BBH-01304: Inserting malware into anyone’s Google Earth Projects Archive ([misc](volumes/misc.md))

## SSRF via ADFS domain-controller lookup
- BBH-01307: CVE-2018-16794 on fs.thefacebook.com ([misc](volumes/misc.md))

## CSFL side channel leaking Messenger contact history
- BBH-01311: Mapping Communication Between Facebook Accounts Using a Browser-Based Side Channel Attack ([misc](volumes/misc.md))

## Server memory disclosure via malformed GIF
- BBH-01312: Facebook Messenger server random memory exposure through corrupted GIF image ([misc](volumes/misc.md))

## Rate-limit bypass via bulk test accounts
- BBH-01315: Fixed : Brute-force Instagram account’s passwords ([misc](volumes/misc.md))

## Cross-site identity confirmation via JSON oracle
- BBH-01316: Facebook exploit – Confirm website visitor identities ([misc](volumes/misc.md))

## DOM XSS via CKEditor insertHtml sink
- BBH-02072: How we invented the Tesla DOM DOOM XSS ([xss](volumes/xss.md))

## Stored XSS via unfiltered photo comments
- BBH-02076: Stored XSS on Rockstar Game ([xss](volumes/xss.md))

## Pre-auth file-upload RCE via unauthenticated ASP upload
- BBH-04744: QUEST KACE Desktop Authority Pre-Auth Remote Code Execution (CVE-2021-44031) ([rce](volumes/rce.md))

## RCE via DLL load from crafted project file
- BBH-04745: Pwn2Own Miami 2022: AVEVA Edge Arbitrary Code Execution ([rce](volumes/rce.md))

## Unauthenticated Java deserialization RCE via XML-RPC
- BBH-04763: CVE-2022-35405 Manage engines RCE (Password Manager Pro, PAM360 and Access Manager Plus) ([rce](volumes/rce.md))

## Windows NFSv4 heap overflow via ACE_Count truncation
- BBH-04765: CVE-2022-34715: More Microsoft Windows NFS V4 Remote Code Execution ([rce](volumes/rce.md))

## Out-of-band RCE via LDAP collaborator exfiltration
- BBH-04802: Out-Of-Bond Remote code Execution(RCE) on De Nederlandsche Bank N.V. with burp-suite collaborator ([rce](volumes/rce.md))

## GameBoy RCE via open-bus stack overflow in link battle
- BBH-04810: Tetsuji: Remote Code Execution on a GameBoy Colour 22 Years Later ([rce](volumes/rce.md))

## Command injection via tar flag injection in Pages build
- BBH-04815: Command Injection in the GitHub Pages Build Pipeline ([rce](volumes/rce.md))

## OPC UA RCE via info leak + integer-overflow heap overflow
- BBH-04817: SATisfying our way into remote code execution in the OPC UA industrial stack ([rce](volumes/rce.md))

## Zero-click UAF RCE via COM deserialization in Genesis64
- BBH-04828: Paracosme - CVE-2022-33318 - Remote Code Execution in ICONICS Genesis64 ([rce](volumes/rce.md))

## Blind OS command injection via SPF checker
- BBH-04835: Blind command injection ([rce](volumes/rce.md))

## Local privilege escalation via PATH injection
- BBH-06625: Local Privilege Escalation Vulnerability Discovered in VMware Fusion ([idor-access](volumes/idor-access.md))

## IDOR delete via checkout address endpoint
- BBH-06655: Delete IDOR on a Fashion eCommerce Website ([idor-access](volumes/idor-access.md))

## IDOR via unenforced auth token on non-PATCH methods
- BBH-06669: Authentication Token Leads To IDOR ([idor-access](volumes/idor-access.md))

## Local privilege escalation via TOCTOU signature bypass in VMware Fusion
- BBH-06699: Local Privilege Escalation Discovered in VMware Fusion ([idor-access](volumes/idor-access.md))

## World-editable GitHub repo wikis
- BBH-01317: Auditing GitHub Repo Wikis for Fun and Profit ([misc](volumes/misc.md))

## JS sandbox escape via static-eval
- BBH-01320: Bypassing a restrictive JS sandbox ([misc](volumes/misc.md))

## Moderator-approval bypass via DOM mutation observer
- BBH-01321: Yet Another (unexpected) Hack for Bounty ([misc](volumes/misc.md))

## LFI to SSRF to AWS credential theft chain
- BBH-01326: Chain of hacks leading to Database Compromise! ([misc](volumes/misc.md))

## Swiss E-Voting public intrusion test findings
- BBH-01331: Swiss_E-Voting_Publications ([misc](volumes/misc.md))

## Email autoresponder and bounce information disclosure
- BBH-01332: Abusing autoresponders and email bounces ([misc](volumes/misc.md))

## XSS via wrong Content-Type header (JSON served as text/html)
- BBH-02067: XSS Because of wrong Content-type Header ([xss](volumes/xss.md))

## CSRF to XSS chaining leading to stored XSS
- BBH-02084: That Escalated Quickly : From partial CSRF to reflected XSS to complete CSRF to Stored XSS ([xss](volumes/xss.md))

## XSS via cookie tossing (Safari comma-delimited Set-Cookie injection)
- BBH-02095: XSS by tossing cookies ([xss](volumes/xss.md))

## SPIP PHP template injection RCE
- BBH-04851: RCE on Spip and Root-Me, v2! ([rce](volumes/rce.md))

## Electron nodeIntegrationInSubFrames RCE via V8 exploit
- BBH-04870: Remote Code Execution on Element Desktop Application using Node Integration in Sub Frames Bypass - CVE-2022-23597 ([rce](volumes/rce.md))

## File upload filter bypass to RCE
- BBH-04884: File Upload Bypass to RCE == $$$$ ([rce](volumes/rce.md))

## Google Cloud Shell command injection via project parameter
- BBH-04903: Google Cloud Shell - Command Injection ([rce](volumes/rce.md))

## Cisco RV router command injection via web filter update
- BBH-04909: Advisory: Cisco Small Business RV Series Routers Web Filter Database Update Command Injection Vulnerability ([rce](volumes/rce.md))

## VMware vRealize pre-auth RCE chain
- BBH-04910: From Shared Dash to Root Bash :: Pre-Authenticated RCE in VMWare vRealize Operations Manager ([rce](volumes/rce.md))

## RouterOS container mount symlink escape to RCE
- BBH-04924: Symlinks as mount portals: Abusing container mount points on MikroTik's RouterOS to gain code execution ([rce](volumes/rce.md))

## WordPress privilege escalation via custom post types
- BBH-06877: WordPress Privilege Escalation through Post Types ([idor-access](volumes/idor-access.md))

## OAuth app secret leak via profile API
- BBH-01336: Leakage of Client Secret, Server tokens of all Uber developer applications ([misc](volumes/misc.md))

## URI scheme abuse to launch local apps in Discord
- BBH-01338: Using URI to pop shells via the Discord Client ([misc](volumes/misc.md))

## Password confirmation bypass via alternate endpoint
- BBH-01343: Bypass password confirmation in Facebook “DYI” feature ([misc](volumes/misc.md))

## Server version disclosure via error page
- BBH-01350: Never Stop at Banner Grabbing ([misc](volumes/misc.md))

## Bulk video edit IDOR in YouTube Studio
- BBH-01355: Hacking YouTube for #fun and #profit ([misc](volumes/misc.md))

## Audience Network report export for any business
- BBH-01356: Export Facebook audience network reports of any business ([misc](volumes/misc.md))

## Unrestricted file upload to RCE on ASUS RMA
- BBH-01359: How I hacked ASUS? ([misc](volumes/misc.md))

## Secret discovery via employee dotfiles repo
- BBH-01360: Setting Up Gitrob and using it to find Leaking Repository of an Employee in a hackerone private program. ([misc](volumes/misc.md))

## Reflected XSS in SimpleRisk password reset
- BBH-02104: CVE-2017-10711: Reflected XSS vulnerability in SimpleRisk – Open Source Risk Management System ([xss](volumes/xss.md))

## Stored XSS via .eml subject in Mail.ru
- BBH-02107: Stored XSS in the heart of the Russian email provider giant (Mail.ru) ([xss](volumes/xss.md))

## XSS worm in Atmail webmail
- BBH-02109: How I Built An XSS Worm On Atmail ([xss](volumes/xss.md))

## Command injection via poisoned update XML (QNAP)
- BBH-04925: QNAP Poisoned XML Command Injection (Silently Patched) ([rce](volumes/rce.md))

## Electron XSS to RCE via Vimeo embed and sandbox escape
- BBH-04941: Discord Desktop - Remote Code Execution ([rce](volumes/rce.md))

## Roxy-WI unauthenticated RCE via options.py
- BBH-04958: Advisory | Roxy-WI Unauthenticated Remote Code Executions CVE-2022-31137 ([rce](volumes/rce.md))

## Unsafe deserialization RCE in Ignition projects
- BBH-04978: Pwn2Own Miami 2022: Inductive Automation Remote Code Execution ([rce](volumes/rce.md))

## Command injection via archive path in GitLab bulk import
- BBH-04981: Gitlab Project Import RCE Analysis (CVE-2022-2185) ([rce](volumes/rce.md))

## NFSv4 response size miscalculation RCE
- BBH-05016: CVE-2022-30136: Microsoft Windows Network File System V4 Remote Code Execution Vulnerability ([rce](volumes/rce.md))

## WSO2 unauthenticated file upload RCE
- BBH-05018: How I found my first RCE! ([rce](volumes/rce.md))

## Facebook translation admin leaking in-development apps
- BBH-01364: Leak of private/in-development app ids, names and translation requests ([misc](volumes/misc.md))

## Jira authorization bypass via path normalization
- BBH-01380: Guest blog: Eray Mitrani - Hacking isn’t an exact science ([misc](volumes/misc.md))

## Unauthenticated GraphQL user-data disclosure
- BBH-01382: Unsecured access to personal data of a million Leo Express users ([misc](volumes/misc.md))

## Reflected XSS via locale parameter in Locomotive CMS
- BBH-02112: XSS on Bugcrowd and so many other website’s main Domain ([xss](volumes/xss.md))

## Reflected XSS in GoDaddy parked-domain redirector
- BBH-02114: Godaddy XSS affects parked domains redirector/processor! ([xss](volumes/xss.md))

## McAfee Web Gateway error-page XSS via encoding gap
- BBH-02132: Near universal XSS in McAfee Web Gateway ([xss](volumes/xss.md))

## Reflected XSS in Pornhub Premium redeem flow
- BBH-02133: Penetrating PornHub – XSS vulns galore (plus a cool shirt!) ([xss](volumes/xss.md))

## Google Maps Protobuf XSS via tile endpoint
- BBH-02135: How I found a $5,000 Google Maps XSS (by fiddling with Protobuf) ([xss](volumes/xss.md))

## GLPI SQLi to RCE and plugin LFI chain
- BBH-05038: Advisory | GLPI Service Management Software Multiple Vulnerabilities and Remote Code Execution ([rce](volumes/rce.md))

## VSCode Restricted Mode RCE via webview XSS
- BBH-05060: Visual Studio Code - Remote Code Execution in Restricted Mode (CVE-2021-43908) ([rce](volumes/rce.md))

## PHP mysqlnd password buffer overflow RCE
- BBH-05082: mysqlnd/pdo password buffer overflow leading to RCE (CVE 2022-31626) ([rce](volumes/rce.md))

## Ivanti EPM cookie eval RCE
- BBH-05153: Ivanti EPM Remote Code Execution ([rce](volumes/rce.md))

## Exposed Docker Remote API RCE
- BBH-05158: Microsoft Dynamics Container Sandbox RCE via Unauthenticated Docker Remote API 20,000$ Bounty ([rce](volumes/rce.md))

## SSRF to PHP unserialize RCE via Kohana gadget
- BBH-05161: From open redirect to RCE in one week ([rce](volumes/rce.md))

## Sametime ACF bypass RCE
- BBH-05171: Bygone Vulnerabilities - Remote Code Execution in IBM Lotus SameTime Clients (CVE-2013-0553) ([rce](volumes/rce.md))

## Dependency confusion RCE via exposed package.json
- BBH-05222: RCE via Dependency Confusion ([rce](volumes/rce.md))

## Unrestricted upload RCE via rename function
- BBH-05224: Can analyzing javascript files lead to remote code execution? ([rce](volumes/rce.md))

## SparkAR ZIP path traversal RCE via yarnrc
- BBH-05312: Meta's SparkAR RCE Via ZIP Path Traversal ([rce](volumes/rce.md))

## WhatsApp forward-limit bypass on Business and Windows Phone
- BBH-01386: Misconfiguration-Whatsapp Messenger ([misc](volumes/misc.md))

## Facebook Ad Breaks enrollment bypass
- BBH-01394: Enroll in Facebook Ad-break program without Facebook approval ([misc](volumes/misc.md))

## Facebook page admin and payout disclosure
- BBH-01395: Disclose page’s admins and its Monetization payout details ([misc](volumes/misc.md))

## Facebook page monetization eligibility and violations disclosure
- BBH-01396: Disclose page violations and its eligibility to use Ad-breaks ([misc](volumes/misc.md))

## Facebook page linked Instagram business account disclosure
- BBH-01397: Disclose Instagram business account linked to a Facebook page ([misc](volumes/misc.md))

## Facebook commerce page payment account takeover
- BBH-01398: Change payment account of any Facebook commerce page ([misc](volumes/misc.md))

## Facebook commerce page payment email and balance disclosure
- BBH-01399: Expose business email and payment account balance of any Facebook commerce page. ([misc](volumes/misc.md))

## Facebook merchant page order existence oracle
- BBH-01400: Reveal if a Facebook merchant page has pending or completed orders. ([misc](volumes/misc.md))

## TechPrep profile modification via Parse API
- BBH-01403: Modify users profiles of techprep.fb.com ([misc](volumes/misc.md))

## Airbnb reflected XSS via JSON encoding and multi-layer bypass
- BBH-02137: Airbnb – When Bypassing JSON Encoding, XSS Filter, WAF, CSP, and Auditor turns into Eight Vulnerabilities ([xss](volumes/xss.md))

## Uber self-XSS chained with arbitrary cookie install
- BBH-02178: Turning Self-XSS into Good XSS v2: Challenge Completed but Not Rewarded  ([xss](volumes/xss.md))

## Cisco DCNM unauthenticated RCE via AMF deserialization
- BBH-05349: Unauthenticated Remote Code Execution in Cisco Nexus Dashboard Fabric Controller (formerly DCNM) ([rce](volumes/rce.md))

## Veeam Backup pre-auth RCE chain
- BBH-05354: ABC-Code Execution for Veeam (CVE-2022-26503) ([rce](volumes/rce.md))

## Azure Defender for IoT unauthenticated RCE chain
- BBH-05357: Pwning Microsoft Azure Defender for IoT | Multiple Flaws Allow Remote Code Execution for All ([rce](volumes/rce.md))

## NETGEAR WAC124 unauthenticated RCE chain
- BBH-05364: Finding bugs to trigger Unauthenticated Command Injection in a NETGEAR router (PSV-2022–0044) ([rce](volumes/rce.md))

## WD PR4100 Netatalk AppleDouble RCE (Mooncake)
- BBH-05367: Remote Code Execution on Western Digital PR4100 NAS (CVE-2022-23121) ([rce](volumes/rce.md))

## Rails debug mode exposed Ruby console RCE
- BBH-05371: Basic recon to RCE II ([rce](volumes/rce.md))

## Oracle Access Manager pre-auth deserialization RCE
- BBH-05424: Oracle Access Manager Pre-Auth RCE (CVE-2021–35587 Analysis) ([rce](volumes/rce.md))

## CWP pre-auth RCE via null-byte LFI
- BBH-05459: CVE-2021-45467: CWP CentOS Web Panel – preauth RCE ([rce](volumes/rce.md))

## Exposed source-code archive via directory enumeration
- BBH-01413: #BugBounty How I Hack Billion $ Company ([misc](volumes/misc.md))

## Data exfiltration via unauthenticated template-script evaluation
- BBH-01415: Gaining access to Uber’s user data through AMPScript evaluation ([misc](volumes/misc.md))

## Over-broad contact list disclosure via GraphQL
- BBH-01421: View the contact list for a Messenger Kid as a parent-approved contact ([misc](volumes/misc.md))

## Authorization code theft via redirect_uri validation bypass
- BBH-01426: How I hacked Altervista.org ([misc](volumes/misc.md))

## Stored XSS chained with CSRF in Bing Images favourites
- BBH-02195: Two vulnerabilities makes an Exploit!! (XSS and CSRF in Bing) ([xss](volumes/xss.md))

## Stored XSS worm via profile name plus CSRF
- BBH-02198: RunKeeper Stored XSS Vulnerability – Where worms are able to run too! ([xss](volumes/xss.md))

## Blind XSS in internal support panel via profile name
- BBH-02207: Poisoning the Well – Compromising GoDaddy Customer Support With Blind XSS ([xss](volumes/xss.md))

## Self-XSS escalation to account takeover via login CSRF chain
- BBH-02217: Uber Bug Bounty: Turning Self-XSS into Good-XSS ([xss](volumes/xss.md))

## XSS via polyglot PNG served as HTML on CDN
- BBH-02225: An XSS on Facebook via PNGs & Wonky Content Types ([xss](volumes/xss.md))

## XSS to RCE via Node.js desktop client
- BBH-02235: XSS to RCE in … ([xss](volumes/xss.md))

## RCE via protocol handler importing poisoned git repo
- BBH-05476: RCE in GitHub Desktop < 2.9.4 ([rce](volumes/rce.md))

## RCE via chained file upload, file move and command injection on router
- BBH-05481: Advisory: Cisco RV340 Dual WAN Gigabit VPN Router (RCE over LAN) ([rce](volumes/rce.md))

## RCE via command injection in plaintext health-check response
- BBH-05491: Advisory: Western Digital My Cloud Pro Series PR4100 RCE ([rce](volumes/rce.md))

## Cloud host takeover via private key exposed on public GitHub
- BBH-05526: Write Up – Private Bug Bounty: RCE In EC2 Instance Via SSH With Private Key Exposed On Public Github Repository – $xx,000 USD ([rce](volumes/rce.md))

## RCE via insecure deserialization of custom ViewState parameter
- BBH-05528: HigherLogic Community RCE Vulnerability ([rce](volumes/rce.md))

## Unauthenticated RCE via heap corruption in Samba vfs_fruit metadata parsing
- BBH-05538: CVE-2021-44142: Details On A Samba Code Execution Bug Demonstrated At Pwn2Own Austin ([rce](volumes/rce.md))

## RCE via double-extension bypass in archive upload
- BBH-05547: Remote Code Execution in .tgz File Upload ([rce](volumes/rce.md))

## Vine IP address disclosure via repost API
- BBH-01435: How I was able to Harvest other Vine users IP address ([misc](volumes/misc.md))

## Unauthenticated upload via locked-account session race
- BBH-01447: Unauthenticated user can upload an attachment at HackerOne ([misc](volumes/misc.md))

## Client-side PIN validation bypass
- BBH-01450: Client side validation strikes again: PIN code bypass ! ([misc](volumes/misc.md))

## Facebook page member disclosure via chat responses
- BBH-01453: Facebook BugBounty — Disclosing page members ([misc](volumes/misc.md))

## ASP.NET local file disclosure to Azure Key Vault secrets
- BBH-01459: Reading ASP secrets for $17,000 ([misc](volumes/misc.md))

## Reflected XSS via javascript: continue URL
- BBH-02247: admin.google.com Reflected Cross-Site Scripting (XSS) ([xss](volumes/xss.md))

## Stored XSS via encrypted file URL manipulation
- BBH-02249: Papyal XML Upload Cross Site Scripting Vulnerability ([xss](volumes/xss.md))

## Stored XSS via unsanitized JSON tag import
- BBH-02258: The 5000$ Google XSS ([xss](volumes/xss.md))

## Stored XSS via unencoded badge layout parameter
- BBH-02264: Facebook – Stored Cross-Site Scripting (XSS) – Badges ([xss](volumes/xss.md))

## Imgur XSS
- BBH-02277: Imgur xss ([xss](volumes/xss.md))

## DOM XSS via CORS and unanchored regex
- BBH-02278: Abusing CORS for an XSS on Flickr ([xss](volumes/xss.md))

## Java insecure deserialization to RCE
- BBH-05560: The Story of a RCE on a Java Web Application ([rce](volumes/rce.md))
- BBH-05562: The Story of an RCE on a Java Web Application ([rce](volumes/rce.md))

## Apache mod_lua integer underflow RCE
- BBH-05574: CVE-2021-44790: Code Execution On Apache Via An Integer Underflow ([rce](volumes/rce.md))

## SSRF to cloud metadata via WebPageTest, chained to Chrome RCE
- BBH-05585: The Tale of a Click leading to RCE ([rce](volumes/rce.md))

## Android path traversal to dynamic code loading RCE
- BBH-05597: RCE In Adobe Acrobat Reader For Android(CVE-2021-40724) ([rce](volumes/rce.md))

## Moodle Shibboleth session hijack to RCE
- BBH-05608: Pre-Auth RCE in Moodle Part II - Session Hijack in Moodle's Shibboleth ([rce](volumes/rce.md))

## Unauthenticated JMX on cloud worker to RCE
- BBH-05643: Remote Code Execution in Google Cloud Dataflow ([rce](volumes/rce.md))

## Hyper-V use-after-free RCE research
- BBH-05647: Bi/ug Bounties and HyperV RCE Research ([rce](volumes/rce.md))

## Electron nodeIntegration RCE via file-upload redirect
- BBH-05662: SSD Advisory – Rocket.Chat Client-side Remote Code Execution ([rce](volumes/rce.md))

## Local WebSocket server RCE in VS Code Remote WSL
- BBH-05667: RCE in Visual Studio Code's Remote WSL for Fun and Negative Profit ([rce](volumes/rce.md))

## Exposed webshell found via recon
- BBH-01436: How i found web shell on AntiHack.me and Awarded Gold Coin And SWAG ([misc](volumes/misc.md))

## Stored XSS via unescaped JSON in script tag
- BBH-01464: XSSing Google Code-in thanks to improperly escaped JSON data ([misc](volumes/misc.md))

## Unremovable tag in Facebook Page review
- BBH-01466: Unremovable Tags In Facebook Page Reviews ([misc](volumes/misc.md))

## Facebook appointment times broken via chained logic flaws
- BBH-01467: Chaining Two Vulnerabilities to Break Facebook Appointment Times For the Second Time ([misc](volumes/misc.md))

## Stored XSS in Indeed job alerts
- BBH-01482: My first bug bounty writeup ([misc](volumes/misc.md))

## Reflected XSS on Oracle subdomain
- BBH-02281: Oracle xss ([xss](volumes/xss.md))

## XSS via wrong Content-Type on JSON endpoint
- BBH-02286: Content Types and XSS: Facebook Studio ([xss](volumes/xss.md))

## XSS on PayPal Tech site
- BBH-02296: PayPal Bug Bounty: PayPaltech.com XSS ([xss](volumes/xss.md))

## Stored XSS worm on eBay My World
- BBH-02300: Persistent XSS on myworld.ebay.com ([xss](volumes/xss.md))

## Stored XSS and privilege escalation in Google Consumer Surveys
- BBH-02301: Google.com cross site scripting and privilege escalation in Consumer Surveys  ([xss](volumes/xss.md))

## V8 JIT bug to RCE
- BBH-05673: Exploitation Of CVE-2021-21220 – From Incorrect JIT Behavior To RCE ([rce](volumes/rce.md))

## RCE via ms-officecmd URI argument injection
- BBH-05700: Windows 10 RCE: The exploit is in the link ([rce](volumes/rce.md))

## NodeBB RCE via API auth bypass
- BBH-05724: NodeBB 1.18.4 - Remote Code Execution With One Shot ([rce](volumes/rce.md))

## Windows RDP client heap overflow RCE
- BBH-05725: This Microsoft Windows RCE Vulnerability Gives an Attacker Complete Control ([rce](volumes/rce.md))

## RCE via Concrete CMS file-upload race condition
- BBH-05788: Multiple Concrete CMS Vulnerabilities ( Part1 – RCE ) ([rce](volumes/rce.md))

## Sitecore pre-auth deserialization RCE
- BBH-05792: Sitecore Experience Platform Pre-Auth RCE - CVE-2021-42237 ([rce](volumes/rce.md))

## Command injection via obsolete phpThumb
- BBH-05796: How I found Command Injection via Obsolete PHPThumb ([rce](volumes/rce.md))

## Discourse SNS webhook RCE
- BBH-05815: Discourse SNS webhook RCE ([rce](volumes/rce.md))

## Group plan visible after leaving group
- BBH-01487: Facebook WhiteHat: Able to access group plan even after leaving the group ([misc](volumes/misc.md))

## Billion laughs DoS via XML gadget import
- BBH-01488: Billion Laugh Attack in https://sites.google.com ([misc](volumes/misc.md))

## Third-party JS hijack via path traversal
- BBH-01495: [BBP系列三] Hijack the JS File of Uber’s Website ([misc](volumes/misc.md))
- BBH-06883: [BBP系列三] Hijack the JS File of Uber's Website ([misc](volumes/misc.md))

## Author profile page, no vulnerability content
- BBH-01496: Chaobin Zhang ([misc](volumes/misc.md))

## Exposed .git directory leaks full source code
- BBH-01504: Pwning eBay - How I Dumped eBay Japan’s Website Source Code ([misc](volumes/misc.md))

## Blind XSS to admin account takeover
- BBH-02451: Blind XSS to full control of forum [worth $$$] | by Hacking articles ([xss](volumes/xss.md))

## Reflected XSS chained with CORS to steal user data
- BBH-02457: Chaining CORS by Reflected XSS to Steal Sensitive Data | by Hacking articles ([xss](volumes/xss.md))

## Stored XSS via registration username
- BBH-02474: CVE-2020–5842 Stored XSS Vulnerability in Codoforum 4.8.3 ([xss](volumes/xss.md))

## Reflected XSS in Facebook mirror sites
- BBH-02480: [VDP] Reflected XSS in Facebook’s Mirror Websites | by Hacking articles ([xss](volumes/xss.md))

## OAuth login flow analysis for DOM XSS to account takeover
- BBH-02484: How we escalated a DOM XSS to a sophisticated 1-click Account Takeover for $8,000 — Part 1 | by The Frog Sec ([xss](volumes/xss.md))

## Reflected XSS on NASA subdomain
- BBH-02487: [VDP] How a lazy bug bounty hunter got a place on NASA HOF, an XSS story | by TRFFNSEC ([xss](volumes/xss.md))

## RCE via legacy BDE DBF parsing in MS Access
- BBH-05820: All Your (d)Base Are Belong To Us, Part 2: Code Execution in Microsoft Office (CVE-2021-38646) ([rce](volumes/rce.md))

## RCE in managed Istio control plane via kubeconfig exec plugin
- BBH-05832: Remote code execution in Managed Anthos Service Mesh control plane ([rce](volumes/rce.md))

## SharePoint RCE via workflow compilation
- BBH-05850: CVE-2021-26420: Remote Code Execution In Sharepoint Via Workflow Compilation ([rce](volumes/rce.md))

## RCE via protocol handler CLI switches and log injection
- BBH-05878: Attack Surface Analysis - Part 3 - Resurrected Code Execution ([rce](volumes/rce.md))

## RCE via SSH argument injection in VS Code Remote
- BBH-05880: Remote Command Execution in Visual Studio Code Remote Development Extension ([rce](volumes/rce.md))

## Unauthenticated RCE via path traversal in file upload
- BBH-05892: RCE in Citrix ShareFile Storage Zones Controller (CVE-2021-22941) – A Walk-Through ([rce](volumes/rce.md))

## Symfony RCE via leaked APP_SECRET and _fragment
- BBH-05899: From phpinfo page to many P1 bugs and RCE. [Symfony] ([rce](volumes/rce.md))

## RCE in OpenOffice via DBF buffer overflow
- BBH-05901: All Your (d)Base Are Belong To Us, Part 1: Code Execution in Apache OpenOffice (CVE-2021–33035) ([rce](volumes/rce.md))

## PowerShell injection via Unicode quote on Japanese locale
- BBH-05914: PowerShell script, Unicode quotes and ウィンドウズ - a story of uncommon command injection ([rce](volumes/rce.md))

## Burp Scanner RCE via clickjacking Chrome DevTools
- BBH-05941: Anti-crawler Burp Suite RCE ([rce](volumes/rce.md))

## Session cookie reuse / non-expiring session cookies
- BBH-01517: How I Hacked Netflix users & Use it free forever ([misc](volumes/misc.md))

## XS-Search via CSV download timing (CSRF + response-size oracle)
- BBH-01518: XS-Searching Google’s bug tracker to find out vulnerable source code ([misc](volumes/misc.md))

## Email verification bypass via issue-tracker email gateway
- BBH-01523: Bypassing “How I hacked Google’s bug tracking system itself for $15,600 in bounties.” ([misc](volumes/misc.md))

## Authorization bypass in live-stream quick comments
- BBH-01524: How I Managed to Create Unauthorized Comments on Facebook Live Stream ([misc](volumes/misc.md))

## Multiple vulns in ridesharing app (XSS, IDOR, blind XSS admin takeover)
- BBH-01528: HackenProof Customer Story: Uklon ([misc](volumes/misc.md))

## Reflected XSS in Jira searchOwnerUserName parameter
- BBH-02506: XSS on a Jira Subdomain | by lnxcs ([xss](volumes/xss.md))

## Reflected XSS via lang parameter bypassing Akamai WAF
- BBH-02515: Just another XSS | by lnxcs ([xss](volumes/xss.md))

## Laravel file upload validation bypass via alternate PHP extensions
- BBH-02529: [VDP] Stored XSS at acm.org – Shwani ([xss](volumes/xss.md))

## XSS hunting methodology (hidden parameters and WAF bypass)
- BBH-02532: XSS Powerful Methodology for beginners | by Fani Malik ([xss](volumes/xss.md))

## Self-XSS escalated to ATO via magic login link
- BBH-02546: Self-XSS to ATO via Site Features ([xss](volumes/xss.md))

## Reflected XSS in Laravel Ignition debug endpoint
- BBH-02560: A Story About How I Found XSS in ASUS ([xss](volumes/xss.md))

## Stored XSS via crafted PNG file metadata
- BBH-02613: Stored XSS in LibreOffice ([xss](volumes/xss.md))

## PHP eval code injection to reverse shell
- BBH-05951: RCE By Code Injection | Perl Reverse Shell ([rce](volumes/rce.md))

## RCE via exposed phpPgAdmin and PostgreSQL COPY PROGRAM
- BBH-05975: Bug Bounty: “My Remote Code Execution” ([rce](volumes/rce.md))

## Exchange help-update CAB traversal RCE via MiTM
- BBH-05985: Pwn2Own Vancouver 2021 :: Microsoft Exchange Server Remote Code Execution ([rce](volumes/rce.md))

## Zero-click heap overflow RCE in Zoom chat encryption
- BBH-05996: Zoom RCE from Pwn2Own 2021 ([rce](volumes/rce.md))

## RCE via WebDAV PUT upload with default credentials
- BBH-06102: RCE via WebDav - Power Of PUT ([rce](volumes/rce.md))

## Supply-chain RCE via tar path traversal in cdnjs autoupdate
- BBH-06104: Remote code execution in cdnjs of Cloudflare ([rce](volumes/rce.md))

## Pre-auth Java deserialization RCE in ForgeRock OpenAM
- BBH-06136: Pre-auth RCE in ForgeRock OpenAM (CVE-2021-35464) ([rce](volumes/rce.md))

## Blind command injection via null-byte template syntax
- BBH-06180: Blind Command Injection - It hurts ([rce](volumes/rce.md))

## Local privilege escalation via world-writable macOS startup item
- BBH-06207: Huawei LTE USB Stick E3372: From File Overwrite to Code Execution ([rce](volumes/rce.md))

## File extension spoofing via content sniffing
- BBH-01531: Spoofing file extensions on HackerOne ([misc](volumes/misc.md))

## Page admin disclosure via ban error oracle
- BBH-01532: Disclose Page Admins via Gaming Dashboard Bans ([misc](volumes/misc.md))

## IDN homograph spoofing via confusable glyph
- BBH-01536: Spoof All Domains Containing ‘d’ in Apple Products [CVE-2018-4277] ([misc](volumes/misc.md))

## IDOR via unchecked owner_id in Twitter Studio API
- BBH-01544: How I earned 5040$ from Twitter by showing a way to Harvest other users IP address ([misc](volumes/misc.md))

## Stored XSS to RCE in Evernote via attachment filename
- BBH-01548: Evernote For Windows Read Local File and Command Execute Vulnerabilities ([misc](volumes/misc.md))

## Unauthenticated SSRF in Jira via OAuth icon-uri
- BBH-01552: How Outdated JIRA Instances suffers from multiple security vulnerabilities? ([misc](volumes/misc.md))

## Stored XSS via search-engine index poisoning
- BBH-02619: Persistent XSS on Microsoft Bing.com by poisoning Bingbot indexing ([xss](volumes/xss.md))

## Roundcube webmail XSS chain with persistent service worker
- BBH-02633: Government Emails at Risk: Critical Cross-Site Scripting Vulnerability in Roundcube Webmail ([xss](volumes/xss.md))

## DOM XSS to OAuth token theft and account takeover
- BBH-02657: Over 1 Million websites are at risk of sensitive information leakage - XSS is dead. Long live XSS ([xss](volumes/xss.md))

## Stored XSS to RCE in SonicWall SMA100
- BBH-02701: SSD Advisory – SonicWall SMA100 Stored XSS To RCE ([xss](volumes/xss.md))

## DOM XSS via DOM clobbering and DOMPurify error gadget
- BBH-02708: Intigriti XSS Challenge July 2024 — Finding a new DOMPurify bug ([xss](volumes/xss.md))

## DOM XSS via postMessage token leak and Blob URL SVG
- BBH-02712: Lessons Learned From Exposing Unusual XSS Vulnerabilities ([xss](volumes/xss.md))

## Self-XSS chained with login CSRF and OAuth to account takeover
- BBH-02729: Self XSS + Login CSRF + OAuth = Account Takeover ([xss](volumes/xss.md))

## DOM XSS via postMessage on Bing rewards widget
- BBH-02751: How I found DOM XSS via postMessage on Bing.com - Microsoft Bug Bounty ([xss](volumes/xss.md))

## Source engine client RCE via malicious game server
- BBH-06256: Counter-Strike Global Offsets: reliable remote code execution ([rce](volumes/rce.md))

## ExifTool DjVu annotation eval injection (CVE-2021-22204)
- BBH-06277: ExifTool CVE-2021-22204 - Arbitrary Code Execution ([rce](volumes/rce.md))

## Source engine full-chain client RCE via Frida
- BBH-06279: Exploiting the Source Engine (Part 2) - Full-Chain Client RCE in Source using Frida ([rce](volumes/rce.md))

## ColdFusion Java deserialization RCE via recon
- BBH-06284: Basic recon to RCE ([rce](volumes/rce.md))

## RCE via exposed Adminer with default credentials
- BBH-06310: RCE via Internal Access to Adminer Database Management (Critical) ([rce](volumes/rce.md))

## Homebrew Cask RCE via diff-parser confusion in auto-merge
- BBH-06319: Remote code execution in Homebrew by compromising the official Cask repository ([rce](volumes/rce.md))

## Source engine RCE via Steam game invite and RCON ZIP parsing
- BBH-06322: CVE-2021-30481: Source engine remote code execution via game invites ([rce](volumes/rce.md))

## Discourse theme import command injection
- BBH-06334: Discoure themes OS Command Injection ([rce](volumes/rce.md))

## Memory disclosure via ImageMagick GIF palette
- BBH-01553: Imagemagick GIF coder vulnerability leads to memory disclosure (Hackerone) ([misc](volumes/misc.md))

## Exposed deployment script with credentials
- BBH-01554: Finding hidden gems vol. 3: quick win with .sh file ([misc](volumes/misc.md))

## Referer header leaking shareable links
- BBH-01560: Journey through Google referer leakage bugs. ([misc](volumes/misc.md))

## Exposed .git directory source code download
- BBH-01561: #BugBounty — How I was able to download the Source Code of India’s Largest Telecom Service Provider including dozens of more popular websites! ([misc](volumes/misc.md))

## Open redirect hidden in link preview attachment
- BBH-01570: Facebook hidden redirection vulnerability ([misc](volumes/misc.md))

## IDOR in private bug report comments
- BBH-01577: Add comment on a private Oculus Developer bug report ([misc](volumes/misc.md))

## XSS via OIDC form_post state to ATO
- BBH-02773: Sign-in with World ID: XSS and ATO via OIDC Form Post Response Mode ([xss](volumes/xss.md))

## XSS via web cache poisoning
- BBH-02776: Cross-Site Scripting via Web Cache Poisoning and WAF bypass ([xss](volumes/xss.md))

## XSS via script-tag comment parsing
- BBH-02808: A commonly overlooked XSS vector ([xss](volumes/xss.md))

## Stored XSS via tooltip innerHTML
- BBH-02823: Collabora Online Stored XSS (CVE-2024-29182) ([xss](volumes/xss.md))

## Protocol-level XSS via javascript: redirect URI
- BBH-02826: POST to XSS: Leveraging Pseudo Protocols to Gain JavaScript Evaluation in SSO Flows ([xss](volumes/xss.md))

## Stored XSS via outdated CKEditor
- BBH-02853: Found Multiple Bugs :: XSS, MITM, Sec-MisConf :: In a GOVT Educational Site ([xss](volumes/xss.md))

## Stored XSS via markdown mention nesting
- BBH-02860: CVE-2023-26465 - Breaking Through XSS Filters in Pega Platform ([xss](volumes/xss.md))

## Stored XSS in profile fields
- BBH-02876: How Did I Easily Find Stored XSS at Apple And Earn $5000 ? ([xss](volumes/xss.md))

## Stored XSS via file upload and WAF bypass
- BBH-02919: The Art of Intrusion: File Upload Bypass & WAF XSS Evasion in AWS S3 Demystified ([xss](volumes/xss.md))

## RCE via OS URL handler
- BBH-06340: Allow arbitrary URLs, expect arbitrary code execution ([rce](volumes/rce.md))

## Azure Sphere unsigned code execution
- BBH-06343: Vulnerability Spotlight: Multiple remote code execution vulnerabilities in Microsoft Azure Sphere ([rce](volumes/rce.md))

## Router auth bypass to command injection
- BBH-06345: Advisory: Cisco RV34X Series – Authentication Bypass and Remote Command Execution ([rce](volumes/rce.md))

## Struts OGNL double evaluation RCE
- BBH-06347: Exploiting Struts RCE on 2.5.26 ([rce](volumes/rce.md))

## Code execution via external storage app files
- BBH-06357: Apple TV for Fire OS code execution ([rce](volumes/rce.md))

## PHP unserialize gadget chain RCE
- BBH-06363: Remote code execution through unsafe unserialize in PHP ([rce](volumes/rce.md))

## Unrestricted file upload to RCE
- BBH-06365: RCE on Starbucks Singapore and more for $5600 ([rce](volumes/rce.md))

## Modem AT command injection RCE
- BBH-06366: Code execution as root via AT commands on the Quectel EG25-G modem ([rce](volumes/rce.md))

## MITM content injection in browser RCE
- BBH-06443: Content Injection (RCE) in Yandex Browser for Android [2018] ([rce](volumes/rce.md))

## Staging access via User-Agent bypass
- BBH-01587: Access to staging environment via User-Agent string ([misc](volumes/misc.md))

## Blind XXE out-of-band file exfiltration
- BBH-01597: 
Blind XML External Entities Out-Of-Band Channel Vulnerability : PayPal Case Study ([misc](volumes/misc.md))

## Meeting dial-in PIN brute force
- BBH-01599: GoogleMeetRoulette: Joining random meetings ([misc](volumes/misc.md))

## Account takeover via email-change race condition
- BBH-01600: An interesting Google vulnerability that got me 3133.7 reward. ([misc](volumes/misc.md))

## Race condition price manipulation
- BBH-01602: Exploiting an unknown vulnerability ([misc](volumes/misc.md))

## XSS filter bypass to Facebook token theft
- BBH-01605: Applying a small bypass to steal Facebook Session tokens in Uber ([misc](volumes/misc.md))

## XSS + CSRF + command injection chain to root shell
- BBH-01607: Collecting Shells by the Sea of NAS Vulnerabilities ([misc](volumes/misc.md))

## Self-XSS chained with CORS to steal PII
- BBH-02943: How I Got $5,000 for Out-of-Scope XSS ([xss](volumes/xss.md))

## CRLF injection escalated to XSS
- BBH-02944: From CRLF Injection to XSS: Elevating the Stakes in Apple iTunes Security ([xss](volumes/xss.md))

## postMessage XSS chained with DOM clobbering
- BBH-02945: Go Go XSS Gadgets: Chaining a DOM Clobbering Exploit in the Wild ([xss](volumes/xss.md))

## XSS via PHP mbstring sanitizer bypass
- BBH-02953: Joomla: PHP Bug Introduces Multiple XSS Vulnerabilities (CVE-2024-21726) ([xss](volumes/xss.md))

## ChatGPT citation XSS to account takeover
- BBH-02955: XSS Marks the Spot: Digging Up Vulnerabilities in ChatGPT ([xss](volumes/xss.md))

## Stored XSS via SVG profile picture to Owner takeover
- BBH-02973: CVE-2024-23724: Ghost CMS Stored XSS Leading to Owner Takeover ([xss](volumes/xss.md))

## XSS via file upload extension bypass
- BBH-02980: CVE-2023-25365 / XSS via file upload bypass ([xss](volumes/xss.md))

## Chrome Payment API service worker XSS
- BBH-03028: CVE-2023-5480: Chrome new XSS Vector ([xss](volumes/xss.md))

## TinyMCE sanitization bypass to stored XSS
- BBH-03030: Rook to XSS: How I hacked chess.com with a rookie exploit ([xss](volumes/xss.md))

## Laravel Ignition RCE via debug mode
- BBH-06482: RCE On A Laravel Private Program ([rce](volumes/rce.md))

## Android FileProvider and intent abuse to RCE
- BBH-06504: SHAREit Flaw Could Lead to Remote Code Execution ([rce](volumes/rce.md))

## Express hbs layout parameter LFR to RCE
- BBH-06570: The Secret Parameter, LFR, and Potential RCE in NodeJS Apps ([rce](volumes/rce.md))

## math.js sandbox escape to RCE
- BBH-06582: How we exploited a remote code execution vulnerability in math.js ([rce](volumes/rce.md))

## Cookie tossing + CSRF to Jupyter extension RCE
- BBH-06599: Cookie Tossing to RCE on Google Cloud JupyterLab ([rce](volumes/rce.md))

## GitHub Actions pull_request_target RCE and secret theft
- BBH-06602: Github Secrets exposed due to RCE in Formatter Action from pull_request_target event ([rce](volumes/rce.md))

## Thick-client cleartext DB credentials to SYSTEM shell
- BBH-01615: Thick Client — Attacking databases the fun/easy way ([misc](volumes/misc.md))

## Private Facebook friends via Instagram signup
- BBH-01620: Responsible disclosure: retrieving a user’s private Facebook friends. ([misc](volumes/misc.md))

## Antivirus safe-browsing XSS on search engines
- BBH-01638: Hacking your own antivirus for fun and profit (Safe browsing gone wrong) ([misc](volumes/misc.md))

## Open redirect via double slash
- BBH-01642: Open-Redirect Vulnerability in udacity.com ([misc](volumes/misc.md))

## Android WebView XSS via deeplink
- BBH-01648: Making the Facebook app more secure - $8500 bounty ([misc](volumes/misc.md))

## Stored XSS via SVG upload on main domain
- BBH-03082: Unrestricted File Upload Lead to Stored XSS at Microsoft main domain ([xss](volumes/xss.md))

## XSS to OAuth token leak and account takeover
- BBH-03083: XSS to OAuth access token leak in office online which can be used to account takeover ([xss](volumes/xss.md))

## Subdomain XSS to private message theft
- BBH-03115: Stealing private messages using XSS on subdomain ([xss](volumes/xss.md))

## Self-XSS escalation to stored XSS
- BBH-03155: Self-XSS to Stored XSS ([xss](volumes/xss.md))

## Router setup XSS to device control
- BBH-03165: 2023 Starlink Router Gen 2 XSS ([xss](volumes/xss.md))

## OAuth callback XSS to zero-click account takeover
- BBH-03228: XSS on the Oauth callback URL with CSP bypass leading to zero-click account takeover ([xss](volumes/xss.md))

## DOM XSS via innerHTML sanitizer ordering
- BBH-03242: Interesting case of a DOM XSS in www.figma.com ([xss](volumes/xss.md))

## SD-WAN orchestrator RCE chain
- BBH-06627: Silver Peak Unity Orchestrator RCE ([rce](volumes/rce.md))

## DCOM EntAppSvc RCE / privilege escalation
- BBH-06636: MS Enterprise app management service RCE. CVE-2022-35841 ([rce](volumes/rce.md))

## SPIP eval RCE via _oups parameter
- BBH-06640: RCE on Spip and Root-Me ([rce](volumes/rce.md))

## RCE via storage bucket squatting
- BBH-06645: Remote code execution in import image task via storage bucket squatting ([rce](volumes/rce.md))

## Electron open redirect to RCE
- BBH-06659: Open Sesame: Escalating Open Redirect to RCE with Electron Code Review ([rce](volumes/rce.md))

## Request splitting RCE in Portainer
- BBH-06708: How dangerous is Request Splitting, a vulnerability in Golang or how we found the RCE in Portainer and hacked Uber ([rce](volumes/rce.md))

## CSRF + stored XSS chain to RCE via theme import
- BBH-06721: CSRF to RCE bug chain in Prestashop v1.7.6.4 and below ([rce](volumes/rce.md))

## RCE via PHP-GD image payload
- BBH-06733: Remote Image Upload Leads to RCE (Inject Malicious Code to PHP-GD Image) ([rce](volumes/rce.md))

## Client-side paywall bypass via DOM manipulation
- BBH-01656: Bypassing Hotstar Premium with DOM manipulation and some JavaScript ([misc](volumes/misc.md))

## Stored XSS in Liferay Portal via multiple unencoded fields
- BBH-03247: Persistent cross-site scripting vulnerabilities in Liferay Portal ([xss](volumes/xss.md))

## Stored XSS in SAML IdP via javascript: ACS location
- BBH-03249: crewjam/saml - IdP XSS Via Missing Binding Syntax Validation In ACS Location ([xss](volumes/xss.md))

## POST XSS behind a path-specific 403
- BBH-03261: 403 Forbidden? No Problem, Here’s a POST XSS ([xss](volumes/xss.md))

## XSS in Microsoft Office via video title attribute injection
- BBH-03263: 2023 Microsoft Office XSS ([xss](volumes/xss.md))

## XSS and open-redirect bypasses via shared redirect parameters
- BBH-03286: Discovering 7 Open Redirect Bypasses and 3 XSS Bypasses Within a Single Program Using the Same Parameters ([xss](volumes/xss.md))

## Multiple XSS on one target via settings page, document upload, and AEM misconfiguration
- BBH-03294: One Bug at a Time: $1,500 worth of XSS ([xss](volumes/xss.md))

## Stored XSS in Trilium Notes note titles via Note Map
- BBH-03310: 22.6k+ GitHub Stars Note-Taking App Hit by XSS Vulnerability ([xss](volumes/xss.md))

## Multiple stored and reflected XSS in Azure HDInsight Apache services
- BBH-03321: Azure HDInsight Riddled With XSS Vulnerabilities via Apache Services ([xss](volumes/xss.md))

## Unauthenticated RCE in Atlassian Crowd leading to internal network access
- BBH-06745: From Recon to Optimizing RCE Results – Simple Story with One of the Biggest ICT Company in the World ([rce](volumes/rce.md))

## Low-complexity RCE via unrestricted upload and known vulnerable software
- BBH-06752: Simple Remote Code Execution Vulnerability Examples for Beginners ([rce](volumes/rce.md))

## IDOR chain to code execution in another customer's container
- BBH-06799: From Multiple IDORs leading to Code Execution on a different Host Container ([rce](volumes/rce.md))

## Double-free in GIF parser leading to WhatsApp RCE
- BBH-06801: How a double-free bug in WhatsApp turns to RCE ([rce](volumes/rce.md))

## Jenkins build-log credential leak to RCE on Adobe Experience Manager
- BBH-06815: Exposed Jenkins to RCE on 8 Adobe Experience Managers ([rce](volumes/rce.md))

## HTML injection in PDF converter leading to SSRF and LFI on Facebook server
- BBH-06817: HTML to PDF converter bug leads to RCE in Facebook server ([rce](volumes/rce.md))

## Browser-triggered RCE via F5 Endpoint Inspector CAB handling
- BBH-06842: F5 Networks Endpoint Inspector – Browser-to-RCE? ([rce](volumes/rce.md))

## Hardcoded AWS keys in JS expose S3 KYC documents
- BBH-01668: I Own Your Customers !!! ([misc](volumes/misc.md))

## Stored XSS via gist liquid tag validation bypass
- BBH-01669: Pwned Together: Hacking dev.to ([misc](volumes/misc.md))

## Production AWS keys leaked in README.md
- BBH-01672: Finding hidden gems vol. 2: REAMDE.md, the story of a bit too helpful readme file ([misc](volumes/misc.md))

## Infinite redirect loop via path confusion (CWE-835)
- BBH-01673: A Infinite Loop Story. ([misc](volumes/misc.md))

## Exposed WEB-INF/web.xml discloses API keys
- BBH-01674: A $1000 Bounty ([misc](volumes/misc.md))

## Privilege escalation in Messenger Rooms via missing admin check
- BBH-01682: Privileged Escalation in Facebook Messenger Rooms ([misc](volumes/misc.md))

## OAuth response-type switch + XSS to account hijack
- BBH-03331: Account hijack for anyone using Google sign-in with , due to response-type switch + leaking href to XSS on login.redacted.com ([xss](volumes/xss.md))

## Reflected XSS via WAF bypass stripping dots and equals
- BBH-03378: My First Bug: How I Was Able to Bypass the WAF and Uncover a Reflected XSS ([xss](volumes/xss.md))

## Reflected XSS in OWASP CSRF token comment context
- BBH-03430: Desperate XSS ([xss](volumes/xss.md))

## XSS via poisoned Open Graph meta tags
- BBH-03447: A Tale of OG XSS ([xss](volumes/xss.md))

## Load balancer host-header poisoning + XSS cookie theft
- BBH-03466: https://infosecwriteups.com/exploiting-incorrectly-configured-load-balancer-with-xss-to-steal-cookies-99d7cb6129d7 ([xss](volumes/xss.md))

## XSS in hidden inputs and meta tags via popover events
- BBH-03482: Exploiting XSS in hidden inputs and meta tags ([xss](volumes/xss.md))

## Ruby YAML.load deserialization RCE gadget chain
- BBH-06864: Universal RCE with Ruby YAML.load ([rce](volumes/rce.md))

## WooCommerce file deletion to privilege escalation to RCE
- BBH-06895: WordPress Design Flaw Leads to WooCommerce RCE ([rce](volumes/rce.md))

## Unauthenticated RSFTP command injection as SYSTEM
- BBH-06896: Unauthenticated RSFTP to Command Injection ([rce](volumes/rce.md))

## Apache Struts OGNL double evaluation RCE
- BBH-06909: Apache Struts double evaluation RCE lottery ([rce](volumes/rce.md))

## Path traversal to shell upload RCE
- BBH-06922: Traversing the Path to RCE ([rce](volumes/rce.md))

## Unauthenticated command injection in VMware NSX SD-WAN
- BBH-06937: Unauthenticated Command Injection Vulnerability in VMware NSX SD-WAN by VeloCloud ([rce](volumes/rce.md))

## ManageEngine OpManager authenticated RCE
- BBH-06940: Manage Engine OpManager Multiple Authenticated RCE Vulnerabilities ([rce](volumes/rce.md))

## Messenger Rooms privilege escalation via missing admin check
- BBH-01686: Privileged Escalation in Facebook Messenger Rooms ([misc](volumes/misc.md))

## Cleartext credentials due to missing HTTPS redirect
- BBH-01687: User credential are sent in clear text in Whatsapp web— FIXED | Facebook Bug Bounty ([misc](volumes/misc.md))

## Fake error-log injection via unauthenticated Sentry ingestion
- BBH-01704: This is how can I spoof ANY Sentry.Io log infinitely and create fake error-logs ([misc](volumes/misc.md))

## Account takeover via password-reset response tampering
- BBH-01705: My First Critical Report ([misc](volumes/misc.md))

## Supply-chain takeover via CI-exposed GitHub token
- BBH-01708: How I gained commit access to Homebrew in 30 minutes ([misc](volumes/misc.md))

## GAE sandbox escape via hidden internal RPC APIs
- BBH-06950: $36k Google App Engine RCE ([rce](volumes/rce.md))

## File disclosure via SVG script injection in WordPress iOS app
- BBH-06965: [RCE] Remote Code Execution in Wordpress iOS Application (version 9.3) ([rce](volumes/rce.md))

## Struts2 OGNL RCE via Content-Type header (CVE-2017-5638)
- BBH-07028: Remote Code Execution in AT&T ([rce](volumes/rce.md))

## Code execution via HTTP downgrade of Atom package downloads
- BBH-07040: Atom.io Misconfiguration Allowed Code Execution on Untrusted Networks ([rce](volumes/rce.md))

## RCE via publicly exposed Werkzeug debugger
- BBH-07051: RCE In AddThis ([rce](volumes/rce.md))

## Node.js RCE via Dust.js eval and array parameter type confusion
- BBH-07054: [demo.paypal.com] Node.js code injection (RCE) ([rce](volumes/rce.md))

## GitHub SSH gateway RCE via environment variable injection
- BBH-07089: GitHub RCE Writeup ([rce](volumes/rce.md))

## DOM XSS to ATO via unvalidated script-source parameter
- BBH-03498: Full Disclosure - DOM-based XSS And Failures In Bug Bounty Hunting ([xss](volumes/xss.md))

## Stored XSS to ATO via GraphQL returnUrl with CSP nonce reuse
- BBH-03529: Bug Writeup: Stored XSS to Account Takeover (ATO) via GraphQL API ([xss](volumes/xss.md))

## Reflected XSS via CRLF injection in Citrix Gateway OAuth logout
- BBH-03530: Reversing Citrix Gateway for XSS ([xss](volumes/xss.md))

## Azure postMessage iframe XSS (Bastion SVG + ACR innerHTML)
- BBH-03588: Two XSS Vulnerabilities in Azure with Embedded postMessage IFrames ([xss](volumes/xss.md))

## XSS via AMP for Email style-tag breakout
- BBH-03604: XSS in GMAIL Dynamic Email (AMP for Email) ([xss](volumes/xss.md))

## POST reflected XSS via login-redirect Referer laundering
- BBH-03605: My First Bug: A Unique $500 XSS. ([xss](volumes/xss.md))

## Reflected XSS delivered via open-redirect Referer chain
- BBH-03647: Exploit an unexploitable XSS via an open redirect — A Real-Life Scenario from a Hacker’s Mindset ([xss](volumes/xss.md))

## Unverified phone number blocks owner's 2FA signup
- BBH-01713: My First Swag Pack : A Logical Bug on Edmodo ([misc](volumes/misc.md))

## Local file theft via file:// SOP bypass in Edge
- BBH-01718: Exploiting a Microsoft Edge Vulnerability to Steal Files ([misc](volumes/misc.md))

## Exposed dev environment leading to production database access
- BBH-01723: Hacking Imgur for Fun and Profit ([misc](volumes/misc.md))

## XSSi via JSONP crumb theft
- BBH-01725: Yahoo — Two XSSi vulnerabilities chained to steal user information. ($750 Bounty) ([misc](volumes/misc.md))

## XSS via WordPress oEmbed postMessage handler (Safari)
- BBH-03648: XSS in WordPress via open embed auto discovery ([xss](volumes/xss.md))

## Reflected XSS via language cookie in LANG attribute
- BBH-03659: how I found a tricky XSS ([xss](volumes/xss.md))

## Reflected XSS via javascript: URL parameter
- BBH-03713: Discovery of an XSS on Opera ([xss](volumes/xss.md))

## Bug chain: postMessage + JSONP + WAF bypass + CORS to CSRF
- BBH-03728: A smorgasbord of a bug chain: postMessage, JSONP, WAF bypass, DOM-based XSS, CORS, CSRF… ([xss](volumes/xss.md))

## Reflected XSS in cPanel cpanelwebcall (CVE-2023-29489)
- BBH-03761: Finding XSS in a million websites (cPanel CVE-2023-29489) ([xss](volumes/xss.md))

## Reflected XSS via dorked .aspx parameters
- BBH-03778: 2 XSS on Microsoft ([xss](volumes/xss.md))

## RCE via SVG script handler in Batik
- BBH-07099: SVG files and Java code execution ([rce](volumes/rce.md))

## Reflected XSS via data URI in app console
- BBH-01737: Google Assistant Bug Worth $3133.7 ! ([misc](volumes/misc.md))

## DNS rebinding against loopback wallet daemon
- BBH-01740: The call is coming from inside the house — DNS rebinding in EOSIO keosd wallet ([misc](volumes/misc.md))

## IDOR mass deletion via sequential project IDs
- BBH-01742: How I was able to delete 13k+ Microsoft Translator projects ([misc](volumes/misc.md))

## Account takeover via spoofed helpdesk email
- BBH-01745: Hacking thousands of companies through their helpdesk ([misc](volumes/misc.md))

## Exposed database brute-force and hash dump
- BBH-01748: Attacking PostgreSQL Database ([misc](volumes/misc.md))

## Union-based SQLi in password recovery
- BBH-01749: Bug Bounty at Bangladeshi Site. ([misc](volumes/misc.md))

## Vendor profile (no vulnerability writeup)
- BBH-01753: PeckShield ([misc](volumes/misc.md))

## Known-CVE reflected XSS in WSO2 console
- BBH-03780: Turning Vulnerability into Bounty: How CVE-2020–17453 XSS Earned Me a $500 Bounty ([xss](volumes/xss.md))
- BBH-03784: Turning Vulnerability into Bounty: How CVE-2020–17453 XSS Earned Me a $500 Bounty ([xss](volumes/xss.md))

## Stored XSS via Markdown README fabricating package health score
- BBH-03823: CVE-2023-1767 - Stored XSS on Snyk Advisor service can allow full fabrication of npm packages health score ([xss](volumes/xss.md))

## Stored XSS via conversation name in Zimbra Connect
- BBH-03830: Stored Cross-Site Scripting (XSS) in Zimbra version 8.8.15_GA_4059 CVE-2022-41348 ([xss](volumes/xss.md))

## Blind XSS via SMS support chat
- BBH-03849: Blind XSS via SMS Support Chat — $1100 Bug Bounty! ([xss](volumes/xss.md))

## Reflected XSS in Node Name escalated to RCE via Compose upgrade
- BBH-03863: Super FabriXss: From XSS to an RCE in Azure Service Fabric Explorer by Abusing an Event Tab Cluster Toggle (CVE-2023-23383) ([xss](volumes/xss.md))

## Java deserialization RCE via serialized form parameter
- BBH-07063: [manager.paypal.com] Remote Code Execution Vulnerability ([rce](volumes/rce.md))

## IDOR chain to admin access
- BBH-01760: Chaining Multiple Vulnerabilities to Gain Admin Access ([misc](volumes/misc.md))

## Reflected XSS + CSRF on login form
- BBH-01769: Fastest Fix on Open Bug Bounty Platform ([misc](volumes/misc.md))

- BBH-01820: Fastest Fix on Open Bug Bounty Platform ([misc](volumes/misc.md))

## GitHub App privilege escalation to org owner
- BBH-01772: Using a GitHub app to escalate to an organization owner for a $10,000 bounty ([misc](volumes/misc.md))

## Cross-origin data leak via media elements
- BBH-01774: I discovered a browser bug ([misc](volumes/misc.md))

## Education-plan bypass via invite token swap
- BBH-01781: How I got paid premium plan for free on many popular websites ([misc](volumes/misc.md))

## Stored XSS in Grafana Graphite tooltip
- BBH-03882: CVE-2023–1410 : Stored XSS in the Graphite Function Description tooltip ([xss](volumes/xss.md))

## XSS via spanned payload across fields
- BBH-03913: Bypassing Character Limit - XSS Using Spanned Payload ([xss](volumes/xss.md))

## Self-XSS chained with session poisoning
- BBH-03935: [Netflix][Smart TV] — Chaining Self-XSS with Session poisoning. ([xss](volumes/xss.md))

## Self-XSS to stored XSS via IDOR
- BBH-03949: Self XSS To Stored Through IDOR/ ([xss](volumes/xss.md))

## Reflected XSS in search parameter
- BBH-03984: The Story of My First Reflected XSS ([xss](volumes/xss.md))

## DOM XSS via postMessage origin-check bypass
- BBH-04022: Microsoft Azure Account Takeover via DOM-based XSS in Cosmos DB Explorer ([xss](volumes/xss.md))

## Blind stored XSS on admin panel
- BBH-04025: Blind XSS fired on Admin panel worth $2000 ([xss](volumes/xss.md))

## Tool reference — Steam inventory helper extension
- BBH-01790: Steam Inventory Helper ([misc](volumes/misc.md))

## Profile reference — security researcher
- BBH-01795: Daniel Svartman ([misc](volumes/misc.md))

## Email spoofing via site's own SMTP endpoint
- BBH-01797: Are you sure this is a trusted email? ([misc](volumes/misc.md))

## Chrome extension SOP bypass via postMessage proxy
- BBH-01798: Reading Your Emails With A Read&Write Chrome Extension Same Origin Policy Bypass (~8 Million Users Affected) ([misc](volumes/misc.md))

## Tool reference — Read&Write extension
- BBH-01799: Read&Write ([misc](volumes/misc.md))

## Multi-bug AT&T bounty — RCE, clickjacking, XSS, Flash SOME
- BBH-01803: How I Earned $750 Bounty Reward From AT&T bug Bounty -Adesh Kolte ([misc](volumes/misc.md))

## Default credentials on cert-shared host
- BBH-01809: How i was able to get admin panel on a private program ([misc](volumes/misc.md))

## Reflected XSS in email verification link
- BBH-04049: Reflected Cross site scripting on reddit website (bounty awards $5000) ([xss](volumes/xss.md))

## Reflected XSS in Shopify GitHub integration setup
- BBH-04054: Reflected Cross Site Scripting (Awards 3500$ bounty) ([xss](volumes/xss.md))

## Reflected XSS in Bing search bar for work accounts
- BBH-04059: Hacking the Search Bar: The Story of Discovering and Reporting an XSS Vulnerability on Bing.com ([xss](volumes/xss.md))

## Reflected XSS via payment callback with Cloudflare WAF bypass
- BBH-04071: XSS on The MOST Popular Movie Ticket website. ([xss](volumes/xss.md))

## Reflected XSS with WAF bypass via cheat-sheet fuzzing
- BBH-04107: Reflected XSS on Target with tough WAF ( WAF Bypass ) ([xss](volumes/xss.md))

## XSS to account takeover via OAuth SSO gadgets
- BBH-04124: SSO Gadgets: Escalate (Self-)XSS to ATO ([xss](volumes/xss.md))

## postMessage DOM XSS in third-party widget
- BBH-04125: postMessage DOM XSS vulnerability in Gartner Peer Insights widget ([xss](volumes/xss.md))

## Automated XSS discovery via reflection testing
- BBH-04131: Discovering 5 XSS Vulnerabilities In a Simple Way With Xssor.go ([xss](volumes/xss.md))

## Exposed phpinfo page
- BBH-01821: How i got 100$ from one private website ([misc](volumes/misc.md))

## Coupon code leaked in API response for free subscription
- BBH-01825: How I was able to get subscription of $120/year For Free ([misc](volumes/misc.md))

## Credentials mined from public Trello boards via Google dorking
- BBH-01828: How I used a simple Google query to mine passwords from dozens of public Trello boards ([misc](volumes/misc.md))

## Reflected XSS via shared parameter name across endpoints
- BBH-04154: How I was able to find 4 Cross-site scripting (XSS) on vulnerability disclosure program ? ([xss](volumes/xss.md))

## DOM-XSS via javascript URI in Instant Games
- BBH-04156: DOM-XSS in Instant Games due to improper verification of supplied URLs ([xss](volumes/xss.md))

## Reflected XSS in Microsoft Forms id parameter
- BBH-04183: Reflected XSS Leads to 3,000$ Bug Bounty Rewards from Microsoft Forms ([xss](volumes/xss.md))

## Reflected XSS on admin login page via hidden parameter
- BBH-04184: How I found XSS on Admin Page without login! ([xss](volumes/xss.md))

## Stored XSS + CSRF chain to account takeover
- BBH-04188: CSRF + Stored XSS Leading to Full Account Takeover ([xss](volumes/xss.md))

## DOM XSS via javascript URI in window.open sink
- BBH-04208: DOM-Based XSS for fun and profit $$$! | Bug Bounty POC ([xss](volumes/xss.md))

## Blind XSS in email merge field leading to admin session theft
- BBH-04243: Blind XSS in Email Field; 1000$ bounty ([xss](volumes/xss.md))

## Vue.js template injection reflected XSS
- BBH-04249: Vue JS Reflected XSS ([xss](volumes/xss.md))

## Subdomain takeover via dangling CloudFront CNAME
- BBH-01834: $4500 bounty - How I got lucky ([misc](volumes/misc.md))

## Newsletter confirmation bypass via unvalidated token
- BBH-01844: Bypassing the Confirmation Email for Newsletter (bof.nl) ([misc](volumes/misc.md))

## Multi-bug private program haul (OAuth, subdomain takeover, WAF bypass, HPP)
- BBH-01845: How I earned 60K+ from private program ([misc](volumes/misc.md))

## Reflected XSS multiplied across tenants via shared-service CNAME
- BBH-04253: Exploiting thousands of Domains for XSS ([xss](volumes/xss.md))

## Reflected XSS to account takeover via CSRF token theft
- BBH-04255: An amazing way to turn a xss into an ATO ([xss](volumes/xss.md))

## Stored XSS in Microsoft Booking via javascript URI split
- BBH-04270: Stored XSS vulnerability in Microsoft booking ([xss](volumes/xss.md))

## DOM XSS via JSONP callback parameter pollution
- BBH-04283: $350 XSS in 15 minutes ([xss](volumes/xss.md))

## Stored XSS in Flickr group name on legacy .gne pages
- BBH-04284: Flickr Stored XSS ([xss](volumes/xss.md))

## Zero-click account takeover via IDOR-stored XSS password reset
- BBH-04293: Zero Click To Account Takeover (IDOR + XSS) ([xss](volumes/xss.md))

## Reflected XSS via translation feature (polyglot bypass)
- BBH-04303: How I found my first XSS on a Bug Bounty Program ([xss](volumes/xss.md))

## Stored XSS via clipboard paste deserialization in Zoom Whiteboard
- BBH-04309: I Hope This Sticks: Analyzing ClipboardEvent Listeners for Stored XSS ([xss](volumes/xss.md))

## Password change bypass via missing current-password validation
- BBH-01854: Bypassing the Current Password Protection at PayPal TechSupport Portal ([misc](volumes/misc.md))

## Posting as another user via email spoofing
- BBH-01855: Google Bug: Posting on groups as any user’s behalf ([misc](volumes/misc.md))

## IDOR via user_id parameter manipulation
- BBH-01862: Spoof an user to create a description of a group in Flickr ([misc](volumes/misc.md))

## Open redirect bypass via fragment encoding
- BBH-01867: How I bypassed Ebay process on redirect ([misc](volumes/misc.md))

## OAuth access token theft via loose redirect URI
- BBH-01868: Hijacking User’s Private Information access_token from Microsoft Office360 facebook App ([misc](volumes/misc.md))

## XSS via easyXDM origin-check bypass chain
- BBH-04378: XSS on account.leagueoflegends.com via easyXDM [2016] ([xss](volumes/xss.md))

## Stored XSS via account display name
- BBH-04381: Stored XSS at https://www.tiktok.com/ the name of the attacker’s account carrying XSS payload will be triggered when the victim Send Video ([xss](volumes/xss.md))

## Reflected XSS in framework error messages
- BBH-04386: Cross-Site Scripting in CodeIgniter version 3.1.13 ([xss](volumes/xss.md))

## Stored XSS via portal customization field
- BBH-04417: XSS Vulnerability Found in ConnectWise Remote Access Platform With Great Potential For Misuse by Scammers ([xss](volumes/xss.md))

## Stored XSS via filter-bypass payloads in profile fields
- BBH-04431: How i found 29 stored XSS in modern framework ([xss](volumes/xss.md))

## Google Issue Tracker access-control flaws
- BBH-01870: How I broke into Google Issue Tracker ([misc](volumes/misc.md))

## Cookie-based admin check bypass and SQL injection
- BBH-01871: Source Code Analysis in YSurvey — Luminate bug ([misc](volumes/misc.md))

## DOM XSS via encoded returnTo parameter
- BBH-04434: Remediation Archeology — Finding and Decoding an Ancient XSS ([xss](volumes/xss.md))

## Reflected XSS via double URL encoding
- BBH-04441: Bypassing XSS filters using Double Encoding ([xss](volumes/xss.md))

## DOM XSS via javascript: URL in redirect parameter
- BBH-04459: Winning QR with DOM-Based XSS | Bug Bounty POC ([xss](volumes/xss.md))

## Blind XSS via stored input field
- BBH-04500: Get Blind XSS within 5 Minutes — $100 ([xss](volumes/xss.md))

## Stored XSS to cookie exfiltration
- BBH-04536: Stored XSS To Cookie Exfiltration ([xss](volumes/xss.md))

## Friend-request interception via unverified phone number
- BBH-01881: Facebook BugBounty: Intercept incoming friend requests of Victim add/accept to your facebook account ([misc](volumes/misc.md))

## Search ranking hijack via sitemap ping + open redirect
- BBH-01889: Google bug bounty for security exploit that influences search results ([misc](volumes/misc.md))

## Demographic audience restriction bypass on Page posts
- BBH-01891: Misconfiguration of Demographics Privacy in a Page ([misc](volumes/misc.md))

## Stored XSS via unprotected profile Location field
- BBH-04545: 5000$ for Apple Stored Xss And Another Blind Xss Still under review ([xss](volumes/xss.md))

## Stored XSS in eCommerce application
- BBH-04547: How I Found A Simple Stored XSS ([xss](volumes/xss.md))

## CSTI to stored XSS to cluster admin takeover in Service Fabric Explorer
- BBH-04566: FabriXss (CVE-2022-35829): How We Managed to Abuse a Custom Role User Using CSTI and Stored XSS in Azure Fabric Explorer ([xss](volumes/xss.md))

## Universal XSS via QR code javascript: URL in Firefox Android
- BBH-04569: Scan QR Code and Got Hacked (CVE-2021–43530 : UXSS on Firefox Android Version) ([xss](volumes/xss.md))

## CRLF injection via GBK encoding chained to XSS
- BBH-04602: $6000 with Microsoft Hall of Fame | Microsoft Firewall Bypass | CRLF to XSS | Microsoft Bug Bounty ([xss](volumes/xss.md))

## Reflected XSS via unescaped EBICS version in error page (CVE-2022-3442)
- BBH-04616: Reflected cross-site scripting vulnerability in Crealogix EBICS implementation ([xss](volumes/xss.md))

## Self-XSS escalated to stored XSS via demo panel
- BBH-04627: Mr. Robot: Self Xss from Informative to high 1200$ ,csrf, open redirect,self xss to stored ([xss](volumes/xss.md))

## Stored XSS via malicious DHCP hostname on router admin page
- BBH-04652: XSS through DHCP: How Attackers Use Standards ([xss](volumes/xss.md))

## Host header redirect and cache poisoning plus experience IDOR on BookMyShow
- BBH-01892: #BugBounty — Rewarded by securing vulnerabilities in Bookmyshow (India’s largest online movie & event booking portal) ([misc](volumes/misc.md))

## Facebook GraphQL persisted-query whitelist bypass and payment card IDOR
- BBH-01900: Getting any Facebook user’s friend list and partial payment card details ([misc](volumes/misc.md))

## Reflected XSS in Canon Medical Vitrea View
- BBH-04654: CVE-2022-37461: Two Reflected XSS Vulnerabilities in Canon Medical’s Vitrea View ([xss](volumes/xss.md))

## Blind XSS via Q&A reopen field
- BBH-04673: Blind XSS on Admin Portal Leads to Information Disclosure ([xss](volumes/xss.md))

## Reflected XSS via unvalidated Lambda function parameter
- BBH-04694: Parameters in Lambda Functions that lead to XSS and Injection ([xss](volumes/xss.md))

## Cookie-based XSS escalated to account takeover via object-storage subdomain
- BBH-04762: Turning cookie based XSS into account takeover ([xss](volumes/xss.md))

## Facebook Page admin ID disclosure via invite email headers
- BBH-01906: The 2.5mins or 2.5k$ hawk-eye bug – A Facebook Pages Admins Disclosure Vulnerability! ([misc](volumes/misc.md))

## Delete any Facebook image via attachment fbid IDOR
- BBH-01910: How I was able to delete any image in Facebook community question forum ([misc](volumes/misc.md))

## Modify any Facebook Ad Space/Placement via IDOR
- BBH-01913: Modifying any Ad Space and Placement ([misc](volumes/misc.md))

## Reflected XSS/HTMLi leveraged for credential phishing via cloned login iframe
- BBH-04790: HTMLI/XSS - Crafting a better PoC ([xss](volumes/xss.md))

## Reflected XSS filter bypass via nested tag smuggling
- BBH-04801: How I bypassed Reflected XSS in well-known platform ([xss](volumes/xss.md))

## Reflected XSS via base64-encoded login parameter
- BBH-04864: Five-minute hunting for hidden XSS ([xss](volumes/xss.md))

## Stored XSS via legacy API version with weaker filter
- BBH-04865: The forgotten API and XSS filter bypass ([xss](volumes/xss.md))

## POODLE SSLv3 on SMTP servers
- BBH-01914: POODLE SSLv3 bug on multiple twitter smtp servers ([misc](volumes/misc.md))

## Account takeover via Account Kit token reuse
- BBH-01916: How I hacked Tinder accounts using Facebook’s Account Kit and earned $6,250 in bounties ([misc](volumes/misc.md))

## Password reset code brute force (missing rate limiting)
- BBH-01923: I figured out a way to hack any of Facebook’s 2 billion accounts, and they paid me a $15,000 bounty for it ([misc](volumes/misc.md))

## Account takeover via partner portal email leak
- BBH-01924: Taking over Facebook accounts using Free Basics partner portal  ([misc](volumes/misc.md))

## Comment-count oracle in Issue Tracker
- BBH-01925: Bug bounty left over (and rant) Part III (Google and Twitter) ([misc](volumes/misc.md))

## URL filter bypass to RFI and stored XSS
- BBH-04866: URL filter bypass, RFI and XSS ([xss](volumes/xss.md))

## Open redirect escalation to XSS
- BBH-04875: Escalating Open Redirect to XSS ([xss](volumes/xss.md))

## DOM XSS via postMessage
- BBH-04879: DOM Cross-Site Scripting Via postMessage in AnnounceKit ([xss](volumes/xss.md))

## XSS in Gmail AMP4Email via CSS context confusion
- BBH-04928: XSS in Gmail's Amp4Email ([xss](volumes/xss.md))

## Stored XSS session theft from IndexedDB
- BBH-04934: Stored XSS to Account Takeover : Going beyond document.cookie | Stealing Session Data from IndexedDB ([xss](volumes/xss.md))

## Account takeover via login form action hijacking
- BBH-04937: How I get Full Account Takeover via stealing action’s login form | XSS ([xss](volumes/xss.md))

## IDOR file download via predictable integer id
- BBH-01936: How I was able to Download Any file from Web server! ([misc](volumes/misc.md))

## Free rides via invalid payment method id
- BBH-01939: Here’s how I could’ve ridden for free with Uber ([misc](volumes/misc.md))

## Directory listing via exposed .DS_Store
- BBH-01946: File Disclosure via .DS_Store file (macOS) ([misc](volumes/misc.md))

## Login brute-force via missing rate limiting and response-length oracle
- BBH-01947: Internshala Bug in Internshala Student Partner ([misc](volumes/misc.md))

## XSS to RCE via admin features in open-source apps
- BBH-04947: Researching Open Source apps for XSS to RCE flaws ([xss](volumes/xss.md))

## Reflected XSS on Google DevSite 404 and Play Console search
- BBH-04953: Google XSS ([xss](volumes/xss.md))

## Stored XSS token theft + broken access control to admin in Jellyfin
- BBH-04999: CVE-2022–35909 / CVE-2022–35910, Incorrect Access Control and XSS Stored to Jellyfin ([xss](volumes/xss.md))

## XSS escalation to credential theft, PII leakage, and account takeover
- BBH-05002: Going beyond Alert with XSS ([xss](volumes/xss.md))

## Reflected XSS in Tableau Server OAuth connector flow
- BBH-05014: Tableau Server Leaks Sensitive Information From Reflected XSS ([xss](volumes/xss.md))

## Open redirect escalated to reflected XSS via javascript: URL
- BBH-05017: From Open Redirect to Reflected XSS manually ([xss](volumes/xss.md))

## GraphQL IDOR — viewing another user's bug subscriptions
- BBH-01952: View the bug subscriptions for any Oculus User ([misc](volumes/misc.md))

## Smart-toy unauthenticated audio injection and email HTML injection
- BBH-01959: F**k you Thomas” - ToyTalk bug bounty writeup ([misc](volumes/misc.md))

## Stored XSS via sticker alt attribute with CSP bypass (AngularJS sandbox escape)
- BBH-05019: Microsoft Teams — Cross Site Scripting (XSS) Bypass CSP ([xss](volumes/xss.md))

## Stored XSS via profile fields on UN subdomain
- BBH-05039: stored XSS and stored HTML Injection in United Nations Website ([xss](volumes/xss.md))

## Blind stored XSS via product name in meta keywords (TikTok)
- BBH-05063: XSS Blind Stored at 2 Assets TikTok ([xss](volumes/xss.md))

## Stored XSS via malicious HTML file upload (IBM Content Navigator)
- BBH-05095: XSS Vulnerability in IBM Content Navigator (CVE-2020-4757) ([xss](volumes/xss.md))

## Blind stored XSS via Live Event form (TikTok Android)
- BBH-05110: XSS Blind Stored at Asset Domain Android Apps TikTok ([xss](volumes/xss.md))

## Automated reflected XSS discovery with Burp Intruder
- BBH-05118: Automating reflected XSS with burp-suite Intruder ([xss](volumes/xss.md))

## Excessive privileges for low-privilege role on developer tool
- BBH-01971: Using App Ads Helper as an Analytic User ([misc](volumes/misc.md))

## Blind SSRF chained to blind XXE via redirect
- BBH-01972: Bug Bounty: Fastmail ([misc](volumes/misc.md))

## WAF bypass to weaponize stored XSS into account creation
- BBH-05208: Bypassing WAF to Weaponize a Stored XSS ([xss](volumes/xss.md))

## DOM XSS in Swagger UI via DOMPurify mXSS bypass
- BBH-05209: Hacking Swagger-UI - from XSS to account takeovers ([xss](volumes/xss.md))

## Chained underrated bugs to account takeover
- BBH-05220: The Underrated Bugs, Clickjacking, CSS Injection, Drag-Drop XSS, Cookie Bomb, Login+Logout CSRF… ([xss](volumes/xss.md))

## XML/SVG upload to XSS to CSRF to account takeover
- BBH-05236: Chained Bug: XML File Upload to XSS to CSRF to Full Account Take Over (ATO) ([xss](volumes/xss.md))

## Arbitrary image deletion via Facebook Polls IDOR
- BBH-01977: Image removal vulnerability in Facebook polling feature ([misc](volumes/misc.md))

## SQL injection via unsanitized parameters
- BBH-01986: SQL in everywhere. ([misc](volumes/misc.md))

## Exposed private keys and cloud credentials on GitHub
- BBH-01987: Why I walked away from $30,000 of DJI bounty money ([misc](volumes/misc.md))

## Stored XSS via social profile links leading to account takeover
- BBH-01996: Get your Microsoft account hijacked by simply clicking connect button -Adesh Kolte ([misc](volumes/misc.md))

## Sensitive data exposure via localhost virtual host enumeration
- BBH-02001: Accessing Localhost via Vhost ([misc](volumes/misc.md))

## Mass assignment to privileged account then stored XSS
- BBH-05257: Privileged account creation via Mass Assignment towards a full compromise using a Stored XSS ([xss](volumes/xss.md))

## DOM XSS via open-redirect backURL in React app
- BBH-05266: Smashing the Modern Web Tech Stack — Part 1: The Evolving Threat Landscape in 2022 and DOM-based XSS in Cloud-Native React Apps. ([xss](volumes/xss.md))

## Stored XSS via SVG upload stealing localStorage token
- BBH-05300: XSS - The LocalStorage Robbery ([xss](volumes/xss.md))

## Stored XSS via avatar file upload bypass
- BBH-05308: XSS | HTML Injection and File Upload Bypass in HUAWEI Subdomain ([xss](volumes/xss.md))

## Reflected XSS in Nokia login msg parameter
- BBH-05331: Hacked Nokia With Reflected Cross-site Scripting Vulnerability…. ([xss](volumes/xss.md))

## XSS to RCE via dompdf font cache
- BBH-05390: From XSS to RCE (dompdf 0day) ([xss](volumes/xss.md))

## Google Buganizer IDOR and information disclosure via bulk_edit
- BBH-02005: How I hacked Google’s bug tracking system itself for $15,600 in bounties ([misc](volumes/misc.md))

## Default password brute-force on POS agent accounts
- BBH-02011: How I hacked all the [REDACT] Agents accounts ([misc](volumes/misc.md))

## Program policy — Artsy (HackerOne)
- BBH-02018: Artsy ([misc](volumes/misc.md))

## IDOR on Twitter ads — private tweets disclosure
- BBH-02022: How I Was Able To View Private Tweets Of Any Private Twitter Account ([misc](volumes/misc.md))

## Mass reflected XSS via subdomain recon and parameter fuzzing
- BBH-05392: How I was able to find 50+ Cross-site scripting (XSS) Security Vulnerabilities on Bugcrowd Public Program? ([xss](volumes/xss.md))

## Stored XSS in chat via link parsing to automatic ATO
- BBH-05397: How I managed to trigger XSS automatically to get critical account takeover ([xss](volumes/xss.md))

## Reflected XSS via base64-encoded JSON parameter
- BBH-05412: XSS through base64 encoded JSON ([xss](volumes/xss.md))

## Preauth stored XSS in username meta tag chained with CSRF to ATO
- BBH-05440: CVE-2022-24948: Apache JSPWiki preauth Stored XSS to ATO ([xss](volumes/xss.md))

## XSS in hidden input via pattern/oninvalid
- BBH-05466: XSS in hidden input field ([xss](volumes/xss.md))

## Reflected XSS found via Google dorking
- BBH-05485: My First Reflected XSS Bug Bounty — Google Dork — $xxx ([xss](volumes/xss.md))

## G Suite domain takeover via unverified A record
- BBH-02032: This domain is my domain — G Suite A record vulnerability ([misc](volumes/misc.md))

## Multiple vulns from one image-crop request
- BBH-02035:  Exploiting a Single Request for Multiple Vulnerabilities  ([misc](volumes/misc.md))

## Ticket Trick — helpdesk email verification bypass
- BBH-02040: How I hacked hundreds of companies through their helpdesk ([misc](volumes/misc.md))

## Facebook profile picture guard bypass via share link
- BBH-02041: Bypassing Facebook Profile Picture Guard Security. ([misc](volumes/misc.md))

## OAuth token leak via lax redirect_uri and missing HSTS
- BBH-02048: Stealing 0Auth Token (MITM) ([misc](volumes/misc.md))

## DOM XSS via javascript: redirect parameter and patch bypass
- BBH-05523: What Bypassing Razer's DOM-based XSS Patch Can Teach Us ([xss](volumes/xss.md))

## DOM XSS via postMessage and CSP bypass
- BBH-05527: Solving DOM XSS Puzzles ([xss](volumes/xss.md))

## IDOR chained with self-XSS (partial content)
- BBH-05533: My first bounty, IDOR + Self XSS [€3000] ([xss](volumes/xss.md))

## Reflected XSS via MD5 checksum bypass
- BBH-05539: A Peculiar Case of XSS and my first bug ([xss](volumes/xss.md))

## Stored XSS via MediaWiki internal-link parser
- BBH-05548: Stored Cross-Site Scripting in MediaWiki ([xss](volumes/xss.md))

## Stored XSS filter evasion chained with IDOR
- BBH-05599: XSS Filter Evasion + IDOR ([xss](volumes/xss.md))

## Stored XSS via browser extension escalated with JSON CSRF
- BBH-01949: $1800 in less than an hour. ([misc](volumes/misc.md))

## Friend-list disclosure via Facebook Stories GraphQL
- BBH-02059: Facebook stories disclose Facebook friend list ([misc](volumes/misc.md))

## Universal password via OAuth account-creation placeholder
- BBH-02060: Password Not Provided - Compromising Any Flurry User’s Account [Yahoo Bug Bounty] ([misc](volumes/misc.md))

## Admin access via case-sensitive path check bypass
- BBH-02061: Accidentally typo to bypass administration access ([misc](volumes/misc.md))
- BBH-07005: Accidentally typo to bypass administration access ([misc](volumes/misc.md))

## IDOR in Facebook event invites
- BBH-02064: Armaan Patha ([misc](volumes/misc.md))

## Google login oracle via email-matched redirect
- BBH-02066: How to confirm a Google user’s specific email address (Bug Bounty Submission) ([misc](volumes/misc.md))

## Double OGNL evaluation RCE in Apache Struts
- BBH-05175: 2nd RCE and XSS in Apache Struts before 2.5.30 ([xss](volumes/xss.md))

## Android exported activity WebView XSS via javascript: intent
- BBH-05622: Facebook android webview vulnerability : Execute arbitrary javascript (xss) and load arbitrary website ([xss](volumes/xss.md))

## Cloud IDE webview postMessage XSS
- BBH-05640: Google Cloud Shell XSS ([xss](volumes/xss.md))

## XSS via image proxy serving attacker SVG
- BBH-05651: XSS through image proxy using SVG image ([xss](volumes/xss.md))

## Stored XSS via SVG upload validation bypass
- BBH-05683: SVG based Stored XSS ([xss](volumes/xss.md))

## Stored XSS to account takeover via CSRF token theft
- BBH-05694: Account Takeover via Stored XSS ([xss](volumes/xss.md))

## Facebook email disabling via account takedown
- BBH-02074: Disabling New Emails From Facebook Without Email Owner Interaction ([misc](volumes/misc.md))

## SESSIONID theft via clickjacking on unprotected endpoint
- BBH-02090: ctrl+c & ctrl+v to Steal SESSIONID ([misc](volumes/misc.md))

## Session expiry bypass in OpenProject APIv3
- BBH-02101: OpenProject Session Management Security Vulnerability aka CVE-2017-11667 ([misc](volumes/misc.md))

## Facebook group posting via spoofed email
- BBH-02102: Posting on groups as people whenever their email was known by an attacker ([misc](volumes/misc.md))

## SSRF to AWS metadata via screenshot endpoint
- BBH-02108: Yahoo Small Business (Luminate) and the Not-So-Secret Keys ([misc](volumes/misc.md))

## CSRF killing Metasploit tasks
- BBH-02113: Vulnerability in Metasploit Project aka CVE-2017-5244 ([misc](volumes/misc.md))

## Stored XSS via SVG/XML file upload on Slack iOS
- BBH-05710: Write Up – XSS Stored In files.slack.com Via XML/SVG File (iOS) – $1,000 USD ([xss](volumes/xss.md))

## XSS via text/plain form POST and CORS PII leak on Apple
- BBH-05740: Finding XSS on .apple.com and building a proof of concept to leak your PII information ([xss](volumes/xss.md))

## XSS via Markdown link and image elements
- BBH-05746: [BugBounty] XSS with Markdown — Exploit & Fix on OpenSource ([xss](volumes/xss.md))

## Stored XSS in admin settings leading to account takeover via recovery code
- BBH-05793: How i made 500$ with XSS ([xss](volumes/xss.md))

## Stored XSS via malicious .doc hyperlink on Atlassian media API (iOS)
- BBH-05800: Write Up – XSS Stored In api.media.atlassian.com Via Doc File (iOS) ([xss](volumes/xss.md))

## DOM XSS via AdSense library unsanitized parameters on google.com
- BBH-05844: Stumbling across a DOM XSS on google.com ([xss](volumes/xss.md))

## Stored XSS via MarkupSafe f-string misuse in admin panel
- BBH-05853: Stored XSS in the administrator’s panel due to misuse of MarkupSafe ([xss](volumes/xss.md))

## Token theft via chained minor bugs (CSRF + OAuth redirect)
- BBH-02115: Let’s steal some tokens! ([misc](volumes/misc.md))

## SQL injection in NHS N3 monitoring portal
- BBH-02123: Hacking the NHS for Fun and No Profit ([misc](volumes/misc.md))

## Facebook GraphQL mingle_suggestions privacy leak
- BBH-02125: Find Mingle Suggestions for any Facebook User (Revisited) ([misc](volumes/misc.md))

## G Suite default routing email interception
- BBH-02126: I got emails — G Suite Vulnerability ([misc](volumes/misc.md))

## Facebook phone number discovery via graph search
- BBH-02140: How I got your phone number through Facebook ([misc](volumes/misc.md))

## Facebook support form IDOR and email-to-profile leak
- BBH-02146: Vulnerabilities in Facebook Login Approval Form ([misc](volumes/misc.md))

## Privilege escalation via response manipulation to stored XSS
- BBH-05863: Privilege Escalation to stored XSS ([xss](volumes/xss.md))

## Stored XSS via AirTag Lost Mode phone field
- BBH-05873: Zero-Day: Hijacking iCloud Credentials with Apple Airtags (Stored XSS) ([xss](volumes/xss.md))

## XSS to RCE via browser extension privileged APIs
- BBH-05882: $8,000 Bug Bounty Highlight: XSS to RCE in the Opera Browser ([xss](volumes/xss.md))

## Mass reflected XSS via URL parameter fuzzing
- BBH-05905: How I was able to find 100+ XSS in United nations Bug Bounty Program ([xss](volumes/xss.md))

## Stored XSS via Azure Portal notification widget
- BBH-05911: Microsoft Azure Portal – Persistent Cross-Site Scripting ([xss](volumes/xss.md))

## Client-side XSS via iOS URL scheme trust bypass
- BBH-05924: Mistuned Part 1: Client-side XSS to Calculator and More ([xss](volumes/xss.md))

## Stored XSS via e-signature name field filter bypass
- BBH-05931: Account Takeover via XSS in e-signature feature worth 2500$ ([xss](volumes/xss.md))

## Stored XSS to local file read via privileged browser scheme
- BBH-05933: Bug Bounty Guest Post: Local File Read via Stored XSS in The Opera Browser ([xss](volumes/xss.md))

## Facebook phone-number to user-ID disclosure via account recovery
- BBH-02148: Bypassed Facebook Phone Number Security ([misc](volumes/misc.md))

## Facebook group takeover via account deactivation
- BBH-02151: Facebook Groups Hack ([misc](volumes/misc.md))

## Account takeover via weak password-reset tokens
- BBH-02154: How I could have compromised any account on one of the biggest startup based in California ([misc](volumes/misc.md))

## IDOR photo rewrite in Facebook Moments via GraphQL mutation
- BBH-02163: Rewriting a photo not owned by the session user in Moments App (Revisited) ([misc](volumes/misc.md))

## Stored XSS via GIF title injected into meta tag
- BBH-02167: gif it time it’ll come to you - Finding More Holes in The Hub ([misc](volumes/misc.md))

## Self-XSS to account takeover via WAF and CSRF bypass
- BBH-05956: chaining bugs from self XSS to account takeover ([xss](volumes/xss.md))

## Reflected XSS in hidden legacy pages
- BBH-05957: How I Found Multiple XSS in Hidden Legacy Pages ([xss](volumes/xss.md))

## XSS hunting with CodeQL
- BBH-05971: Hunting for XSS with CodeQL ([xss](volumes/xss.md))

## Reflected XSS bypassing Cloudflare WAF
- BBH-05983: Reflective XSS via search box [Bypassing Cloudflare WAF]. ([xss](volumes/xss.md))

## Stored XSS via WebSocket chat
- BBH-05999: MonkeyType.com Stored Cross-Site Scripting ([xss](volumes/xss.md))

## XSS in VS Code notebook rendering leading to file theft
- BBH-06031: OVE-20210809-0001 Visual Studio Code .ipynb Jupyter Notebook XSS (Arbitrary File Read) ([xss](volumes/xss.md))

## Reflected XSS via tracking parameter
- BBH-06040: How I got Reflected Cross Site Scripting(RXSS) on Manchester Metropolitan University ([xss](volumes/xss.md))

## PostMessage XSS via broken origin check
- BBH-06044: PostMessage Xss vulnerability on private program ([xss](volumes/xss.md))

## Stored XSS via BBCode URL injection
- BBH-02168: Persisting on Pornhub ([misc](volumes/misc.md))

## Clickjacking and CSRF on connected-car portal
- BBH-02185: BMW Vulnerabilities – Hijack Cars ConnectedDrive™ Service! ([misc](volumes/misc.md))

## PHP unserialize use-after-free to RCE
- BBH-02187: How we broke PHP, hacked Pornhub and earned $20,000 ([misc](volumes/misc.md))
- BBH-07056: How we broke PHP, hacked Pornhub and earned $20,000 ([misc](volumes/misc.md))

## Public Docker registry exposing source code
- BBH-02188: Twitter’s Vine Source code dump - $10080 ([misc](volumes/misc.md))

## Premium-rate phone number abuse via verification calls
- BBH-02190: How I Could Steal Money from Instagram, Google and Microsoft ([misc](volumes/misc.md))

## Site-wide CSRF to account takeover and payment hijack
- BBH-02192: TopCoder.com Vulnerabilities – A tail of site-wide bugs leads to accounts compromise & payments hijacking ([misc](volumes/misc.md))

## Self-XSS to account takeover via IDOR on profile email
- BBH-06060: How I escalate my Self-Stored XSS to Account Takeover with the help of IDOR ([xss](volumes/xss.md))

## Stored XSS via organization name leading to account takeover
- BBH-06064: Account takeover via stored xss ([xss](volumes/xss.md))

## Open redirect to javascript: XSS chained to account takeover via email change
- BBH-06068: Chaining Open Redirect with XSS to Account Takeover ([xss](volumes/xss.md))

## Reflected XSS in OAuth flow via redirect_to parameter
- BBH-06079: Mattermost Server v5.32 > v5.36 Reflected XSS in OAuth flow ([xss](volumes/xss.md))

## Self-XSS to stored XSS via image injection and IDOR
- BBH-06093: Escalating Self-XSS To Stored XSS via Image injection + IDOR ([xss](volumes/xss.md))

## Uber multi-bug chain via UUID/token confusion and broken access control
- BBH-02193: Uber Hacking: How we found out who you are, where you are and where you went ([misc](volumes/misc.md))

## Facebook link object IDOR exposes privately shared links
- BBH-02196: Why you shouldn’t share links on Facebook ([misc](volumes/misc.md))

## Exposed memcache service on staging subdomain
- BBH-02197: Popping the Pornhub Cherry ([misc](volumes/misc.md))

## Instagram brute-force via rate-limit error oracle
- BBH-02199: InstaBrute: Two Ways to Brute-force Instagram Account Credentials ([misc](volumes/misc.md))

## Service worker script leaks logged-in user ID
- BBH-02201: When your privacy disclosure is a “feature” not a “bug” – Badoo & HotorNot failure! ([misc](volumes/misc.md))

## Deleted Facebook post likes disclosure via mbasic endpoint
- BBH-02204: Facebook Vulnerability – a “Cute Bug” that reveals the “likes” of deleted posts regardless of their privacy settings ([misc](volumes/misc.md))

## Facebook notification flooding via movie recommendations
- BBH-02208: Facebook movies recommendation vulnerability – A bug capable of erasing all your important notifications! ([misc](volumes/misc.md))

## Instagram locked-account takeover via unauthenticated verification page
- BBH-02216: How I Could Compromise 4% (Locked) Instagram Accounts ([misc](volumes/misc.md))

## Reflected XSS to spear-phishing page clone
- BBH-06085: eBay XSS demo and guide to spear phishing ([xss](volumes/xss.md))

## Reflected XSS WAF bypass via backtick and join() cookie theft
- BBH-06099: How I Bypassed a tough WAF to steal user cookies using XSS! ([xss](volumes/xss.md))

## Cloudflare WAF bypass for XSS via throw/onerror encoding
- BBH-06106: How i was able to bypass Cloudflare for XSS! ([xss](volumes/xss.md))

## Stored XSS cookie theft via short payload
- BBH-06111: ($380) XSS STORED in Bigo Bug Bounty Program ([xss](volumes/xss.md))

## Reflected XSS via insecure dynamic script loading and eval()
- BBH-06120: Reflected XSS Through Insecure Dynamic Loading ([xss](volumes/xss.md))

## Stored XSS in Serv-U share URL via SenderEmail
- BBH-06130: Solarwinds Serv-U 15.2.3 Share URL XSS (CVE-2021-32604) ([xss](volumes/xss.md))

## Magento SOAP autoloader RCE (CVE-2015-6497)
- BBH-02220: Hacking Magento eCommerce For Fun And 17.000 USD ([misc](volumes/misc.md))

## ESET license generation via broken authentication
- BBH-02223: A Hilarious ESET Broken Authentication Vulnerability (one click free purchase) ([misc](volumes/misc.md))

## Instagram Sensu Rails RCE to S3 key takeover
- BBH-02230: Instagram’s Million Dollar Bug ([misc](volumes/misc.md))

## Yahoo Messenger emoticons.xml buffer overflow (CVE-2014-7216)
- BBH-02236: CVE-2014-7216: A Journey Through Yahoo’s Bug Bounty Program ([misc](volumes/misc.md))

## Periscope admin OAuth domain check bypass
- BBH-02239: Bypassing Google Authentication on Periscope’s Administration Panel ([misc](volumes/misc.md))

## Facebook mobile IDOR via username in URL
- BBH-02240: The easiest bug bounties I have ever won ([misc](volumes/misc.md))

## Blind XSS in Apple School enrollment
- BBH-06131: Blind XSS in Apple School- Enrollment Data Disclosure ([xss](volumes/xss.md))

## DOM polyglot XSS in PayPal with CSP bypass
- BBH-06135: Finding DOM Polyglot XSS in PayPal the Easy Way ([xss](volumes/xss.md))

## XSS escalated to local file read via null byte
- BBH-06143: Escalating XSS to Arbitrary File Read ([xss](volumes/xss.md))

## Stored XSS via invite leading to account takeover at Opera
- BBH-06158: Stored XSS via Invite leading to Mass Account Takeover at Opera. ([xss](volumes/xss.md))

## Joomla host header poisoning to password reset and stored XSS privilege escalation
- BBH-06193: Joomla Password Reset Vulnerability And A Stored XSS For Full Compromise ([xss](volumes/xss.md))

## XSS in AWS Console via CloudTrail/Beanstalk template injection
- BBH-06205: XSS in the AWS Console ([xss](volumes/xss.md))

## Stored XSS split across two parameters
- BBH-06223: Stored XSS with two different parameters ([xss](volumes/xss.md))

## Chaining XSS with broken logout and email change to account takeover
- BBH-06225: Chaining XSS with authentication issues to turn it into full account takeover ([xss](volumes/xss.md))

## XSS via postMessage in chat.mozilla.org (CVE-2021-21320)
- BBH-06235: XSS via postMessage in chat.mozilla.org ([xss](volumes/xss.md))

## Privilege escalation via ad account role assignment
- BBH-02241: Bypass ad account roles vulnerability 2015 ([misc](volumes/misc.md))

## Business Manager API accessible below documented access level
- BBH-02259: Facebook Bug Bounty: secondary damage (revisited) why I really like reporting to Facebook too :) ([misc](volumes/misc.md))

## SQLi to admin session hijack and RCE via eval()
- BBH-02262: Popping a shell on the Oculus developer portal ([misc](volumes/misc.md))

## Reflected XSS in eBay mobile itemId parameter
- BBH-02265: ebay bug bounty ([misc](volumes/misc.md))

## Arbitrary user notification via group like request
- BBH-02270: Facebook – Send Notifications to any User Exploit ([misc](volumes/misc.md))

## Reflected XSS via unfiltered javascript: URI scheme in Instagram recovery link
- BBH-06254: One-click reflected XSS in www.instagram.com due to unfiltered URI schemes leads to account takeover ([xss](volumes/xss.md))

## Blind XSS in Google internal ticketing system
- BBH-06255: Blind XSS on Google Internal System ([xss](volumes/xss.md))

## Stored XSS in contact address field via map lookup
- BBH-06257: How I find my first Stored XSS ([xss](volumes/xss.md))

## Stored XSS via image_url parameter leading to token theft
- BBH-06262: Stored XSS to Organisation Takeover ([xss](volumes/xss.md))

## XSS chained with CSRF to mass-deactivate accounts
- BBH-06285: Chaining CSRF with XSS to deactivate Mass user accounts by single click ([xss](volumes/xss.md))

## Reflected DOM XSS found by Burp Scanner
- BBH-06299: Reflected DOM-based XSS on DomaiNesia ([xss](volumes/xss.md))

## Stored XSS via Markdown image tag on Xiaomi forum
- BBH-06300: Exploiting XSS via Markdown on Xiaomi ([xss](volumes/xss.md))

## Login email disclosure via AddSession redirect
- BBH-02271: Google Exploit – Steal Account Login Email Addresses ([misc](volumes/misc.md))

## GitHub OAuth code theft via redirect_uri traversal and Referer leak
- BBH-02273: How I hacked Github again. ([misc](volumes/misc.md))

## Directory traversal in Heroku
- BBH-02279: Heroku Directory Transversal ([misc](volumes/misc.md))

## Reflected XSS on Microsoft guest registration page
- BBH-06305: Reflected XSS on Microsoft ([xss](volumes/xss.md))

## Stored XSS via EXIF metadata injection
- BBH-06333: XSS via Exif Data - The P2 Elevator ([xss](volumes/xss.md))

## Stored XSS via AngularJS CSTI (second-order)
- BBH-06338: How I earned $$$$ through Stored XSS ([xss](volumes/xss.md))

## Quoteless multi-reflection XSS via backslash escape
- BBH-06364: Journeys in Quoteless and Multi Reflection XSS ([xss](volumes/xss.md))

## CSRF on Instagram app API privacy endpoints
- BBH-02282: Instagram’s One-Click Privacy Switch ([misc](volumes/misc.md))

## Stored XSS via unfiltered JavaScript in Nokia email app
- BBH-02283: Nokia email app pwnage ([misc](volumes/misc.md))

## CSRF adding users to Facebook groups
- BBH-02285: Facebook bug bounty: secondary damage (one report that leads to more bugs), fairness, and why I really like reporting to Facebook  ([misc](volumes/misc.md))

## IDOR removing Facebook friendship page covers
- BBH-02289: Removing Covers Images on Friendship Pages, on Facebook ([misc](volumes/misc.md))

## Instagram Ganglia exposure via Shodan and Facebook likes privacy bypass
- BBH-02291: How I found my way into Instagram’s Ganglia, and a bug with Facebook likes. ([misc](volumes/misc.md))

## Reflected XSS via guessed parameter in WeChat login JS
- BBH-06371: XSS in Large Messenger and Payment App - a Shout Out to Parameter Guessing ([xss](volumes/xss.md))

## Reflected XSS bypassing case normalization with HTML entities
- BBH-06382: A weird XSS ([xss](volumes/xss.md))

## Stored XSS via encrypted support-ticket message
- BBH-06390: Encrypted Payload -> Decrypted Execution ($600) : Stored XSS ([xss](volumes/xss.md))

## Reflected XSS chained to super-admin privilege escalation
- BBH-06392: How I leveraged XSS to make Privilege Escalation to be Super Admin! ([xss](volumes/xss.md))

## XSS via postMessage origin spoofing in Matrix usercontent iframe
- BBH-06403: A short story about an XSS in chat.mozilla.org (CVE-2021-21320) ([xss](volumes/xss.md))

## TE.CL request smuggling turning reflected XSS into persistent takeover
- BBH-06428: Exploiting HTTP Request Smuggling (TE.CL)— XSS to website takeover ([xss](volumes/xss.md))

## Local file read via symlinked archive upload
- BBH-02253: Reading local files from Facebook’s server (fixed) ([misc](volumes/misc.md))

## Account takeover via phone-linking IDOR
- BBH-02294: Hijacking a Facebook Account with SMS ([misc](volumes/misc.md))

## Banner overwrite via missing ownership check on AJAX upload
- BBH-02295: Overwriting Banner Images on Etsy ([misc](volumes/misc.md))

## Clickjacking via missing X-Frame-Options on error-path homepage
- BBH-02299: Framing, Part 1: Click-Jacking Etsy ([misc](volumes/misc.md))

## CSRF in PayPal seller preferences forms
- BBH-02302: My Experience with the PayPal Bug Bounty Programme ([misc](volumes/misc.md))

## Stored XSS via uploaded SVG file
- BBH-06442: Stored XSS at Trello.com ([xss](volumes/xss.md))

## XSS via extension/MIME mismatch on CDN upload
- BBH-06493: XSS in Facebook CDN due to improper filtering of uploaded files extensions ([xss](volumes/xss.md))

## Stored XSS via document name in iCloud version browser
- BBH-06512: Stored XSS in icloud.com — $5000 ([xss](volumes/xss.md))

## Reflected XSS via title-tag breakout
- BBH-06525: An Accidental XSS on uu.nl ([xss](volumes/xss.md))

## Desktop client URI-scheme redirect to attacker-controlled code
- BBH-02316: Applying Offensive Reverse Engineering to Facebook Gameroom ([misc](volumes/misc.md))

## Reflected XSS in OAuth login via injected parameter
- BBH-06534: Reflected XSS on a Public Program ([xss](volumes/xss.md))

## Reflected XSS and frame injection in Report2Web
- BBH-06540: Redwood Report2Web XSS and Frame injection ([xss](volumes/xss.md))

## Stored XSS in game forum chained to account takeover via account-sitting
- BBH-06555: Destroying Armies and Villages through Cross-Site Scripting - Bug Bounty Write-up ([xss](volumes/xss.md))

## Self-XSS chained to account takeover via missing X-Frame-Options iframe swap
- BBH-06568: Chaining a self XSS to Account Takeover ([xss](volumes/xss.md))

## Unauthenticated internal Git server exposure
- BBH-02450: [VDP] How I made United Nations Hall of Fame in 3 minutes! | by s ml xl ([misc](volumes/misc.md))

## Local web server data leak in mobile apps
- BBH-02458: Exposing Local Web Servers in Popular Mac & Windows Software ([misc](volumes/misc.md))

## CEH Practical exam review
- BBH-02460: [No Bounty] CEH Practical Exam Review. A small review of my experience with… | by SpoopyHost ([misc](volumes/misc.md))

## Profile picture URL SSRF, SVG stored XSS and password-change DoS
- BBH-02466: 3 Vulnerabilities worth $2500 | by Hacking articles ([misc](volumes/misc.md))

## Service Worker XSS (SW-XSS)
- BBH-06606: Security Study of Service Worker Cross-Site Scripting. ([xss](volumes/xss.md))

## Stored XSS in WordPress Customizer nav menu
- BBH-06612: [CVE-2019-17674 & CVE-2020-11025] Stored XSS through navigation menu item edited in Customizer in Wordpress (Write Up) ([xss](volumes/xss.md))

## Reflected XSS in Opera Reader Mode via page title
- BBH-06613: Opera Browser Cross Site Scripting (XSS) ([xss](volumes/xss.md))

## XSS via 302 redirect response body in Firefox
- BBH-06639: Forcing Firefox to Execute XSS Payloads during 302 Redirects ([xss](volumes/xss.md))

## Blind SQLi in search form
- BBH-02298:  How I Rewarded with USD?K Just With a Simple Search Form ([misc](volumes/misc.md))

## Beginner bug bounty workflow
- BBH-02467: Getting your first Bug Part II | by Remon ([misc](volumes/misc.md))

## Null byte injection
- BBH-02469: Null Byte on Steroids | by 0xold ([misc](volumes/misc.md))

## T-Pot honeypot setup
- BBH-02471: [No Bounty] T-Pot Honeypot Setup: Ultimate VPS Guide and Documentation for Cybersecurity Students ([misc](volumes/misc.md))

## XSS and RCE via file upload
- BBH-06667: XSS, RCE & HTML File Upload in same endpoint ([xss](volumes/xss.md))

## Hidden input XSS escalation
- BBH-06690: An attempt to escalate a low-impact hidden input XSS ([xss](volumes/xss.md))

## Stored XSS via profile picture upload
- BBH-06712: Stored XSS Leads to Plaintext Password Disclosure ([xss](volumes/xss.md))

## DOM XSS via browser extension
- BBH-06715: DOM-Based XSS at accounts.google.com by Google Voice Extension. ([xss](volumes/xss.md))

## XSS in desktop chat application
- BBH-06717: XSS in Peerio 2 Windows Application (Write Up) ([xss](volumes/xss.md))

## OTP verification bypass via request replay
- BBH-02485: Email and Phone Number Verification Bypass [worth $200] | by Hacking articles ([misc](volumes/misc.md))

## LFI/SSRF via LibreOffice document conversion
- BBH-02488: A tale of exploitation in spreadsheet file conversions ([misc](volumes/misc.md))

## Open redirect in social login flow
- BBH-02489: How I could have hacked your Medium account by phishing your FB, Twitter, Google credentials ([misc](volumes/misc.md))

## Mobile app crash via oversized connection note
- BBH-02495: [VDP] Crashing your LinkedIn app with a connection request | by Hacking articles ([misc](volumes/misc.md))

## Persistent XSS to local file read in WhatsApp
- BBH-06746: CVE-2019-18426 - WhatsApp Vulnerabilities Disclosure - Open Redirect + CSP Bypass + Persistent XSS + FS read permissions + potential for RCE ([xss](volumes/xss.md))

## Stored XSS via chat room name
- BBH-06781: HTML Injection to XSS bypass in [REDACTED.com] ([xss](volumes/xss.md))

## Self-XSS to account takeover via iframe source swap
- BBH-02508: writeups/bug.md at main · asurti6783/writeups · GitHub ([misc](volumes/misc.md))

## Beginner bug bounty methodology
- BBH-02520: Getting your first Bug Part I | by Remon ([misc](volumes/misc.md))

## Reflected XSS and IDOR in Google properties
- BBH-02523: [VDP] How I made it to Google HOF? | by Hacking articles ([misc](volumes/misc.md))

## Reflected XSS and open redirect via redirectTo parameter
- BBH-06818: How i was able to exploit the same endpoint 2 times ( multiple xss & open Redirection on 10 subdomain) ([xss](volumes/xss.md))

## Stored XSS via device name
- BBH-06822: Reporting - Amazon 1 click device XSS ([xss](volumes/xss.md))

## CRLF injection to XSS and cookie injection
- BBH-06827: CRLF injection allow => cookie injection in root domain & xss ([xss](volumes/xss.md))

## Facebook photo deletion via Support Dashboard IDOR
- BBH-02525: How I could have deleted any photo from Facebook ([misc](volumes/misc.md))

## Blind SOQL injection via Salesforce public links
- BBH-02534: Data Theft in Salesforce: Manipulating Public Links ([misc](volumes/misc.md))

## macOS zero-click Calendar invite exploit chain
- BBH-02538: Zero-Click Calendar invite — Critical zero-click vulnerability chain in macOS ([misc](volumes/misc.md))

## Windows MSI repair privilege escalation to SYSTEM
- BBH-02540: Microsoft Windows MSI Installer - Repair to SYSTEM - A detailed journey ([misc](volumes/misc.md))

## MFA bypass via mTLS certificate identity mismatch
- BBH-02545: When Certificates Fail: A Story of Bypassed MFA in Remote Access ([misc](volumes/misc.md))

## Manual XSS hunting via Google dorking
- BBH-02547: How 100% Manual Hacking (Without Even Kali And Burp) Led To 2 Medium Vulnerabilities On YesWeHack ([misc](volumes/misc.md))

## Blind XSS via email to contact forms
- BBH-06889: New technique to find Blind-XSS ([xss](volumes/xss.md))

## Reflected XSS in OLX OTP resend link
- BBH-06892: OLX Reflected XSS on Resend Code link !! ([xss](volumes/xss.md))

## LLM jailbreak via master-key prompt and base64 encoding
- BBH-02548: Unmasking Harmful Content in a Medical Chatbot: A Red Team Perspective ([misc](volumes/misc.md))

## CSRF on Basic Auth leading to RCE in pyspider
- BBH-02554: Basic HTTP Authentication Risk: Uncovering pyspider Vulnerabilities ([misc](volumes/misc.md))

## BYOVDLL loading vulnerable DLLs into protected LSASS
- BBH-02555: Ghost In The Ppl Part 1: Byovdll ([misc](volumes/misc.md))

## LSASS memory dump via xolehlp WriteDumpThread and WinSock2 Autodial
- BBH-02557: Ghost in the PPL Part 3: LSASS Memory Dump ([misc](volumes/misc.md))

## Removed linked identity does not invalidate sessions
- BBH-02561: How I Got $250 For My Second Bug on HackerOne ([misc](volumes/misc.md))

## CVE-2024-20017 stack overflow in MediaTek wappd — four exploit strategies
- BBH-02564: 4 exploits, 1 bug: exploiting cve-2024-20017 4 different ways ([misc](volumes/misc.md))

## Duplicating a physical key from a photograph
- BBH-02565: Key and E: A Pentester’s Tale on How a Photo Opened Real Doors ([misc](volumes/misc.md))

## Reflected XSS in JS string via backtick alert bypass
- BBH-06925: An XSS Story ([xss](volumes/xss.md))

## Blind XSS in Chrome Experiments submission form leaking user emails
- BBH-06930: Blind-XSS in Chrome Experiments - Google (Write Up) ([xss](volumes/xss.md))

## Five stored XSS on a private program via filter bypasses
- BBH-06948: How I found 5 store XSS on a private program. Each worth "1,016.66$" ([xss](volumes/xss.md))

## DCERPC integer underflow RCE in vCenter
- BBH-02571: CVE-2024-37079: ([misc](volumes/misc.md))

## Verification badge via duplicated form fields
- BBH-02572: [$500] How I was able to give verification badge to any YouTube channel and bypass needed requirements ([misc](volumes/misc.md))

## Like-count bypass via emptied cookie parameter
- BBH-02576: “Like” Bypass on Customer Reviews — €500 bounty ([misc](volumes/misc.md))

## NTLMv2 hash theft via UNC paths in Python apps
- BBH-02583: NTLM Credential Theft in Python Windows Applications ([misc](volumes/misc.md))

## SSRF and path traversal in dashboard proxy leading to RCE
- BBH-02585: Vulnerabilities in Homepage Dashboard ([misc](volumes/misc.md))

## LLM data exfiltration via rendered image tags
- BBH-02588: Google AI Studio: LLM-Powered Data Exfiltration Hits Again! Quickly Fixed. ([misc](volumes/misc.md))

## AWS ALB auth bypass via forged JWT (ALBeast)
- BBH-02589: The Hunt for ALBeast: A Technical Walkthrough ([misc](volumes/misc.md))

## Edge Side Include injection in caching surrogates
- BBH-06956: Beyond XSS: Edge Side Include Injection ([xss](volumes/xss.md))

## Reflected and stored XSS in Plone CMS
- BBH-06985: Multiple Plone Cross-Site Scripting Vulnerabilities ([xss](volumes/xss.md))

## DOM XSS via login redirect next_url parameter
- BBH-06994: DOM XSS – auth.uber.com ([xss](volumes/xss.md))

## XSS via JSONP host from cookie set by subdomain XSS
- BBH-07002: Uber XSS via Cookie ([xss](volumes/xss.md))

## SSRF via Copilot Studio HttpRequestAction to Azure IMDS
- BBH-02591: SSRFing the Web with the help of Copilot Studio ([misc](volumes/misc.md))

## 2FA bypass via cross-channel verification code reuse
- BBH-02596: $1600 Bounty on a Main Domain ([misc](volumes/misc.md))

## HTML injection via Messenger group nickname in seen list
- BBH-02597: 500$ From Meta by reporting a HTMLi(Accidental Bug) ([misc](volumes/misc.md))

## NTLM hash capture via malicious UDL file phishing
- BBH-02601: Oops I UDL'd it Again ([misc](volumes/misc.md))

## Mark-of-the-Web bypass via WebDAV copy-paste (Copy2pwn)
- BBH-02604: CVE-2024-38213: Copy2pwn Exploit Evades Windows Web Protections ([misc](volumes/misc.md))

## SCCM secret-policy dumping for credential harvesting
- BBH-02606: SCCMSecrets.py: Exploiting SCCM Policies Distribution For Credentials Harvesting, Initial Access And Lateral Movement ([misc](volumes/misc.md))

## NodeJS native add-on memory-safety flaws
- BBH-02607: Vulnerabilities in NodeJS C/C++ add-on extensions ([misc](volumes/misc.md))

## Stored XSS via merch item title in buy frame
- BBH-07013: Stored XSS in Bandcamp ([xss](volumes/xss.md))

## Stored XSS + CSRF in Opera account pages
- BBH-07016: Stored XSS, CSRF And Clickjacking Vulnerabilities in Opera ([xss](volumes/xss.md))

## DOM XSS via shared tracking script
- BBH-07019: DOM Based XSS In Microsoft ([xss](volumes/xss.md))

## Cloud WAF comparison — XSS evasion testing
- BBH-07023: XSS on Google{5.000$}-Google Vulnerability Reward Program (VRP) ([xss](volumes/xss.md))

## Reflected XSS via URL-encoded quote bypass in eBay search
- BBH-07041: Bypassing Ebay XSS Protection to launch XSS by Nirmal Dahal ([xss](volumes/xss.md))

## XSS in Twitter (PoC in screenshot only)
- BBH-07045: XSS Vulnerability in Twitter [https://twitter.com] (Write Up) ([xss](volumes/xss.md))

## Blind XSS in Spotify support backend via Salesforce view
- BBH-07057: Blind XSS in Spotify's Salesforce Integration ([xss](volumes/xss.md))

## Sleeping stored XSS in Google Cloud project deletion flow
- BBH-07059: Sleeping stored Google XSS Awakens a $5000 Bounty ([xss](volumes/xss.md))

## XSS via client-side path traversal into a raw-HTML sink
- BBH-02610: Front-End Frameworks: When Bypassing Built-in Sanitization Might Backfire ([misc](volumes/misc.md))

## 2FA bypass via stale recovery codes surviving re-enrollment
- BBH-02611: How I Got $150 on HackerOne for My First Bug ([misc](volumes/misc.md))

## SSRF via Wget URL userinfo parsing flaw (CVE-2024-38428)
- BBH-02612: CVE-2024-38428 Wget Vulnerability: All you need to know ([misc](volumes/misc.md))

## Apache HTTP Server confusion attacks (filename / DocumentRoot / handler)
- BBH-02616: Confusion Attacks: Exploiting Hidden Semantic Ambiguity in Apache HTTP Server! ([misc](volumes/misc.md))

## VPN post-exploitation via credential capture and config secret decryption
- BBH-02621: Living off the VPN — Exploring VPN Post-Exploitation Techniques ([misc](volumes/misc.md))

## Microsoft 365 anti-phishing bypass via CSS-hidden safety tip and spoofed badges
- BBH-02622: Exploring Anti-Phishing Measures in Microsoft 365 ([misc](volumes/misc.md))

## XSS to RCE in a native chat client via protocol handler abuse
- BBH-07068: XSS to RCE in Atlassian Hipchat ([xss](volumes/xss.md))

## Stored XSS via XHTML-namespace XML upload
- BBH-07075: Papyal XML Upload Cross Site Scripting Vulnerability ([xss](volumes/xss.md))

## Reflected XSS in PayPal merchant directory search
- BBH-07077: Reflected Cross Site Scripting at Paypal.com ([xss](volumes/xss.md))

## Stored XSS via allowed HTML tag with event handler in seller messaging
- BBH-07079: AliExpress XSS vulnerability - take over any seller account ([xss](volumes/xss.md))

## Reflected XSS via style/script context breakout
- BBH-07080: Reflected Cross Site Scripting BillMeLater ([xss](volumes/xss.md))

## Stored XSS via malicious account name delivered through invoices
- BBH-07081: Paypal stored XSS + Security bypass ([xss](volumes/xss.md))

## Stored XSS via JSON import bypassing UI validation
- BBH-07082: The 5000$ Google XSS ([xss](volumes/xss.md))

## Stored/DOM XSS via unescaped photo title delivered through the API on the mobile domain
- BBH-07092: Flickr XSS (Stored / DOM XSS) ([xss](volumes/xss.md))

## AWS Lambda runtime API token theft via untrusted builds
- BBH-02628: Exploiting Lambda Functions for Fun and Profit ([misc](volumes/misc.md))

## WordPress plugin privilege escalation via nonce-only authorization
- BBH-02634: Exploiting authorization by nonce in WordPress plugins ([misc](volumes/misc.md))

## AI chatbot OAuth CSRF and prompt/markdown injection
- BBH-02638: AI Under Siege: Discovering and Exploiting Vulnerabilities ([misc](volumes/misc.md))

## Exposed unauthenticated analytics dashboard via dorking
- BBH-02639: How I Got Critical P2 Bug on Google VRP ([misc](volumes/misc.md))

## Paid-plan bypass via UI-only access control
- BBH-02641: How I Earned $469 Bounty: Bypassing Plan Restriction ([misc](volumes/misc.md))

## Stored XSS in Atlassian plugin macros via unsanitized parameters
- BBH-02642: Auditing Atlassian Plugins, 53 0-Days Later ([misc](volumes/misc.md))

## DOM XSS via unescaped URL fragment in tab script
- BBH-07096: DOM Based XSS In AVG ([xss](volumes/xss.md))

## XSS via CORS-enabled hash URL loading on Facebook Touch
- BBH-07103: Facebook XSS via Cross-Origin Resource Sharing ([xss](volumes/xss.md))

## DLL hijacking via missing dependency in project file
- BBH-02645: Pwn2Own Miami: Aveva Edge Arbitrary DLL Loading Vulnerability ([misc](volumes/misc.md))

## .NET Remoting deserialization RCE via XAML gadgets
- BBH-02649: Teaching the Old .NET Remoting New Exploitation Tricks ([misc](volumes/misc.md))

## Clickjacking of password-manager fill dialog over HTTP
- BBH-02650: Credential Disclosure in LastPass ([misc](volumes/misc.md))

## macOS app container theft via duplicate bundle ID
- BBH-02655: CVE-2023-42929: Why do we need the App Container Protection ([misc](volumes/misc.md))

## Plan restriction bypass via organization settings API
- BBH-02659: Bypass Plan Restriction & Get 350$ Bounty ([misc](volumes/misc.md))

## NTLM relay with MIC stripping to Domain Admin
- BBH-02660: Drop the Mic (CVE-2019-1166) ([misc](volumes/misc.md))

## XSS via javascript: URL in image search link
- BBH-07069: XSS vulnerability in Google image search ([xss](volumes/xss.md))

## LLM jailbreak leaking model configuration
- BBH-02662: Jailbreak of Meta AI (Llama -3.1) revealing configuration details ([misc](volumes/misc.md))

## Prompt injection in AI coding assistant
- BBH-02663: Zeroday on Github Copilot ([misc](volumes/misc.md))

## Unauthenticated Elasticsearch data exposure
- BBH-02664: ElasticSearch Smash & Grab ([misc](volumes/misc.md))

## Broken access control via Moodle external functions
- BBH-02668: Hacking Moodle Apps Via External Functions ([misc](volumes/misc.md))

## Repo jacking supply-chain takeover
- BBH-02669: Repo Jacking: The Great Source-code Swindle ([misc](volumes/misc.md))

## Recursive amplification DDoS via serverless ETL
- BBH-02670: Recursive Amplification Attacks: Botnet-as-a-Service ([misc](volumes/misc.md))

## RCE via malicious Anki shared deck
- BBH-02672: Studying 0days: How we hacked Anki, the world's most popular flashcard app ([misc](volumes/misc.md))
- BBH-02673: We hacked Anki - 0 day exploit from studying someone elses flashcards ([misc](volumes/misc.md))

## Cross Fork Object Reference (CFOR) on GitHub
- BBH-02674: Anyone can Access Deleted and Private Repository Data on GitHub ([misc](volumes/misc.md))

## Stored XSS to CSRF account takeover on GroupMe
- BBH-02676: How Almost Sacrificing a University Group Project led to a Microsoft Bug Bounty ([misc](volumes/misc.md))

## Canary Tokens OSS security audit findings
- BBH-02678: Canary Token OSS Security Audit Report (Q2 2024) ([misc](volumes/misc.md))

## In-memory Java webshell via JVM agent injection
- BBH-02679: Injecting Java In-memory Payloads For Post-exploitation ([misc](volumes/misc.md))

## DLL hijacking privilege escalation via missing DLL in writable folder
- BBH-02681: I hacked a card printer software (CVE-2024-34329) ([misc](volumes/misc.md))

## Windows Installer custom action privilege escalation via poisoned properties
- BBH-02686: Windows Installer, Exploiting Custom Actions ([misc](volumes/misc.md))

## MongoDB ObjectId invitation token prediction via multi-sandwich attack
- BBH-02687: Multi-sandwich attack with MongoDB Object ID or the scenario for real-time monitoring of web application invitations: a new use case for the sandwich attack ([misc](volumes/misc.md))

## Authenticated IPC bypass via shared object injection
- BBH-02688: Breaking Down Barriers: Exploiting Authenticated IPC Clients ([misc](volumes/misc.md))

## Stored XSS via ProseMirror type confusion in toDOM
- BBH-02694: Type confusion attacks in ProseMirror editors ([misc](volumes/misc.md))

## XSS via encoding differential (ISO-2022-JP charset confusion)
- BBH-02697: Encoding Differentials: Why Charset Matters ([misc](volumes/misc.md))

## Industrial VPN gateway compromise chain (Ewon Cosy+)
- BBH-02699: Hacking a Secure Industrial Remote Access Gateway ([misc](volumes/misc.md))

## VoIP phone firmware TOCTOU privilege escalation
- BBH-02700: Firmware Security: Alcatel-Lucent ALE-DeskPhone ([misc](volumes/misc.md))

## Client-side template injection via ENS names (Vue.js CSTI)
- BBH-02702: Bidding Like a Billionaire - Stealing NFTs With 4-Char CSTIs ([misc](volumes/misc.md))

## ServiceNow Jelly template injection chain
- BBH-02703: Chaining Three Bugs to Access All Your ServiceNow Data ([misc](volumes/misc.md))

## Database race condition via weak transaction isolation
- BBH-02704: A Race to the Bottom - Database Transactions Undermining Your AppSec ([misc](volumes/misc.md))

## Unauthenticated JSON deserialization in Dynamics 365 Business Central
- BBH-02705: Dynamics 365 Business Central - A Journey With Ups and Downs ([misc](volumes/misc.md))

## PDF rendering discrepancy via widget annotations
- BBH-02710: Fickle PDFs: exploiting browser rendering discrepancies ([misc](volumes/misc.md))

## Ghostscript OCR device sandbox escape via Tesseract config
- BBH-02713: CVE-2024-29511 – Abusing Ghostscript’s OCR device ([misc](volumes/misc.md))

## TorchServe ShellTorch unauthenticated RCE chain
- BBH-02715: Shelltorch Explained: Multiple Vulnerabilities in Pytorch Model Server (Torchserve) (CVSS 9.9, CVSS 9.8) Walkthrough ([misc](volumes/misc.md))

## Prisma ORM Leak via relational filtering and timing oracle
- BBH-02719: Plormbing Your Prisma ORM With Time-based Attacks ([misc](volumes/misc.md))

## Foscam UDTMediaServer stack overflow via FOSC packet
- BBH-02725: SSD Advisory – Foscam R4M UDTMediaServer Buffer Overflow ([misc](volumes/misc.md))

## LSA secrets dump via EDR decorrelation bypass
- BBH-02726: Dumping LSA secrets: a story about task decorrelation ([misc](volumes/misc.md))

## AngularJS CSTI to credential theft via login form
- BBH-02728: From AngularJS CSTI to credentials theft ([misc](volumes/misc.md))

## Jenkins CVE-2024-23897 limited file read to credential decryption
- BBH-02730: From Limited file read to full access on Jenkins (CVE-2024-23897) ([misc](volumes/misc.md))

## WPA3 transition mode downgrade to WPA2 handshake capture
- BBH-02731: The Dangers of Transition Mode ([misc](volumes/misc.md))

## IoT grill takeover via unauthenticated device registration
- BBH-02734: Traeger Grill D2 Wi-Fi Controller, Version 2.02.04 ([misc](volumes/misc.md))

## Blind stored XSS in WordPress contact form plugins
- BBH-02737: The Dark Side of Contact Forms: How I Identified 7 CVEs in WordPress Plugins ([misc](volumes/misc.md))

## Web cache deception
- BBH-02741: 3 Easy cash via cache ([misc](volumes/misc.md))

## Lua bytecode type confusion RCE in Factorio
- BBH-02747: Bytecode Breakdown: Unraveling Factorio's Lua Security Flaws ([misc](volumes/misc.md))

## Unauthenticated RCE in Xerox WorkCentre printers
- BBH-02749: Inside Xerox WorkCentre: Two Unauthenticated RCEs ([misc](volumes/misc.md))

## Multiple vulnerabilities in Sharp MFP printers
- BBH-02750: 17 vulnerabilities in Sharp Multi-Function Printers ([misc](volumes/misc.md))

## RCE chains in Steam CEF browser
- BBH-02753: Exploiting Steam: Usual and Unusual Ways in the CEF Framework ([misc](volumes/misc.md))

## User-Agent blocked C2 traffic on assessment
- BBH-02754: Can I See Your “USER AGENT” Please? ([misc](volumes/misc.md))

## Account takeover via public SMS service data leak
- BBH-02755: How I compromised 1500 accounts/month with no technical skill ([misc](volumes/misc.md))

## Open redirect + token leak auth bypass (Strapi OAuth callback)
- BBH-02757: Looking for vulnerabilities in Strapi (CVE-2024-34065) ([misc](volumes/misc.md))

## Reflected XSS via ref_url HTML injection (Paytm)
- BBH-02758: How I Found a Vulnerability in Paytm and Received a Bounty ([misc](volumes/misc.md))

## DTLS ClientHello race DoS on WebRTC media servers
- BBH-02759: A Novel DoS Vulnerability affecting WebRTC Media Servers ([misc](volumes/misc.md))

## Phantom secrets in Git mirrors and cached views
- BBH-02762: Phantom Secrets: Undetected Secrets Expose Major Corporations ([misc](volumes/misc.md))

## ORM Leak via relational filtering (Django)
- BBH-02764: Plormbing Your Django ORM ([misc](volumes/misc.md))

## Teleport hardening against compromised IdP
- BBH-02770: Teleport Security Whitepaper - Practical Analysis of and Hardening Against Compromised IdP Scenarios ([misc](volumes/misc.md))

## Stored and reflected XSS to Super Admin (ExpressionEngine)
- BBH-02779: ExpressionEngine, Version 7.3.15 ([misc](volumes/misc.md))

## Data exfiltration from sandboxed document via postMessage source
- BBH-02782: Exfiltrating Data from Sandboxed Documents ([misc](volumes/misc.md))

## Windows cached code signature manipulation via SMB EA
- BBH-02784: CVE-2024-20693: Windows cached code signature manipulation ([misc](volumes/misc.md))

## DNS tunnelling exfiltration from AWS Lambda
- BBH-02786: Part 2 ([misc](volumes/misc.md))

## OS command injection via crafted email address (MailCleaner)
- BBH-02793: Beyond the @ Symbol: Exploiting the Flexibility of Email Addresses For Offensive Purposes ([misc](volumes/misc.md))

## MailCleaner full disclosure — unauthenticated RCE via email
- BBH-02794: Pentest report (PDF) ([misc](volumes/misc.md))

## LibEvent memory leak via empty file (CVE-2024-31735)
- BBH-02795: CVE-2024-31735: LibEvent Library Memory Leak ([misc](volumes/misc.md))

## Telerik Report Server pre-auth RCE via deserialization (CVE-2024-4358/CVE-2024-1800)
- BBH-02797: Molding Lies Into Reality || Exploiting CVE-2024-4358 ([misc](volumes/misc.md))

## CPDoS on the npm registry
- BBH-02798: How a Single Vulnerability Can Bring Down the JavaScript Ecosystem ([misc](volumes/misc.md))

## ISP modem takeover via broken API authorisation
- BBH-02800: Hacking Millions of Modems (and Investigating Who Hacked My Modem) ([misc](volumes/misc.md))

## Blind SQL injection via sorting parameter
- BBH-02801: How I Got My First €€€€ Bounty ([misc](volumes/misc.md))

## Industrial gateway DoS via unauthenticated services
- BBH-02803: Targeting an industrial protocol gateway ([misc](volumes/misc.md))

## AI chatbot SQL execution via missing auth
- BBH-02804: Dumping a Database with an AI Chatbot ([misc](volumes/misc.md))

## Windows LPE via SeRelabelPrivilege
- BBH-02805: Abusing the SeRelabelPrivilege ([misc](volumes/misc.md))

## IoT RTOS memory corruption via source review
- BBH-02807: Multiple vulnerabilities in Eclipse ThreadX ([misc](volumes/misc.md))

## mXSS via parser differentials
- BBH-02809: mXSS: The Vulnerability Hiding in Your Code ([misc](volumes/misc.md))

## Email spoofing via From-header parser differentials
- BBH-02813: Old new email attacks ([misc](volumes/misc.md))

## Cross-tenant RCE via malicious AI model
- BBH-02815: The risk in malicious AI models: Wiz Research discovers critical vulnerability in AI-as-a-Service provider, Replicate ([misc](volumes/misc.md))

## GitHub runner hijacking via ubuntu-latest label
- BBH-02816: Hijacking GitHub Runners To Compromise The Organization ([misc](volumes/misc.md))

## Arbitrary JS execution in PDF.js via FontMatrix
- BBH-02819: CVE-2024-4367 – Arbitrary JavaScript execution in PDF.js ([misc](volumes/misc.md))

## Response Filter Denial of Service (RFDoS)
- BBH-02822: Response Filter Denial of Service (RFDoS): shut down a website by triggering WAF rule ([misc](volumes/misc.md))

## CSPT chained with open redirect to XSS via WAF encoding-level bypass
- BBH-02825: Bypassing WAFs to Exploit CSPT Using Encoding Levels ([misc](volumes/misc.md))

## VirtualBox VGA OOB write chained to host code execution
- BBH-02828: CVE-2024-21115: An Oracle Virtualbox LPE Used To Win Pwn2Own ([misc](volumes/misc.md))

## Server-side browser RCE via ancient WebKit UAF
- BBH-02832: Exploit Archeology - Exploiting an old unknown Server Side Browser ([misc](volumes/misc.md))

## VPN decloaking via DHCP option 121 route injection
- BBH-02836: TunnelVision (CVE-2024-3661): How Attackers Can Decloak Routing-Based VPNs For a Total VPN Leak ([misc](volumes/misc.md))

## Unsafe Ruby reflection leaking GitHub production environment variables
- BBH-02840: Send()-ing Myself Belated Christmas Gifts - GitHub.com's Environment Variables & GHES Shell ([misc](volumes/misc.md))
## Okta Verify named-pipe arbitrary file write to SYSTEM RCE
- BBH-02845: Poppin shells with Okta Verify on Windows ([misc](volumes/misc.md))

## Password spraying against M365 via Fireprox and Teamfiltration
- BBH-02846: Why sneak when you can walk through the front door – A Love letter to Password Spraying against M365 in Red Team Engagements ([misc](volumes/misc.md))

## V8 WebAssembly type confusion to renderer code execution
- BBH-02847: CVE-2024-2887: A Pwn2Own Winning Bug In Google Chrome ([misc](volumes/misc.md))

## Entra ID Graph logon logging bypass for silent password spraying
- BBH-02850: Full Disclosure: A Look at a Recently Patched Microsoft Graph Logging Bypass - GraphNinja ([misc](volumes/misc.md))

## DCOM auth coercion and relay (SilverPotato)
- BBH-02857: Hello: I’m your Domain Admin and I want to authenticate against you ([misc](volumes/misc.md))

## Deno sandbox escape via symlink and race-condition bypasses
- BBH-02859: Deno: Digging Tunnels out of a JS Sandbox ([misc](volumes/misc.md))

## MDM client hardcoded secrets enabling forged auth and username enumeration
- BBH-02863: BlackBerry MDM Has Some Authentication Flaws ([misc](volumes/misc.md))

## Cisco CIMC command injection to BMC root and secure-boot bypass
- BBH-02866: CVE-2024-20356: Jailbreaking a Cisco appliance to run DOOM ([misc](volumes/misc.md))

## Account takeover via email-change IDOR and XSS chain
- BBH-02868: Taking over accounts in multiple ways ([misc](volumes/misc.md))

## Game LAN stack buffer overflow chained to remote code execution
- BBH-02869: Exploiting American Conquest ([misc](volumes/misc.md))

## SSRF/arbitrary file read via discussion import leading to pickle RCE
- BBH-02872: Dangerous Import: SourceForge Patches Critical Code Vulnerability ([misc](volumes/misc.md))

## Self-hosted runner takeover via fork PR
- BBH-02873: Fixing Typos And Breaching Microsoft’s Perimeter ([misc](volumes/misc.md))

## Pwn request via indirect PR checkout
- BBH-02874: An Obscure Actions Workflow Vulnerability in Google’s Flank ([misc](volumes/misc.md))

## Router admin panel brute force via replayed login flow
- BBH-02877: Hack ZTE router's admin panel ([misc](volumes/misc.md))

## Local privilege escalation via racy PID check and shell injection in VPN helper
- BBH-02878: Why you shouldn't use a commercial VPN: Amateur hour with Windscribe ([misc](volumes/misc.md))

## Zero-click RCE via CreateUri bad free
- BBH-02880: CreateRCE — Yet Another Vulnerability in CreateUri ([misc](volumes/misc.md))

## Command injection via cmd.exe argument escaping in batch execution
- BBH-02882: BatBadBut: You can't securely execute commands on Windows ([misc](volumes/misc.md))

## DOM XSS to one-click account takeover via OAuth
- BBH-02886: Part 2 ([misc](volumes/misc.md))

## Local privilege escalation via insecure IPC in a Windows game client
- BBH-02888: Galactical Bug Hunting: How we discovered new issues in CD Projekt Red’s Gaming Platform ([misc](volumes/misc.md))

## Cross-tenant takeover of AI-as-a-Service via malicious models
- BBH-02889: Wiz Research finds architecture risks that may compromise AI-as-a-Service providers and consequently risk customer data; works with Hugging Face on mitigations ([misc](volumes/misc.md))

## DOMPurify bypass via XML/HTML parser differentials
- BBH-02892: Bypassing DOMPurify with good old XML ([misc](volumes/misc.md))

## RCE on RPC consumer via malicious provider deserialization
- BBH-02893: Apache Dubbo Consumer Risks: The Road Not Taken ([misc](volumes/misc.md))

## Phishing via context-dependent hidden email content (kobold letters)
- BBH-02894: Kobold Letters - Why HTML emails are a risk to your organization ([misc](volumes/misc.md))

## Stored prompt injection data exfiltration via ChatGPT Custom Instructions
- BBH-02896: From ChatBot To SpyBot: ChatGPT Post Exploitation ([misc](volumes/misc.md))

## WAF bypass via duplicate Content-Encoding headers
- BBH-02897: Bypassing Imperva SecureSphere WAF (CVE-2023-50969) ([misc](volumes/misc.md))

## Domain Admin via Veeam backup abuse
- BBH-02899: Pwn Dat Domain: Becoming Domain Admin With A Little Help From Veeam Backup ([misc](volumes/misc.md))

## Auth bypass + unrestricted upload to RCE in ReCrystallize Server
- BBH-02900: From Discovery to Disclosure: ReCrystallize Server Vulnerabilities ([misc](volumes/misc.md))

## Microservice header-trust auth bypass + path traversal + Redis SSRF to RCE
- BBH-02903: Micro Services, Major Headaches: Detecting Vulnerabilities in Erxes' Microservices ([misc](volumes/misc.md))

## DOMPurify bypass via XML/HTML node type confusion
- BBH-02906: DOM Purify - untrusted Node bypass ([misc](volumes/misc.md))

## Desync exploitation via TRACE reflection
- BBH-02907: Making desync attacks easy with TRACE ([misc](volumes/misc.md))

## TDDP buffer overflow DoS in TP-Link devices
- BBH-02910: TP-Link TDDP Buffer Overflow Vulnerability ([misc](volumes/misc.md))

## Indirect prompt injection in Gemini for Workspace
- BBH-02918: New Google Gemini Vulnerability Enabling Profound Misuse ([misc](volumes/misc.md))

## mXSS to RCE in Mailspring email client
- BBH-02922: Reply to calc: The Attack Chain to Compromise Mailspring ([misc](volumes/misc.md))

## Unauthenticated SIM swap via exposed SOAP endpoint
- BBH-02925: Hacking My ISP Part 1: Exposing a Critical Bug Allowing SIM Swapping ([misc](volumes/misc.md))

## ASP.NET source disclosure via cookieless session paths
- BBH-02926: Source Code Disclosure in ASP.NET apps ([misc](volumes/misc.md))

## Go textproto Reader OOM (CVE-2023-45290)
- BBH-02929: Security Implications of net/textproto.Reader Misuse ([misc](volumes/misc.md))

## macOS SIP bypass via Apple-signed package script injection
- BBH-02930: Breaking SIP With Apple-signed Packages ([misc](volumes/misc.md))

## Wide-scope program hunt: recon to $20,300 in bounties
- BBH-02931: $20,300 Bounties from a 200 Hour Hacking Challenge ([misc](volumes/misc.md))

## LLM bugSWAT: Bard IDOR, GraphQL DoS, and Workspace data exfiltration
- BBH-02933: We Hacked Google A.I. for $50,000 ([misc](volumes/misc.md))

## OpenNMS unauthenticated XSS to RCE via spoofed SNMP trap
- BBH-02934: OpenNMS Vulnerabilities: Securing Code against Attackers’ Unexpected Ways ([misc](volumes/misc.md))

## Judge0 sandbox escape via symlink arbitrary file write
- BBH-02935: Judge0 Sandbox Escape ([misc](volumes/misc.md))

## .NET Remoting ObjRef leak to RCE
- BBH-02939: Leaking ObjRefs to Exploit HTTP .NET Remoting ([misc](volumes/misc.md))

## ADCS DCOM coercion and NTLM relay
- BBH-02942: Hello: I’m your ADCS server and I want to authenticate against you ([misc](volumes/misc.md))

## ML model conversion service hijack
- BBH-02950: Hijacking Safetensors Conversion On Hugging Face ([misc](volumes/misc.md))

## Citrix StoreFront XSS and Session Recording RCE
- BBH-02951: Continuing the Citrix Saga: CVE-2023-5914 & CVE-2023-6184 ([misc](volumes/misc.md))

## SSRF via redirect-following Jersey client in Tableau Server
- BBH-02957: Tableau Server - There Ain't No Vulns ([misc](volumes/misc.md))

## Cross-window forgery via fragment-targeted keystroke hijack
- BBH-02958: Cross Window Forgery: A Web Attack Vector ([misc](volumes/misc.md))

## HTML injection via OCR'd ID photo name into approval email
- BBH-02959: weird bug using fake id via photoshop worth $*** ([misc](volumes/misc.md))

## CSP bypass via whitelisted AngularJS gadget
- BBH-02956: CSP bypass on PortSwigger.net using Google script resources ([misc](volumes/misc.md))

## Stored XSS via javascript: URL and keyboard-shortcut bypass
- BBH-02962: Hacking Microsoft and Wix with Keyboard Shortcuts ([misc](volumes/misc.md))

## RCE in Lucee CFML via expression evaluation
- BBH-02963: Hello Lucee! Let us hack Apple again? ([misc](volumes/misc.md))

## Secrets exposed in JavaScript files via BCheck scanning
- BBH-02964: The effectiveness of employing BChecks to uncover significant secrets ([misc](volumes/misc.md))

## DOMPurify mXSS bypass via custom element handling
- BBH-02965: Playing with DOMPurify custom elements handling ([misc](volumes/misc.md))

## NTLM hash leak via terminal escape sequences
- BBH-02967: Mintty NTLM Leak - CVE-2023-50627 ([misc](volumes/misc.md))

## Snap package impersonation via command-not-found
- BBH-02968: Snap Trap: The Hidden Dangers Within Ubuntu’s Package Suggestion System ([misc](volumes/misc.md))

## C2 server takeover via path traversal
- BBH-02969: Exploiting Empire C2 Framework ([misc](volumes/misc.md))

## ADCS ESC13 privilege escalation via OID group link
- BBH-02970: ADCS ESC13 Abuse Technique ([misc](volumes/misc.md))

## Legacy Java applet deserialization
- BBH-02979: Java applet + serialization in 2024! What could go wrong? ([misc](volumes/misc.md))

## Desanitization stored XSS
- BBH-02982: Pitfalls of Desanitization: Leaking Customer Data from osTicket ([misc](volumes/misc.md))

## UI-enforced permission escalation via API manipulation
- BBH-02985: The UI Slip I Hit 750$: UI Manipulation Leading to Unauthorized Permission Changes ([misc](volumes/misc.md))

## Rate-limit bypass via spoofed forwarding headers
- BBH-02986: Unveiling a Security Vulnerability in Zoho Meet: Gaining Unauthorized Access to Private Meetings ([misc](volumes/misc.md))

## Clipboard-poisoned stored XSS in whiteboards
- BBH-02987: Back to the (Clip)board with Microsoft Whiteboard and Excalidraw in Meta (CVE-2023-26140) ([misc](volumes/misc.md))

## Reflected XSS in exposed test endpoint
- BBH-02989: How I secured the United Nations Hall of Fame ([misc](volumes/misc.md))

## IoT device de-clouding via custom protocol reverse engineering
- BBH-02992: Hacking a Smart Home Device ([misc](volumes/misc.md))

## Admin takeover via weak passwords guessed from a demo video
- BBH-02995: How i was able to hack a Company via watching a YouTube video ([misc](volumes/misc.md))

## ModSecurity WAF bypass via path confusion
- BBH-02999: ModSecurity: Path Confusion and really easy bypass on v2 and v3 ([misc](volumes/misc.md))

## glibc syslog heap overflow local privilege escalation
- BBH-03015: Qualys TRU Discovers Important Vulnerabilities in GNU C Library’s syslog() ([misc](volumes/misc.md))

## Asus router format string n-day RCE, auth-gated in practice
- BBH-03017: Hunting for Unauthenticated n-days in Asus Routers ([misc](volumes/misc.md))

## OFBiz auth bypass chain to RCE
- BBH-03018: Analysis Of Multiple Vulnerabilities In Ofbiz ([misc](volumes/misc.md))

## macOS XPC service TCC bypass via AUHelperService
- BBH-03019: macOS AUHelperService Full TCC Bypass ([misc](volumes/misc.md))

## postMessage origin check XSS chained to RCE in Squidex
- BBH-03020: Who are you? The Importance of Verifying Message Origins ([misc](volumes/misc.md))

## Device code phishing to register attacker sign-in methods on Entra ID
- BBH-03022: Device Code Phishing – Add Your Own Sign-In Methods on Entra ID ([misc](volumes/misc.md))

## Spoofed 802.11 beacon TX power denial of service
- BBH-03027: Spoofing 802.11 Wireless Beacon Management Frames with Manipulated Power Values Resulting in Denial of Service for Wireless Clients ([misc](volumes/misc.md))

## Shipped private CA key enables TLS interception (CVE-2023-43870)
- BBH-03029: Shipping your Private Key - CVE-2023-43870, Paxton do a Lenovo ([misc](volumes/misc.md))

## Second-order subdomain takeover via broken link hijacking
- BBH-06019: Second Order Subdomain Takeovers – They DO Exist! ([recon-methodology](volumes/recon-methodology.md))

## Comment IDOR on private Oculus bug reports
- BBH-03007: Add comment on a private Oculus Developer support ([misc](volumes/misc.md))

## Jenkins CLI @-file expansion arbitrary file read
- BBH-03032: Excessive Expansion: Uncovering Critical Security Vulnerabilities in Jenkins (CVE-2024-23897 & CVE-2024-23898) ([misc](volumes/misc.md))

## Cisco UCM unauthenticated deserialization to root
- BBH-03034: Multiple vulnerabilities in Cisco Unified Communications Manager version 11.5.1 ([misc](volumes/misc.md))

## libX11 XPM heap overflow to RCE
- BBH-03036: *nix libX11: Uncovering and exploiting a 35-year-old vulnerability – Part 2 of 2 ([misc](volumes/misc.md))

## Premium feature via response manipulation
- BBH-03037: Response Manipulation Lead To Premium Feature By Normal User Reward of $500 ([misc](volumes/misc.md))

## GKE system:authenticated overprivilege takeover
- BBH-03039: How the Sys:All Loophole Allowed Us To Penetrate GKE Clusters in Production ([misc](volumes/misc.md))

## LLM prompt manipulation to expose configuration files
- BBH-03040: Bypass instructions to manipulate Google Bard AI (Conversational generative AI chatbot) to reveal its security vulnerability i.e. configuration file details exposure ([misc](volumes/misc.md))

## GTB Central Console pre-auth SQLi to RCE chain
- BBH-03042: A christmas tale: pwning GTB Central Console (CVE-2024-22107 & CVE-2024-22108) ([misc](volumes/misc.md))

## Electron TCC permission inheritance via --inspect
- BBH-03044: ELECTRONizing macOS privacy ([misc](volumes/misc.md))

## Group Policy preference redirection to SYSTEM file write/delete
- BBH-03045: Do not trust this Group Policy! ([misc](volumes/misc.md))

## Second-order SQL injection via sanitisation bypass
- BBH-03046: Multiple Vulnerabilities On GestSup 3.2.44 ([misc](volumes/misc.md))

## Facial recognition bypass via gallery photo import
- BBH-03049: How I Bypassed A.i. Based Facial Detection Restriction With An Intended Feature On A Photo Sharing App ? ([misc](volumes/misc.md))

## Dangling CNAME / subdomain takeover
- BBH-03051: Dangling CNAME/Orphaned CNAME leads P2 on Google VRP ([misc](volumes/misc.md))

## PrintNightmare via Point and Print misconfiguration
- BBH-03055: A Practical Guide to PrintNightmare in 2024 ([misc](volumes/misc.md))

## Reflected XSS via OAuth error parameter
- BBH-03060: How I found RXSS in Facebook, Twitter and Google training academy ([misc](volumes/misc.md))

## C2 egress through Remote Browser Isolation
- BBH-03062: Calling Home, Get Your Callbacks Through RBI ([misc](volumes/misc.md))

## WhatsApp device setup information leak
- BBH-03063: Hi Meta, WhatsApp with privacy? ([misc](volumes/misc.md))

## libX11 XPM infinite recursion DoS (CVE-2023-43786)
- BBH-03064: *nix libX11: Uncovering and exploiting a 35-year-old vulnerability – Part 1 of 2 ([misc](volumes/misc.md))

## Ivanti Connect Secure admin RCE chain (CVE-2023-41719/41720)
- BBH-03065: Multiple vulnerabilities in Ivanti Connect Secure ([misc](volumes/misc.md))

## Atril/Xreader EPUB Zip Slip and CBT argument injection RCE
- BBH-03066: I found 2 Zero-Days in popular Linux distros that includes Mint, Kali, Parrot ([misc](volumes/misc.md))

## API error response leaking email credentials
- BBH-03067: Hacking into a Toyota/Eicher Motors insurance company by exploiting their premium calculator website ([misc](volumes/misc.md))

## Soft-delete bypass via direct API call
- BBH-03072: Accessing deleted comment for $$: A Bug Bounty Writeup ([misc](volumes/misc.md))

## E-voting seed and write-in validation flaws
- BBH-03073: Finding vulnerabilities in Swiss Post's e-voting system: part 3 ([misc](volumes/misc.md))

## Red team infrastructure OPSEC failures
- BBH-03078: DLS 2024 - RedTeam Fails - "Oops my bad I ruined the operation" ([misc](volumes/misc.md))

## XSS via reflected parameter in script src
- BBH-03084: CVE-2022-40361 Writeup ([misc](volumes/misc.md))

## Salesforce Lightning guest user data exposure via Aura API
- BBH-03085: Unveiling Vulnerabilities: Loose Permissions in Salesforce Lightning Pose Data Security Threats ([misc](volumes/misc.md))

## tRPC API security research methodology
- BBH-03086: tRPC Security Research: Hunting for Vulnerabilities in Modern APIs ([misc](volumes/misc.md))

## Open redirect and content spoofing via URL parameter
- BBH-03087: Weird bug to steal users credentials ([misc](volumes/misc.md))

## IDN homograph host header injection in password reset
- BBH-03088: IDN Homograph Attack - Reborn of the Rare Case ([misc](volumes/misc.md))

## PaperCut WebDAV path traversal to RCE (CVE-2023-39143)
- BBH-03090: Writeup for CVE-2023-39143: PaperCut WebDAV Vulnerability ([misc](volumes/misc.md))

## Subscription price tampering via productType parameter
- BBH-03093: How I Earned My First Bug Bounty Reward of $600 ([misc](volumes/misc.md))

## AirDrop sender tracing via unsalted identifier hashes
- BBH-03094: Attack of the week: Airdrop tracing ([misc](volumes/misc.md))

## Payment verification bypass via dummy card in Apple ID signup
- BBH-03102: Bypassing Payments In Apple For Free Trails For Lifetime ([misc](volumes/misc.md))

## DoS via unbounded HTTP chunk extension parsing
- BBH-03104: HTTP Chunk Extension Processing Vulnerabilities ([misc](volumes/misc.md))

## Authentication coercion via UNC backup path
- BBH-03107: CVE-2023-50916: Authentication Coercion Vulnerability in Kyocera Device Manager ([misc](volumes/misc.md))

## Password vault theft via DPAPI-stored biometric key
- BBH-03117: Bitwarden Heist - How To Break Into Password Vaults Without Using Passwords ([misc](volumes/misc.md))

## RCE via SnakeYAML deserialization gadget
- BBH-03118: Panic!! At the YAML ([misc](volumes/misc.md))

## IoT garage door opener multiple vulnerabilities (cleartext password, SSID XSS, unauthenticated setup, cross-user API)
- BBH-03119: Genie Aladdin Connect Retrofit Garage Door Opener: Multiple Vulnerabilities ([misc](volumes/misc.md))

## OFBiz auth bypass via requirePasswordChange=Y
- BBH-03121: SonicWall Discovers Critical Apache OFBiz Zero-day -AuthBiz ([misc](volumes/misc.md))

## Multiple vulnerabilities in PandoraFMS Enterprise
- BBH-03123: Technical Advisory – Multiple Vulnerabilities in PandoraFMS Enterprise ([misc](volumes/misc.md))

## Unreal Engine Editor RCE via browser-to-localhost request
- BBH-03125: How I made 7K on Epic Games Bug Bounty ([misc](volumes/misc.md))

## Multiple reflected XSS in admin panel
- BBH-03127: Multiple RXSS ([misc](volumes/misc.md))

## Insecure TrustManager and HostnameVerifier found with CodeQL
- BBH-03128: Finding Insecure TrustManagers and Disabled Hostname Verification with CodeQL ([misc](volumes/misc.md))

## Full infrastructure compromise by chaining vulnerabilities
- BBH-03130: The ART of Chaining Vulnerabilities ([misc](volumes/misc.md))

## Ignition deserialization RCE (DoubleTrouble)
- BBH-03135: DoubleTrouble ([misc](volumes/misc.md))

## DHCP DNS spoofing in Active Directory
- BBH-03136: Weaponizing DHCP DNS Spoofing — A Hands-On Guide ([misc](volumes/misc.md))

## IDOR in video session API
- BBH-03142: How One Bug Scored Me Double Rewards! ([misc](volumes/misc.md))

## ISP router default password keygen and RCE
- BBH-03144: Hacking ISP CPE equipment: FiberHome ([misc](volumes/misc.md))

## QUIC path validation memory exhaustion DoS
- BBH-03145: Exploiting QUIC's Path Validation ([misc](volumes/misc.md))

## SSH prefix truncation (Terrapin)
- BBH-03146: Terrapin Attack ([misc](volumes/misc.md))

## SMTP smuggling email spoofing
- BBH-03148: SMTP Smuggling - Spoofing E-Mails Worldwide ([misc](volumes/misc.md))

## Outlook WAV codec RCE via ACM integer overflow
- BBH-03150: Pt 2 ([misc](volumes/misc.md))

## Unauthenticated rsync file read
- BBH-03157: One port can be a costly mistake | Attack The Rsync Service in a Private Program ([misc](volumes/misc.md))

## Microsoft 365 Direct Send spoofing
- BBH-03162: Spamming Microsoft 365 Like It’s 1995  ([misc](volumes/misc.md))

## Nagios XI multi-vulnerability audit
- BBH-03167: Technical Advisory – Multiple Vulnerabilities in Nagios XI ([misc](volumes/misc.md))

## Stored XSS to admin file read
- BBH-03172: Silverpeas App: Multiple CVEs leading to File Read on Server ([misc](volumes/misc.md))

## Leaked Auth0 credentials to Azure AD takeover
- BBH-03174: So you found Auth0 secrets, now what? ([misc](volumes/misc.md))

## PHP filter chain file wrapping (wrapwrap)
- BBH-03175: Introducing Wrapwrap: Using PHP Filters To Wrap A File With A Prefix And Suffix ([misc](volumes/misc.md))

## Admin panel takeover via default credentials and response manipulation
- BBH-03180: Unraveling The Story of Multiple Admin Panel Compromises ([misc](volumes/misc.md))

## DNS record spoofing via DHCP DNS Dynamic Updates
- BBH-03181: Spoofing DNS Records by Abusing DHCP DNS Dynamic Updates ([misc](volumes/misc.md))

## Split-second DNS rebinding in Chrome and Safari
- BBH-03183: Tricks for Reliable Split-Second DNS Rebinding in Chrome and Safari ([misc](volumes/misc.md))

## Burp Bambda filters for proxy history analysis
- BBH-03184: Writing Burp Bambda Filters Like a Boss ([misc](volumes/misc.md))

## Blind CSS exfiltration of unknown pages
- BBH-03186: Blind CSS Exfiltration: exfiltrate unknown web pages ([misc](volumes/misc.md))

## Multiple vulnerabilities in Extreme Networks ExtremeXOS
- BBH-03188: Multiple Vulnerabilities In Extreme Networks ExtremeXOS ([misc](volumes/misc.md))

## VSCode shell integration command injection (CVE-2023-24893)
- BBH-03190: It's not a Feature, It's a Vulnerability ([misc](volumes/misc.md))

## DNS rebinding to EC2 metadata via ZAP AJAX spider
- BBH-03192: We Hacked Ourselves With DNS Rebinding ([misc](volumes/misc.md))

## Laravel PHP gadget chain to RCE
- BBH-03196: Gadgets chain in Laravel ([misc](volumes/misc.md))

## Kaminsky DNS poisoning via CGNAPT port prediction
- BBH-03197: TRAP; RESET; POISON; - Taking over a country Kaminsky style ([misc](volumes/misc.md))

## WordPress PHP gadget chain to RCE
- BBH-03199: Gadgets chain in WordPress ([misc](volumes/misc.md))

## Unauthenticated Ray cluster takeover (RCE/SSRF/file read)
- BBH-03201: Ray, Versions 2.6.3, 2.8.0 ([misc](volumes/misc.md))

## Wallet audit — SSRF to AWS credentials
- BBH-03204: Zeal Wallet Browser Extension and Backend Security Audit Report (Q3 2023) ([misc](volumes/misc.md))

## Template injection to RCE via Magento wishlist sharing
- BBH-03207: Magento Template Engine, A Story Of CVE-2022-24086 ([misc](volumes/misc.md))

## macOS TCC bypass via SQLite debug logging
- BBH-03209: sqlol (CVE-2023-32422) - a macOS TCC bypass ([misc](volumes/misc.md))

## Unauthenticated live camera feed via exposed event stream
- BBH-03212: Tapping into a telecommunications company’s office cameras ([misc](volumes/misc.md))

## macOS TCC bypass via Metal env var and rename race
- BBH-03213: lateralus (CVE-2023-32407) - a macOS TCC bypass ([misc](volumes/misc.md))

## HTTP request smuggling to global cache poisoning and credential theft
- BBH-03214: HTTP is dead... Long live HTTP?! ([misc](volumes/misc.md))

## Markdown injection to RCE in VS Code extensions
- BBH-03216: Visual Studio Code Security: Markdown Vulnerabilities in Third-Party Extensions (2/3) ([misc](volumes/misc.md))

## Forged GitHub-signed commits via author regex bypass
- BBH-03217: Forging signed commits on GitHub ([misc](volumes/misc.md))

## BFLA and ghost membership in DigitalOcean Teams
- BBH-03219: Navigating the Sea, Exploiting DigitalOcean APIs ([misc](volumes/misc.md))

## Predicting Go math/rand via lagged Fibonacci state recovery
- BBH-03222: Attacking Go's Lagged Fibonacci Generator ([misc](volumes/misc.md))

## Multi-bug $7,000 chain on a single web application
- BBH-03227: $7000 Bounty on a Single Web Application ([misc](volumes/misc.md))

## Akamai request smuggling chained to F5 cache poisoning and NTLM theft
- BBH-03232: From Akamai to F5 to NTLM... with love. ([misc](volumes/misc.md))

## Citrix Bleed session token leak via snprintf over-read (CVE-2023-4966)
- BBH-03236: Citrix Bleed: Leaking Session Tokens with CVE-2023-4966 ([misc](volumes/misc.md))

## Orthanc RCE via DICOM polyglot config overwrite (CVE-2023-33466)
- BBH-03237: CVE-2023-33466 - Exploiting Healthcare Servers with Polyglot Files ([misc](volumes/misc.md))

## Address bar spoofing in Opera browsers
- BBH-03239: You Are Not Where You Think You Are, Opera Browsers Address Bar Spoofing Vulnerabilities ([misc](volumes/misc.md))

## Single-program 30-day hunt methodology and findings
- BBH-03241: $9240 Bounty in 30 days Hunt Challenge ([misc](volumes/misc.md))

## ListServ chained XSS/CSRF/DLL-hijack to admin and RCE
- BBH-03246: Technical Advisory: Vulnerabilities Identified within ListServ ([misc](volumes/misc.md))

## Client-side path traversal to one-click CSRF
- BBH-03248: Client Side Path Manipulation ([misc](volumes/misc.md))

## CasaOS auth bypass via X-Forwarded-For and empty JWT secret to RCE
- BBH-03250: Security Vulnerabilities in CasaOS ([misc](volumes/misc.md))

## macOS OTA update signature bypass to kernel code execution
- BBH-03251: The Nightmare of Apple's OTA Update: Bypassing the Signature Verification and Pwning the Kernel ([misc](volumes/misc.md))

## Missing authentication on exposed Cisco Telnet service
- BBH-03254: How can I obtain a $2k bounty solely based on curiosity? ([misc](volumes/misc.md))

## curl SOCKS5 heap overflow (CVE-2023-38545)
- BBH-03257: How I Made A Heap Overflow In Curl ([misc](volumes/misc.md))

## Doctrine/Symfony PHP POP chain to RCE
- BBH-03258: Finding A Pop Chain On A Common Symfony Bundle: Part 2 ([misc](volumes/misc.md))

## Tor user identification via persistent extension ID
- BBH-03259: Identify Tor user across browser restarts ([misc](volumes/misc.md))

## E2EE secure channel flaws in digital ID app
- BBH-03262: Reversing 'France Identité': the new French digital ID. ([misc](volumes/misc.md))

## Okta delegated auth and AD agent abuse
- BBH-03267: Okta for Red Teamers ([misc](volumes/misc.md))

## Sudo logrotate log-file flag to root via cron script overwrite
- BBH-03272: root with a single command: sudo logrotate ([misc](volumes/misc.md))

## ASP.NET TemplateParser null-byte type truncation to SharePoint RCE (CVE-2023-33160)
- BBH-03273: Exploiting ASP.NET TemplateParser — Part II: SharePoint (CVE-2023-33160) ([misc](volumes/misc.md))

## SMB over QUIC split size-field bypass to kernel memory exhaustion DoS (CVE-2023-24898)
- BBH-03275: A QUIC Shutdown: DoS Vulnerability in Windows Servers Running SMB over QUIC ([misc](volumes/misc.md))

## Windows theme _vrf.dll signature-check TOCTOU to SYSTEM via SMB share (CVE-2023-38146)
- BBH-03276: Getting SYSTEM on Windows in style ([misc](volumes/misc.md))

## GitHub Actions Pwn Request and workflow script injection in Microsoft repos
- BBH-03279: Long Live the Pwn Request: Hacking Microsoft GitHub Repositories and More ([misc](volumes/misc.md))

## Stale ADIDNS entry IP claim enabling RBCD/Shadow Credentials relay
- BBH-03283: Exploiting stale ADIDNS entries ([misc](volumes/misc.md))

## Xiaomi router multi-surface RCE — LuCI, smartcontroller, librsa and WAN broker-list injections
- BBH-03284: Rooting Xiaomi WiFi Routers ([misc](volumes/misc.md))

## ASP.NET TemplateParser gadget RCE in Sitecore
- BBH-03285: Exploiting ASP.NET TemplateParser — Part I: Sitecore (CVE-2023-35813) ([misc](volumes/misc.md))

## Anti-cheat handle race via object callback timing
- BBH-03289: Van1338: Design Flaw in Riot Vanguard: $6,000 ([misc](volumes/misc.md))

## Reflected XSS + SQLi chain to admin login
- BBH-03293: How 2 Cute Bugs offered me a reward of 650€ ([misc](volumes/misc.md))

## Reflected XSS credential theft in password manager
- BBH-03297: The Not So Pleasant Password Manager ([misc](volumes/misc.md))

## Exposed backup credentials lead to ISP root
- BBH-03299: From Oversight to Ownership: How I Discovered the Path to Root on ISP’s Multiple Servers ([misc](volumes/misc.md))

## Content-Type / charset confusion XSS
- BBH-03304: challenge writeup content-type shenanigans ([misc](volumes/misc.md))

## Okta post-exploitation via delegated auth and fake SAML IdP
- BBH-03309: Okta For Red Teamers ([misc](volumes/misc.md))

## Spring Kafka deserialization RCE via crafted header
- BBH-03314: PoC ([misc](volumes/misc.md))

## Hikvision intercom unauthenticated auth bypass and restricted-shell escape
- BBH-03316: Neighbourhood Watch - Hikvision Intercom Eavesdropping ([misc](volumes/misc.md))

## ncurses terminfo memory corruption via TERMINFO poisoning
- BBH-03318: Uncursing the ncurses: Memory corruption vulnerabilities found in library ([misc](volumes/misc.md))

## PHP POP chain in doctrine-bundle via weak typing
- BBH-03324: Finding A Pop Chain On A Common Symfony Bundle: Part 1 ([misc](volumes/misc.md))

## mXSS in Skiff webmail via post-sanitization DOM mutation
- BBH-03325: Code Vulnerabilities Put Skiff Emails at Risk ([misc](volumes/misc.md))

## MQTT QoS 2 memory-leak DoS (CVE-2023-28366)
- BBH-03326: From MQTT Fundamentals to CVE ([misc](volumes/misc.md))

## Repojacking via repo-creation/username-rename race condition
- BBH-03327: Persistent Threat: New Exploit Puts Thousands of GitHub Repositories and Millions of Users at Risk ([misc](volumes/misc.md))

## GCC stack-protector bypass on AArch64 dynamic allocations (CVE-2023-4039)
- BBH-03328: CVE-2023-4039: GCC's -fstack-protector fails to guard dynamic stack allocations on ARM64 ([misc](volumes/misc.md))

## Exposed .env credentials via unprotected hosting CNAME
- BBH-03333: Leaked Database and SMTP credentials through .env file ([misc](volumes/misc.md))

## Unauthenticated session-token disclosure via documented execservice endpoint
- BBH-03334: Hacking a Large Company in MINUTES by Reading Docs ([misc](volumes/misc.md))

## Unauthenticated Oracle dashboard exposed on public IP (Shodan recon)
- BBH-03337: How I got $$$ from AT&T ([misc](volumes/misc.md))

## Ivanti EPM unauthenticated RCE via BinaryFormatter deserialization (CVE-2023-28323)
- BBH-03339: Paranoids Vulnerability Research: Ivanti Issues Security Alert ([misc](volumes/misc.md))

## Hard-coded credentials in embedded device firmware
- BBH-03340: Back to the 90s: Fujitsu “IP series”  Real-time Video Transmission Gear Hard Coded Credentials ([misc](volumes/misc.md))

## Exposed .git directories leaking source code and secrets
- BBH-03344: 4,500 of the Top 1 Million Websites Leaked Source Code, Secrets ([misc](volumes/misc.md))

## Silver Certificate — forged AD certificates via NTAuthCertificates
- BBH-03346: From NTAuthCertificates to “Silver” Certificate ([misc](volumes/misc.md))

## LFI via URL parser differential in librsvg (CVE-2023-38633)
- BBH-03349: When URL parsers disagree (CVE-2023-38633) ([misc](volumes/misc.md))

## XSS in Proton Mail via mXSS and CSS blob-URL leak
- BBH-03351: Code Vulnerabilities Put Proton Mails at Risk ([misc](volumes/misc.md))

## AD GPO takeover via gPCFileSysPath spoofing and NTLM relaying
- BBH-03352: GPOddity: Exploiting Active Directory GPOs Through NTLM Relaying, And More! ([misc](volumes/misc.md))

## WAF bypass via origin IP and Host header
- BBH-03353: Bypass WAF by a simple trick gained $1000 bounty ([misc](volumes/misc.md))

## Information disclosure via Google dorking (exposed log files)
- BBH-03355: How I was able to find the P4 vulnerability in the United States Department of Agriculture by phone. ([misc](volumes/misc.md))

## IDOR in Facebook Groups Notes media via GraphQL mutation
- BBH-03356: How I could view any Facebook Groups Notes media, and they paid me a $10,000 ([misc](volumes/misc.md))

## Windows File History Service privilege escalation via manifest hijack
- BBH-03359: SSD Advisory – File History Service (FHSVC.DLL) Elevation Of Privilege ([misc](volumes/misc.md))

## Phishing via malicious VSCode extension (URI handler install)
- BBH-03360: Leveraging VSCode Extensions for Initial Access ([misc](volumes/misc.md))

## Jupyter auth token leak via CSPT + open redirect + Chromium bug
- BBH-03362: Leaking Jupyter instance auth token chaining CVE-2023-39968, CVE-2024-22421 and a chromium bug ([misc](volumes/misc.md))

## Moodle account takeover via self-XSS + OAuth login link
- BBH-03366: Playing Dominos with Moodle's Security (2/2) ([misc](volumes/misc.md))

## Blind file oracle in Flarum via avatar upload (php://filter)
- BBH-03367: Leaking File Contents with a Blind File Oracle in Flarum ([misc](volumes/misc.md))

## Report tampering by triage/staff roles
- BBH-03287: Staff and Triage can modify the initial post of a report ([misc](volumes/misc.md))

## Stored XSS in game NUI resource leading to mass client compromise
- BBH-03368: Hacking GTA V RP Servers Using Web Exploitation Techniques ([misc](volumes/misc.md))

## IoT camera physical-access root shell and RTSP backdoor account
- BBH-03373: Hacking a Tapo TC60 Camera ([misc](volumes/misc.md))

## Unauthenticated path traversal to plugin-upload RCE (CVE-2023-32315)
- BBH-03381: Exploitation of Openfire CVE-2023-32315 ([misc](volumes/misc.md))

## Unauthenticated folder creation chained to stored XSS to RCE (CVE-2023-30943)
- BBH-03383: Playing Dominos with Moodle's Security (1/2) ([misc](volumes/misc.md))

## Chrome extension message-passing trust failures across Google extensions
- BBH-03385: Google Extensions (Awarded $18833.7) ([misc](volumes/misc.md))

## SAMLjacking chained with poisoned SaaS tenant
- BBH-03388: SAMLjacking a poisoned tenant ([misc](volumes/misc.md))

## mTLS certificate-array confusion and certificate-field injection
- BBH-03389: mTLS: When certificate authentication is done wrong ([misc](volumes/misc.md))

## Istio egress bypass via setuid to UID 1337
- BBH-03392: Istio outboundTrafficPolicy Egress Control Bypass ([misc](volumes/misc.md))

## Account takeover via OTP response manipulation
- BBH-03396: From Revealing Emails to Taking Over Accounts (Hacking Telecom) ([misc](volumes/misc.md))

## SAP chained unauthenticated HTTP to root RCE (P4 + JNDI + Start Service)
- BBH-03403: Chained to hit: Discovering new vectors to gain remote and root access in SAP Enterprise Software ([misc](volumes/misc.md))

## Unauthenticated RCE via stack buffer overflow in Citrix NetScaler (CVE-2023-3519)
- BBH-03409: Finding and Exploiting Citrix NetScaler Buffer Overflow (CVE-2023-3519) (Part 3) ([misc](volumes/misc.md))

## Spring WebFlux auth bypass via slash-less path pattern (CVE-2023-34034)
- BBH-03412: Spring WebFlux – CVE-2023-34034 – Write-Up and Proof-of-Concept ([misc](volumes/misc.md))

## Redacted usernames disclosed in HackerOne PDF export
- BBH-03413: HackerOne redacted usernames disclosure in “Export as .pdf” feature ([misc](volumes/misc.md))

## HTML injection escalated to PII leak via UTF-7 charset spoofing
- BBH-03414: BBP Writeup Series #1 – Turning “useless” HTMLi on [REDACTED] into a P1 ([misc](volumes/misc.md))

## Loyalty platform account takeover via broken auth
- BBH-03421: Leaked Secrets and Unlimited Miles: Hacking the Largest Airline and Hotel Rewards Platform ([misc](volumes/misc.md))

## Evilginx AD FS phishing phishlet fix
- BBH-03422: Hook, Line, and Phishlet: Conquering AD FS with Evilginx ([misc](volumes/misc.md))

## Salesforce Email-to-Case sender verification bypass
- BBH-03423: “PhishForce” — Vulnerability Uncovered in Salesforce’s Email Services Exploited for Phishing Facebook Accounts In-The-Wild ([misc](volumes/misc.md))

## IIS short file name disclosure enumeration
- BBH-03426: Thirteen Years On: Advancing the Understanding of IIS Short File Name (SFN) Disclosure! ([misc](volumes/misc.md))

## Electron context isolation bypass to RCE in Microsoft Teams
- BBH-03427: How I Hacked Microsoft Teams and got $150,000 in Pwn2Own ([misc](volumes/misc.md))

## Cross-site frame counting leaks private GitHub repos
- BBH-03429: How Cross-Site Frame Counting Exposes Private Repositories On Github ([misc](volumes/misc.md))

## CSRF token exfiltration via HTML-over-the-wire frameworks
- BBH-03432: HTML Over the Wire ([misc](volumes/misc.md))

## SSRF via HTML parser differential (abruptly closed comment)
- BBH-03441: Opinions are like Bugs - Every Spec has one. ([misc](volumes/misc.md))

## CVE-2023-3519 SAML parser buffer overflow and detection oracle
- BBH-03442: Analysis of CVE-2023-3519 in Citrix ADC and NetScaler Gateway ([misc](volumes/misc.md))

## CVE-2023-3519 pre-auth RCE via /gwtest/formssso buffer overflow
- BBH-03443: Part 2 ([misc](volumes/misc.md))

## Admin panel bypass via device snapshot leaking serial number as password
- BBH-03446: How I was Able To Bypass The Admin Panel ([misc](volumes/misc.md))

## OpenMeetings account takeover to RCE via unexpected application state
- BBH-03456: A Twist in the Code: OpenMeetings Vulnerabilities through Unexpected Application State ([misc](volumes/misc.md))

## Lenovo System Update privilege escalation via writable installer directory
- BBH-03458: Lenovo Update Your Privileges ([misc](volumes/misc.md))

## CSP bypass via PHP output buffering
- BBH-03463: The Buffer Curse: A tale of unusual exploitation in Web Application ([misc](volumes/misc.md))

## Internal pentest chain from IPMI default credentials to domain compromise
- BBH-03465: PenTales: Old Vulns, New Tricks ([misc](volumes/misc.md))

## Full organisation compromise via vhost discovery and default Guacamole credentials
- BBH-03467: Let’s Go For Whole Company ([misc](volumes/misc.md))

## macOS first-name disclosure via mDNS timing from a browser
- BBH-03468: Demo: Brute-forcing a macOS user’s real name from a browser using mDNS ([misc](volumes/misc.md))

## MSRPC/DCERPC memory corruption via fuzzing (macOS and vCenter)
- BBH-03470: Uncovering weaknesses in Apple macOS and VMWare vCenter: 12 vulnerabilities in RPC implementation ([misc](volumes/misc.md))

## WMI lateral movement via performance counter DLL hijacking
- BBH-03473: Performance, Diagnostics, and WMI ([misc](volumes/misc.md))

## RCE in read-only Kubernetes pods (noexec bypass)
- BBH-03477: Executing Arbitrary Code & Executables in Read-Only FileSystems ([misc](volumes/misc.md))

## Java deserialization RCE via unauthenticated RMI (JMeter)
- BBH-03480: Exploiting JMeter via RMI ([misc](volumes/misc.md))

## Parcel tracking enumeration via sequential tracking numbers
- BBH-03481: All your parcel are belong to us – Talk at Troopers 2023 ([misc](volumes/misc.md))

## Account takeover via IDN homograph password reset + response manipulation
- BBH-03491: IDN Homograph Attack and Response Manipulation - The Rarest Case ([misc](volumes/misc.md))

## Google Search Appliance RCE via SNMP injection + file read
- BBH-03495: [REL] A Journey Into Hacking Google Search Appliance ([misc](volumes/misc.md))

## Windows Installer LPE via device-map MSI redirection
- BBH-03500: Windows Installer arbitrary content manipulation Elevation of Privilege (CVE-2020-0911) ([misc](volumes/misc.md))

## Cloud privilege escalation via Lambda auth trigger rewrite
- BBH-03504: Sometimes What Sounds Benign Can Bite You: An Unexpected Implication of Lambda Privileges ([misc](volumes/misc.md))

## Electron CSP bypass via auto-download and /proc/self/cwd
- BBH-03506: Linux local electron application script-src: self bypass ([misc](volumes/misc.md))

## PII disclosure via GraphQL collaborator query
- BBH-03508: Getting email address of any HackerOne user worth $7,500 ([misc](volumes/misc.md))

## Partial file read via PHP filter chain in chart proxy
- BBH-03509: Partial File Read in phpList <= 3.6.12 (CVE-2023-35834) ([misc](volumes/misc.md))

## NSIS uninstaller LPE via insecure temp directory
- BBH-03510: Technical Advisory – Nullsoft Scriptable Installer System (NSIS) – Insecure Temporary Directory Usage ([misc](volumes/misc.md))

## Nginx alias traversal via missing trailing slash
- BBH-03512: Hunting for Nginx Alias Traversals in the wild ([misc](volumes/misc.md))

## Auth bypass via trusted header in WooCommerce Payments
- BBH-03515: Patch Diffing CVE-2023-28121 to Compromise a WooCommerce ([misc](volumes/misc.md))

## WordPress user enumeration via REST API method override
- BBH-03517: How did I get 200$ with WordPress vulnerability!!! ([misc](volumes/misc.md))

## Cockpit CMS IDOR + CSRF to RCE chain
- BBH-03520: Multiple Vulnerabilities In Cockpit CMS <= V2.5.2 ([misc](volumes/misc.md))

## HP printer PostScript CFF stack overflow to RCE
- BBH-03528: Exploiting the HP Printer without the printer (Pwn2Own 2022) ([misc](volumes/misc.md))

## Broken access control on third-party integration endpoints
- BBH-03531: Weakness of Integration ([misc](volumes/misc.md))

## Finding Kaminsky-vulnerable DNS resolvers with Burp DNS Analyzer
- BBH-03540: DNS Analyzer - Finding DNS vulnerabilities with Burp Suite ([misc](volumes/misc.md))

## SQL injection via ORM query-builder misuse (Soko/Gentoo)
- BBH-03542: Why ORMs and Prepared Statements Can't (Always) Win ([misc](volumes/misc.md))

## Restricted SSH shell escape to root via chroothole (UCOPIA)
- BBH-03543: Multiple vulnerabilities in UCOPIA <= 6.0.7 (CVE-2022-44719 / CVE-2022-44720) ([misc](volumes/misc.md))

## Leaked-credential reuse via dark-web/CTI monitoring
- BBH-03550: Using Dark Web in Bug Bounty ([misc](volumes/misc.md))

## Self-XSS chained with clickjacking to account takeover (Scopely)
- BBH-03551: How I Hacked Scopely and Got $$$ ([misc](volumes/misc.md))

## Pre-auth SYSTEM shell via GINA embedded browser (ADSelfService Plus)
- BBH-03553: Pulling SYSTEM out of Windows GINA ([misc](volumes/misc.md))

## Auth bypass via OOB read in compressed admin protocol (Globalscape EFT)
- BBH-03557: Multiple Vulnerabilities in Fortra Globalscape EFT Administration Server [FIXED] ([misc](volumes/misc.md))

## Container confusion type confusion in the Linux kernel (uncontained)
- BBH-03560: UNCONTAINED: Uncovering Container Confusion in the Linux Kernel ([misc](volumes/misc.md))

## Stored XSS via spreadsheet upload
- BBH-03561: My first bounty on Synack Red Team ([misc](volumes/misc.md))

## Authenticated response caching leak via CDN
- BBH-03565: Leaking secrets through caching with Bunny CDN ([misc](volumes/misc.md))

## DLL hijacking via missing DLL in application directory
- BBH-03572: DLL Hijacking – Finding Vulnerabilities In pestudio 9.52 ([misc](volumes/misc.md))

## Heap overflow in HTTP chunk-size parsing (MiniDLNA)
- BBH-03573: chonked pt.1: minidlna 1.3.2 http chunk parsing heap overflow (cve-2023-33476) root cause analysis ([misc](volumes/misc.md))

## Broken access control via master ID 0
- BBH-03576: The Unexpected “0” Master ID for Account Data Manipulation ([misc](volumes/misc.md))

## Self-registration exposed 245,971 records on admin dashboard
- BBH-03577: How we tried to book a train ticket and ended up with a databreach with 245,000 records ([misc](volumes/misc.md))

## Unauthenticated RCE in FortiNAC via deserialization and command injection
- BBH-03579: FortiNAC - Just a few more RCEs ([misc](volumes/misc.md))

## HTTP parser inconsistencies leading to ACL bypass, SSRF and cache poisoning
- BBH-03580: Exploiting HTTP Parsers Inconsistencies ([misc](volumes/misc.md))

## OAuth token generation bypass via missing parameter check leading to account takeover
- BBH-03581: From Bug Bounty Hunter to Risk Analyst: My Cybersecurity Journey at Deloitte ([misc](volumes/misc.md))

## Proxy execution via Chromium/Electron command-line arguments
- BBH-03582: One Electron to Rule Them All ([misc](volumes/misc.md))

## Admin panel access via redirect handling flaw
- BBH-03583: Admin Panel Bypass without the credentials ([misc](volumes/misc.md))

## Admin panel takeover via brute-forceable weak password with client-side-only lockout
- BBH-03587: Pwning Admin Panel To Change Movie Ticket Prices at Disney ([misc](volumes/misc.md))

## Open redirect to silent app install via Galaxy Store deeplink
- BBH-03589: The Old, The New and The Bypass - One-click/Open-redirect to own Samsung S22 at Pwn2Own 2022 ([misc](volumes/misc.md))

## MOVEit Transfer SQLi to RCE via patch diffing
- BBH-03591: Patch Diffing Progress MOVEIt Transfer ([misc](volumes/misc.md))

## Bitwarden master password recovery from process memory
- BBH-03607: Hunting for Bitwarden master passwords stored in memory ([misc](volumes/misc.md))

## Exposed .git directory leaking source code and secrets
- BBH-03610: How I Hacked 100K+ Godaddy Users And Help To Secure For Free ([misc](volumes/misc.md))

## Client-side desync to XSS via Werkzeug request smuggling
- BBH-03612: Abusing Client-Side Desync on Werkzeug ([misc](volumes/misc.md))

## KeePass trigger abuse for full database extraction
- BBH-03613: KeePass Triggers Are Dead, Long Live KeePass Triggers! ([misc](volumes/misc.md))

## MSSQL ADSI linked server password retrieval
- BBH-03614: MSSQL linked servers: abusing ADSI for password retrieval ([misc](volumes/misc.md))

## M365 user enumeration via OneDrive URLs
- BBH-03615: OneDrive To Enum Them All ([misc](volumes/misc.md))

## Kanboard missing access control and stored XSS
- BBH-03619: Kanboard - Spraying Malicious Tasks Across all Projects ([misc](volumes/misc.md))

## macOS fontmover TCC bypass via patch-introduced flaws
- BBH-03621: CVE-2022-32902: Patch One Issue and Introduce Two ([misc](volumes/misc.md))

## Pass-the-hash via password-hash login (STARFACE PBX)
- BBH-03622: Storing Passwords - A Journey Of Common Pitfalls ([misc](volumes/misc.md))

## Delmia Apriso unsafe deserialization, SSRF and reflected XSS
- BBH-03623: Multiple vulnerabilities in Delmia Apriso 2017 to 2022 ([misc](volumes/misc.md))

## CSP bypass via DOM clobbering
- BBH-03625: Bypassing CSP via DOM clobbering ([misc](volumes/misc.md))

## Email spoofing via unauthenticated SMTP relay
- BBH-03626: Send email from anyone to any(user outlook Microsoft) ([misc](volumes/misc.md))

## IDOR leaking plaintext passwords via profile API
- BBH-03633: Critical vulnerability on TP-Link service or how I got 0$ ([misc](volumes/misc.md))

## HTTP request splitting via nginx misconfiguration
- BBH-03634: HTTP Request Splitting vulnerabilities exploitation ([misc](volumes/misc.md))

## Binary protocol reverse engineering for game cheating
- BBH-03639: Reverse Engineering Coin Hunt World’s Binary Protocol ([misc](volumes/misc.md))

## Unauthenticated RCE on Kramer VIA GO²
- BBH-03640: Kramer VIA GO² – Multiple issues ([misc](volumes/misc.md))

## Apache Commons-Text interpolator file disclosure and XXE
- BBH-03643: Vulnerabilities In Apache Commons-Text 1.10.0 ([misc](volumes/misc.md))

## macOS SIP bypass via systemmigrationd (Migraine)
- BBH-03644: New macOS vulnerability, Migraine, could bypass System Integrity Protection ([misc](volumes/misc.md))

## Exposed MongoExpress and unauthenticated Jenkins RCE via Censys
- BBH-03649: The 30000$ Bounty Affair. ([misc](volumes/misc.md))

## Full Active Directory compromise via ADCS ESC4 (pentest report)
- BBH-03650: Anonymised Penetration Test Report ([misc](volumes/misc.md))

## Telegram caller IP disclosure via STUN packets
- BBH-03651: Find out the IP address through a call to Telegram… ([misc](volumes/misc.md))

## GitLab unauthenticated arbitrary file read via nested-group path traversal
- BBH-03654: CVE-2023-2825 Analysis And Exploit ([misc](volumes/misc.md))

## Sonos One RCE via libsmb2 info leak and use-after-free
- BBH-03655: Exploiting The Sonos One Speaker Three Different Ways: A Pwn2Own Toronto Highlight ([misc](volumes/misc.md))

## NFC password sniffing on IoT device
- BBH-03658: Hacking my “smart” toothbrush ([misc](volumes/misc.md))

## HTTP request smuggling via Apache mod_proxy CRLF injection
- BBH-03666: CVE 2023 25690 - Proof of Concept ([misc](volumes/misc.md))

## Unauthenticated AEM admin console access
- BBH-03671: AEM Bug in Adobe ([misc](volumes/misc.md))

## Error-based SQL injection in AJAX endpoint
- BBH-03672: Exploiting SQL Error SQLSTATE[42000] To Own MariaDB of A Large Online Media Leader ([misc](volumes/misc.md))

## Invitation link disclosure via audit log
- BBH-03673: Why You Should Always Check The Audit Log [Medium] — $500 ([misc](volumes/misc.md))

## Official extension spoofing via name collision
- BBH-03676: Official extension spoofing attacks: when trusted add-ons are not so trusted ([misc](volumes/misc.md))

## Default credentials + unauthenticated backup disclosure on biometric device
- BBH-03680: How Misconfigured and Vulnerable Devices Could Expose Your Company to Physical and Cyber Threats ([misc](volumes/misc.md))

## Unauthenticated Zendesk API access via reverse proxy
- BBH-03681: A $1,000,000 bounty? The KuCoin User Information Leak ([misc](volumes/misc.md))

## Master password recovery from memory dump (CVE-2023-32784)
- BBH-03682: KeePass Master Password Exploit - CVE-2023-32784 - Proof Of Concept (POC) ([misc](volumes/misc.md))

## Arbitrary email forgery via unvalidated form settings
- BBH-03683: Arbitrary email forgery in Webflow ([misc](volumes/misc.md))

## DLL hijacking + format string to RCE in ARM RDP client
- BBH-03684: DLL Hijacking Strikes Back: Exploiting Windows on ARM RDP Client (CVE-2023-24905) ([misc](volumes/misc.md))

## LOLBINs in antivirus uninstallers
- BBH-03685: LOLBINed — Finding “LOLBINs” In AV Uninstallers ([misc](volumes/misc.md))

## DoS via web cache poisoning
- BBH-03687: Alternative link ([misc](volumes/misc.md))

## ADCS ESC5 privilege escalation from DA to EA
- BBH-03688: From DA to EA with ESC5 ([misc](volumes/misc.md))

## IoT buffer overflow via device name (FriendlyName)
- BBH-03692: ‘FriendlyName’ Buffer Overflow Vulnerability in Wemo Smart Plug V2 ([misc](volumes/misc.md))

## Teltonika RMS cloud takeover of industrial routers
- BBH-03695: Triple Threat: Breaking Teltonika Routers Three Ways ([misc](volumes/misc.md))

## macOS Gatekeeper bypass via File Quarantine evasion
- BBH-03696: Finding and reporting a Gatekeeper bypass exploit with help from Mac Monitor ([misc](volumes/misc.md))

## Linux kernel panic via IPv6 RPL routing header
- BBH-03697: Linux IPv6 "Route of Death" 0day ([misc](volumes/misc.md))

## Pimcore CSRF + SQLi + path traversal to RCE
- BBH-03698: Pimcore: One click, two security vulnerabilities ([misc](volumes/misc.md))

## TCC bypass via dylib injection into unhardened app
- BBH-03699: CVE-2023-26818 - Bypass TCC with Telegram in macOS ([misc](volumes/misc.md))

## RCE via chained logic bugs in game client
- BBH-03700: CS:GO: From Zero to 0-day ([misc](volumes/misc.md))

## Container image infection via registry compromise
- BBH-03701: Container security: Infecting images to establish backdoors ([misc](volumes/misc.md))

## Heap overflow in NetBIOS name parser (printer RCE)
- BBH-03702: The Printer Goes Brrrrr, Again! ([misc](volumes/misc.md))

## Price manipulation via encoded parameter reuse
- BBH-03704: Discovering a Hidden Security Loophole: Rent luxury Cars for a Single Dollar ([misc](volumes/misc.md))

## Undisclosed report exposure via PoC video scanning
- BBH-03705: Hacking HackerOne: How computer vision helped uncover hidden vulnerabilities? ([misc](volumes/misc.md))

## Chatbot conversation hijacking via pre-auth WebSocket stream
- BBH-03706: Rendezvous with a Chatbot: Chaining Contextual Risk Vulnerabilities ([misc](volumes/misc.md))

## XXE in EPP servers leading to ccTLD zone takeover
- BBH-03600: can I speak to your manager? hacking root EPP servers to take control of zones ([misc](volumes/misc.md))

## Konga auth bypass and privilege escalation chained to Kong Lua sandbox RCE
- BBH-03708: What is kong & why we’re relying on it ([misc](volumes/misc.md))

## Authenticated RCE in Pluck CMS via album image upload (CVE-2023-25828)
- BBH-03716: A deep-dive on Pluck CMS vulnerability CVE-2023-25828 ([misc](volumes/misc.md))

## Password hash extraction via sort-order oracle
- BBH-03718: Sorting Your Way to Stolen Passwords ([misc](volumes/misc.md))

## Stored XSS in Dynamics 365 via mixed-case javascript: scheme bypass
- BBH-03722: Size matters! When capital letters introduce vulnerabilities ([misc](volumes/misc.md))

## Local privilege escalation in CyberGhost VPN via OpenVPN command-line injection (CVE-2023-30237)
- BBH-03726: Bullied by Bugcrowd over Kape CyberGhost disclosure ([misc](volumes/misc.md))

## Free-credit abuse via phone-number normalisation bypass in OpenAI signup
- BBH-03731: OpenAI Allowed “Unlimited” Credit on New Accounts ([misc](volumes/misc.md))

## postMessage origin-validation bypass leaking user activity
- BBH-03732: Imperva Red Team Discovers Vulnerability in TikTok That Can Reveal User Activity and Information ([misc](volumes/misc.md))

## Default credentials on exposed Grafana dashboard
- BBH-03735: Accessing Admin Dashboard in 5 seconds: Hall of Fame. ([misc](volumes/misc.md))

## Privilege escalation via shared Databricks init scripts
- BBH-03739: Securing Databricks cluster init scripts ([misc](volumes/misc.md))

## Subscription payment bypass by deleting billing owner
- BBH-03740: How do I Bypass Payment when a Subscription ends so I don’t have to pay for my subscription ([misc](volumes/misc.md))

## Admin access via credentials leaked in Wayback Machine archives
- BBH-03747: Unauthorized access to the admin panel via leaked credentials on the WayBackMachine ([misc](volumes/misc.md))

## Router admin password disclosure via base64 cookie over HTTP
- BBH-03749: TENDA–N301-v6–(CVE-2023–29680,CVE-2023–29681) ([misc](volumes/misc.md))

## MFA bypass via alternate endpoint
- BBH-03751: Netflix — Bypassing Multi-Factor Authentication (MFA) ([misc](volumes/misc.md))

## CSP bypass via AngularJS script gadget
- BBH-03754: Ambushed by AngularJS: a hidden CSP bypass in Piwik PRO ([misc](volumes/misc.md))

## DNS rebinding and Local Network Access bypasses
- BBH-03757: State of DNS Rebinding in 2023 ([misc](volumes/misc.md))

## RDP credential theft on untrusted networks
- BBH-03762: Never Connect to RDP Servers Over Untrusted Networks ([misc](volumes/misc.md))

## SLP DoS amplification (CVE-2023-29552)
- BBH-03765: New high-severity vulnerability (CVE-2023-29552) discovered in the Service Location Protocol (SLP) ([misc](volumes/misc.md))
- BBH-03766: Curesec article ([misc](volumes/misc.md))

## Stored XSS via wrong Content-Type (CVE-2023-1434)
- BBH-03768: Odoo: Get your Content Type right, or else! ([misc](volumes/misc.md))

## Unauthenticated RCE via path traversal and zip-slip in Vocera Report Server
- BBH-03769: Vocera Report Server Pwnage ([misc](volumes/misc.md))

## MFA bypass via direct GlobalProtect gateway authentication
- BBH-03770: No Portals Needed ([misc](volumes/misc.md))

## GitHub token leak via Discord Rich Presence URL
- BBH-03771: Discord Rich Presence LeonardSSH.vscord ([misc](volumes/misc.md))

## Garmin Connect IQ VM escape and permission bypass
- BBH-03774: Compromising Garmin’s Sport Watches: A Deep Dive into GarminOS and its MonkeyC Virtual Machine ([misc](volumes/misc.md))

## BitLocker suspended-state decryption and laptop virtualisation
- BBH-03776: From BitLocker-Suspended to Virtual Machine ([misc](volumes/misc.md))

## XS-Leak deanonymisation via Skype attachment URLs
- BBH-03777: XS-Leak: Deanonymize Microsoft Skype Users by any 3rd-party websites ([misc](volumes/misc.md))

## macOS privilege escalation via fake PKG installer
- BBH-03779: CVE-2023-23525: Get Root via A Fake Installer ([misc](volumes/misc.md))

## Link-sharing protection bypass via .localhost suffix
- BBH-03782: Bypassing Link Sharing Protection in Messenger Kids Parent’s Control Feature | Meta Bug Bounty ([misc](volumes/misc.md))

## Origin IP disclosure via xmlrpc pingback, unauthenticated MongoDB takeover
- BBH-03787: How I hacked hackers in Voorivex Hunt Event ([misc](volumes/misc.md))

## Keycloak OAuth code session confusion leading to user impersonation
- BBH-03788: Vulnerability Spotlight: CVE-2023-0264 ([misc](volumes/misc.md))

## Platform rank manipulation via demo-program API submissions
- BBH-03789: How I Manipulated My Rank on the Bugcrowd Platform ([misc](volumes/misc.md))

## UDP spoofing of unauthenticated game commands (Mirror/KCP)
- BBH-03796: Impersonating Other Players with UDP Spoofing in Mirror ([misc](volumes/misc.md))

## Business logic: out-of-range product rating
- BBH-03797: Break the Logic: Playing with product ratings on a shopping site(600$) ([misc](volumes/misc.md))

## Strapi unauthenticated RCE via chained CVEs (auth bypass, SSTI, private-field leak)
- BBH-03801: Multiple Critical Vulnerabilities In Strapi Versions <=4.7.1 ([misc](volumes/misc.md))

## Keycloak impersonation via stolen session UUID
- BBH-03809: User impersonation via stolen UUID code in KeyCloak (CVE-2023-0264) ([misc](volumes/misc.md))

## SAML authentication bypass via XML signature wrapping
- BBH-03812: TOPdesk vulnerable to XML Signature Wrapping Attacks ([misc](volumes/misc.md))

## Printer root via exposed serial debug console
- BBH-03813: Rooting A Common-criteria Certified Printer To Improve Opsec ([misc](volumes/misc.md))

## chfn GECOS injection misrepresenting /etc/passwd
- BBH-03814: CVE-2023-29383: Abusing Linux chfn to Misrepresent /etc/passwd ([misc](volumes/misc.md))

## Remote memory leak via uninitialized session variable
- BBH-03815: SecurePwn Part 2: Leaking Remote Memory Contents (CVE-2023-22897) ([misc](volumes/misc.md))

## Stored XSS via PDF file upload
- BBH-03816: How ChatGPT helped me find a bug ([misc](volumes/misc.md))

## Unauthenticated path traversal to RCE in Schneider Control Expert
- BBH-03817: Losing control over Schneider's EcoStruxure Control Expert ([misc](volumes/misc.md))

## Java code execution under modern JDK restrictions
- BBH-03818: Java Exploitation Restrictions in Modern JDK Times ([misc](volumes/misc.md))

## SecurePoint UTM authentication bypass via leaked sessionId
- BBH-03819: SecurePwn Part 1: Bypassing SecurePoint UTM’s Authentication (CVE-2023-22620) ([misc](volumes/misc.md))

## Path traversal in schedule export leading to RCE via .pth hook
- BBH-03820: Pretalx Vulnerabilities: How to get accepted at every conference ([misc](volumes/misc.md))

## Ghostscript BCPEncode heap overflow to sandbox-escape RCE
- BBH-03821: Shell in the Ghost: Ghostscript CVE-2023-28879 writeup ([misc](volumes/misc.md))

## AUR package hijack via GitHub repo jacking
- BBH-03824: Hijacking Arch Linux Packages by Repo Jacking GitHub Repositories ([misc](volumes/misc.md))

## Account takeover via password-reset parameter tampering
- BBH-03827: How I was able to change password of any corporate user ([misc](volumes/misc.md))

## Auth token theft via misconfigured Android WebView
- BBH-03828: Steal authentication token with one-click on misconfigured WebView. ([misc](volumes/misc.md))

## SQL wildcard DoS via crafted filename
- BBH-03829: SQL Wildcard DoS - Hang Till Death ([misc](volumes/misc.md))

## ImageMagick heap buffer overflow found by AFL++ fuzzing
- BBH-03831: CVE-2023-1906 - Heap-based Buffer Overflow in ImageMagick ([misc](volumes/misc.md))

## SharePoint WebPart property traversal information disclosure
- BBH-03832: SharePoint Webpart Property Traversal Vulnerability Analysis (CVE-2022–38053, CVE-2023–21742, CVE-2023–21717) ([misc](volumes/misc.md))

## JSON.parse code execution via Unicode format-control parser differential
- BBH-03833: A web security story from 2008: silently securing JSON.parse ([misc](volumes/misc.md))

## Tinder paywall bypass via IDOR on likes API
- BBH-03835: Let me Unmask my next 👻 ([misc](volumes/misc.md))

## Local privilege escalation via bash privileged mode in setuid binaries
- BBH-03837: Bash Privileged-mode Vulnerabilities In Parallels Desktop And CDPATH Handling In MacOS ([misc](volumes/misc.md))

## Blind XSS and Log4j via insecure exception logging
- BBH-03839: Exploiting insecure exception logging ([misc](volumes/misc.md))

## Chromium DevTools takeover via embedded /json/version (CVE-2023-0704)
- BBH-03840: Discovering Headroll (CVE-2023–0704) in Chromium ([misc](volumes/misc.md))

## Unquoted search path privilege escalation in Microsoft Intune
- BBH-03841: Microsoft Intune, Version 1.55.48.0 Advisory ([misc](volumes/misc.md))

## Unquoted search path in Windows Task Scheduler via environment variable (CVE-2023-21541)
- BBH-03842: Windows Task Scheduler Application, Version 19044.1706 Advisory ([misc](volumes/misc.md))

## Post-account takeover via dual IdP registration (Tesla)
- BBH-03844: Alternative link ([misc](volumes/misc.md))

## SSRF to cloud metadata via URL-testing app
- BBH-03847: Holiday Hunting With Aquatone ([misc](volumes/misc.md))

## Reflected XSS via URL-encoded payload
- BBH-03853: Let’s Hack Citizens Bank ([misc](volumes/misc.md))

## Java UTF-8 encoding hash collision
- BBH-03856: Beware of Java's String.getBytes ([misc](volumes/misc.md))

## Protected Users bypass via RID 500 account
- BBH-03857: Protected Users: you thought you were safe uh? ([misc](volumes/misc.md))

## aCropalypse detection via blind-spot analysis
- BBH-03862: How to avoid the aCropalypse ([misc](volumes/misc.md))

## Admin panel takeover via localStorage role tampering
- BBH-03868: Hacking Admin Panel & Getting free subscription ([misc](volumes/misc.md))

## Azure AD Temporary Access Pass abuse
- BBH-03871: I’d TAP That Pass ([misc](volumes/misc.md))

## Visual Studio initial access via malicious project
- BBH-03874: Attacking Visual Studio for Initial Access ([misc](volumes/misc.md))

## WordPress plugin broken access control
- BBH-03875: High severity vulnerability fixed in WordPress Elementor Pro plugin. ([misc](volumes/misc.md))

## Internal pentest — vCenter CVE to domain admin
- BBH-03887: Finding Initial Access on a real life Penetration Test ([misc](volumes/misc.md))

## Exploit chain — LFI and pkexec to root
- BBH-03889: Getting Root - A Technical Walkthrough ([misc](volumes/misc.md))

## Authorization bypass via semicolon in path
- BBH-03891: Improper Privilege Management in Grails Spring Security Core <= 5.1.0 (CVE-2022-41923) ([misc](volumes/misc.md))

## PHP filter-chain error-based file read
- BBH-03892: PHP Filter Chains: File Read From Error-based Oracle ([misc](volumes/misc.md))

## MSI repair rollback arbitrary file delete (SYSTEM)
- BBH-03893: Windows Installer EOP (CVE-2023-21800) ([misc](volumes/misc.md))

## Parallels Toolgate guest-to-host arbitrary file write
- BBH-03896: Parallels Desktop Toolgate Vulnerability ([misc](volumes/misc.md))

## Unauthenticated IDOR — credit card statement disclosure
- BBH-03897: Credit card statement disclosure vulnerability in Viseca's eXpense portal ([misc](volumes/misc.md))

## JMX RCE via StandardMBean and RequiredModelMBean
- BBH-03898: JMX Exploitation Revisited ([misc](volumes/misc.md))

## aCropalypse truncated PNG recovery
- BBH-03900: Exploiting aCropalypse: Recovering Truncated PNGs ([misc](volumes/misc.md))

## OpenSIPS security audit findings
- BBH-03903: OpenSIPS Security Audit Report is fully disclosed and out there ([misc](volumes/misc.md))

## PPL bypass via COM type confusion
- BBH-03905: Bypassing PPL in Userland (again) ([misc](volumes/misc.md))

## Chained account takeover via predictable token and OTP bypass
- BBH-03908: How I chained multiple High-impact vulnerabilities to create a critical one. ([misc](volumes/misc.md))

## Stale Creator Studio access after account sale
- BBH-03910: Facebook Creator Studio Misconfiguration $$$$ ([misc](volumes/misc.md))

## Chess.com clock and puzzle cheating via parameter tampering
- BBH-03911: CHECKMATE ([misc](volumes/misc.md))

## PostgreSQL UDF RCE bypassing AV and firewall
- BBH-03914: Emotional Rollercoaster: A Unique Case Study of Bypassing Antivirus and Firewall by Abusing PostgreSQL ([misc](volumes/misc.md))

## AD external trust transitivity bypass
- BBH-03918: AD Security Research: Breaking Trust Transitivity ([misc](volumes/misc.md))

## OOB read/write in TPM 2.0 reference implementation
- BBH-03923: Vulnerabilities in the TPM 2.0 reference implementation code ([misc](volumes/misc.md))

## Stealer-log credential exposure via browser storage
- BBH-03925: Your Browser is Not a Safe Space ([misc](volumes/misc.md))

## Unauthenticated cleartext credential theft via Veeam WCF service
- BBH-03928: Veeam Backup and Replication CVE-2023-27532 Deep Dive ([misc](volumes/misc.md))

## Missing authorization check in Google manual actions API
- BBH-03929: The Time I Hacked Google’s Manual Actions Database ([misc](volumes/misc.md))

## Unauthenticated contact database dump via SQL LIKE wildcard
- BBH-03931: Dolibarr : unauthenticated contacts database theft ([misc](volumes/misc.md))

## Agent and client XSS in Google CCAI (UJET)
- BBH-03934: CCAI ([misc](volumes/misc.md))

## Reclaimable deleted business URL (subdomain takeover)
- BBH-03938: Bugging Out: My Experience of Earning $300 for Reporting an Unexpected Bug ([misc](volumes/misc.md))

## Default credentials on exposed Grafana (Sony)
- BBH-03940: Default Credentials on Sony- Swag Time ([misc](volumes/misc.md))

## Login lockout bypass via alternate auth endpoint
- BBH-03944: Wait Time Bypass for fun and Profit ([misc](volumes/misc.md))

## Akuvox E11 smart intercom — 13 vulns, RCE and camera/mic takeover
- BBH-03948: The Silent Spy Among Us: Modern Attacks Against Smart Intercoms ([misc](volumes/misc.md))

## Hard-coded Super Admin credentials in exposed .NET DLL
- BBH-03953: The story of becoming a Super Admin ([misc](volumes/misc.md))

## GitHub Codespace secrets via Security Advisory private fork
- BBH-03955: Unauthorized access to Codespace secrets in GitHub ([misc](volumes/misc.md))

## Unsafe NSKeyedUnarchiver deserialization in App Center SDK
- BBH-03958: Feeding Tasty Objects to Visual Studio's App Center SDK for Apple ([misc](volumes/misc.md))

## Path.Combine arbitrary file read/write in .NET web services
- BBH-03959: Attacking .NET Web Services ([misc](volumes/misc.md))

## MEGA RSA key recovery via ECB oracle
- BBH-03960: Caveat Implementor! Key Recovery Attacks on MEGA ([misc](volumes/misc.md))

## SHA-3 Keccak integer overflow buffer overflow
- BBH-03961: A Vulnerability in Implementations of SHA-3, SHAKE, EdDSA, and Other NIST-Approved Algorithms ([misc](volumes/misc.md))

## Word RTF font table heap corruption
- BBH-03971: Microsoft Word RTF Font Table Heap Corruption ([misc](volumes/misc.md))

## Broken access control via stale role after downgrade
- BBH-03973: 30-Minute Heist: How I Bagged a $1500 Bounty in Just few Minutes! ([misc](volumes/misc.md))

## Open redirect via parser differential in Rails safe-redirect
- BBH-03977: Bypassing Safe-Redirect in Rails 7.0 ([misc](volumes/misc.md))

## DataHub audit — auth bypass cluster (SSRF, JWT, impersonation, JSON injection)
- BBH-03978: GitHub Security Lab audited DataHub: Here’s what they found ([misc](volumes/misc.md))

## NFT theft via animation_url iframe and wallet postMessage spoofing
- BBH-03981: How Your NFTs Could Have Been Stolen in Just One Click ([misc](volumes/misc.md))

## Paid plan unlock via client-side response manipulation
- BBH-03982: Upgrade plan from Free to Paid via Response Manipulation ([misc](volumes/misc.md))

## Browser use-after-free via CSS rule manipulation (DSi Opera)
- BBH-03986: Hacking the Nintendo DSi Browser ([misc](volumes/misc.md))

## WDAC/AppLocker bypass via .NET remoting deserialization in addinprocess.exe
- BBH-03991: Introducing Aladdin ([misc](volumes/misc.md))

## Gradescope autograder RCE and grade tampering
- BBH-04000: A student's dream: hacking (then fixing) Gradescope's autograder ([misc](volumes/misc.md))

## No rate limit on login (brute force)
- BBH-04002: My First Un-Expected $$$$ Digit Bounty for an Un-Expected Vulnerability ([misc](volumes/misc.md))

## RCE via malicious Maven pom.xml
- BBH-04003: Abusing Maven’s pom.xml ([misc](volumes/misc.md))

## VMware Workspace ONE Access post-auth RCE via script engine injection
- BBH-04004: VMware Workspace One Access ([misc](volumes/misc.md))

## BLE relay attack on Tesla PhoneKey
- BBH-04007: Grand Theft Auto - A peek of BLE relay attack ([misc](volumes/misc.md))

## Reflected XSS via successRedirect parameter
- BBH-04013: How I got a $2000 bounty with RXSS ([misc](volumes/misc.md))
- BBH-04014: Alternative link ([misc](volumes/misc.md))

## Shell from a restricted browser via file protocol and file picker
- BBH-04016: Give me a browser, I’ll give you a Shell ([misc](volumes/misc.md))

## Unauthenticated Kerberoasting via CVE-2022-33679
- BBH-04018: From CVE-2022-33679 to Unauthenticated Kerberoasting ([misc](volumes/misc.md))

## draw.io SSRF and OAuth token leak
- BBH-04020: draw.io CVEs ([misc](volumes/misc.md))

## Azure account takeover via DOM XSS in Cosmos DB Explorer
- BBH-04023: Alternative link ([misc](volumes/misc.md))

## Hardcoded Stripe keys exposed via JavaScript source maps
- BBH-04024: Little bug, Big impact. 25k bounty ([misc](volumes/misc.md))

## VSCode Webview localResourceRoots bypass
- BBH-04026: Escaping well-configured VSCode extensions (for profit) ([misc](volumes/misc.md))

## Decoding a binary WebSocket protocol (BlazorPack) for interception
- BBH-04033: Decoding BlazorPack ([misc](volumes/misc.md))

## Exposed database credentials via GitHub dorking
- BBH-04034: How I got into Nokia HOF in 5 Mins ([misc](volumes/misc.md))

## SQL injection and constraint bypass via trusted-dependency assumptions (Feathers/Sequelize/Socket.IO)
- BBH-04037: Vulnerability write-up - "Dangerous assumptions" ([misc](volumes/misc.md))

## DoS via emoji flood in Gitea issue comments
- BBH-04039: With a single request, you can kill any Gitea server ([misc](volumes/misc.md))

## RCE via zip parameter injection in Dell vApp Manager log download
- BBH-04044: Multiple vulnerabilities in Dell Unisphere for PowerMax vApp, VASA Provider vApp and Solutions Enabler vApp CVE-2022-45103 / CVE-2022-45104 ([misc](volumes/misc.md))

## RCE via Zip Slip in Zimbra mboximport (CVE-2022-37042)
- BBH-04046: What the Vuln: Zimbra ([misc](volumes/misc.md))

## Patch-diffing ClamAV: XXE in DMG parsing and HFS+ heap overflow
- BBH-04047: ClamAV Critical Patch Review ([misc](volumes/misc.md))

## Nokia BTS unauthenticated AaShell file read and privilege escalation
- BBH-04048: Multiple vulnerabilities in Nokia BTS Airscale ASIKA ([misc](volumes/misc.md))

## VSCode Webview escape via misconfigured extensions
- BBH-04050: Escaping misconfigured VSCode extensions ([misc](volumes/misc.md))

## WAF bypass via injected Content-Encoding header
- BBH-04051: Bypassing Akamai’s Web Application Firewall Using an Injected Content-Encoding Header ([misc](volumes/misc.md))

## Sarathi Parivahan broken access control and admin takeover via OTP brute-force
- BBH-04053: Exposing 185M+ Indians’ Personal Information and much more ([misc](volumes/misc.md))

## Slack invite-accept bypass via role change
- BBH-04055: [1500$ Worth — Slack] vulnerability, bypass invite accept process ([misc](volumes/misc.md))

## Disabling ClamAV as unprivileged user via world-writable socket
- BBH-04057: Disabling ClamAV as an Unprivileged User ([misc](volumes/misc.md))

## Reversed money transfer via swapped reference numbers
- BBH-04062: The Inside Story of Finding a Reverse Transaction Vulnerability in a Financial Application ([misc](volumes/misc.md))

## SysLink href injection to RCE in Windows Contacts
- BBH-04070: Microsoft Windows Contacts (VCF/Contact/LDAP) syslink control href attribute escape vulnerability (CVE-2022-44666) (0day). ([misc](volumes/misc.md))

## HTML injection via unfiltered name fields
- BBH-04072: I Got United Nation’s Hall Of Fame With This Simple Technique! ([misc](volumes/misc.md))

## Assumed breach assessment to cloud takeover
- BBH-04073: Assumed Breach Assessment Case Study: Uncovering WeSecureApp’s Approach ([misc](volumes/misc.md))

## Empty HTTP header name rejection in HAProxy
- BBH-04074: http: properly reject empty http header field names ([misc](volumes/misc.md))

## osTicket injection flaws chained to admin takeover
- BBH-04075: Securing Open-Source Solutions: A Study of osTicket Vulnerabilities ([misc](volumes/misc.md))

## CLI argv fuzzing finds libcurl memory corruption
- BBH-04076: cURL audit: How a joke led to significant findings ([misc](volumes/misc.md))

## Windows LPE via missing-DLL hijacking in a SYSTEM service
- BBH-04077: LPE via StorSvc ([misc](volumes/misc.md))

## Unauthenticated RCE in Netatalk DSI via heap overflow
- BBH-04083: Exploiting A Remote Heap Overflow With A Custom TCP Stack ([misc](volumes/misc.md))

## macOS TCC location services bypass via disk-image mount
- BBH-04084: CVE-2022-22655 - TCC - Location Services Bypass ([misc](volumes/misc.md))

## Zip bomb denial of service via unchecked archive extraction
- BBH-04085: Zip bomb attack ([misc](volumes/misc.md))

## Account takeover via username recycling and stale sessions
- BBH-04091: We Hacked GitHub for a Month: Here’s What We Found ([misc](volumes/misc.md))

## NTLM context-swap LPE to SYSTEM (LocalPotato)
- BBH-04094: LocalPotato - When Swapping The Context Leads You To SYSTEM ([misc](volumes/misc.md))

## NTLM local-auth context swap to SYSTEM (LocalPotato)
- BBH-04095: Alternative link ([misc](volumes/misc.md))

## Avast AV sandbox escape chain to SYSTEM AmPPL
- BBH-04098: Elevation of privileges from Everyone through Avast Sandbox to System AmPPL (CVE-2021-45335, CVE-2021-45336 and CVE-2021-45337) ([misc](volumes/misc.md))

## SaltStack misconfiguration and Jinja reactor injection to master RCE
- BBH-04099: A-Salt: attacking SaltStack ([misc](volumes/misc.md))

## Java Random seed recovery via RandomStringUtils outputs
- BBH-04100: Cracking The Odd Case Of Randomness In Java ([misc](volumes/misc.md))

## Telerik UI dialog handler encryption oracle to RCE
- BBH-04101: How I got $$$$ Bounty within 5 mins ([misc](volumes/misc.md))

## Default credentials on IBM AS/400 Profound UI
- BBH-04103: Exploits Explained: Default Credentials Still a Problem Today ([misc](volumes/misc.md))

## Rebuilding a Nessus RPC exploit from packet captures
- BBH-04104: Exploit Development – A Sincere Form of Flattery ([misc](volumes/misc.md))

## Account takeover via chained open redirect, clickjacking and CSRF
- BBH-04106: Chaining Bugs to get my First Bug Bounty ([misc](volumes/misc.md))

## RCE via outdated V8 in Dota 2 custom game modes
- BBH-04108: Dota 2 Under Attack: How a V8 Bug Was Exploited in the Game ([misc](volumes/misc.md))

## KeePass plugin cache DLL hijacking
- BBH-04113: Post-Exploitation: Abusing the KeePass Plugin Cache ([misc](volumes/misc.md))

## Authentication bypass via JWT generation endpoint (Toyota GSPIMS)
- BBH-04116: Hacking into Toyota’s global supplier management network ([misc](volumes/misc.md))

## Unauthenticated RCE via Java deserialization in GoAnywhere MFT license servlet
- BBH-04119: GoAnywhere MFT - A Forgotten Bug ([misc](volumes/misc.md))

## HTML injection via Referer, IDOR team delete, reflected XSS
- BBH-04128: Play with Google, Twitter, Apple, Dell ([misc](volumes/misc.md))

## RCE via exposed JMX over RMI (Beanshooter Tonka bean)
- BBH-04136: Exploits Explained: Java JMX’s Exploitation Problems and Resolutions ([misc](volumes/misc.md))

## ImageMagick PNG tEXt profile DoS and file leak
- BBH-04139: ImageMagick: The hidden vulnerability behind your online images ([misc](volumes/misc.md))

## Blind format string in F5 BIG-IP SOAP interface
- BBH-04142: CVE-2023-22374: F5 BIG-IP Format String Vulnerability ([misc](volumes/misc.md))

## Remote DoS via Wininit RPC cache bypass
- BBH-04147: Can't Wait to Shut You Down — Remote DoS Using Wininit.exe ([misc](volumes/misc.md))

## Registration email validation bypass via subdomain suffix
- BBH-04149: How I bypassed the registration validation and logged-in with the company email ([misc](volumes/misc.md))

## Cache poisoning via X-Forwarded-Scheme header
- BBH-04150: How i hacked all Zendesk sites 265,000 site by one line ([misc](volumes/misc.md))

## IDOR via sequential order ID in PDF export
- BBH-04153: The 100+ Million Person Data Disclosure ([misc](volumes/misc.md))

## Authenticated Twig template injection RCE in Froxlor admin theme
- BBH-04160: Exploit ([misc](volumes/misc.md))

## PHP built-in server source disclosure via pipelined requests
- BBH-04164: PHP Development Server <= 7.4.21 - Remote Source Disclosure ([misc](volumes/misc.md))

## Facebook page admin disclosure via Messenger Instant Games session
- BBH-04165: Disclosing Facebook page admins by playing a game ([misc](volumes/misc.md))

## MuJS use-after-free RCE via Object.getOwnPropertyDescriptor
- BBH-04163: CVE-2022-44789 ([misc](volumes/misc.md))

## OGNL sandbox bypass in Struts and Confluence
- BBH-04166: Bypassing OGNL sandboxes for fun and charities ([misc](volumes/misc.md))

## Kamailio exec module command injection
- BBH-04170: Kamailio’s exec module considered harmful ([misc](volumes/misc.md))

## Custom SOCKS proxy with client certificate
- BBH-04174: Jumping into SOCKS ([misc](volumes/misc.md))

## Docmosis Tornado RCE and auth bypass
- BBH-04176: Using 0days to Protect the United Nations ([misc](volumes/misc.md))

## .NET Remoting deserialization RCE
- BBH-04178: CVE from 2018 Strikes Again ([misc](volumes/misc.md))

## OAuth preregistration IDOR and account takeover
- BBH-04180: How i Hacked Scopely with “Sign in with Google” ([misc](volumes/misc.md))

## Signal Desktop attachment cache abuse
- BBH-04181: CVE-2023-24068 && CVE-2023-24069: Abusing Signal Desktop Client for fun and for Espionage ([misc](volumes/misc.md))

## ManageEngine ADSelfService Plus command injection and access control
- BBH-04187: Vulnerabilities in ManageEngine ADSelfService Plus 6.1 build 6117 ([misc](volumes/misc.md))

## Samsung Galaxy Store exported activity and WebView filter bypass
- BBH-04190: Technical Advisory – Multiple Vulnerabilities in the Galaxy App Store (CVE-2023-21433, CVE-2023-21434) ([misc](volumes/misc.md))

## CDE dtprintinfo printer name injection to root
- BBH-04199: Nothing new under the Sun – Discovering and exploiting a CDE bug chain ([misc](volumes/misc.md))

## Markdown parser polynomial DoS (MarkDownTime)
- BBH-04200: The MarkdownTime Vulnerability: How to Avoid This DoS Attack on Business Critical Services ([misc](volumes/misc.md))

## Backup archive leak via predictable filenames
- BBH-04201: How I identified and reported vulnerabilities in Oracle and the rewards of responsible disclosure:From Backup Leak to Hall of Fame ([misc](volumes/misc.md))

## Sudoedit privilege escalation via EDITOR argument injection
- BBH-04202: Sudoedit bypass in Sudo <= 1.9.12p1 (CVE-2023-22809) ([misc](volumes/misc.md))

## Git source audit heap-overflow findings
- BBH-04204: Security Audit of Git ([misc](volumes/misc.md))

## Centreon MAP authentication bypass and Actuator heapdump leak
- BBH-04206: Centreon map vulnerability ([misc](volumes/misc.md))

## WAGO unauthenticated configuration export
- BBH-04210: Unauthenticated Configuration Export in Multiple WAGO Products ([misc](volumes/misc.md))

## PostgREST table and column enumeration leading to database exfiltration
- BBH-04214: thisclosed_#2 - PostgreSQL Database Exfiltration through the abuse of PostgREST requests ([misc](volumes/misc.md))

## .pkg signature bypass via xar offset truncation
- BBH-04221: Bad things come in large packages: .pkg signature verification bypass on macOS ([misc](volumes/misc.md))

## Hidden DER entitlements via parser traversal differential
- BBH-04223: DER Entitlements: The (Brief) Return of the Psychic Paper ([misc](volumes/misc.md))

## Symlink following file theft in Chrome file input
- BBH-04225: Google Chrome “SymStealer” Vulnerability: How to Protect Your Files from Being Stolen ([misc](volumes/misc.md))

## Firefox macOS download warning bypass via .atloc/.ftploc
- BBH-04226: SSD Advisory – MacOS Mozilla Firefox Download Protections Were Bypassed By .atloc / .ftploc Files ([misc](volumes/misc.md))

## Client-side path manipulation redirecting authenticated POST (one-click CSRF)
- BBH-04228: Practical Example Of Client Side Path Manipulation ([misc](volumes/misc.md))

## Year-in-review multi-finding roundup
- BBH-04229: “2022: A Year of Fascinating Discoveries” ([misc](volumes/misc.md))

## Blind XSS planted in LinkedIn profile firing on security researchers
- BBH-04231: Hacking Hackers for fun and profit ([misc](volumes/misc.md))

## Forced follow via IDOR in accept-follow mutation
- BBH-04233: Meta Quest: Attacker could make any Oculus user to follow (subscribe) him without any approval ([misc](volumes/misc.md))

## Payment bypass via response manipulation
- BBH-04237: The Bug That Kept On Giving :: PaymentBypass :: QR CODE ([misc](volumes/misc.md))
- BBH-04310: The Bug That Kept On Giving :: PaymentBypass :: Response Manipulation ([misc](volumes/misc.md))

## Auth bypass via forgotten-password page and SSRF via proxy endpoint
- BBH-04245: CVE-2022-25026 & CVE-2022-25027: Vulnerabilities in Rocket TRUfusion Enterprise ([misc](volumes/misc.md))

## Automotive API and SSO vulnerabilities
- BBH-04247: Web Hackers vs. The Auto Industry: Critical Vulnerabilities in Ferrari, BMW, Rolls Royce, Porsche, and More ([misc](volumes/misc.md))

## Fetch diversion / client-side path traversal
- BBH-04248: Fetch Diversion ([misc](volumes/misc.md))

## Default credentials on authenticated subdomain
- BBH-04250: Access to page with default credentials that require authenticate $$$. ([misc](volumes/misc.md))

## Payment bypass via spoofed loopback header
- BBH-04256: Bypass Premium Account Payment (GetPocket) ([misc](volumes/misc.md))

## Brand impersonation via broken link hijacking
- BBH-04257: $500 in 5 minutes ([misc](volumes/misc.md))

## API signing bypass via Frida key extraction and Burp re-signing
- BBH-04264: Getting Secret Key to Building Custom Burp Extension ([misc](volumes/misc.md))

## Exposed internal dashboard found via Censys
- BBH-04265: Feedback Analyzer Exploitation ([misc](volumes/misc.md))

## LDAP anonymous bind exposing internal directory
- BBH-04267: LDAP anonymous login story of my 3 simple P3 findings ([misc](volumes/misc.md))

## AWS Cognito misconfigurations leading to unauthenticated AWS access and account takeover
- BBH-04268: Hunting for Amazon Cognito Security misconfigurations ([misc](volumes/misc.md))

## Exchange OWASSRF + TabShell RCE chain
- BBH-04272: The OWASSRF + TabShell exploit chain ([misc](volumes/misc.md))

## Google Home account-linking wiretap via unauthenticated local API
- BBH-04273: Turning Google smart speakers into wiretaps for $100k ([misc](volumes/misc.md))

## Auth-bypass redirect + LFI/SQLi/RCE chain in NetSUS/Kinobi
- BBH-04274: How I found multiple critical bugs in Red Bull ([misc](volumes/misc.md))

## Outlook link-preview stored XSS to credential phishing
- BBH-04275: Uncovering a Bug I Found in Outlook: How Could an Account Has Been Compromised? ([misc](volumes/misc.md))

## Wayback-archived API config credentials to admin panel takeover
- BBH-04277: How I Pwned 10 Admin Panels and got rewarded 8000$+? ([misc](volumes/misc.md))

## Open redirect via dot-character domain suffix confusion
- BBH-04280: Bypass Apple’s redirection process with the dot (“.”) character ([misc](volumes/misc.md))

## Reflected XSS in Power Apps authframe telemetryLocation
- BBH-04282: Microsoft bug reports lead to ranking on Microsoft MSRC Quarterly Leaderboard (Q3 2022) ([misc](volumes/misc.md))

## Remote code execution via network buffer overflow in Nintendo games
- BBH-04285: ENLBufferPwn (CVE-2022-47949) ([misc](volumes/misc.md))

## IDOR video deletion via reframing parameters
- BBH-04292: Delete any Video or Reel on Facebook (11,250$) ([misc](volumes/misc.md))

## Race condition bypass of server creation limit
- BBH-04296: My First Bug In Bugcrowd Platform ([misc](volumes/misc.md))

## macOS SIP bypass via PackageKit install sandbox
- BBH-04297: A Technical Analysis of CVE-2022-22583 and CVE-2022-32800 ([misc](volumes/misc.md))

## macOS SIP bypass via DMG eject race and environment variable
- BBH-04299: Diving into an Old Exploit Chain and Discovering 3 new SIP-Bypass Vulnerabilities ([misc](volumes/misc.md))

## Broken link hijacking via unclaimed Google Play app name
- BBH-04301: How I got a 4 digits(₹) bounty from an Indian company ([misc](volumes/misc.md))

## LTI session hijacking via cached SSO link and unsigned launch
- BBH-04304: Cengage LTI Session Management Leakage ([misc](volumes/misc.md))

## Password manager auth bypass chain to RCE
- BBH-04305: Better Make Sure Your Password Manager Is Secure ([misc](volumes/misc.md))

## macOS Gatekeeper bypass via AppleDouble ACL
- BBH-04308: Gatekeeper’s Achilles heel: Unearthing a macOS vulnerability ([misc](volumes/misc.md))

## Hidden parameter discovery to HTML injection
- BBH-04313: Param Hunting to Injections ([misc](volumes/misc.md))

## XSS + XXE + SSRF chain on BrickLink APIs
- BBH-04315: Missing Bricks: Finding Security Holes in LEGO APIs ([misc](volumes/misc.md))

## Reflected XSS in Salesforce screen flow page
- BBH-04316: FlowscreenComponents Basepack, Version 3.0.7 Advisory ([misc](volumes/misc.md))

## Windows LSM RPC DoS via counter and memory leak
- BBH-04320: You’ve Crossed the Line — Disturbing a Host’s Rest ([misc](volumes/misc.md))

## Assume-breach red team: SQLi to domain admin
- BBH-04322: How I Hacked A Company (My First Red Team Engagement 🚩)Permalink ([misc](volumes/misc.md))

## Sensitive data disclosure via legacy parameter
- BBH-04327: CVE-2022-20942: It's not old functionality, it's vintage ([misc](volumes/misc.md))

## Stored XSS via CSP bypass
- BBH-04328: Not usual CSP bypass case ([misc](volumes/misc.md))

## Business-logic reward abuse via missing existence check
- BBH-04330: How I became a millionaire in 3h | Fintech Bug Bounty — Part 1 ([misc](volumes/misc.md))

## GraphQL introspection and unauthenticated data exposure
- BBH-04331: Part 2 ([misc](volumes/misc.md))

## Exposed Drupal install.php leading to site takeover
- BBH-04332: How “I hacked the Dutch government and got the lousy t-shirt” ([misc](volumes/misc.md))

## VPN client security assessment: OAuth token and privilege separation
- BBH-04340: Public Report – VPN by Google One Security Assessment ([misc](volumes/misc.md))

## Multi-vuln Apple bounty engagement (55 findings)
- BBH-04063: Hacking Apple: Two Successful Exploits and Positive Thoughts on their Bug Bounty Program ([misc](volumes/misc.md))

## UPnP SOAPACTION command injection on Netgear RAX30
- BBH-04341: The first step to PWN2OWN - A sad one ([misc](volumes/misc.md))

## WAF bypass via JSON-based SQL syntax
- BBH-04344: {JS-ON: Security-OFF}: Abusing JSON-Based SQL to Bypass WAF ([misc](volumes/misc.md))
- BBH-04345: Slides ([misc](volumes/misc.md))

## Information disclosure via Google dorking
- BBH-04350: How you can find your first bug using google ([misc](volumes/misc.md))

## Netgear RAX30 command injection via User-Agent sniffer and IPv6 WAN exposure
- BBH-04351: Cool Vulns Don't Live Long - Netgear And Pwn2Own ([misc](volumes/misc.md))

## Netgear RAX30 DHCP hostname and firmware-update command injection
- BBH-04352: The Last Breath of Our Netgear RAX30 Bugs - A Tragic Tale before Pwn2Own Toronto 2022 ([misc](volumes/misc.md))

## Public Google Doc exposing live TV show communications
- BBH-04353: How we breached ZDFheute live on television ([misc](volumes/misc.md))

## V8 TheHole leak to Chrome renderer RCE
- BBH-04354: TheHole New World - how a small leak will sink a great browser (CVE-2021-38003) ([misc](volumes/misc.md))

## GitHub repo jacking via namespace retirement bypass
- BBH-04358: Hijacking GitHub Repositories by Deleting and Restoring Them ([misc](volumes/misc.md))

## URL validation bypass via double-@ URI normalisation
- BBH-04360: URL Validation Bypass Using Browser URI Normalization ([misc](volumes/misc.md))

## Bypassing client-side AES encryption via hardcoded keys and chained proxies
- BBH-04362: Manipulating AES Traffic using a Chain of Proxies and Hardcoded Keys ([misc](volumes/misc.md))

## Sysmon arbitrary file write to SYSTEM privilege escalation
- BBH-04366: SysmonEoP ([misc](volumes/misc.md))

## IDOR and password-reset account takeover in in-flight WiFi portal
- BBH-04367: Hacking on a plane: Leaking data of millions and taking over any account ([misc](volumes/misc.md))

## ADCS CertPotato privesc from service account to SYSTEM
- BBH-04369: CertPotato – Using ADCS to privesc from virtual and network service accounts to local system ([misc](volumes/misc.md))

## Proxmox SSRF + LFI to forged root ticket
- BBH-04370: Multiple Vulnerabilities in Proxmox VE & Proxmox Mail Gateway ([misc](volumes/misc.md))

## FB Lite cannot delete pre-2014 comments
- BBH-04371: [WRITE-UP] Irremovable comments on the FB Lite app | A story of a simple FB Lite bug that I found just by observation (Bounty: 500 USD) ([misc](volumes/misc.md))

## Invite link tampering creates unlimited accounts
- BBH-04372: Interesting find on the Invite link ([misc](volumes/misc.md))

## GitHub Actions artifact poisoning in privileged pipeline
- BBH-04377: Novel Pipeline Vulnerability Discovered; Rust  Found Vulnerable ([misc](volumes/misc.md))

## Unauthenticated SIP server allows call spoofing
- BBH-04385: VoIP Spoofing (Intigriti) 1,250€ ([misc](volumes/misc.md))

## SendBird ACL misconfiguration / broken access control
- BBH-04390: The Untold SendBird Misconfigurations ([misc](volumes/misc.md))

## IoT picture frame IDOR and broken access control
- BBH-04396: Automating Unsolicited Richard Pics; Pwning 60,000 Digital Picture Frames ([misc](volumes/misc.md))

## Banking app API IDOR via reversed request signature
- BBH-04398: [Hacking Bank] The Second Story of Finding Critical Vulnerabilities on Banking Application ([misc](volumes/misc.md))

## Multi-bug Synack weekend — SQLi, stored XSS, IDOR
- BBH-04399: A great weekend hack(worth $8k) ([misc](volumes/misc.md))

## IDOR password reset on government e-learning site
- BBH-04402: How I hacked into a government e-learning website ([misc](volumes/misc.md))

## Bitbucket command injection via environment variable smuggling (CVE-2022-43781)
- BBH-04406: CVE-2022–43781 ([misc](volumes/misc.md))

## Drive-by localhost RCE via Quarkus Dev UI config editor (CVE-2022-4116)
- BBH-04409: Contrast discovers zero-day flaw in popular Quarkus Java framework ([misc](volumes/misc.md))

## H2O insecure deserialization RCE and arbitrary file read
- BBH-04410: Multiple vulnerabilities in H2O ≤ 3.32.1.3 ([misc](volumes/misc.md))

## Intel DCM auth bypass via spoofed Kerberos/LDAP (CVE-2022-33942)
- BBH-04411: From Zero to Hero Part 1: Bypassing Intel DCM’s Authentication by Spoofing Kerberos and LDAP Responses (CVE-2022-33942) ([misc](volumes/misc.md))

## NETGEAR R7800 AFPD pre-auth heap overflow RCE
- BBH-04422: SSD Advisory – NETGEAR R7800 AFPD PreAuth ([misc](volumes/misc.md))

## Regex validation bypass via normalisation (REcollapse)
- BBH-04424: Blog post ([misc](volumes/misc.md))

## BLE smartwatch notification spoofing for spear phishing
- BBH-04429: Hacking Smartwatches for Spear Phishing ([misc](volumes/misc.md))

## Email image takeover via abandoned cloud bucket
- BBH-04430: Email Graffiti: hacking old email ([misc](volumes/misc.md))

## Public object storage misconfiguration (MinIO/S3)
- BBH-04432: System misconfiguration is the number one vulnerability, at least for Mastodon ([misc](volumes/misc.md))

## macOS sandbox escape via Terminal environment variables
- BBH-04438: macOS Sandbox Escape vulnerability via Terminal ([misc](volumes/misc.md))

## Broken access control across roles (IDOR/BAC)
- BBH-04440: How i found 8 vulnerabilities in 24h? ([misc](volumes/misc.md))

## EDR evasion via delayed quarantine and Meterpreter migration
- BBH-04442: [RE:SCRUTINY] Delay Then Migrate Your Meterpreter ([misc](volumes/misc.md))

## Default credentials and open sign-up on a certificate authority
- BBH-04444: Security concerns with the e-Tugra certificate authority ([misc](volumes/misc.md))

## Sensitive data exposure via directory listing
- BBH-04446: Information Exposure — My Fourth Finding on Hackerone! ([misc](volumes/misc.md))

## F5 BIG-IP unauthenticated RCE via CSRF on SOAP API
- BBH-04449: CVE-2022-41622 and CVE-2022-41800 (FIXED): F5 BIG-IP and iControl REST Vulnerabilities and Exposures ([misc](volumes/misc.md))

## Same-origin policy bypass via DevTools debug() breakpoint reuse
- BBH-04450: Chromium: Same Origin Policy bypass within a single site a.k.a. "Google Roulette" ([misc](volumes/misc.md))

## NTLM relay to AD CS over RPC (ESC11)
- BBH-04452: Relaying to AD Certificate Services over RPC ([misc](volumes/misc.md))

## Credential theft via HTML injection and autofill without CSP bypass
- BBH-04454: Stealing passwords from infosec Mastodon - without bypassing CSP ([misc](volumes/misc.md))

## Race condition on like button producing negative count
- BBH-04465: How i get $100 in just 10 minutes ! ([misc](volumes/misc.md))

## macOS PackageKit TOCTOU SIP bypass
- BBH-04467: CVE-2019-8561: A Hard-to-Banish PackageKit Framework Vulnerability in macOS ([misc](volumes/misc.md))

## OOXML digital signature forgery
- BBH-04469: Every Signature is Broken: On the Insecurity of Microsoft Office’s OOXML Signatures ([misc](volumes/misc.md))

## Windows CLFS type confusion privilege escalation
- BBH-04472: Windows Kernel: Exploit CVE-2022-35803 in Common Log File System ([misc](volumes/misc.md))

## OpenLiteSpeed chained RCE to root
- BBH-04474: Unit 42 Finds Three Vulnerabilities in OpenLiteSpeed Web Server ([misc](volumes/misc.md))

## Dex OIDC predictable request ID token theft
- BBH-04475: How Sigstore quickly patched an upstream vulnerability ([misc](volumes/misc.md))

## Android lock screen bypass via SIM PUK race
- BBH-04476: Accidental $70k Google Pixel Lock Screen Bypass ([misc](volumes/misc.md))

## Router pre-auth RCE via cloud JSON parsing
- BBH-04482: Netgear Nighthawk R7000P AWS_JSON Unauthenticated Double Stack Overflow Vulnerability ([misc](volumes/misc.md))

## IDOR via time-based object parameters
- BBH-04483: Some Tips to Finding IDORs more easily and Fixing them ([misc](volumes/misc.md))

## Mark-of-the-Web bypass via ZIP read-only attribute
- BBH-04486: Exploring ZIP Mark-of-the-Web Bypass Vulnerability (CVE-2022-41049) ([misc](volumes/misc.md))

## Cleartext credentials in GET request on auth failover
- BBH-04488: Stormshield SNS cleartext password leak ([misc](volumes/misc.md))

## Paid-feature bypass via input sanitisation side effect
- BBH-04490: Exploit Feature To Get High Bug impact ([misc](volumes/misc.md))

## ICC profile memory corruption (ColorSync)
- BBH-04491: CVE-2022-26730 | ColorSync | Hoyt LLC ([misc](volumes/misc.md))

## Stored XSS via EXIF metadata in image uploads
- BBH-04493: PENTEST TALES: EXIF Data Manipulation ([misc](volumes/misc.md))

## Invitation token hijacking — token not bound to recipient email
- BBH-04498: Invitation Hijacking ([misc](volumes/misc.md))

## Assumed-breach AD compromise via plaintext credentials on file shares
- BBH-04499: The power of adaptability through experience. ([misc](volumes/misc.md))

## Account takeover via missing ownership verification at registration
- BBH-04501: How I could have been the administrator for all Dutch companies and create invoices. And still can be… ([misc](volumes/misc.md))

## RCE via XSLT constant-pool overflow in Java XML signature verification (CVE-2022-34169)
- BBH-04502: Gregor Samsa: Exploiting Java's XML Signature Verification ([misc](volumes/misc.md))

## 403 bypass via HTTP method change (GET to TRACE)
- BBH-04506: How 403 Forbidden Bypass got me NOKIA Hall Of Fame (HOF) ([misc](volumes/misc.md))

## Multi-finding recon sweep on Sony (DOM XSS, default creds, info disclosure)
- BBH-04507: How I Get 5x Swag From Sony ([misc](volumes/misc.md))

## OpenSSL punycode buffer overflow (CVE-2022-3602)
- BBH-04508: CVE−2022-3602: Punycode buffer overflow in OpenSSL ([misc](volumes/misc.md))

## Safari image OCR link parsing to JavaScript execution
- BBH-04510: Safari is hot-linking images to semi-random websites ([misc](volumes/misc.md))

## XNU memdev uiomove out-of-bounds read/write (CVE-2022-26743)
- BBH-04512: A tale of a simple Apple kernel bug ([misc](volumes/misc.md))

## SSRF and stored XSS via static site generator image proxies (Netlify IPX, Gatsby)
- BBH-04516: Exploiting Static Site Generators: When Static Is Not Actually Static ([misc](volumes/misc.md))

## Negative token tip mints free money
- BBH-04517: How i was able to get free money via sending negative tokens ([misc](volumes/misc.md))

## CLFS CVE-2022-37969 root cause — SignaturesOffset out-of-bounds write
- BBH-04518: Technical Analysis of Windows CLFS Zero-Day Vulnerability CVE-2022-37969 - Part 1: Root Cause Analysis ([misc](volumes/misc.md))

## CLFS CVE-2022-37969 exploit — token replacement to SYSTEM
- BBH-04519: Part 2: Exploit Analysis ([misc](volumes/misc.md))

## Windows token impersonation to domain admin without LSASS
- BBH-04523: Abusing Windows’ tokens to compromise Active Directory without touching LSASS ([misc](volumes/misc.md))

## RC4-MD4 Kerberos auth bypass
- BBH-04528: RC4 Is Still Considered Harmful ([misc](volumes/misc.md))

## Self-hosted GitHub runner takeover via leaked PAT
- BBH-04529: From Self-Hosted GitHub Runner to Self-Hosted Backdoor ([misc](volumes/misc.md))

## AUR package hijack via expired domains
- BBH-04530: Hijacking AUR Packages by Searching for Expired Domains ([misc](volumes/misc.md))

## Galaxy Store XSS to app install/launch
- BBH-04534: SSD Advisory – Galaxy Store Applications Installation/Launching without User Interaction ([misc](volumes/misc.md))

## GL.iNET router command injection and cloud account takeover
- BBH-04537: GL.iNET GL-MT300N-V2 Router Vulnerabilities and Hardware Teardown ([misc](volumes/misc.md))

## Angular template injection chain to credential theft
- BBH-04539: Chaining multiple vulnerabilities for credential stealing ([misc](volumes/misc.md))

## Helpdesk social engineering account deletion/takeover
- BBH-04540: Support supports a Hacker ([misc](volumes/misc.md))

## SQLite printf stack overflow via large strings
- BBH-04543: Stranger Strings: An exploitable flaw in SQLite ([misc](volumes/misc.md))

## SSRF to cloud metadata and privilege escalation in Jira Align
- BBH-04548: Atlassian Jira Align, Version 10.107.4 Advisory ([misc](volumes/misc.md))

## Guest-role privilege escalation across Agorapulse APIs
- BBH-04549: Finding Multiple Security Issues on Agorapulse ([misc](volumes/misc.md))

## Missing authentication on ZKTeco web interface
- BBH-04550: Missing Authentication in ZKTeco ZEM/ZMM Web Interface ([misc](volumes/misc.md))

## Broken short-link hijacking
- BBH-04552: Broken Link Hijacking — My Second Finding on Hackerone! ([misc](volumes/misc.md))

## IBM HTTP Server admin interface to root
- BBH-04553: Sail away, sail away, sail away ([misc](volumes/misc.md))

## Password Manager Pro vault decryption via hardcoded keys
- BBH-04555: The Curious Case Of The Password Database ([misc](volumes/misc.md))

## Apple Multipeer Connectivity session spoofing via hostname-only authorization
- BBH-04556: Reverse Engineering the Apple Multipeer Connectivity Framework ([misc](volumes/misc.md))

## SHA-3 buffer overflow in XKCP (CVE-2022-37454)
- BBH-04557: SHA-3 Buffer Overflow ([misc](volumes/misc.md))

## Mimecast URL/file inspection bypass via filename-keyed caching
- BBH-04558: Bypassing Mimecast URL and File Inspection ([misc](volumes/misc.md))

## HSQLDB RCE via Java static method calls in SQL (CVE-2022-41853)
- BBH-04560: Alternative link ([misc](volumes/misc.md))

## HTTP connection contamination via first-request routing
- BBH-04564: HTTP/3 connection contamination: an upcoming threat? ([misc](volumes/misc.md))

## Router firmware audit: auth bypass, command injection and stored XSS in Tenda W15Ev2
- BBH-04571: Vulnerabilities in Tenda's W15Ev2 AC1200 Router ([misc](volumes/misc.md))

## Telerik UI DialogParameters crypto oracle to RCE
- BBH-04572: Yet Another Telerik UI Revisit ([misc](volumes/misc.md))

## PHP filter chains: LFI to RCE via iconv encodings
- BBH-04576: PHP Filters Chain: What Is It And How To Use It ([misc](volumes/misc.md))

## Browser memory corruption: Edge UAF and OOB lifetime bugs
- BBH-04578: Guest Blog Post - Memory corruption vulnerabilities in Edge ([misc](volumes/misc.md))

## Printer exploitation and persistence: Lexmark PJL to shell
- BBH-04582: Toner Deaf – Printing your next persistence (Hexacon 2022) ([misc](volumes/misc.md))

## MathJax HTML filter bypass on GitHub
- BBH-04583: How I Got $10,000 From GitHub For Bypassing Filtration of HTML tags ([misc](volumes/misc.md))
- BBH-04584: Alternative link ([misc](volumes/misc.md))

## AMSI bypass via script splitting
- BBH-03464: Poch, Poch, is this thing on? Bypass AMSI with Divide & Conquer ([misc](volumes/misc.md))

## Shellcode smuggling in 3D model files
- BBH-03469: Modeling Malicious Code: Hacking In 3D ([misc](volumes/misc.md))

## Linux kernel io_uring LPE (CVE-2022-1786)
- BBH-04586: [CVE-2022-1786] A Journey To The Dawn ([misc](volumes/misc.md))

## Weak RNG in SSH key exchange (CVE-2022-29245)
- BBH-04592: Weak private key generation in SSH.NET <= 2020.0.1 ([misc](volumes/misc.md))

## Path traversal in AI training-data import
- BBH-04593: It’s the Little Things : Breaking an AI ([misc](volumes/misc.md))

## Untracked vulnerabilities in npm debug (memory leak and ReDoS)
- BBH-04594: Some Vulnerabilities Don’t Have A Name ([misc](volumes/misc.md))

## Adobe Reader XFA ANSI-Unicode confusion OOB read info leak
- BBH-04599: Adobe Reader - XFA - ANSI-Unicode Confusion Information Leak ([misc](volumes/misc.md))

## Unauthenticated iSCSI access to backup storage
- BBH-04600: Compromising a Backup System by iSCSI Interface During a Routine Penetration Test ([misc](volumes/misc.md))

## Pre-account takeover via email change without re-verification
- BBH-04601: The story of a [P5] that lead me to a [P3] find ([misc](volumes/misc.md))

## ManageEngine ADAudit Plus unauthenticated file write and XXE (CVE-2021-42847)
- BBH-04605: Pwning ManageEngine — From Endpoint to Exploit: A deep dive into CVE-2021–42847 ([misc](volumes/misc.md))

## Predictable v1 GUID password reset token account takeover
- BBH-04608: In GUID We Trust ([misc](volumes/misc.md))

## MS-RPC security callback bypass via result caching
- BBH-04609: Cold Hard Cache — Bypassing RPC Interface Security with Cache Abuse ([misc](volumes/misc.md))

## WAF bypass via regex and normalisation abuse
- BBH-04610: Web application firewall bypass ([misc](volumes/misc.md))

## Broken access control via phone-number identifier in banking API
- BBH-04614: [PART II] ([misc](volumes/misc.md))

## Android deeplink UXSS and MPIN bypass in mobile banking app
- BBH-04617: Gcash Vulnerability Walkthrough ([misc](volumes/misc.md))

## Persistent PHP payload smuggling through PNG image processing
- BBH-04618: Persistent PHP Payloads In PNGs: How To Inject PHP Code In An Image – And Keep It There ! ([misc](volumes/misc.md))

## Unauthenticated GraphQL endpoint exposing sensitive data
- BBH-04619: The easiest bug to get a Hall of fame from a Billion dollar company. ([misc](volumes/misc.md))

## Payment logic flaws in multi-channel checkout
- BBH-04620: Vulnerabilities in Online Payment Systems ([misc](volumes/misc.md))

## Comment author impersonation in Microsoft Word and PowerPoint
- BBH-04622: Insecure Comments ([misc](volumes/misc.md))

## OpenJDK InetAddress validation bypass via IPv6 zone parsing
- BBH-04625: Technical Advisory – OpenJDK – Weak Parsing Logic in java.net.InetAddress and Related Classes ([misc](volumes/misc.md))

## Dompdf phar deserialisation RCE via missing return after protocol check
- BBH-04628: CVE-2022-41343 ([misc](volumes/misc.md))

## Kaminsky DNS cache poisoning of closed resolvers
- BBH-04629: Melting the DNS Iceberg: Taking over your infrastructure Kaminsky style ([misc](volumes/misc.md))

## SSRF via redirect to Unix socket in got
- BBH-04631: A Deep Dive of CVE-2022–33987 (Got allows a redirect to a UNIX socket) ([misc](volumes/misc.md))

## Thunderbird decryption oracle via meta refresh JS execution
- BBH-04632: Exploit Disclosure: Turning Thunderbird into a Decryption Oracle ([misc](volumes/misc.md))

## Credentials in URL auto-login to WHM console
- BBH-04634: How I Found A P1 Bug ([misc](volumes/misc.md))

## Blind format string RCE in Trackmania server
- BBH-04636: Part 2 - Exploiting a blind format string ([misc](volumes/misc.md))

## Pre-account takeover via OAuth duplicate email
- BBH-04638: Bugcrowd — Tale of multiple misconfigurations!! ❌ ([misc](volumes/misc.md))

## Exposed internal panels via path guessing
- BBH-04644: Tale of Easy P1 Bugs in Wild ([misc](volumes/misc.md))

## Log injection to stored XSS admin takeover
- BBH-04645: Zoneminder – Web App Testing – Oct 2022 ([misc](volumes/misc.md))

## ECDSA nonce reuse recovers JWT signing key
- BBH-04651: ECDSA Nonce Reuse ([misc](volumes/misc.md))

## Paywalled video leak via base64 thumbnail filename
- BBH-04653: A vulnerability on Patreon, and their elusive bounty program. ([misc](volumes/misc.md))

## CoreText morx ligature OOB write to Safari RCE attempt
- BBH-04655: Apple CoreText - An Unexpected Journey to Learn about Failure ([misc](volumes/misc.md))

## IPFS protocol vulnerabilities (IPNS takeover, path traversal, CORS)
- BBH-04656: The forgotten IPFS vulnerabilities ([misc](volumes/misc.md))

## Matrix E2E crypto breaks by malicious homeserver
- BBH-04658: Whitepaper & Slides ([misc](volumes/misc.md))

## IBM i (AS/400) privilege escalation via limited-user bypass
- BBH-04661: Another Tale Of IBM I (AS/400) Hacking ([misc](volumes/misc.md))

## L2 security bypass via VLAN 0 / LLC-SNAP / invalid length
- BBH-04663: Layer 2 network security bypass using VLAN 0, LLC/SNAP headers and invalid length ([misc](volumes/misc.md))

## Oracle PeopleSoft PS_TOKEN forgery via hash cracking
- BBH-04664: Discovering The Less-known Vulnerability In Oracle Peoplesoft ([misc](volumes/misc.md))

## Vehicle location tracking via ANPR parking apps
- BBH-04665: “Hey Siri, follow that car!” - How traffic cameras expose your location through parking apps. ([misc](volumes/misc.md))

## Pre-auth blind SSRF in Skype for Business Lync Web App
- BBH-04666: Skype for Business Audit Part 2 - SKYPErimeterleak ([misc](volumes/misc.md))

## Kerberoasting via AS-requested service tickets
- BBH-04667: New Attack Paths? AS Requested Service Tickets ([misc](volumes/misc.md))

## Windows installer Shift-F10 bypass and Autopilot privilege escalation
- BBH-04674: Microsoft Windows Shift F10 Bypass and Autopilot privilge escalation ([misc](volumes/misc.md))

## Cisco UCM takeover via unencrypted phone config files
- BBH-04675: Complete take-over of Cisco Unified Communications Manager due consecutively misconfigurations ([misc](volumes/misc.md))

## Pre-auth RCE in WebPageTest via phar deserialization
- BBH-04678: Alternative link ([misc](volumes/misc.md))

## WAF bypass via ModSecurity/CRS parser differentials
- BBH-04679: WAF bypasses via 0days ([misc](volumes/misc.md))

## Admin panel bypass via unauthenticated direct access
- BBH-04681: My First Valid Bug “Bypass the Admin Panel” ([misc](volumes/misc.md))

## Browser VPN bypass via search-engine API
- BBH-04683: Opera Browser VPN Bypass ([misc](volumes/misc.md))

## RCE in distroless containers via OpenSSL binary abuse
- BBH-04684: Exploiting Distroless Images ([misc](volumes/misc.md))

## Skype for Business persistence via forged FedAuth session token
- BBH-04685: Skype for Business Audit Part 1 - SKYPErsistence ([misc](volumes/misc.md))

## Path traversal to RCE via Python tarfile extraction (CVE-2007-4559)
- BBH-04688: Tarfile: Exploiting the World With a 15-Year-Old Vulnerability ([misc](volumes/misc.md))
- BBH-04691: Tarfile: Exploiting the World With a 15-Year-Old Vulnerability ([misc](volumes/misc.md))

## GraphQL router security audit — parser DoS, HEAD CSRF, secret leak
- BBH-04697: Apollo Router Security Audit Report (Q2 2022) ([misc](volumes/misc.md))

## Windows LPE via named pipe registry write
- BBH-04702: Exploiting a Seagate service to create a SYSTEM shell (CVE-2022-40286) ([misc](volumes/misc.md))

## Linux kernel LPE via posix CPU timer UAF
- BBH-04703: SSD Advisory – Linux CLOCK_THREAD_CPUTIME_ID LPE ([misc](volumes/misc.md))

## Location leak via Maps ETA log trilateration
- BBH-04706: Turning Your Computer Into a GPS Tracker With Apple Maps ([misc](volumes/misc.md))

## Request smuggling and cache poisoning via Akamai header desync
- BBH-04710: How an Akamai misconfiguration earned us USD 46.000 ([misc](volumes/misc.md))

## Clickjacking via missing X-Frame-Options
- BBH-04711: How i made the multiple hall of fame in Nokia within 2 minutes ([misc](volumes/misc.md))

## Stored CSS injection via colour picker
- BBH-04713: Getting Paid With Just Picking Color — Bug Bounty ([misc](volumes/misc.md))

## Broken link takeover for report interception
- BBH-04714: Abusing Broken Link In Fitbit (Google Acquisition)To Collect BugBounty Reports On Behalf Of Google ! ([misc](volumes/misc.md))

## RCE in NETGEAR routers via FunJSQ component
- BBH-04718: Security Advisory: NETGEAR Routers FunJSQ Vulnerabilities ([misc](volumes/misc.md))

## PS2 emulator escape to native code execution on PS4/PS5
- BBH-04722: mast1c0re: Hacking the PS4 / PS5 through the PS2 Emulator - Part 1 - Escape ([misc](volumes/misc.md))

## RCE via malicious Unity GameObjects (UnityEvents)
- BBH-04726: Hacking Unity Games with Malicious GameObjects ([misc](volumes/misc.md))

## Zero-click RCE via malicious Unity GameObjects (AnimationEvents)
- BBH-04727: Hacking Unity Games with Malicious GameObjects, Part 2 ([misc](volumes/misc.md))

## Plaintext token theft in Microsoft Teams desktop client
- BBH-04728: Undermining Microsoft Teams Security by Mining Tokens ([misc](volumes/misc.md))

## Deleted chat attachments remain accessible
- BBH-04734: Privacy Violation In Chat System ([misc](volumes/misc.md))

## One-time sign-in link reuse via response parameter
- BBH-04735: How I found 3 rare security bug in a day ([misc](volumes/misc.md))

## Nacos auth bypass via CVE-2021-29441
- BBH-04736: How I was able to Bypass Philips Authentication ([misc](volumes/misc.md))

## GitHub required-reviewer bypass via PR hijacking
- BBH-04737: Attackers Can Bypass GitHub Required Reviewers to Submit Malicious Code ([misc](volumes/misc.md))

## Ivanti Avalanche RCE via InfoRail deserialization
- BBH-04739: Riding The Inforail To Exploit Ivanti Avalanche  Part 2 ([misc](volumes/misc.md))

## Avalanche node crash via empty PeerList certificate
- BBH-04740: Avalanche remote network crash ([misc](volumes/misc.md))

## 403 bypass via HTTP/1.0 without Host header
- BBH-04741: New technique 403 bypass lyncdiscover.microsoft.com ([misc](volumes/misc.md))

## Medical device firmware flaws (Baxter infusion pumps)
- BBH-04746: Baxter SIGMA Spectrum Infusion Pumps: Multiple Vulnerabilities (FIXED) ([misc](volumes/misc.md))

## HP firmware SMM memory corruption (Binarly)
- BBH-04747: Binarly Finds Six High Severity Firmware Vulnerabilities In HP Enterprise Devices ([misc](volumes/misc.md))

## WebKit JIT B3ReduceStrength OOB write (CVE-2022-32792)
- BBH-04748: Step-by-Step Walkthrough of CVE-2022-32792 - WebKit B3ReduceStrength Out-of-Bounds Write ([misc](volumes/misc.md))

## Groovy template sandbox escape to RCE (ASTTest)
- BBH-04749: Groovy Template Engine Exploitation – Notes from a real case scenario ([misc](volumes/misc.md))

## Laravel leaked APP_KEY and queue deserialization RCE
- BBH-04751: Exploiting Laravel based applications with leaked APP_KEYs and Queues ([misc](volumes/misc.md))

## Reflected XSS via script-tag breakout (Lululemon search)
- BBH-04752: How I found 3 RXSS on the Lululemon bug bounty program ([misc](volumes/misc.md))

## Self-hosted GitHub Actions runner abuse (PyTorch CI)
- BBH-04754: Zuckerpunch - Abusing Self Hosted Github Runners at Facebook ([misc](volumes/misc.md))

## Electron app code injection via writable ASAR
- BBH-04758: Quasar: Compromising Electron Apps ([misc](volumes/misc.md))

## CL.0 request smuggling via Content-Length obfuscation
- BBH-04759: How to turn security research into profit: a CL.0 case study ([misc](volumes/misc.md))

## ManageEngine PMP pre-auth RCE to full credential decryption
- BBH-04766: How to Decrypt Manage Engine PMP Passwords for Fun and Domain Admin - a Red Teaming Tale ([misc](volumes/misc.md))

## curl cookie control-byte DoS (CVE-2022-35252)
- BBH-04768: A Bug That Was 23 Years Old Or Not ([misc](volumes/misc.md))

## Linux watch_queue UAF local privilege escalation (CVE-2022-1882)
- BBH-04770: SSD Advisory – Linux CONFIG_WATCH_QUEUE LPE ([misc](volumes/misc.md))

## IBM i privilege escalation via profile swapping
- BBH-04771: Simple IBM I (AS/400) Hacking ([misc](volumes/misc.md))

## Heap buffer overflow in Flipper Zero NFC loader (CVE-2022-40363)
- BBH-04772: Your Amiibo’s Haunted ([misc](volumes/misc.md))

## Burp Suite meta-refresh redirect / Referer leakage (CVE-2022-35406)
- BBH-04774: Discovery of CVE-2022-35406 ([misc](volumes/misc.md))

## Anonymous livestream viewing via dropped heartbeat requests
- BBH-04777: Viewing Instagram live streams anonymously without notifying the host ([misc](volumes/misc.md))

## Exposed WordPress Duplicator backup archive
- BBH-04778: The Database Handover | A Dumb Mistake | Critical BUG ([misc](volumes/misc.md))

## Chrome cross-origin URL leak via document.baseURI
- BBH-04783: Using Hackability to uncover a Chrome infoleak ([misc](volumes/misc.md))

## Log4Shell RCE via JNDI payload injection
- BBH-04784: How did we Found Log4shell on Agorapulse ([misc](volumes/misc.md))

## Linux kernel LPE via nf_tables UAF (CVE-2022-32250)
- BBH-04785: SETTLERS OF NETLINK: Exploiting a limited UAF in nf_tables (CVE-2022-32250) ([misc](volumes/misc.md))

## Toll fraud via unauthenticated SIP to Teams Direct Routing SBC
- BBH-04786: Abusing Microsoft Teams Direct Routing ([misc](volumes/misc.md))

## Web cache poisoning + stored XSS via X-Forwarded-Host (HubSpot)
- BBH-04789: Saving more than 100,000 website from a Watering Hole attack ([misc](volumes/misc.md))

## 2FA bypass via response header manipulation
- BBH-04792: mfa bypass in private program, the abdulsec way ([misc](volumes/misc.md))

## Multiple findings on Hack U.S (DoD VDP)
- BBH-04794: My findings on Hack U.S Program ([misc](volumes/misc.md))

## Wasm module overwrite via Go CVE-2021-38297 buffer overflow
- BBH-04796: CVE-2021-38297 – Analysis of a Go Web Assembly vulnerability ([misc](volumes/misc.md))

## SNS SigningCertURL validation bypass via S3 bucket
- BBH-04797: Exploiting Improper Validation of Amazon Simple Notification Service SigningCertUrl ([misc](volumes/misc.md))

## ModSecurity WAF bypass for RCE
- BBH-04798: Bypassing ModSecurity for RCEs ([misc](volumes/misc.md))

## WatchGuard Firebox/XTM pre-auth RCE chain
- BBH-04799: Blind Exploits To Rule Watchguard Firewalls ([misc](volumes/misc.md))

## Amazon WAF bypass for reflected XSS
- BBH-04800: Bypassing Amazon WAF to pop an alert() ([misc](volumes/misc.md))

## Improper input validation enabling email spam/phishing
- BBH-04808: Improper Input Validation Leads To Email Spamming ([misc](volumes/misc.md))

## Reflected XSS on UN subdomain
- BBH-04809: My Hall of Fame at United Nations Success Story ([misc](volumes/misc.md))

## Frontend-only authorization on school app contact page
- BBH-04812: Break the Logic: 5 Different Perspectives in Single Page (€1500) ([misc](volumes/misc.md))

## JWT forgery via guessable default signing secret
- BBH-04813: ASP.NET Boilerplate Multiple Vulnerabilities ([misc](volumes/misc.md))

## Windows kernel UAF LPE via VHD prefetch race
- BBH-04814: SSD Advisory – VhdmpiValidateVirtualDiskSurface LPE ([misc](volumes/misc.md))

## Android intent/provider abuse to exfiltrate Telegram session files
- BBH-04816: Chaining Telegram bugs to steal session-related files. ([misc](volumes/misc.md))

## OPC UA server DoS via recursive browse-path and UAF race
- BBH-04818: Crashing Industrial Control Systems at Pwn2Own Miami 2022 ([misc](volumes/misc.md))

## Covert C2 via Microsoft Teams GIFs
- BBH-04819: “GIFShell” — Covert Attack Chain and C2 Utilizing Microsoft Teams GIFs ([misc](volumes/misc.md))

## 2-byte remote telnetd crash via uninitialised SLC table
- BBH-04820: 2-byte DoS in freebsd-telnetd / netbsd-telnetd / netkit-telnetd / inetutils-telnetd / telnetd in Kerberos Version 5 Applications - Binary Golf Grand Prix 3 ([misc](volumes/misc.md))

## Verification bypass via client-controlled parameters
- BBH-04821: Break the Logic: Insecure Parameters (€300) ([misc](volumes/misc.md))

## IDOR and path traversal in Oracle SBC file management
- BBH-04822: Oracle SBC: Multiple Security Vulnerabilities Leading to Unauthorized Access and Denial of Service ([misc](volumes/misc.md))

## Firefox renderer RCE via SpiderMonkey prototype pollution
- BBH-04825: But You Told Me You Were Safe: Attacking The Mozilla Firefox Renderer (Part 1) ([misc](volumes/misc.md))

## Firefox sandbox escape via NotificationDB prototype pollution
- BBH-04826: But You Told Me You Were Safe: Attacking The Mozilla Firefox Sandbox (Part 2) ([misc](volumes/misc.md))

## Windows kernel sandbox escape via named pipe integer overflow
- BBH-04827: Break Me Out Of Sandbox In Old Pipe - CVE-2022-22715 Windows Dirty Pipe ([misc](volumes/misc.md))

## Hard-coded credentials patch bypass in CA Introscope
- BBH-04829: Patch bypass for [CVE-2020-6369] Hard-coded Credentials in CA Introscope Enterprise Manager ([misc](volumes/misc.md))

## Container bypass of negative group permissions via setgid
- BBH-04830: Vulnerability in Linux containers – investigation and mitigation ([misc](volumes/misc.md))

## Exposed Prometheus instance found by port scanning
- BBH-04833: How a Port scan got me Nokia Hall of Fame ([misc](volumes/misc.md))

## Heap buffer overflow in ChromeOS audio server via D-Bus
- BBH-04840: Uncovering a ChromeOS remote memory corruption vulnerability ([misc](volumes/misc.md))

## Outlook MIME parsing heap corruption via crafted Content-Type
- BBH-04843: Outlook CVE-2022-35742 ([misc](volumes/misc.md))
- BBH-04844: Alternative link ([misc](volumes/misc.md))

## iCalendar property abuse across enterprise calendar apps
- BBH-04848: You Have One New Appwntment: Exploiting iCalendar Properties in Enterprise Applications ([misc](volumes/misc.md))

## Electron custom protocol abuse leading to local file read
- BBH-04850: Critical Local File Read in Electron Desktop App ([misc](volumes/misc.md))

## DoS via unbounded response buffering in Go proxy libraries
- BBH-04856: Multiple Denial of Service (DoS) Vulnerabilities in GoProxy, Smokescreen libraries ([misc](volumes/misc.md))

## FreeBSD kernel LPE via aio_aqueue ucred refcount wrap
- BBH-04857: FreeBSD 11.0-13.0 LPE via aio_aqueue Kernel Refcount Bug ([misc](volumes/misc.md))

## Windows L2TP refcount overflow to use-after-free
- BBH-04859: CVE-2022-30211: Windows L2TP VPN Memory Leak and Use after Free Vulnerability ([misc](volumes/misc.md))

## Salesforce Aura endpoint data exposure via misconfigured controllers
- BBH-04861: Salesforce bug hunting to Critical bug ([misc](volumes/misc.md))

## TP-Link router stack buffer overflow via ping parameter
- BBH-04863: 1day to 0day(CVE-2022-30024) on TP-Link TL-WR841N ([misc](volumes/misc.md))

## Zyxel IP camera root shell via profile import
- BBH-04867: Hacking Zyxel IP cameras to gain a root shell ([misc](volumes/misc.md))

## Unauthenticated phpMyAdmin setup endpoint on UN subdomain
- BBH-04868: How I got into the United Nations’ Hall of Fame ([misc](volumes/misc.md))

## Unauthenticated Grafana panel via nuclei recon
- BBH-04872: Story of 5000$ bounty for Grafana Panel Access in Apple ([misc](volumes/misc.md))

## NTLM relay via srvsvc certificate-mapping off-by-one
- BBH-04873: CVE-2022-30216 - Authentication coercion of the Windows “Server” service ([misc](volumes/misc.md))

## Xiaomi TEE trusted-app flaws forging mobile payments
- BBH-04882: Researching Xiaomi’s TEE to get to Chinese money ([misc](volumes/misc.md))

## Frameshifter HTTP/2-to-HTTP/1 conversion fuzzing
- BBH-04887: Biological Inspiration ([misc](volumes/misc.md))

## Pre-auth RCE chain in VMware Workspace ONE Access (Hekate)
- BBH-04888: IAM Whoever I Say IAM :: Infiltrating VMWare Workspace ONE Access Using a 0-Click Exploit ([misc](volumes/misc.md))

## NTLM hash theft via Outlook reminder UNC path
- BBH-03924: Exploiting CVE-2023-23397: Microsoft Outlook Elevation of Privilege Vulnerability ([misc](volumes/misc.md))

## VMware Workspace ONE Access unauthenticated RCE chain (Hekate)
- BBH-04889: Hekate exploits ([misc](volumes/misc.md))

## IAM zero-click exploit chains (Workspace ONE Access / Hekate)
- BBH-04890: Slides ([misc](volumes/misc.md))

## Titan M one-byte OOB write to StrongBox key leak
- BBH-04892: Attacking Titan M with Only One Byte ([misc](volumes/misc.md))

## Dutch government triple — reflected XSS, open redirect to XSS, CSRF account takeover
- BBH-04893: My Experience on Hacking the Dutch Government ([misc](volumes/misc.md))

## Cisco ASA/ASDM/FirePOWER unsigned packages and root command injection
- BBH-04894: Rapid7 Discovered Vulnerabilities in Cisco ASA, ASDM, and FirePOWER Services Software ([misc](volumes/misc.md))

## Node.js vulnerability mining via Object Dependence Graph
- BBH-04896: Mining Node.js Vulnerabilities via Object Dependence Graph and Query ([misc](volumes/misc.md))

## SAP ICM inter-process desynchronization and MPI use-after-free
- BBH-04898: Advanced Inter-Process Desynchronization in SAP’s HTTP Server ([misc](volumes/misc.md))

## SAP ICM HTTP smuggling via MPI desynchronization
- BBH-04899: Slides ([misc](volumes/misc.md))

## Email confirmation bypass via password-reset magic link
- BBH-04901: Email Confirmation bypass at Instagram ([misc](volumes/misc.md))

## 403 bypass via periodic authorization failure
- BBH-04904: 403 Forbidden Bypass Leading to Admin Endpoint Access. ([misc](volumes/misc.md))

## Linux kernel SCM_RIGHTS garbage collection UAF (CVE-2021-0920)
- BBH-04907: The quantum state of Linux kernel garbage collection CVE-2021-0920 (Part I) ([misc](volumes/misc.md))

## URL parsing differential open redirect (CVE-2021-32786)
- BBH-04908: Security Implications of URL Parsing Differentials ([misc](volumes/misc.md))

## VMware Workspace ONE Access auth bypass and RCE (CVE-2022-31656 / CVE-2022-31659)
- BBH-04911: Dancing on the architecture of VMware Workspace ONE Access (ENG) ([misc](volumes/misc.md))

## Safari ICU out-of-bounds write (CVE-2022-32787)
- BBH-04916: SSD Advisory – Apple Safari ICU Out-Of-Bounds Write ([misc](volumes/misc.md))

## Liferay pre-auth RCE via WAF and reverse-proxy bypass chain
- BBH-04918: Liferay revisited: A tale of 20k$ ([misc](volumes/misc.md))

## Facebook event guest removal failure
- BBH-04919: Irremovable guest in facebook event — Facebook bug bounty ([misc](volumes/misc.md))

## Linux kernel io_uring use-after-free to root via cross-cache heap attack
- BBH-04920: CVE-2022-29582 - An io_uring vulnerability ([misc](volumes/misc.md))

## Race condition on free-sample quantity
- BBH-04921: How i was able to get 29 free products. | Bug Bounty ([misc](volumes/misc.md))

## Unauthenticated exposed Elasticsearch on port 9200
- BBH-04927: Elasticsearch A Easy Win For Bug Bounty Hunters || How To Find and Report ([misc](volumes/misc.md))

## Broken access control via parameter tampering and IDOR on client missions
- BBH-04931: Multiple bugs in one program leads to 1500€ ([misc](volumes/misc.md))

## Deleted Instagram photo retained in data backup beyond retention window
- BBH-04933: Instagram photo was present in data backup nearly after two years being deleted. ([misc](volumes/misc.md))

## Bug bounty methodology — authorization-focused hunting on Web3 programmes
- BBH-04935: How I earned $10,000 within the last 7 months — a 17y/o Edition ([misc](volumes/misc.md))

## UAF via Doc.print() in Acrobat Reader
- BBH-04936: Analysis of Adobe Acrobat Reader Javascript Doc.print() Use-After-Free Vulnerability (CVE-2022-34233) ([misc](volumes/misc.md))

## OS command injection via Shiny R console
- BBH-04939: My Second CVE (CVE-2022-31855) ([misc](volumes/misc.md))

## Unauthenticated path traversal in Arris muhttpd
- BBH-04944: Arris / Arris-variant DSL/Fiber router critical vulnerability exposure ([misc](volumes/misc.md))

## Client-side auth bypass exposes private Yammer groups
- BBH-04945: Reading Message from Microsoft’s Private Yammer Group ([misc](volumes/misc.md))

## HTTP parameter smuggling via Go URL parsing (ParseThru)
- BBH-04946: “ParseThru” – Exploiting HTTP Parameter Smuggling in Golang ([misc](volumes/misc.md))

## ONVIF WS-UsernameToken replay in Dahua cameras
- BBH-04948: Vulnerability in Dahua’s ONVIF Implementation Threatens IP Camera Security ([misc](volumes/misc.md))

## Mali GPU alias integer overflow to kernel memory access
- BBH-04949: Corrupting memory without memory corruption ([misc](volumes/misc.md))

## Safari IDN URL spoofing via U+15AF
- BBH-04950: SSD Advisory – Apple Safari IDN URL Spoofing ([misc](volumes/misc.md))

## X-Forwarded header stripping via hop-by-hop abuse
- BBH-04955: CVE-2022-31813: Forwarding Addresses Is Hard ([misc](volumes/misc.md))

## Sorting oracle leaking password hashes via Django dictsort
- BBH-04956: Disclosing information with a side-channel in Django ([misc](volumes/misc.md))

## macOS SIP bypass via unauthenticated privileged XPC service
- BBH-04960: CVE-2022-26712: The POC for SIP-Bypass Is Even Tweetable ([misc](volumes/misc.md))

## Application DoS via oversized image upload (pixel flood)
- BBH-04964: DoS worth $650 ? Interesting right! ([misc](volumes/misc.md))

## Email spoofing to perform actions as another user (missing SPF/DMARC)
- BBH-04965: Mail Server Misconfiguration leads to sending a fax from anyone’s account on HelloFax (Dropbox BBP) for a bounty of $4,913 ([misc](volumes/misc.md))

## MDM auth bypass via hard-coded scheduler secret
- BBH-04966: With Management Comes Risk: Finding Flaws in FileWave MDM ([misc](volumes/misc.md))

## ASP.NET compilation-cache abuse (stealth webshell and app-pool escape)
- BBH-04967: Deep understand ASPX file handling and some related attack vectors ([misc](volumes/misc.md))

## IoT smart-lock vulnerability cluster (TLS, overflow, BLE, debug interfaces)
- BBH-04968: Technical Advisory – Multiple vulnerabilities in Nuki smart locks (CVE-2022-32509, CVE-2022-32504, CVE-2022-32502, CVE-2022-32507, CVE-2022-32503, CVE-2022-32510, CVE-2022-32506, CVE-2022-32508, CVE-2022-32505) ([misc](volumes/misc.md))

## Application DoS via profile-picture upload state bypass (pixel flood)
- BBH-04973: Un3xpected DoS Attack on Profile Pictur3 ([misc](volumes/misc.md))

## Permanent DoS via unbounded quiz sticker options
- BBH-04976: Permanent Crash Instagram Followers. ([misc](volumes/misc.md))

## RCE and auth bypass via Ivanti Avalanche InfoRail protocol
- BBH-04985: Riding The Inforail To Exploit Ivanti Avalanche ([misc](volumes/misc.md))

## BlogEngine unauthenticated file deletion and CSRF-to-XXE
- BBH-04986: Write-up: BlogEngine .NET - 0day Discovery ([misc](volumes/misc.md))

## OPC UA trusted application check bypass via certificate chain confusion
- BBH-04992: Pwn2Own Miami 2022: OPC UA .NET Standard Trusted Application Check Bypass ([misc](volumes/misc.md))

## Okta cleartext password theft and impersonation via SCIM and Hub & Spoke
- BBH-04993: Authomize Discovers PassBleed Password Stealing and Impersonation Risks in Okta ([misc](volumes/misc.md))

## Vendor response to Okta PassBleed disclosure
- BBH-04994: Okta Response to Security Report ([misc](volumes/misc.md))

## Free purchases via Facebook invoice state-machine abuse
- BBH-04996: Hacking Facebook Invoice: How I could’ve bought anything for Free from Facebook Business Pages ([misc](volumes/misc.md))

## Submitting Google bug reports as another user via email parameter tampering
- BBH-04997: Hey Google Lets submit bug from Victim Account ! ([misc](volumes/misc.md))

## Unauthenticated RavenDB exposed on non-standard port
- BBH-04998: Good things takes time | Story of my first “valid” critical bug! ([misc](volumes/misc.md))

## Exposed .env file leaking live AWS credentials
- BBH-05001: A Story Of My First Bug Bounty ([misc](volumes/misc.md))

## DoS via unbounded image-resize parameters
- BBH-05006: First Bug Bounty from DOS: Taking the service down ([misc](volumes/misc.md))

## Mass IDOR via role parameter in signup
- BBH-05010: Exploiting Arbitrary Object Instantiations in PHP without Custom Classes ([misc](volumes/misc.md))

## Google Meet spam via automated reply script
- BBH-05012: How I spammed a Google meet (But for good) ([misc](volumes/misc.md))

## PHP arbitrary object instantiation to RCE via Imagick MSL
- BBH-05013: Exploiting Arbitrary Object Instantiations in PHP without Custom Classes ([misc](volumes/misc.md))

## URL shortener token brute-force to account takeover
- BBH-05015: Abusing URL Shortners for fun and profit ([misc](volumes/misc.md))

## macOS App Sandbox escape via open --stdin
- BBH-05020: Uncovering a macOS App Sandbox escape vulnerability: A deep dive into CVE-2022-26706 ([misc](volumes/misc.md))

## CSV formula injection via file upload
- BBH-05021: Hacking on a Private Program (Salseforce crm) ([misc](volumes/misc.md))

## Insecure deserialization RCE via .NET remoting (CVE-2022-31199)
- BBH-05023: Netwrix Auditor Advisory ([misc](volumes/misc.md))

## SPIP stored XSS to CSRF to RCE via plugin upload
- BBH-05030: How we have pwned Root-Me in 2022 ([misc](volumes/misc.md))

## Path traversal via file upload filename
- BBH-05033: How I earned 200$ in Bug Bounty Program ([misc](volumes/misc.md))

## SQL injection in Basic auth token
- BBH-05035: Alternative link ([misc](volumes/misc.md))

## Django Trunc/Extract SQL injection (CVE-2022-34265)
- BBH-05047: CVE-2022-34265 ([misc](volumes/misc.md))

## Voter ID portal IDOR + OTP bypass + account deletion
- BBH-05049: Exposing Millions of Voter ID card users’ details. ([misc](volumes/misc.md))

## Installer symlink LPE via permissive DACL
- BBH-05050: Rediscovering Epic Games 0-Days (Forever Unpatched?) ([misc](volumes/misc.md))

## Broken access control across a collaboration suite
- BBH-05051: We Hacked Larksuite For 1 month and Here is what we found ([misc](volumes/misc.md))

## macOS code-signing bypass to root via fake root certificate
- BBH-05057: Get root on macOS 12.3.1: proof-of-concepts for Linus Henze's CoreTrust and DriverKit bugs (CVE-2022-26766, CVE-2022-26763) ([misc](volumes/misc.md))

## PDF parser differential showing different content per reader
- BBH-05058: Two faces of a same PDF document ([misc](volumes/misc.md))

## Email verification bypass by parameter substitution
- BBH-05064: My First Apple Bug And My First Writeup ([misc](volumes/misc.md))

## Premium tier via hidden registration parameter
- BBH-05065: [BugBounty] how do I get a premium tier account without paying a penny ([misc](volumes/misc.md))

## SSRF via link-preview scraper executing attacker JavaScript
- BBH-05066: The Army Of The Headless Browsers ([misc](volumes/misc.md))

## Default credentials on internal service leading to RCE via path traversal
- BBH-05067: Pwning ManageEngine — From PoC to Exploit: A deep dive into CVE-2020–11531 and CVE-2020–11532 ([misc](volumes/misc.md))

## .NET deserialization binder bypass via null-return fallback
- BBH-05069: Bypassing .NET Serialization Binders ([misc](volumes/misc.md))

## Container escape via symlink race in Service Fabric DCA
- BBH-05070: FabricScape: Escaping Service Fabric and Taking Over the Cluster ([misc](volumes/misc.md))

## Rogue MySQL server file read via LOAD DATA LOCAL
- BBH-05072: CVE-2021-3779: Ruby-MySQL Gem Client File Read (FIXED) ([misc](volumes/misc.md))

## Apache mod_sed DoS via buffer-growth OOM
- BBH-05073: CVE-2022-30522 – Denial of Service (DoS) Vulnerability in Apache httpd “mod_sed” filter ([misc](volumes/misc.md))

## FTP-KRB message verification failure allows MITM injection
- BBH-05075: CVE-2022-32208: FTP-KRB bad message verification ([misc](volumes/misc.md))

## curl atomic save widens file permissions
- BBH-05076: CVE-2022-32207: Unpreserved file permissions ([misc](volumes/misc.md))

## HTTP compression chain malloc bomb DoS
- BBH-05077: CVE-2022-32206: HTTP compression denial of service ([misc](volumes/misc.md))

## PHP mysqlnd heap overflow to RCE via rogue MySQL server
- BBH-05083: @cyberguru007's analysis and PoC ([misc](volumes/misc.md))

## Spam filter bypass via stale TLD list
- BBH-05084: Moderation Filter Bypass in support.mozilla.org ([misc](volumes/misc.md))

## Public booking token grants full organisation takeover
- BBH-05085: An Out Of Scope domain Leads To a Critical Bug[$1500] ([misc](volumes/misc.md))

## Pre-auth RCE via ADF Faces deserialization
- BBH-05086: Miracle - One Vulnerability To Rule Them All ([misc](volumes/misc.md))

## ProxyShell-style Exchange RCE chain (SSRF + auth bypass + arbitrary file write)
- BBH-05087: Pwn2Own 2021 Microsoft Exchange Exploit Chain ([misc](volumes/misc.md))

## Stored XSS via SVG upload
- BBH-05090: Filesatck Upload Advisory Summary ([misc](volumes/misc.md))

## Intercom identity verification bypass via Lead-to-User conversion
- BBH-05091: We were vulnerable - how a security company could have vulns ([misc](volumes/misc.md))

## Client-side admin check bypass in IoT admin panels
- BBH-05096: Hacking into the worldwide Jacuzzi SmartTub network ([misc](volumes/misc.md))

## Hardcoded secret bundled in desktop app
- BBH-05101: Bugcrowd report ([misc](volumes/misc.md))

## Account takeover via IDOR in activation endpoint
- BBH-05102: How I hacked one of the biggest Airline in the world ([misc](volumes/misc.md))

## Hidden like/dislike count disclosure via Shorts endpoint
- BBH-05104: How I was able to see likes and dislikes count which is hidden by victim | YouTube #2 ([misc](volumes/misc.md))

## CSRF account takeover via method override
- BBH-05107: Alternative link ([misc](volumes/misc.md))

## Cloud ransomware via version-limit abuse
- BBH-05111: Proofpoint Discovers Potentially Dangerous Microsoft Office 365 Functionality that can Ransom Files Stored on SharePoint and OneDrive ([misc](volumes/misc.md))

## Kernel RCE via Wi-Fi beacon heap overflow
- BBH-05112: CVE-2022-23088: Exploiting A Heap Overflow In The Freebsd Wi-fi Stack ([misc](volumes/misc.md))

## Secure boot bypass via U-Boot USB stack overflow
- BBH-05114: Breaking Secure Boot on Google Nest Hub (2nd Gen) to run Ubuntu ([misc](volumes/misc.md))

## 0-click mobile RCE via logic-bug chain
- BBH-05116: [BugTales] UnZiploc: From 0-click To Platform Compromise ([misc](volumes/misc.md))

## CPU frequency side-channel key extraction
- BBH-05117: Hertzbleed Attack ([misc](volumes/misc.md))

## 403 bypass to internal data exposure
- BBH-05121: 403 bypass on a fortune 100 financial institution (P3) ([misc](volumes/misc.md))

## CSP bypass via dangling iframe and about:blank window.name
- BBH-05125: Bypassing CSP with dangling iframes ([misc](volumes/misc.md))

## Hidden YouTube like/dislike count disclosure via reel API
- BBH-05127: How I was able to see likes and dislikes count which is hidden by victim | YouTube #1 ([misc](volumes/misc.md))

## Linux kernel netfilter heap overflow LPE (CVE-2022-1972)
- BBH-05129: Yet another bug into Netfilter ([misc](volumes/misc.md))

## curl cookie, HSTS and URL parsing flaws (CVE-2022-27779/27780/30115)
- BBH-05130: Finding vulnerabilities in curl 7.83.0 without reading a single-line of C code ([misc](volumes/misc.md))

## Elementor DOM XSS via lightbox videoParams onerror (CVE-2022-29455)
- BBH-05131: Hacking 6.5+ million websites => CVE-2022-29455 (Elementor) ([misc](volumes/misc.md))

## Instagram reel thumbnail change via IDOR (clips_media_id)
- BBH-05132: How I found a Critical Bug in Instagram and Got 49500$ Bounty From Facebook ([misc](volumes/misc.md))

## Facebook Page live video audience restriction bypass on share
- BBH-05133: Same bug different platform ([misc](volumes/misc.md))

## Ed25519 private key recovery via signing oracle with decoupled public key
- BBH-05136: ed25519-unsafe-libs ([misc](volumes/misc.md))

## False auth bypass via tampered login response (CVE-2022-31289 debunked)
- BBH-05137: My first CVE-2022–31289 ([misc](volumes/misc.md))

## SSRF credential leak chained to full compromise
- BBH-05140: Chaining vulnerabilities to criticality in Progress WhatsUp Gold ([misc](volumes/misc.md))

## Decompression bomb DoS in proxy
- BBH-05142: Denial of Service Vulnerability in Envoy Proxy – CVE-2022-29225 ([misc](volumes/misc.md))

## IP de-anonymization via privacy-service flaws
- BBH-05143: De-Anonymization attacks against Proton services ([misc](volumes/misc.md))

## Stack buffer overflow in Windows NFS via crafted RPC reply
- BBH-05148: CVE-2022-26937: Microsoft Windows Network File System NLM Portmap Stack Buffer Overflow ([misc](volumes/misc.md))

## Arbitrary API requests via unsanitised Jupyter notebook HTML
- BBH-05149: Security Vulnerability in GitLab: Sending Arbitrary Requests through Jupyter Notebooks ([misc](volumes/misc.md))

## Restricted-shell escape on Zyxel zysh (format string + command injection)
- BBH-05151: Multiple vulnerabilities in Zyxel zysh ([misc](volumes/misc.md))

## CSRF on OAuth callback linking attacker calendar
- BBH-05154: If It’s a Feature!!! Let’s Abuse It for $750 ([misc](volumes/misc.md))

## Exposed IoT HVAC panels with default credentials
- BBH-05155: How Attacker could have suffocated the company staff ([misc](volumes/misc.md))

## Bitdefender named-pipe crash to SYSTEM via link following
- BBH-05156: Is Exploiting A Null Pointer Deref For LPE Just A Pipe Dream? ([misc](volumes/misc.md))

## Mass hunting admin panels — GeoServer default credentials
- BBH-05157: How I Mass hunt for Admin Panel Access…🤩 ([misc](volumes/misc.md))

## Exposed Nacos instance — unauthenticated user registration and config disclosure
- BBH-05159: How I found a GoldMine but got No Gold ([misc](volumes/misc.md))

## Facebook fuzzy-login account confusion
- BBH-05162: Abusing Facebook’s feature for a permanent account confusion(logic vulnerability) ([misc](volumes/misc.md))

## CSP bypass via WordPress JSONP and Same Origin Method Execution
- BBH-05164: Bypass CSP Using WordPress By Abusing Same Origin Method Execution ([misc](volumes/misc.md))

## Domain admin via GlassFish default credentials and password reuse
- BBH-05165: DOMAIN ADMIN Compromise in 3 HOURS ([misc](volumes/misc.md))

## Subdomain takeover via dangling DNS
- BBH-05168: Hall of Fame Vice Media ? hacking while sleepy… ([misc](volumes/misc.md))

## Site takeover via missing custom-domain validation
- BBH-05176: Hijacking Over 100k GoDaddy Websites ([misc](volumes/misc.md))

## Heap overflow in Canon printer CADM service (Pwn2Own)
- BBH-05177: The Printer Goes BRRRRR!!! ([misc](volumes/misc.md))

## Reflected XSS via archived URL mining
- BBH-05179: How I made it into the United Nations hall of fame as I slept ([misc](volumes/misc.md))

## Email spoofing via Microsoft 365 Direct Send
- BBH-05181: Spoofing Microsoft 365 Like It’s 1995 ([misc](volumes/misc.md))

## VMware VGAuth LPE/DoS via attacker-controlled XML catalog
- BBH-05182: CVE-2022-22977: VMware Guest Authentication Service LPE (FIXED) ([misc](volumes/misc.md))

## E-voting crypto flaws — deserialization DoS, verifier and key-generation weaknesses
- BBH-05185: Finding vulnerabilities in Swiss Post's future e-voting system - Part 2 ([misc](volumes/misc.md))

## Clickjacking on PayPal billing agreement approval
- BBH-05188: Vulnerability In PayPal worth 200000$ bounty, Attacker can Steal Your Balance by One-Click ([misc](volumes/misc.md))

## Application-layer DoS via un rate-limited long-string chat message
- BBH-05190: How I was able to down a service of Microsoft ? Denial of Service (DOS) Attack on Microsoft. ([misc](volumes/misc.md))

## Account pre-hijacking via unverified identifiers
- BBH-05193: Pre-hijacked accounts: An Empirical Study of Security Failures in User Account Creation on the Web ([misc](volumes/misc.md))

## Broken access control via path traversal in Snyk Code file viewer
- BBH-05194: Leaking Your GitHub Repositories With Snyk Code ([misc](volumes/misc.md))

## Mass WordPress plugin audit for unauthenticated SQL injection
- BBH-05195: Research: Auditing WordPress Plugins ([misc](volumes/misc.md))

## Salesforce Community guest access to internal documents
- BBH-05198: Alternative link ([misc](volumes/misc.md))

## Unsafe YAML deserialization in Oracle Helidon (CVE-2022-21404)
- BBH-05200: CVE-2022-21404: Another Story Of Developers Fixing Vulnerabilities Unknowingly Because Of CodeQL ([misc](volumes/misc.md))

## Guest-to-host VM escape via unbounded memcpy in Parallels toolgate
- BBH-05201: Exploiting an Unbounded memcpy in Parallels Desktop: A Pwn2Own 2021 Guest-to-Host Virtualization Escape ([misc](volumes/misc.md))

## Paid app download without purchase via AppGallery API
- BBH-05204: Vulnerability in Huawei's AppGallery can download paid apps for free ([misc](volumes/misc.md))

## Oracle E-Business self-registration PII and SQL exposure
- BBH-05212: My New Discovery In Oracle E-Business Login Panel That Allowed To Access For All Employees Information's & In Some cases Passwords At More Than 1000 Companies ([misc](volumes/misc.md))

## SaaS vanity URL spoofing for phishing
- BBH-05217: Spoofing SaaS Vanity URLs for Social Engineering Attacks ([misc](volumes/misc.md))

## Pre-created Active Directory computer account takeover
- BBH-05218: Diving Into Pre-created Computer Accounts ([misc](volumes/misc.md))

## Reflected XSS via ResolveURI with Imperva WAF bypass
- BBH-05221: ResolveURI RXSS Imperva Waf Bypass ([misc](volumes/misc.md))

## Exposed AWS keys in JavaScript leading to full admin access
- BBH-05228: The $16,000 Dev Mistake ([misc](volumes/misc.md))

## Cloudflare Pages container escape via Azure DevOps variable injection
- BBH-05230: Part 2: The two privescs ([misc](volumes/misc.md))

## Cloudflare Pages kubelet API Git credential theft
- BBH-05231: Part 3: The return of the secrets ([misc](volumes/misc.md))

## Admin account creation via hardcoded token in JavaScript
- BBH-05234: How We hacked (bypassed) Admin Panel just by JS file ([misc](volumes/misc.md))

## Silent app install via exported Galaxy Store activity
- BBH-05237: Samsung Galaxy - Any App Can Install Any App In The Galaxy App Store ([misc](volumes/misc.md))

## External storage read via Samsung Flow intent proxy
- BBH-05238: Samsung Flow - Any App Can Read The External Storage ([misc](volumes/misc.md))

## Permanent zero-click Instagram DoS via null-username group member
- BBH-05239: Remotely permanent crash any Instagram user via permanent DoS in user DM's. ([misc](volumes/misc.md))

## RCE via gh run download writing into .git
- BBH-05242: [UNPATCHED] Cli: gh run download implementation allows overwriting git repository configuration upon artifacts downloading ([misc](volumes/misc.md))

## Pre-auth RCE in dotCMS via path traversal file upload
- BBH-05243: Hacking a Bank by Finding a 0day in DotCMS ([misc](volumes/misc.md))

## WordPress vuln hunting via dorks, Nuclei and WPScan
- BBH-05245: How I got a lousyT-Shirt from the Dutch Government. ([misc](volumes/misc.md))

## Page admin identity disclosure via Reels voice confusion
- BBH-05248: Page Admin Disclosure when Posting a Reel ([misc](volumes/misc.md))

## Contact point deanonymization via Workplace password reset
- BBH-05251: Contact Point Deanonymization Vulnerability in Meta ([misc](volumes/misc.md))

## LFI via ebook download parameter after WAF bypass via origin IP
- BBH-05255: Bypassing WAF for $2222 ([misc](volumes/misc.md))

## Package planting via forced npm maintainership
- BBH-05258: Package Planting: Are You [Unknowingly] Maintaining Poisoned Packages? ([misc](volumes/misc.md))

## Paywall blur bypass via DevTools CSS edit
- BBH-05260: Unlock any blur text/picture without membership/subscription on Scribd.com |By Neuchi ([misc](volumes/misc.md))

## Reflected text injection on Apple activation page
- BBH-05262: How I got Apple Hall Of Fame ! ([misc](volumes/misc.md))

## Private-program multi-bug chain (git leak, NFS, SSRF to GCP)
- BBH-05264: Adventures Into The MeowCorp Bug Bounty Program ([misc](volumes/misc.md))

## Graph API audit-log access via complex filter bypass
- BBH-05268: Gaining Unlimited access to graph AuditLogs endpoint using complex filters with non-privileged user account ([misc](volumes/misc.md))

## ECDSA blank-signature bypass in Java (CVE-2022-21449)
- BBH-05270: CVE-2022-21449: Psychic Signatures in Java ([misc](volumes/misc.md))

## CVE-2022-21449 scope clarifications
- BBH-05271: A few clarifications about CVE-2022-21449 ([misc](volumes/misc.md))

## CVE-2022-21449 hands-on lab (JWT null signature)
- BBH-05272: Lab by @datadoghq ([misc](volumes/misc.md))

## CVE-2022-21449 explainer and JWT bypass walkthrough
- BBH-05273: Lab by @SecCodeWarrior ([misc](volumes/misc.md))

## SOP bypass via Adobe Acrobat extension
- BBH-05275: Adobe Acrobat hollowing out same-origin policy ([misc](volumes/misc.md))

## XS-Leak via HTTP/1 connection limit on Dynamics CRM
- BBH-05280: XSLeaking with my best bud SOP ([misc](volumes/misc.md))

## ENS domain spoofing via metadata service
- BBH-05281: How we spoofed ENS domains for $15k ([misc](volumes/misc.md))

## IP logger injection via unverified image URL
- BBH-05284: Crazy Simple Insecure Design & 300$ Bounty! ([misc](volumes/misc.md))

## TURN server relay abuse in Cisco Expressway
- BBH-05287: Multiple Vulnerabilities in Cisco Expressway ([misc](volumes/misc.md))

## Sensitive file disclosure via ffuf wordlist fuzzing
- BBH-05288: United Nations bug bounty[writeup] ([misc](volumes/misc.md))

## Snort Modbus preprocessor integer overflow DoS
- BBH-05290: Blinding Snort: Breaking The Modbus OT Preprocessor ([misc](volumes/misc.md))

## Exposed credentials via GitHub dorking
- BBH-05292: MY First Bug In Hackerone ([misc](volumes/misc.md))

## Black-box fuzzing of DPI dissectors with E9AFL
- BBH-05295: Inside the Black Box | How We Fuzzed Microsoft Defender for IoT and Found Multiple Vulnerabilities ([misc](volumes/misc.md))

## Revoked admin session still valid in Zoho People
- BBH-05301: Broken session control leads to access the admin panel even after revoking the access!! — #ZOHO ([misc](volumes/misc.md))

## Credentials leaked in git commit metadata
- BBH-05302: NotGitBleed ([misc](volumes/misc.md))

## #100DaysOfHacking consistency challenge
- BBH-05306: The #100DaysOfHacking Challenge : A Game Changer for Me ([misc](volumes/misc.md))

## Facebook Lite ignores Only Me privacy setting
- BBH-05307: Privacy Disclosure on Facebook Lite after Creating a Post ([misc](volumes/misc.md))

## Unauthenticated PII exposure via Easy Appointments API
- BBH-05309: Securing Easy Appointments and earning CVE-2022-0482 ([misc](volumes/misc.md))

## Payment bypass via exposed return URL
- BBH-05318: The Bug That Kept On Giving :: PaymentBypass :: Eposed Return Url ([misc](volumes/misc.md))

## Email harvesting via SQL LIKE wildcard injection
- BBH-05319: CVE-2021-4119: [Bookstack] Email harvesting via SQL "LIKE" clause exploitation ([misc](volumes/misc.md))

## Password reset IDOR leading to full account takeover
- BBH-05322: How I hacked one of the biggest airlines group of the world ([misc](volumes/misc.md))
- BBH-05323: Alternative link ([misc](volumes/misc.md))

## Impostor-report notification spoofing via unverified contact email
- BBH-05326: Spoof as another Facebook user to report an impostor account ([misc](volumes/misc.md))

## NoSQL injection via OData $filter parameter
- BBH-05328: Alternative link ([misc](volumes/misc.md))

## macOS root privilege escalation via SUHelper (CVE-2022-22639)
- BBH-05330: PoC ([misc](volumes/misc.md))

## Social media handle takeover via unclaimed linked username
- BBH-05335: Hacked Instagram Handle Of Samsung…. ([misc](volumes/misc.md))

## Linux kernel LPE via nf_tables register validation overflow (CVE-2022-1015/1016)
- BBH-05336: How The Tables Have Turned: An analysis of two new Linux vulnerabilities in nf_tables ([misc](volumes/misc.md))

## Facebook View-as friends list disclosure
- BBH-05337: View Friends List of any users using “View as” | Facebook Bug bounty ([misc](volumes/misc.md))

## Reflected XSS in account lookup form
- BBH-05338: Multiple Times I Hacked Duke University With RXSS Vulnerability!!! ([misc](volumes/misc.md))

## Permanent account DoS via lockout session destruction
- BBH-05339: Design Flaw : A Tale of Permanent DOS (Informative -> Triaged) ([misc](volumes/misc.md))

## Stored XSS via login CSRF + open redirect chain
- BBH-05342: Small bugs are more dangerous than you think ([misc](volumes/misc.md))

## DKIM deployment measurement study
- BBH-05344: A Large-scale and Longitudinal Measurement Study of DKIM Deployment ([misc](volumes/misc.md))

## Blind XSS via guild name in game admin panel
- BBH-05347: Got Access To Dota 2 Admin Panel By Exploiting In-game Feature ([misc](volumes/misc.md))

## Unauthenticated Netatalk heap overflow RCE on NAS
- BBH-05355: Your NAS is not your NAS ! ([misc](volumes/misc.md))

## Stored XSS via lookalike-subdomain iframe
- BBH-05358: How I was able to rick roll every users on root-me.org ([misc](volumes/misc.md))

## Account takeover via unbound SSO callback (CSRF)
- BBH-05362: Bug Bounty Adventures: A NodeBB 0-day ([misc](volumes/misc.md))

## Clipboard poisoning + formula exfiltration in framed Sheets
- BBH-05363: Clipboard hazard with Google Sheets ([misc](volumes/misc.md))

## Pre-auth RCE in Netgear router via update-file stack overflow
- BBH-05365: Pwn2Own Austin 2021 : Defeating The Netgear R6700V3 ([misc](volumes/misc.md))

## TCC bypass via VSCode unsaved-edit backups
- BBH-05375: Targeting Visual Studio Code for macOS: File Discovery and a TCC bypass (kinda) ([misc](volumes/misc.md))

## Revoked share still playable via captured session
- BBH-05378: Broken session control leads to access private videos using the shared link even after revoking the access for specific time!! — #GoogleVRP ([misc](volumes/misc.md))

## Environment variable leak via showSaveFilePicker
- BBH-05380: CVE-2022-0337 System environment variables leak on Google Chrome, Microsoft Edge and Opera ([misc](volumes/misc.md))

## iOS Files.app symlink following to exfiltrate app data and iCloud Drive
- BBH-05381: Files.app Symbolic Link Following ([misc](volumes/misc.md))

## Payment method confirmation bypass via leaked eventId
- BBH-05385: Bypass confirmation to add payment method. ([misc](volumes/misc.md))

## Go CLI for fast multi-URL GET fuzzing (XSS/SQLi helper)
- BBH-05393: frequest ([misc](volumes/misc.md))

## GateKeeper bypass via gzip decompression dropping quarantine attribute
- BBH-05398: CVE-2022-22616: Simple way to bypass GateKeeper, hidden for years ([misc](volumes/misc.md))

## Apple ID phishing via unauthenticated CoreFollowUp daemon (CVE-2022-22660)
- BBH-05401: How a macOS bug could have allowed for a serious phishing attack against users ([misc](volumes/misc.md))

## Weak admin password via origin-IP recon
- BBH-05403: Alternative link ([misc](volumes/misc.md))

## Code injection into browser extension via jQuery data fallback
- BBH-05408: Party time: Injecting code into Teleparty extension ([misc](volumes/misc.md))

## PHP disable_functions bypass via LD_PRELOAD
- BBH-05409: How I bypassed disable_functions in php to get a remote shell ([misc](volumes/misc.md))

## Audience restriction bypass on crossposted Facebook Live
- BBH-05422: Demographic Misconfiguration on Facebook live ([misc](volumes/misc.md))

## Pre-auth root RCE on NETGEAR router via auth bypass + ping injection
- BBH-05423: SSD Advisory – NETGEAR DGND3700v2 PreAuth Root Access ([misc](volumes/misc.md))

## GKE Autopilot container escape to shadow admin
- BBH-05425: Container Escape to Shadow Admin: GKE Autopilot Vulnerabilities ([misc](volumes/misc.md))

## Log4Shell JNDI injection in Google VMware Engine vCenter
- BBH-05426: Log4shell in google $1337.00 ([misc](volumes/misc.md))

## DDoS via abused website-monitoring service
- BBH-05427: How I managed to make a DDoS attack by exploiting a company’s service — Bug Bounty ([misc](volumes/misc.md))

## Critical findings via passive OSINT analysis
- BBH-05431: Some critical vulnerabilities found with passive analysis on bug bounty programs explained ([misc](volumes/misc.md))

## WhatsApp biometric lock bypass via incoming call
- BBH-05432: WhatsApp Bug Bounty: Bypassing biometric authentication using voip ([misc](volumes/misc.md))

## webOS notification manager privilege escalation
- BBH-05441: webOS Revisited - Even More Mistaken Identities ([misc](volumes/misc.md))

## Skype extension identity leak via sessionStorage
- BBH-05443: Skype extension: All functionality broken? Still exploitable! ([misc](volumes/misc.md))

## HDiff semantic gap attacks in HTTP implementations
- BBH-05445: HDiff: A Semi-automatic Framework for Discovering Semantic Gap Attack in HTTP Implementations ([misc](volumes/misc.md))

## LFI to RCE via markdown image import
- BBH-05446: Pwning a Server using Markdown ([misc](volumes/misc.md))

## Netgear KC_PRINT stack overflow RCE
- BBH-05447: BrokenPrint: A Netgear stack overflow ([misc](volumes/misc.md))

## Subscription bypass via signup API parameter injection
- BBH-05448: Hacking Subscription Plans for free service. ([misc](volumes/misc.md))

## Spring Cloud Gateway SpEL injection RCE (CVE-2022-22947)
- BBH-05449: CVE-2022-22947: SpEL Casting And Evil Beans ([misc](volumes/misc.md))

## Price tampering via opaque price identifier swap
- BBH-05452: A Weird Price Tampering Vulnerability ([misc](volumes/misc.md))

## Facebook new-email visibility bypass via ID recovery
- BBH-05453: Bypassing default visibility for newly-added email in Facebook(Part I - Submitting I.D) ([misc](volumes/misc.md))

## Facebook new-email visibility bypass via trusted contacts
- BBH-05454: Part II - Trusted Contacts ([misc](volumes/misc.md))

## Google Groups mass unsubscribe via auto-forward
- BBH-05467: Send a Email to me and get kicked out of Google Groups !! — #GoogleVRP — A Feature that almost broke Google Groups !! ([misc](volumes/misc.md))

## Dutch government recon methodology
- BBH-05472: My Experience of Hacking Dutch Government ([misc](volumes/misc.md))

## Passive recon with Spyse
- BBH-05474: Part-I ([misc](volumes/misc.md))

## 403 bypass via copied auth header
- BBH-05480: 403 forbidden bypass & Accessing config files using a header ([misc](volumes/misc.md))

## Sensitive files via directory brute-forcing
- BBH-05486: Hacked Dutch Government Website. All I got was this l̶o̶u̶s̶y̶ cool T-Shirt. ([misc](volumes/misc.md))

## LinkedIn weekly limit bypass via responsive mode
- BBH-05487: Bug Report; Bypassing Weekly Limits In Basic (Free) LinkedIn Account ([misc](volumes/misc.md))

## Private live video access via GraphQL trim
- BBH-05489: Trim private live videos and access them (Meta bug bounty) ([misc](volumes/misc.md))

## Static taint analysis with Binary Ninja
- BBH-05490: Static Taint Analysis Using Binary Ninja: A Case Study Of MySQL Cluster Vulnerabilities ([misc](volumes/misc.md))

## Subdomain takeover via Unbounce
- BBH-05493: My First Bounty and How I Got It ([misc](volumes/misc.md))

## Broken link hijacking via User-Agent-dependent Play Store link
- BBH-05497: Broken Link Hijacking - Mr. User-Agent ([misc](volumes/misc.md))

## Taint analysis for unauthenticated MySQL Cluster OOB bugs
- BBH-05503: Mindshare: When Mysql Cluster Encounters Taint Analysis ([misc](volumes/misc.md))

## URL spoofing via intercepted Teams chat message anchor
- BBH-05504: Microsoft Team’s Unpatched URL Spoofing Vulnerability ([misc](volumes/misc.md))

## Unauthenticated file read via Atlassian Bamboo /chart endpoint
- BBH-05505: How I hacked Google to read files from their servers for free! ([misc](volumes/misc.md))

## SAP ICMAD vulnerability family overview
- BBH-05506: ICMAD SAP Vulnerabilities (CVE-2022-22536, CVE-2022-22532 & CVE-2022-22533) ([misc](volumes/misc.md))

## Glints mass PII exposure via broken access control
- BBH-05508: Story of critical security flaws I found in Glints ([misc](volumes/misc.md))

## Time-based SQL injection found via mobile Google dorking
- BBH-05521: How I found a critical P1 bug in 5 minutes using a cellphone — Bug Bounty ([misc](volumes/misc.md))

## RCE via PHPUnit with file read after shell functions disabled
- BBH-05524: How I bypassed PHP functions to read sensitive files on server ([misc](volumes/misc.md))

## Semi-automated WordPress plugin fuzzing
- BBH-05530: A technique to semi-automatically find vulnerabilities in WordPress plugins ([misc](volumes/misc.md))

## SSRF via image proxy to cloud metadata
- BBH-05535: My experience of Hacking The Dutch Government ([misc](volumes/misc.md))

## Uninitialized memory leak via QUIC RESET_STREAM in H2O/Fastly
- BBH-05540: A story of leaking uninitialized memory from Fastly ([misc](volumes/misc.md))

## Flask session forgery via hard-coded SECRET_KEY
- BBH-05543: Flask Security ([misc](volumes/misc.md))

## SSRF via Google Drive integration downloadUrl control
- BBH-05544: Hacking Google Drive Integrations ([misc](volumes/misc.md))

## Missing rate limiting on OTP verification lets attacker confirm any phone number
- BBH-05546: Missing rate-limiting. How I was able to add any unowned phone number to my Facebook account? (Bounty: 5000 USD) ([misc](volumes/misc.md))

## Reflected XSS via X-Forwarded-Host header
- BBH-05551: HackerOne report ([misc](volumes/misc.md))

## SSITH hardware security bypass
- BBH-05553: How I hacked my way to the top of DARPA’s hardware bug bounty ([misc](volumes/misc.md))

## Cache poisoning to stored XSS via Referer header
- BBH-05554: How I Made $16,500 Hacking CDN Caching Servers — Part 1 ([misc](volumes/misc.md))

## Cache poisoning to stored XSS via X-Forwarded-For
- BBH-05555: Part 2 ([misc](volumes/misc.md))

## Cache poisoning DoS via X-Forwarded-Scheme
- BBH-05556: Part 3 ([misc](volumes/misc.md))

## Outlook security feature bypass via URI parsing
- BBH-05564: CVE-2020-0696 - Microsoft Outlook Security Feature Bypass Vulnerability ([misc](volumes/misc.md))

## Buffer overflow in Xiongmai DVR RTSP server
- BBH-05567: Exploiting: Buffer overflow in Xiongmai DVRs ([misc](volumes/misc.md))

## Linux kernel heap overflow CVE-2022-0185
- BBH-05568: CVE-2022-0185 - Winning a $31337 Bounty after Pwning Ubuntu and Escaping Google's KCTF Containers ([misc](volumes/misc.md))

## MSRC report updates disclosure via guessable report ID
- BBH-05569: How I could have read your confidential bug reports by simple mail? ([misc](volumes/misc.md))

## Safari UXSS via iCloud ShareBear webarchive
- BBH-05570: Hacking the Apple Webcam (again) ([misc](volumes/misc.md))

## Stored XSS via unsanitised YouTube embed title
- BBH-05573: First Valid BUG Finding At Microsoft And I Got the Acknowledgments Page Microsoft ([misc](volumes/misc.md))

## Tesla remote takeover via exposed TeslaMate defaults
- BBH-05575: How I got access to 25+ Tesla’s around the world. By accident. And curiosity. ([misc](volumes/misc.md))

## Hardcoded credentials to arbitrary HQL execution in SolarWinds Web Help Desk
- BBH-05576: Solarwinds Web Help Desk: When the Helpdesk is too Helpful ([misc](volumes/misc.md))

## Path traversal and LFI across Synack Red Team targets
- BBH-05578: Alternative link ([misc](volumes/misc.md))

## Symfony debug mode exposing profiler and DB credentials
- BBH-05579: How I was able to find multiple vulnerabilities of a Symfony Web Framework web application ([misc](volumes/misc.md))

## OTP bypass via PATCH-to-PUT method swap
- BBH-05584: How I messed up my own profile data ([misc](volumes/misc.md))

## E-voting audit — trust-boundary and signature flaws
- BBH-05586: Finding vulnerabilities in Swiss Post’s future e-voting system - Part 1 ([misc](volumes/misc.md))

## Zero-click RCE research in video conferencing
- BBH-05588: Zooming in on Zero-click Exploits ([misc](volumes/misc.md))

## MFA bypass via mixed authentication modes
- BBH-05589: Mixed Messages: Busting Box’s MFA Methods ([misc](volumes/misc.md))

## High-frequency hunting methodology and findings
- BBH-05596: 120 Days of High Frequency Hunting ([misc](volumes/misc.md))

## Per-device setting leaking across accounts
- BBH-05598: FB Lite All Users Active Status Changed ([misc](volumes/misc.md))

## Mobile browser XSS via unsanitized title in Readmode
- BBH-05600: Xiaomi Execute Arbitrary JavaScript ([misc](volumes/misc.md))

## Redirect-loop denial of service via locale prefix
- BBH-05604: How I downed acronis.com in 2 minutes — Lucky bug write up ([misc](volumes/misc.md))

## URL parser confusion leading to SSRF and open redirect
- BBH-05606: Exploiting URL Parsers: The Good, Bad, And Inconsistent ([misc](volumes/misc.md))

## macOS TCC bypass via fake TCC database (powerdir)
- BBH-05609: New macOS vulnerability, “powerdir,” could lead to unauthorized user data access ([misc](volumes/misc.md))

## Log4j RCE found via static code analysis
- BBH-05610: How did I find Log4j vulnerability via Static Code Analysis and receive €€€ bounty? ([misc](volumes/misc.md))

## Public S3 bucket exposing millions of users' data
- BBH-05613: A Tale Of 5250$: How I Accessed Millions Of User’s Data Including Their National ID’s ([misc](volumes/misc.md))

## Signed Excel add-in code injection via Excel4 macro
- BBH-05614: A phishing document signed by Microsoft – part 2 ([misc](volumes/misc.md))

## Redash default secret key admin takeover (CVE-2021-41192)
- BBH-05615: Exploiting Redash instances with CVE-2021-41192 ([misc](volumes/misc.md))

## Instagram Shop username spoofing via merchant_id
- BBH-05616: How I was able to spoof any Instagram username on Instagram shop ([misc](volumes/misc.md))

## PIN code protection bypass via alternate activation endpoint
- BBH-05626: How i was able to bypass a Pin code Protection ([misc](volumes/misc.md))

## YouTube ads bypass via native video controls
- BBH-05627: Story of YouTube’s Unfixable Ads Bypass ([misc](volumes/misc.md))

## Bug-hunting year in review — Streamlabs and private programs
- BBH-05634: Bug Hunting Journey of 2021 ([misc](volumes/misc.md))

## Privilege escalation via reviewer role in Dialogflow
- BBH-05635: My first Google HOF ([misc](volumes/misc.md))

## Unauthenticated Apple ID data disclosure via HTTP method change
- BBH-05636: Here’s How I Could Read Anyone’s Apple ID Metrics Remotely. ([misc](volumes/misc.md))

## Browser crash via emoji flood email
- BBH-05639: How I Am Able To Crash Anyone’s Mozilla Firefox Browser By Sending An Email ([misc](volumes/misc.md))

## Profile lock bypass via response manipulation
- BBH-05649: How I Bypassed Netflix Profile Lock? ([misc](volumes/misc.md))

## MS Teams link preview vulnerabilities (SSRF, spoofing, IP leak, DoS)
- BBH-05657: MS Teams: 1 feature, 4 vulnerabilities ([misc](volumes/misc.md))

## Origin IP discovery behind Cloudflare WAF via Shodan
- BBH-05658: How I was able to bypass WAF and find the origin IP and a few sensitive files ([misc](volumes/misc.md))

## Verification bypass via phone-call option on web
- BBH-05661: How I found (P2) Broken Authentication with Zero Skill of Hacking ([misc](volumes/misc.md))

## 2FA bypass via direct dashboard navigation
- BBH-05664: Alternative link ([misc](volumes/misc.md))

## Page admin disclosure via GraphQL IDOR
- BBH-05668: How I was able to reveal page admin of almost any page on Facebook ([misc](volumes/misc.md))

## Stored XSS in browser extension via unchecked postMessage
- BBH-05670: Yes, fun browser extensions can have vulnerabilities too! ([misc](volumes/misc.md))

## Meeting disruption via duplicate joins without CAPTCHA
- BBH-05672: Hacked Google-Meet…??! ([misc](volumes/misc.md))

## Seller PII leak via HTML source and unauthenticated IDOR API
- BBH-05676: Gumtree – leaking your data and not really listening ([misc](volumes/misc.md))

## Gatekeeper bypass via Automator symlink substitution
- BBH-05678: Bypassing the macOS Gatekeeper ([misc](volumes/misc.md))

## Reflected XSS in Oracle BI found via Shodan
- BBH-05680: Alternative link ([misc](volumes/misc.md))

## WAF bypass via encoded sleep for time-based SQLi
- BBH-05681: How I Bypassed Incapsula WAF By Imperva ([misc](volumes/misc.md))

## ASLR leak via RDP printer cache registry
- BBH-05687: Remote ASLR Leak in Microsoft's RDP Client through Printer Cache Registry (CVE-2021-38665) ([misc](volumes/misc.md))

## Phishing via WWW-Authenticate prompt in Apple Mail replies
- BBH-05689: Don’t Reply: A Clever Phishing Method In Apple’s Mail App ([misc](volumes/misc.md))

## Signed Excel add-in loading unsigned XLL (CVE-2021-28449)
- BBH-05690: A phishing document signed by Microsoft – part 1 ([misc](volumes/misc.md))

## Admin access via GraphQL isAdmin response manipulation
- BBH-05697: Another Admin panel ([misc](volumes/misc.md))

## WordPress credentials leaked via public .DS_Store file
- BBH-05698: Microsoft Vancouver leaking website credentials via overlooked DS_STORE file ([misc](volumes/misc.md))

## IDOR in Dubsmash UpdateSound GraphQL mutation
- BBH-05701: How I was able to change Reddit acquired Dubsmash’s music library sound tracks. ([misc](volumes/misc.md))

## Admin login bypass via client-side loginChk() manipulation
- BBH-05702: Hacking into Admin Panel of U.S Federal government system C.A.R.S — without credentials. ([misc](volumes/misc.md))

## IDOR in Facebook Portal photo album media IDs
- BBH-05706: This is how i was able to See and Delete your Private Facebook Portal photos ([misc](volumes/misc.md))

## OTP brute-force via IP-rotation rate-limit bypass
- BBH-05707: How I managed to hack User accounts of a billion-dollar sport platform ([misc](volumes/misc.md))

## Deleted KYC document still publicly accessible in S3
- BBH-05709: How I accessed the Sensitive document which I had already deleted ([misc](volumes/misc.md))

## Instagram ad account disclosure via GraphQL endpoint
- BBH-05711: Disclose Ad Accounts linked with Instagram Accounts ([misc](volumes/misc.md))

## NSS BigSig buffer overflow via oversized signature (CVE-2021-43527)
- BBH-05716: This shouldn't have happened: A vulnerability postmortem ([misc](volumes/misc.md))

## Fraudulent VAS activation via MSISDN header injection in Opera Mini
- BBH-05726: Play The Opera Please ([misc](volumes/misc.md))

## Reflected XSS in cPanel legacy login page via invalid UTF-8 (SEC-596)
- BBH-05729: SEC-596 ([misc](volumes/misc.md))

## Chrome Ad-Heavy intervention bypass via history.back()
- BBH-05731: SSD Advisory – Chrome Ad Heavy Bypass (via history.back()) ([misc](volumes/misc.md))

## Unauthenticated Rocket.Chat room message read
- BBH-05734: RocketChat - Monitor User Messages ([misc](volumes/misc.md))

## ModSecurity JSON parsing DoS (CVE-2021-42717)
- BBH-05739: ModSecurity DoS Vulnerability in JSON Parsing (CVE-2021-42717) ([misc](volumes/misc.md))

## XSS on Apple subdomains chained with permissive CORS to leak PII
- BBH-05741: Alternative link ([misc](volumes/misc.md))

## Vue.js script gadget XSS via slot-scope
- BBH-05744: From Intigriti challenge to a Vue.js script gadget ([misc](volumes/misc.md))

## NTLM relay via WSUS over HTTP
- BBH-05745: GoSecure Investigates Abusing Windows Server Update Services (WSUS) to Enable NTLM Relaying Attacks ([misc](volumes/misc.md))

## Cross-site WebSocket hijacking to read victim messages
- BBH-05747: Peeping through a Web-Socket ([misc](volumes/misc.md))

## Apple security report IDOR via predictable report IDs
- BBH-05749: Hacking Apple Security Report System ([misc](volumes/misc.md))

## Java Memory DoS via attacker-controlled allocation size
- BBH-05753: A common defect in java system-Memory DoS (include CVE-2021-2344, CVE-2021-2371, CVE-2021-2376, CVE-2021-2378) ([misc](volumes/misc.md))

## SSRF via URL whitelist bypass in Google App Engine proxy
- BBH-05754: URL whitelist bypass in https://cxl-services.appspot.com ([misc](volumes/misc.md))

## LMS source review: Chamilo phar deserialisation and CSRF to RCE, Moodle XSS to admin takeover
- BBH-05761: Diving into Open-source LMS Codebases ([misc](volumes/misc.md))

## Flurry programmatic-user email change blocks new signups
- BBH-05762: DOS attack in Yahoo, How i was able to deny new users from service? ([misc](volumes/misc.md))

## Broken link hijacking via orphaned Google Play Store link
- BBH-05766: Broken Link Hijacking — 404 Google Play Store— xxx$ Bounty ([misc](volumes/misc.md))

## WebKit CSP violation report leaks OAuth tokens in SSO redirects
- BBH-05767: Exploiting CSP in Webkit to Break Authentication & Authorization ([misc](volumes/misc.md))

## Public Jira instance exposes users, projects and filters
- BBH-05770: How I got $200 in 30 Seconds. ([misc](volumes/misc.md))

## Google Earth Pro KML XSS exfiltrates /etc/environment
- BBH-05774: Write Up – Google VRP Bug Bounty: /etc/environment Local Variables Exfiltrated On Linux Google Earth Pro Desktop App – $1,337 USD ([misc](volumes/misc.md))

## Chrome heavy-ad intervention bypass via SharedWorker fetch
- BBH-05781: Bypass Chrome Ad-Heavy detection mechanism ([misc](volumes/misc.md))

## Sony hidden redirect parameters lead to open redirects
- BBH-05783: SONY Hunting I: Discovering Hidden Parameters (5x SWAG) ([misc](volumes/misc.md))

## OAuth redirect_uri parameter pollution
- BBH-05784: Insufficient Redirect URI validation: The risk of allowing to dynamically add arbitrary query parameters and fragments to the redirect_uri ([misc](volumes/misc.md))

## Frida hook bypasses hardware video limit
- BBH-05786: Bypass video capture limit on Ray-Ban Stories ([misc](volumes/misc.md))

## Filter bypass via double encoding
- BBH-05790: Fiverr email restriction bypassed | Bounty 100$ ([misc](volumes/misc.md))

## IDOR deletes another user's data
- BBH-05794: Never Give Up — Story of Hacking Dutch Government and Earning that Dutch Swag. ([misc](volumes/misc.md))

## Missing length check crashes mobile app
- BBH-05795: This is how i was able to Permanently Crash all Mapillary users within minutes ([misc](volumes/misc.md))

## Dev-mode profiler exposes production secrets
- BBH-05797: One misconfiguration to rule them all ([misc](volumes/misc.md))

## macOS SIP bypass via zshenv and installer
- BBH-05799: Microsoft finds new macOS vulnerability, Shrootless, that could bypass System Integrity Protection ([misc](volumes/misc.md))

## Unauthenticated cache purge
- BBH-05803: Unauthenticated Cache Purge ([misc](volumes/misc.md))

## Account takeover via JWT response manipulation
- BBH-05804: Unauthorized access to any user’s account. ([misc](volumes/misc.md))

## Use-after-free via Voice Control race condition
- BBH-05807: Use-After-Free in Voice Control: CVE-2021-30902 Write-up ([misc](volumes/misc.md))

## Zimbra local root via sudo zmslapd module load
- BBH-05808: Zimbra “zmslapd” Local Root Exploit. ([misc](volumes/misc.md))

## Zimbra local root via sudo nginx config load
- BBH-05810: Zimbra “nginx” Local Root Exploit ([misc](volumes/misc.md))

## Chrome use-after-free via select element options
- BBH-05814: Google Chrome Vulnerability Worth for $6K: Use After Free (CVE-2021-30573) ([misc](volumes/misc.md))

## Empty 200 response fingerprinting via headers
- BBH-05818: A story of another awesome old school hacking that lead to a cool P1 bug ([misc](volumes/misc.md))

## Google Cloud SQL post-compromise attack vectors
- BBH-05827: The Speckle Umbrella story — part 2 ([misc](volumes/misc.md))

## WordPress plugin chain to RCE via race condition
- BBH-05828: Independently Secure, Together Not So Much – A Story Of 2 WP Plugins ([misc](volumes/misc.md))

## Malware delivery via file download parameter abuse
- BBH-05831: Exploitation of file’s download parameters to create potential risk of malware delivery: $200 bug! ([misc](volumes/misc.md))

## Local file read via null-byte link in Google Earth Pro
- BBH-05833: Write Up – Google VRP N/A: Arbitrary Local File Read (Macos) Via &#x3c;&#x61;&#x3e; Tag And Null Byte (&#x25;&#x30;&#x30;) In Google Earth Pro Desktop App ([misc](volumes/misc.md))

## XSLeak de-anonymisation via Slack file sharing
- BBH-05835: Abusing Slack’s file-sharing functionality to de-anonymise fellow workspace members ([misc](volumes/misc.md))

## ESET license credential theft via insecure update channel
- BBH-05836: ESET Endpoint Security credentials theft ([misc](volumes/misc.md))

## IPFS FUSE mount symlink escape to local file read
- BBH-05838: Stealing all your secrets using IPFS Mounts ([misc](volumes/misc.md))

## Video transcoding DoS via forged MP4 duration
- BBH-05840: Hacking YouTube With MP4 ([misc](volumes/misc.md))

## SSRF/LFI via HTML Imports in HTML-to-PDF converter
- BBH-05841: Exploiting HTML-to-PDF Converters through HTML Imports ([misc](volumes/misc.md))

## SSRF via exposed service registry
- BBH-05851: Hacking Netflix Eureka! ([misc](volumes/misc.md))

## OGNL injection RCE in Confluence
- BBH-05855: CVE-2021-26084 ([misc](volumes/misc.md))

## 403 bypass to admin panel
- BBH-05857: Bypassing 403 Protection To Get Pagespeed Admin Access ([misc](volumes/misc.md))

## XML signature dereference leak in SSO
- BBH-05866: Ping'ing XMLSec ([misc](volumes/misc.md))

## LDAP credential disclosure via server redirect
- BBH-05867: Expect The Unexpected: Discovering fresh ZeroDay for Bounty ([misc](volumes/misc.md))

## Force browsing to admin-only feature
- BBH-05870: Force Browsing bug at Facebook business plan ($500 Bounty) ([misc](volumes/misc.md))

## Auto-delete media left in device cache
- BBH-05871: Telegram users' privacy has been violated again. Messenger representatives demand not to disclose details ([misc](volumes/misc.md))

## LPE via DLL sideloading in world-writable install directory
- BBH-05874: DeepSurface Security Advisory: LPE in Firefox on Windows ([misc](volumes/misc.md))

## Tor Browser v2 onion visit correlation via timestamped logging
- BBH-05876: CVE-2021-39246 – Tor Browser through 10.5.6 and 11.x through 11.0a4 allows a correlation attack excessive verbose logging – Windows, macOS, Linux ([misc](volumes/misc.md))

## Terminated Telegram session still receiving channel updates
- BBH-05879: Telegram bug in terminated sessions ([misc](volumes/misc.md))

## Admin panel access via client-side-only auth check bypass
- BBH-05887: Super Admin panel without Credentials 😎 ([misc](volumes/misc.md))

## Autodiscover back-off credential leak to attacker-controlled TLD domains
- BBH-05888: Autodiscovering the Great Leak ([misc](volumes/misc.md))

## mXSS via allowed-tag mutation in Kitsune article preview
- BBH-05889: mXSS in support.mozilla.org ([misc](volumes/misc.md))

## Private project access via share-token reuse and GraphQL IDOR
- BBH-05890: A fever Worth 750$- [Accessing Private Projects ] ([misc](volumes/misc.md))

## MitM RCE via unauthenticated router update process
- BBH-05893: Mama Always Told Me Not to Trust Strangers without Certificates ([misc](volumes/misc.md))

## Missing rate limiting on report/abuse feature
- BBH-05895: Unlimited report user in Instagram (Facebook) leads to abuse risk. ([misc](volumes/misc.md))

## Vulnerability chaining to escalate low-severity findings
- BBH-05896: Chaining bugs for better bounties ([misc](volumes/misc.md))

## Privilege escalation via response manipulation and JWT forgery
- BBH-05897: Admin access !! ([misc](volumes/misc.md))

## Information disclosure via WSDL endpoint URL-form manipulation
- BBH-05898: A small change, and things go in your hand : Story of a $250 bounty ([misc](volumes/misc.md))

## In-flight Wi-Fi payment bypass
- BBH-05902: How to have free Internet WIFI on United Airlines flights ([misc](volumes/misc.md))

## Account takeover via unverified federated identity provider
- BBH-05906: This is why you shouldn’t trust your Federated Identity Provider ([misc](volumes/misc.md))

## Contact-point privacy defaulting to Friends instead of Only Me
- BBH-05907: A Facebook bug that exposes email/phone number to your friends ([misc](volumes/misc.md))

## IDOR in TikTok Family Pairing settings
- BBH-05909: How I hacked worldwide Tiktok users ([misc](volumes/misc.md))
- BBH-05910: Alternative link ([misc](volumes/misc.md))

## Password change replication delay allows account takeover
- BBH-05913: 10 golden minutes for taking over a Chess.com account ([misc](volumes/misc.md))

## IDOR in ticket transaction history
- BBH-05918: Exposing Millions of IRCTC Passengers' ticket details. ([misc](volumes/misc.md))

## AEM QueryBuilder dispatcher bypass
- BBH-05920: How I found my first AEM related bug. ([misc](volumes/misc.md))

## Story deletion via account deactivation
- BBH-05923: How I Was Able to delete any facebook story where am I mentioned or tagged ([misc](volumes/misc.md))

## iOS WebScripting UAF via exposed dealloc (CVE-2021-1864)
- BBH-05925: Mistuned Part 2: Butterfly Effect ([misc](volumes/misc.md))

## SLOP PAC bypass on iOS 14.3
- BBH-05926: Part 3 ([misc](volumes/misc.md))

## macOS TCC bypass via NFSHomeDirectory change (CVE-2020-27937)
- BBH-05928: Change home directory and bypass TCC aka CVE-2020-27937 ([misc](volumes/misc.md))

## Spectre side-channel bypass of Chrome Strict Site Isolation
- BBH-05930: Spook.js: Attacking Google Chrome's Strict Site Isolation via Speculative Execution and Type Confusion ([misc](volumes/misc.md))

## Multiple vulns in Google Threadit (XSS clickjacking, ACL downgrade, viewer leak)
- BBH-05935: 5 Different Vulnerabilities in Google’s Threadit ([misc](volumes/misc.md))

## File upload bypass via JPEG magic bytes
- BBH-05944: Bypassed! and uploaded a sweet reverse shell ([misc](volumes/misc.md))

## Mail.ru scope dispute over debug-mode info disclosure and S3 bucket
- BBH-05947: How @Mailru traeted my report on their program ([misc](volumes/misc.md))

## macOS TCC bypass via coreaudiod HAL plugin (CVE-2020-29621)
- BBH-05950: Play the music and bypass TCC aka CVE-2020-29621 ([misc](volumes/misc.md))

## Stack buffer overflow RCE in WD My Cloud PR4100 login (shared D-Link OEM code)
- BBH-05953: Your Vulnerability Is In Another OEM! ([misc](volumes/misc.md))

## IDOR chained into logical DoS via sequential file_id deletion
- BBH-05955: Breaking Application’s Logic to DOS Attack ([misc](volumes/misc.md))

## GitLab user disclosure via open API
- BBH-05958: Hacking Dutch Government For a lousy T-shirt ([misc](volumes/misc.md))

## Heap buffer overflow in MySQL memcached plugin
- BBH-05959: CVE-2021-2429: A Heap-based Buffer Overflow Bug In The Mysql Innodb Memcached Plugin ([misc](volumes/misc.md))

## WhatsApp image filter out-of-bounds read/write
- BBH-05961: Now Patched Vulnerability in WhatsApp could have led to data exposure of users ([misc](volumes/misc.md))

## 2FA bypass via session token and business_id swap
- BBH-05964: Bypassing 2-Factor Authentication for Facebook Business Manager (Bounty: 1000 USD) ([misc](volumes/misc.md))

## Subdomain takeover via dangling S3 buckets
- BBH-05970: How MarkMonitor left >60,000 domains for the taking ([misc](volumes/misc.md))

## Phishing via HTML injection in email body
- BBH-05972: What would you do if Oracle’s mailing server sent you this? ([misc](volumes/misc.md))

## Source code leak via exposed Jenkins logs and Azure PAT
- BBH-05978: Exploiting Devops -Leak Source codes ([misc](volumes/misc.md))

## Privilege escalation via spoofed OAuth scopes
- BBH-05980: How did I earned 6000$ from tokens and scopes in one day ([misc](volumes/misc.md))

## Exact location leak via distance rounding and trilateration
- BBH-05988: Vulnerability in Bumble dating app reveals any user's exact location ([misc](volumes/misc.md))

## Java deserialization RCE via low-privilege App Engine admin role
- BBH-05989: The Nomulus rift ([misc](volumes/misc.md))

## Account deletion fails to delete shared-owned Blogger data
- BBH-05995: Hey Google ! - Delete my Data Properly — #GoogleVRP ([misc](volumes/misc.md))

## IDOR and XSS via hex-encoded email parameter in unsubscribe link
- BBH-05998: Story Of Unexpected Bugs ([misc](volumes/misc.md))

## Session hijack via exposed .DS_Store leaking debug profiler cookies
- BBH-06000: How I was able to get 1000$ bounty from a ds-store file? ([misc](volumes/misc.md))

## Public S3 bucket leaking private user data
- BBH-06001: Playing With s3 Leaks ([misc](volumes/misc.md))

## Hidden contact details leaked via API endpoint
- BBH-06005: Disclose WhatsApp Number of Instagram Accounts Despite Setting Set to be Hidden ([misc](volumes/misc.md))

## Exchange credential theft via padding oracle + XSS chain
- BBH-06008: Part 2 - ProxyOracle! ([misc](volumes/misc.md))

## Pre-auth RCE on Exchange via ProxyShell chain
- BBH-06009: Part 3 - ProxyShell! ([misc](volumes/misc.md))

## Apple ID account takeover via redirect_uri parsing differentials
- BBH-06011: How to Hack Apple ID ([misc](volumes/misc.md))

## Email confirmation code brute force via status-code oracle and rate-limit bypass
- BBH-06012: Confirming any new Email Address bug in Facebook (Part-4) ([misc](volumes/misc.md))

## Samsung pre-installed app arbitrary file access via unsafe content providers
- BBH-06014: Two weeks of securing Samsung devices: Part 2 ([misc](volumes/misc.md))

## Tor browsing history leaked via persistent log timestamps
- BBH-06015: CVE-2021-22929 – Brave Browser 1.27 and below permanently logs the server connection time for all v2 tor domains to ~/.config/BraveSoftware /Brave-Browser/tor/data/tor.log ([misc](volumes/misc.md))

## V8 Array.prototype.concat out-of-bounds read via TypedArray valueOf callback
- BBH-06016: A Bug's Life: CVE-2021-21225 ([misc](volumes/misc.md))

## V8 CVE-2021-21225 full exploit chain and runtime W^X disable
- BBH-06017: Exploiting CVE-2021-21225 and disabling W^X ([misc](volumes/misc.md))

## Page Like invite re-sent after decline via request replay
- BBH-06024: Facebook Bug:Invite user to Like a Page even after they decline the Page Like Invite ([misc](volumes/misc.md))

## IDOR via client-controlled customer id cookie on hidden checkout endpoint
- BBH-06026: How I found read/write access to the personal data of 3 million users of an E-commerce website? ([misc](volumes/misc.md))

## HTML injection via chat transcript email to arbitrary recipient
- BBH-06028: Taking Over Employee Accounts by Managers with Zero Employee Interaction ([misc](volumes/misc.md))

## TCP reflected amplification via non-compliant middleboxes
- BBH-06029: Weaponizing Middleboxes for TCP Reflected Amplification ([misc](volumes/misc.md))

## Subscription price manipulation via enumerable package id
- BBH-06030: How I Bought a £240.00 Annual Subscription for Bargain £0.01 ([misc](volumes/misc.md))

## cPanel/WHM stored XSS to root RCE
- BBH-06032: Multiple Vulnerabilities In cPanel/WHM ([misc](volumes/misc.md))

## Unsafe SnakeYAML deserialization RCE
- BBH-06035: CVE-2021-25738 ([misc](volumes/misc.md))

## Windows reparse-point privilege escalation via DSA
- BBH-06036: CVE-2021-0090: Intel Driver & Support Assistant (DSA) Elevation Of Privilege (EOP) ([misc](volumes/misc.md))

## Android PiP invisible-window foreground bypass
- BBH-06037: Size Matters — CVE-2021–0485 (High) ([misc](volumes/misc.md))

## Private Instagram account country disclosure via ads tool
- BBH-06039: View the country of a private Instagram User ([misc](volumes/misc.md))

## Archived URLs leaking API tokens via waybackurls
- BBH-06046: How I Scored 1K Bounty Using Waybackurls ([misc](volumes/misc.md))

## CSRF via text/plain JSON type confusion
- BBH-06049: how to be popular ([misc](volumes/misc.md))

## Password reset link leaked in Referer header
- BBH-06056: The journey from Google Honorable Mention to Hall of Fame. ([misc](volumes/misc.md))

## Facebook gaming community invite disclosure via missing permission check
- BBH-06057: Missing permission check for Facebook gaming community invites ([misc](volumes/misc.md))

## Unrestricted file upload via outdated jQuery File Upload (CSRF webshell)
- BBH-06059: From Hobby to Hacking ([misc](volumes/misc.md))

## Facebook closed-group membership oracle via join-request error messages
- BBH-06062: Facebook Vulnerability: Expose Group Member — $3000 ([misc](volumes/misc.md))

## Client-side DoS on Google Keep via note character-limit bypass
- BBH-06065: Google Bug Bounty: $500 worth client-side DoS on Google Keep ([misc](volumes/misc.md))

## Email password-reset weaknesses study (366 sites)
- BBH-06076: Slides ([misc](volumes/misc.md))

## Unauthenticated cache purge (Apple)
- BBH-06078: Apple Hall Of Fame for a Small Misconfiguration || Unauth Cache Purging ([misc](volumes/misc.md))

## Reflected XSS in Mattermost OAuth flow
- BBH-06080: HackerOne report ([misc](volumes/misc.md))

## XSS in FileMaker event submission preview
- BBH-06083: How I found a bug in Apple within just in 5min. ([misc](volumes/misc.md))

## Facebook Lite page admin disclosure via comments
- BBH-06084: Not valid bug that leads to us a multiple Valid Report in Facebook ([misc](volumes/misc.md))

## FragAttacks Wi-Fi fragmentation and aggregation flaws
- BBH-06089: HackerOne report ([misc](volumes/misc.md))

## Unauthenticated MongoDB exposure on Oracle staging host
- BBH-06091: Unauthenticated Access To MongoDB Database of Oracle Corporation ([misc](volumes/misc.md))

## IBM HMC restricted-shell escape to root via setuid asmmenu
- BBH-06097: IBM HMC Exploit CVE-2021-29707 ([misc](volumes/misc.md))

## IDOR — document cover removal via note_id swap
- BBH-06100: Facebook Vulnerability: $1500 for Removing Document Cover ([misc](volumes/misc.md))

## Path hijacking via reserved username signup
- BBH-06105: Logical Flaw Resulting Path Hijacking ([misc](volumes/misc.md))

## RFD via Content-Disposition filename injection
- BBH-06107: RFD Vulnerability And Content-Disposition Header Bypass Story! ([misc](volumes/misc.md))

## Credential stuffing against in-scope services
- BBH-06110: Credential stuffing in Bug bounty hunting ([misc](volumes/misc.md))

## Zoom API key and zak session token theft
- BBH-06114: Part 2: Dive into Zoom Applications ([misc](volumes/misc.md))

## iOS location access without consent (TCC bypass)
- BBH-06115: Apple Security Bounty: A personal experience ([misc](volumes/misc.md))

## Wi-Fi fragmentation/aggregation attacks (FragAttacks)
- BBH-06088: FragAttacks ([misc](volumes/misc.md))

## Information disclosure via password-recovery oracle (binary search)
- BBH-06123: Facebook Email/phone disclosure using Binary search ([misc](volumes/misc.md))

## Local privilege escalation in McAfee products (sitelist.xml dump + DLL hijacking)
- BBH-06124: Discovering Zero-Day Vulnerabilities in McAfee Products ([misc](volumes/misc.md))

## Linux kernel heap OOB write to container escape (CVE-2021-22555)
- BBH-06126: CVE-2021-22555: Turning \x00\x00 into 10000$ ([misc](volumes/misc.md))

## Weak password generation via time-seeded PRNG (CVE-2020-27020)
- BBH-06128: Kaspersky Password Manager: All your passwords are belong to us ([misc](volumes/misc.md))

## Credential theft via filename HTML injection + browser autofill
- BBH-06129: Exploiting Auto-save Functionality To Steal Login Credentials ([misc](volumes/misc.md))

## IDOR in Facebook Live Producer GraphQL query
- BBH-06132: View Other User Private Livestream Data ([misc](volumes/misc.md))

## Email disclosure via unprotected GraphQL object
- BBH-06133: Bulletin.com email address leak ([misc](volumes/misc.md))

## NAT Slipstreaming via RTSP ALG (CVE-2021-21210)
- BBH-06139: How I found my first Chrome bug (CVE-2021–21210) ([misc](volumes/misc.md))

## S3 bucket write + public-read ACL misconfiguration
- BBH-06142: Misconfigured $3 Bucket - A Semi Opened Environment ([misc](volumes/misc.md))

## Unconfirmed contact disclosure via Facebook /n/ redirect
- BBH-06145: Disclose unconfirmed email/phone of a Facebook user ([misc](volumes/misc.md))

## Android intent redirection to unexported components
- BBH-06147: Gaining access to protected components ([misc](volumes/misc.md))

## Account takeover via stored XSS, CSRF and cookie fixation
- BBH-06150: A supply-chain breach: Taking over an Atlassian account ([misc](volumes/misc.md))

## Microsoft Store payment bypass via pre-order charge timing and developer sandbox
- BBH-06153: Microsoft Store free purschase vulnerabilites ([misc](volumes/misc.md))

## Microsoft Store payment logic flaws (invoice, wallet refund, edition upgrade)
- BBH-06154: Three Microsoft Store vulnerabilites ([misc](volumes/misc.md))

## Source code disclosure via tilde delimiter
- BBH-06155: How i was able to get Appreciation from the organization of a website just by changing a sign..!!! ([misc](volumes/misc.md))

## IDOR via extra JSON body field (documentId)
- BBH-06162: Accessing Restricted Documents With Extra JSON Body Content ([misc](volumes/misc.md))

## Gatekeeper bypass via iOS app installer on M1 Macs
- BBH-06164: M1 Macs GateKeeper bypass aka CVE-2021-30658 ([misc](volumes/misc.md))

## Universal XSS via Edge built-in translator
- BBH-06165: Video PoC ([misc](volumes/misc.md))
- BBH-06174: How We Are Able To Hack Any Company By Sending Message – $20,000 Bounty [CVE-2021–34506] ([misc](volumes/misc.md))

## AD CS certificate template misconfiguration leading to domain compromise (ESC1–ESC8)
- BBH-06166: Certified Pre-Owned ([misc](volumes/misc.md))

## Dynamic code loading escalation to persistent local code execution
- BBH-06168: Why dynamic code loading could be dangerous for your apps: a Google example ([misc](volumes/misc.md))

## CSRF and session handling flaws across Zoom web app
- BBH-06169: Part-1 Dive into Zoom Applications ([misc](volumes/misc.md))

## Exposed setup page gives admin access to Plastic SCM server
- BBH-06170: Story of Google Hall of Fame and Private program bounty worth $$$$ ([misc](volumes/misc.md))

## Private Instagram media disclosure via GraphQL media ID
- BBH-06175: This is how I was able to see Private, Archived Posts/Stories of users on Instagram without following them ([misc](volumes/misc.md))

## Forged Flask session cookie on outdated Airflow
- BBH-06177: Exploiting outdated Apache Airflow instances ([misc](volumes/misc.md))

## 403 bypass via Burp history Referer analysis
- BBH-06176: Importance of burp history analysis to bypass 403 ([misc](volumes/misc.md))

## Token theft via malicious Teams tab (Power Apps domain validation)
- BBH-06179: Stealing tokens, emails, files and more in Microsoft Teams through malicious tabs ([misc](volumes/misc.md))

## Email blacklist bypass via case sensitivity
- BBH-06185: How I found the silliest logical vulnerability for $750 that no one found for 3 years ([misc](volumes/misc.md))

## Admin panel bypass via leaked session logs
- BBH-06186: How I was able to bypass the admin panel without the credentials. ([misc](volumes/misc.md))

## Samsung pre-installed app vulnerabilities (multiple CVEs)
- BBH-06188: Two weeks of securing Samsung devices: Part 1 ([misc](volumes/misc.md))

## Author spoofing in Google Colaboratory via Drive ownership transfer
- BBH-06191: Author spoofing in Google Colaboratory ([misc](volumes/misc.md))

## Parental PIN disclosure via parentalControlForm endpoint
- BBH-06192: How i was able to bypass parental pin of showmax ([misc](volumes/misc.md))

## SSRF chained to stored XSS via image parameter
- BBH-06194: Story of my first cash bounty on hackerone. ([misc](volumes/misc.md))

## Facebook Messenger Room lock-screen media access
- BBH-06195: How I could have accessed all your private videos/photos saved inside your device without even unlocking it? ([misc](volumes/misc.md))

## Shopify Multipass account takeover via unverified email
- BBH-06197: Shopify Multipass Misconfiguration ([misc](volumes/misc.md))

## Self-XSS upgrade via popups, popunders and clipboard
- BBH-06198: Pop-Ups in a good-world ([misc](volumes/misc.md))

## 403 bypass via Plesk stat endpoints
- BBH-06200: 403 Forbidden Bypass ([misc](volumes/misc.md))

## Admin credentials leaked in JavaScript comment
- BBH-06208: Admin Panel? Pwned! ([misc](volumes/misc.md))

## AppCache XS-Leaks via redirect oracle
- BBH-06212: AppCache's forgotten tales ([misc](volumes/misc.md))

## runc symlink-exchange container escape (CVE-2021-30465)
- BBH-06213: runc mount destinations can be swapped via symlink-exchange to cause mounts outside the rootfs (CVE-2021-30465) ([misc](volumes/misc.md))

## Chained client-side bugs to account takeover
- BBH-06216: The beauty of chaining client-side bugs ([misc](volumes/misc.md))

## OAuth email forgery to admin account takeover
- BBH-06220: How I hacked a Target again and again… ([misc](volumes/misc.md))

## WebKit restricted-port bypass to localhost services
- BBH-06221: Bypassing restricted port protection in WebKit ([misc](volumes/misc.md))

## WebKit AudioWorklet type confusion via patch gap
- BBH-06224: Patch Gapping a Safari Type Confusion ([misc](volumes/misc.md))

## Content spoofing via Shibboleth SP error templates
- BBH-06226: Content Spoofing Vulnerability in Shibboleth Service Provider ([misc](volumes/misc.md))

## API enumeration leading to IDOR and admin privilege escalation
- BBH-06229: Finding and Exploiting Unintended Functionality in Main Web App APIs ([misc](volumes/misc.md))

## Phone verification bypass via default code 0000
- BBH-06232: How I turned 0000 into $600: Phone Verification Bypass ([misc](volumes/misc.md))

## Nagios XI/Fusion upstream attack chain (RCE + XSS + privilege escalation)
- BBH-06233: 13 Nagios Vulnerabilities, #7 will SHOCK you! ([misc](volumes/misc.md))

## Third-party app access not expiring (friend list data leak)
- BBH-06236: Third-Party Apps were still getting your private Facebook data even after their access expiry. ([misc](volumes/misc.md))

## Instagram Live archive setting auto-enabled (privacy leak via Creator Studio)
- BBH-06237: Writeups: Facebook Whitehat program(2021): Instagram Live setting bug ([misc](volumes/misc.md))

## XSS filter bypass via base64-encoded embed payload
- BBH-06250: Edmodo Bug Bounty Writeup ([misc](volumes/misc.md))

## Registration without verification enables account pre-creation denial of service
- BBH-06251: How to prevent more than 200 million users from using Google services ([misc](volumes/misc.md))

## SearchBlox LFI to AWS metadata SSRF
- BBH-06259: CVE-2020-35580 ([misc](volumes/misc.md))

## Orphaned Messenger Room after group event deletion
- BBH-06263: Simple logical Bug turned into a bounty ([misc](volumes/misc.md))

## Django admin dashboard via endpoint leaked on GitHub
- BBH-06265: Unauthorized access to Django Admin Dashboard by endpoint leaked on GitHub ([misc](volumes/misc.md))

## Information disclosure via exposed AWStats/Plesk-stat directory listing
- BBH-06266: Microsoft bug bounty writeup ([misc](volumes/misc.md))

## Cross-tenant account creation via unvalidated community_id in self-invite
- BBH-06267: Workplace by Facebook | Unauthorized access to companies environment — $27,5k ([misc](volumes/misc.md))

## Phone number to user ID resolution via mobile phone-acquisition endpoint
- BBH-06269: Identify a Facebook user by his phone number despite privacy settings set ([misc](volumes/misc.md))

## App Engine sandbox escape via ASM string-length overflow classfile smuggling
- BBH-06271: How I Hacked Google App Engine: Anatomy of a Java Bytecode Exploit ([misc](volumes/misc.md))

## Phishing via Punycode homograph link injection in Google Photos comments
- BBH-06275: Injecting Punycode URL Within the Arbitrary Text via Comment Box In Google Photo Sharing Option ([misc](volumes/misc.md))

## RCE via ExifTool DjVu annotation eval through image upload
- BBH-06278: HackerOne report ([misc](volumes/misc.md))

## Source Engine RCE hunting methodology and engine attack surface
- BBH-06280: Exploiting the Source Engine (Part 1) ([misc](volumes/misc.md))

## De-anonymisation via real-time collaboration user IDs
- BBH-06296: De-anonymising Anonymous Animals in Google Workspace ([misc](volumes/misc.md))

## Backend validation bypass via null and empty-array values
- BBH-06298: How did I earn €€€€ by breaking the back-end logic of the server ([misc](volumes/misc.md))

## Authenticated XXE via media upload on PHP 8
- BBH-06302: HackerOne report ([misc](volumes/misc.md))

## Open redirect chained into OAuth CSRF / token theft
- BBH-06315: Got Nice catch by Google ([misc](volumes/misc.md))

## AirDrop contact identifier leakage via hashed identifiers
- BBH-06317: PrivateDrop: Breaking and Fixing Apple AirDrop ([misc](volumes/misc.md))

## Ghost session / invisible eavesdropper in live audio rooms
- BBH-06318: New Clubhouse Security Vulnerabilities Could Happen to Any Growing Unicorn ([misc](volumes/misc.md))

## Stored XSS chained to API token theft and certificate spoofing
- BBH-06321: DMCA.COM Hack, Full Disclosure (With Proof-of-Concept) ([misc](volumes/misc.md))

## CSP bypass via allowlisted free hosting (iframe open redirect)
- BBH-06323: Playing With iframes: Bypassing Content-Security-Policy ([misc](volumes/misc.md))

## Facebook live video untrim via missing authorization
- BBH-06329: (POC) Untrim any live video on Facebook ([misc](volumes/misc.md))

## Facebook live video deletion via GraphQL trim mutation
- BBH-06335: (POC) Remove any Facebook’s live video ($14,000 bounty) ([misc](volumes/misc.md))

## Facebook Page analyst privilege escalation via GraphQL mutation
- BBH-06337: (POC) Update business fyi message as Facebook page analyst ([misc](volumes/misc.md))

## WhatsApp MitD TLS secret theft leading to MitM RCE and key extraction
- BBH-06342: Remote exploitation of a man-in-the-disk vulnerability in WhatsApp (CVE-2021-24027) ([misc](volumes/misc.md))

## WebDriver localhost exposure leading to RCE via DNS rebinding
- BBH-06348: You Talking To Me? ([misc](volumes/misc.md))

## CVE-2020-6418 V8 JIT exploit on Tesla Model 3 browser
- BBH-06349: ELECTRIC CHROME - CVE-2020-6418 on Tesla Model 3 ([misc](volumes/misc.md))

## Payment callback forgery via weak MD5 secret
- BBH-06354: What if you could deposit money into your Betting account for free? Oh wait where has this 25k came from… ([misc](volumes/misc.md))

## CSRF on YouTube Lounge API to steal private videos
- BBH-06356: I Built a TV That Plays All of Your Private YouTube Videos ([misc](volumes/misc.md))

## CRLF + null byte XSS in GitHub private Pages auth
- BBH-06362: Breaking GitHub Private Pages for $35k ([misc](volumes/misc.md))

## TextEdit HTML parsing in TXT files leaks IP and local files
- BBH-06369: This Man Thought Opening A TXT File Is Fine, He Thought Wrong. MacOS CVE-2019-8761 ([misc](volumes/misc.md))

## 2FA bypass via response manipulation plus XSS and IDOR
- BBH-06370: Bragging Rights: Let’s head back to bug bucket ([misc](volumes/misc.md))

## Windows Server Container escape via silo confusion
- BBH-06373: Who Contains the Containers? ([misc](volumes/misc.md))

## Zero-click Mail arbitrary file write via zip symlink
- BBH-06376: Zero click vulnerability in Apple’s macOS Mail ([misc](volumes/misc.md))

## Cross-app block bypass on deactivated Facebook account
- BBH-06379: My first Bug report at Facebook 2021 ([misc](volumes/misc.md))

## Open redirect via redirect parameter on Xoom
- BBH-06385: How I made to Paypal Bug Bounty $750 ([misc](volumes/misc.md))

## AppSheet IDOR via version parameter
- BBH-06397: How I made it to Google HOF? ([misc](volumes/misc.md))

## XSPA via WordPress xmlrpc.php pingback
- BBH-06400: Cross Site Port Attack - A Stranger’s Call ([misc](volumes/misc.md))

## Backdoor account creation in IBM WebSphere Portal
- BBH-06404: How to Harpon Big Blue! ([misc](volumes/misc.md))

## Facebook account takeover via ASPXAUTH reuse chained with internal SSRF
- BBH-06407: How I hacked Facebook: Part Two ([misc](volumes/misc.md))

## Blind XSS chained with CSRF to stored XSS
- BBH-06408: Chaining bugs for the greater good ([misc](volumes/misc.md))

## Subdomain takeover via dangling DNS on Worksites.net
- BBH-06410: Dangling DNS: Worksites.net ([misc](volumes/misc.md))

## Facebook Watch Party comment voice confusion
- BBH-06414: Voice Confusion When Commenting On Watch Party ([misc](volumes/misc.md))

## Private Facebook group membership disclosure via GraphQL
- BBH-06416: De-anonymize the members of a private Facebook Group as a non-member. ([misc](volumes/misc.md))

## Private Facebook group membership disclosure via GraphQL and FbLite
- BBH-06417: Facebook Group Members Disclosure. ([misc](volumes/misc.md))

## Stored XSS via unrestricted file upload
- BBH-06420: Finding keys under the door ([misc](volumes/misc.md))

## GitHub fork collaboration write-access bypass
- BBH-06423: Messing with GitHub's fork collaboration for fun and profit ([misc](volumes/misc.md))

## HTTP request smuggling TE.CL to stored XSS takeover
- BBH-06429: Alternative link ([misc](volumes/misc.md))

## Chrome URL restriction bypass via FTP exfiltration
- BBH-06432: Bypassing Chrome's URL restrictions ([misc](volumes/misc.md))

## EDR disable via repair flow race
- BBH-06433: Partially disable Cybereason EDR as low privileges user on Windows ([misc](volumes/misc.md))

## Secret client_id exposure via hidden login endpoint
- BBH-06435: Finding Hidden Login Endpoint Exposing Secret `Client ID` ([misc](volumes/misc.md))

## SSRF/file exfiltration via outdated TCPDF in HTML-to-PDF
- BBH-06436: Exploiting a hidden and forgotten Bug ([misc](volumes/misc.md))

## Phone number disclosure via SMS contact path
- BBH-06437: The easiest $2500 I got it from bug bounty program ([misc](volumes/misc.md))

## GKE Autopilot node compromise via project-wide startup script
- BBH-06439: GKE Autopilot Node Compromise via startup-script ([misc](volumes/misc.md))

## Orphaned undeletable post after Room ends
- BBH-06441: Low hanging fruits on Facebook Group Room. Unable to remove post on group when post room add with event ($500) ([misc](volumes/misc.md))

## Unblockable messaging via Messenger Kids guardian role
- BBH-06444: The Invincible Kid ([misc](volumes/misc.md))

## Account takeover via synchronised OTP brute-force
- BBH-06445: How I Might Have Hacked Any Microsoft Account ([misc](volumes/misc.md))

## GKE Autopilot node compromise via local-storage PersistentVolume
- BBH-06447: GKE Autopilot Node Compromise via local-storage PersistentVolume ([misc](volumes/misc.md))

## Unpublished Page joins group via actor_id swap
- BBH-06450: Join Facebook Group With Unpublish Page ([misc](volumes/misc.md))

## Unauthenticated Rocket.Chat message read via LiveChat methods
- BBH-06451: RocketChat - Unauthenticated access to messages ([misc](volumes/misc.md))

## Kata Containers hostPath read-only bypass to host compromise
- BBH-06454: Big Bugs: Bitbucket Pipelines Kata Containers Build Container Escape ([misc](volumes/misc.md))

## Kubernetes kube-proxy MITM via LoadBalancer/ExternalIPs
- BBH-06461: HackerOne report ([misc](volumes/misc.md))

## Job notification token leak via response body
- BBH-06464: Story About Stop 10000+ users to get Their job notification ([misc](volumes/misc.md))

## Apache HttpClient URI parser host confusion (CVE-2020-13956)
- BBH-06466: CVE-2020–13956 ([misc](volumes/misc.md))

## Password reset token leak via X-Forwarded-Host
- BBH-06471: Alternative link ([misc](volumes/misc.md))

## Web cache poisoning via X-Forwarded-For to stored XSS
- BBH-06473: Poisoning your Cache for 1000$ - Approach to Exploitation Walkthrough ([misc](volumes/misc.md))

## Keybase cleartext cached pictures (CVE-2021-23827)
- BBH-06477: CVE-2021-23827: Sakura Samurai discover cleartext pictures in Keybase Desktop Client; Windows, macOS, Linux ([misc](volumes/misc.md))

## Default credentials admin access to internal Grafana
- BBH-06479: Grafana Admin Panel bypass in Google Acquisition(VirusTotal) ([misc](volumes/misc.md))

## CI/CD pipeline RCE via PR-triggered build
- BBH-06486: Build Pipeline Security ([misc](volumes/misc.md))

## GraphQL information disclosure of Partner accounts
- BBH-06488: Expose information about Partner accounts in Partner portal ([misc](volumes/misc.md))

## GraphQL object type disclosure via schema error
- BBH-06489: Expose Facebook object type (including private objects) ([misc](volumes/misc.md))

## Partners Portal invitation confirmation and resend
- BBH-06492: Confirm if an invitation is sent to a specific email in Partners Portal / Possibility to resend the invitation ([misc](volumes/misc.md))

## Recruiting referral forgery via actor_id manipulation
- BBH-06495: Make recruiting referrals on behalf of employees ([misc](volumes/misc.md))

## SparkAR effect owner private data disclosure
- BBH-06497: Access private information about SparkAR effect owners who has a publicly viewable portfolio ([misc](volumes/misc.md))

## Unauthorized deletion of linked payment accounts
- BBH-06508: Delete linked payments accounts of a Facebook page (or user) ([misc](volumes/misc.md))

## IP disclosure via unproxied external image URL
- BBH-06509: URLs in img tag aren’t passed through safe_image.php which lead to exposure of Facebook users IPs. ([misc](volumes/misc.md))

## Unauthorised listing of Page Shop financial and orders reports
- BBH-06511: View orders and financial reports lists for any page shop ([misc](volumes/misc.md))

## Sensitive document exposure via unauthenticated endpoint
- BBH-06515: How I Hacked Everyone’s Resume/CV’s and Got €€€ ([misc](volumes/misc.md))

## DoS via malformed input breaking admin log view
- BBH-06520: [GITLAB] — Denial of service via “Login Panel” functionality. ([misc](volumes/misc.md))

## Account takeover via session token leaked in API response
- BBH-06523: Hacking Chess.com and Accessing 50 Million Customer Records ([misc](volumes/misc.md))

## Self-destructing media persisted on disk
- BBH-06524: The "P" in Telegram stands for Privacy ([misc](volumes/misc.md))

## Subdomain takeover via dangling DNS to Weebly
- BBH-06529: How I Got An Appreciation Letter From Harvard University ([misc](volumes/misc.md))

## Account takeover via duplicate username registration
- BBH-06532: Duplicate Registration - The Twinning Twins ([misc](volumes/misc.md))

## Privilege escalation via mass assignment on profile update
- BBH-06535: How I Gain Access to the Server Administration of a Million-Dollar Company ([misc](volumes/misc.md))

## Facebook page admin disclosure via stale group poll session
- BBH-06539: Page Admin Disclosed In Groups Due To Improper Session Handling In Facebook Web ([misc](volumes/misc.md))

## Local privilege escalation on webOS via Downloadmanager caller-name check
- BBH-06545: CVE-2020-9759 - Getting root on webOS ([misc](volumes/misc.md))

## Skype message spoofing via request tampering
- BBH-06548: Spoofing and Attacking With Skype ([misc](volumes/misc.md))

## Password spraying against RDS web access
- BBH-06550: An unexpected bug ([misc](volumes/misc.md))

## Multi-bug wave on one target (IDOR, XSS, SSRF, takeover)
- BBH-06563: Bragging Rights(Part 1): Short story of a bug wave ([misc](volumes/misc.md))

## HTTP request smuggling chained with host header injection
- BBH-06567: Get paid by smuggling, the legal way ([misc](volumes/misc.md))

## WAF bypass via base64-encoded URL in redirect parameter
- BBH-06569: Bypassing WAF with incorrect proxy settings for Hunting Bugs. ([misc](volumes/misc.md))

## Facebook page admin identity disclosure via comment reply
- BBH-06572: Page Admin Disclosure When Replying Comments ([misc](volumes/misc.md))

## Kindle RCE chain via email spoofing, JPEG XR overflow and gdb injection
- BBH-06574: KindleDrip — From Your Kindle’s Email Address to Using Your Credit Card ([misc](volumes/misc.md))

## Open redirect via submissionUrl reflected in acknowledgement email
- BBH-06578: Open-redirect [in email] ([misc](volumes/misc.md))

## Email update restriction bypass by removing readonly attribute
- BBH-06579: Simple & Sweet: Bypass email update restriction to change emails of team members ([misc](volumes/misc.md))

## YouTube embedded player leaks watch history and unlisted videos
- BBH-06580: The Embedded YouTube Player Told Me What You Were Watching (and more) ([misc](volumes/misc.md))

## Mobile deeplink WebView bridge leaks precise location
- BBH-06581: ShazLocate! Abusing CVE-2019-8791 & CVE-2019-8792 ([misc](volumes/misc.md))

## Password reset rate-limit bypass + IDOR account takeover
- BBH-06583: My first and last crit of 2020 on Hackerone ([misc](volumes/misc.md))

## Pre-auth RCE in Lucee admin via chained CFM flaws
- BBH-06584: Finding 0day to hack Apple ([misc](volumes/misc.md))

## Mass bug-bounty scanning via Apify headless browsers
- BBH-06585: Weaponizing Apify for mass bug bounty $$$ ([misc](volumes/misc.md))

## Abandoned Akamai subdomains expose ARL content loading
- BBH-06586: Hacking naked Akamai ARL at scale ([misc](volumes/misc.md))

## BitLocker lockscreen bypass to SYSTEM via Narrator DLL planting
- BBH-06587: BitLocker Lockscreen bypass ([misc](volumes/misc.md))

## GoCD agent trust flaws — master key leak, agent impersonation, deserialization RCE
- BBH-06589: GoCD Multiple Vulnerabilities ([misc](volumes/misc.md))

## Exposed .git and Git credentials leak 100K+ employee records
- BBH-06590: UNEP Breached, 100K+ Employee Records Accessed ([misc](volumes/misc.md))

## Facebook Page identity confusion in livestream comment replies
- BBH-06594: Replying Comments On Someone’s Livestream From Page Is Posted As Personal Identity ([misc](volumes/misc.md))

## Facebook group admin unable to moderate comments on Page posts in FBLite
- BBH-06595: Group Admin Can’t Able To Moderate Comments When Posted Through Page : Facebook Bug Bounty 2020 ([misc](volumes/misc.md))

## Facebook event livestream block not enforced
- BBH-06596: Event Creator Is Not Able To Block The Attacker During Event Livestream ([misc](volumes/misc.md))

## Facebook Lite custom story privacy list bypass via account deactivation
- BBH-06598: Hiding from custom story privacy list is possible in FBlite making the victim unable to remove you from the list. ([misc](volumes/misc.md))

## Private Facebook group membership disclosure via FBLite profile view
- BBH-06604: Disclosing the members of private Facebook Group as a non-member. ([misc](volumes/misc.md))

## MFA bypass via unauthenticated MDM single-factor APIs
- BBH-06605: Abusing AirWatch MDM Services to Bypass MFA ([misc](volumes/misc.md))

## Unauthenticated password reset leading to admin account takeover
- BBH-06607: How I hacked Facebook: Part One ([misc](volumes/misc.md))

## Facebook custom audience list bypass via deactivation
- BBH-06609: Hiding from a custom list is possible on who sees our post is possible making victim not remove them from the list. ([misc](volumes/misc.md))

## Facebook linkshim bypass via back-uri endpoint
- BBH-06610: Facebook leak referrer data ([misc](volumes/misc.md))

## Facebook linkshim bypass via push notification redirectUrl
- BBH-06611: Facebook push notification linkshim bypassed ([misc](volumes/misc.md))

## Reversible password encryption in client management software
- BBH-06622: Pentest-Story: Empirum password decryption ([misc](volumes/misc.md))

## Facebook Lite comment posted from wrong actor
- BBH-06624: How a simple bug in Facebook Lite let me win my first bug bounty from Facebook ([misc](volumes/misc.md))

## TikTok contact-sync phone-number-to-profile linkage
- BBH-06633: TikTok fixes privacy issue discovered by Check Point Research ([misc](volumes/misc.md))

## SSRF to RCE via localhost Redis in IBM DataPower
- BBH-06634: IBM Datapower Exploit CVE-2020-5014 ([misc](volumes/misc.md))

## Apple bug bounty — 55 vulnerabilities in 3 months
- BBH-06638: We Hacked Apple for 3 Months: Here’s What We Found ([misc](volumes/misc.md))

## Laravel DebugBar leak to database takeover
- BBH-06641: P1: Critical - Discovering and Foiling a Threat Actor ([misc](volumes/misc.md))

## AES-GCM nonce reuse to ciphertext forgery
- BBH-06642: Attacks On GCM With Repeated Nonces ([misc](volumes/misc.md))

## Privileged log write via junction to SYSTEM
- BBH-06646: Dropbox Escalation of Privileges to SYSTEM on Windows ([misc](volumes/misc.md))

## GraphQL IDOR disclosing programme team members
- BBH-06648: How often do we overlook vulnerabilities? ([misc](volumes/misc.md))

## 2FA enrolment bypass via response manipulation
- BBH-06649: How response Manipulation got me a little, but sweet Bounty ([misc](volumes/misc.md))

## CSP bypass via iframe javascript: URL
- BBH-06652: CVE-2020-6519 - Chromium 83 Zero Day Full CSP Bypass Cross Platforms ([misc](volumes/misc.md))

## Antivirus self-sandboxing denial of service
- BBH-06654: Denial of Service in the protection service provided by Avast Security Premium. ([misc](volumes/misc.md))

## Cisco ASA unauthenticated file read via path traversal
- BBH-06656: $$ Bounties for Unauthenticated file read in Cisco ASA CVE-2020–3452 ([misc](volumes/misc.md))

## XSS across multiple subdomains of one vendor
- BBH-06663: Look at what i found in Comodo ([misc](volumes/misc.md))

## macOS LPE chain via authd entitlement forgery, signed-package hijack and kextutil race
- BBH-06666: CVE-2020–9854: "Unauthd" ([misc](volumes/misc.md))

## PII disclosure via under-authorized Graph API field
- BBH-06672: Admin ,Editor can disclose personnel email of other editor, admin on page(who created shop) ([misc](volumes/misc.md))

## RCE via exposed JBoss JMXInvokerServlet on non-standard port
- BBH-06674: How I hacked into a Telecom Network ([misc](volumes/misc.md))

## IoT router takeover via CSRF, stored XSS, hardcoded credentials and command injection
- BBH-06675: Tenda AC15 AC1900 Vulnerabilities Discovered and Exploited ([misc](volumes/misc.md))

## Business-logic bypass leaking gated referral code via method change
- BBH-06676: Exploiting Application Logic to Referral Code Disclosure ([misc](volumes/misc.md))

## IDOR tagging own product as featured on any Facebook video
- BBH-06679: Make Featured Product in any video ([misc](volumes/misc.md))

## Cloudinary default config exposes uncropped original profile photos
- BBH-06680: Hinge Hackerone Writeup ([misc](volumes/misc.md))

## XSS via drag-and-drop into WYSIWYG editor
- BBH-06682: Copy Drag — Paste Drop ([misc](volumes/misc.md))

## Reflected XSS on Microsoft acquisition subdomain
- BBH-06683: How I got hall of fame in Microsoft ([misc](volumes/misc.md))

## IDOR manipulating another user's Tokopedia cart and wishlist
- BBH-06684: [Writeup][Bug Bounty][Tokopedia] Manipulate Other User’s Cart and Wishlist on Tokopedia [EN] ([misc](volumes/misc.md))

## Electron nodeIntegration RCE via in-app browser navigation
- BBH-06687: Vulnerability in Electron-based Application: Unintentionally Giving Malicious Code Room to Run ([misc](volumes/misc.md))

## Open TURN relay abuse in WebRTC infrastructure
- BBH-06695: Bug bounty bout report 0x01 - WebRTC edition ([misc](volumes/misc.md))

## Jolokia JMX endpoint exploitation (XSS, JNDI RCE, heap dump)
- BBH-06696: How I made more than $30K with Jolokia CVEs ([misc](volumes/misc.md))

## IP-in-IP tunneling abuse (CVE-2020-10136)
- BBH-06701: IP-in-IP protocol routes arbitrary traffic by default ([misc](volumes/misc.md))

## WordPress bbPress privilege escalation via role parameter
- BBH-06704: Analysis and Discovery of CVE-2020-13693 ([misc](volumes/misc.md))

## macOS Calendar ICS file exfiltration (CVE-2020-3882)
- BBH-06707: Part 2 – Exfiltrating data (CVE-2020-3882) ([misc](volumes/misc.md))

## Netgear Orbi Pro weak mesh authentication to root RCE
- BBH-06709: How Netgear meshed(*) up WiFi for Business ([misc](volumes/misc.md))

## Account takeover via CORS + stored XSS + CSRF chain
- BBH-06711: Alternative link ([misc](volumes/misc.md))

## Unauthenticated auth bypass in ManageEngine ADManager Plus
- BBH-06713: Another Zoho ManageEngine Story ([misc](volumes/misc.md))

## Cisco SD-WAN router command injection to root
- BBH-06714: Pentesting Cisco SD-WAN Part 2: Breaking Routers ([misc](volumes/misc.md))

## Facebook Close Friends list persistence via deactivation
- BBH-06719: Hiding ourself in close friend’s list and avoiding victim to remove us from his close friend’s list. ([misc](volumes/misc.md))

## Account takeover chain via AngularJS CSTI and stored XSS worm
- BBH-06720: The Secret sauce of bug bounty ([misc](volumes/misc.md))

## Instagram push notifications persist after session termination
- BBH-06722: [Writeup][Bug Bounty][Instagram] Instagram Still Send New DMs and Video Calls to Device After Logout [ID][EN] ([misc](volumes/misc.md))

## Qualcomm QSEECOM kernel privilege escalation
- BBH-06723: Multiple Kernel Vulnerabilities Affecting All Qualcomm Devices ([misc](volumes/misc.md))

## Facebook Page admin disclosure via Facebook Lite photo reply
- BBH-06726: Page Admin Disclosure: Facebook Bug Bounty 2020 ([misc](volumes/misc.md))

## IDOR in VLC iOS WiFi sharing
- BBH-06729: Stealing Videos From VLC ([misc](volumes/misc.md))

## Cisco SD-WAN vManage Cypher injection to root
- BBH-06730: Pentesting Cisco SD-WAN Part 1: Attacking vManage ([misc](volumes/misc.md))

## IDOR in profile update API leaking account data
- BBH-06750: Alternative link ([misc](volumes/misc.md))

## Self-XSS in Mixmax Chrome extension link insertion
- BBH-06751: Popping Alerts in Mixmax Chrome Extension (Write Up) ([misc](volumes/misc.md))

## Reflected XSS escalated via HTTP request smuggling
- BBH-06760: Alternative link ([misc](volumes/misc.md))

## RCE via malicious .diagcab / WebDAV path traversal
- BBH-06763: The trouble with Microsoft’s Troubleshooters ([misc](volumes/misc.md))

## Browser extension takeover via jQuery dataType confusion
- BBH-06765: Pwning Avast Secure Browser for fun and profit ([misc](volumes/misc.md))

## Remote car compromise via Wi-Fi firmware heap overflow
- BBH-06769: Exploiting Wi-Fi Stack on Tesla Model S ([misc](volumes/misc.md))

## Local privilege escalation via updater config injection
- BBH-06770: Admin capabilities around your ears ([misc](volumes/misc.md))

## Sensitive document exposure via ID enumeration
- BBH-06776: An experience with Daimler’s vulnerability reporting program ([misc](volumes/misc.md))

## Java class exposure via Apps Script getClass
- BBH-06779: $500 getClass ([misc](volumes/misc.md))

## Account takeover via Unicode case-mapping collision in password reset
- BBH-06782: Hacking GitHub with Unicode's dotless 'i' ([misc](volumes/misc.md))

## Site Isolation bypass via extension message passing
- BBH-06783: Site Isolation bypass via Chrome extension ([misc](volumes/misc.md))

## Instagram story reply privacy bypass
- BBH-06785: Reply To Instagram Stories where privacy of who can reply is set to ‘Nobody’. (Part 2) ([misc](volumes/misc.md))

## IDOR manipulation of product review likes
- BBH-06787: [Writeup][Bug Bounty][Tokopedia] Manipulation of Likes in Product Reviews [EN] ([misc](volumes/misc.md))

## CSRF account takeover via profile edit
- BBH-06800: How I made 1000$ with AT&T Bug Bounty(H1) ([misc](volumes/misc.md))

## Reflected XSS via cookie notice redirect parameter
- BBH-06804: Alternative link ([misc](volumes/misc.md))

## IDOR exposure of customer billing PDFs
- BBH-06812: Accessing 2 million Verizon Pay Monthly contracts ([misc](volumes/misc.md))

## TLS interception weakening by antivirus software
- BBH-06819: Kaspersky in the Middle – what could possibly go wrong? ([misc](volumes/misc.md))

## Application-level DoS via malicious SVG upload
- BBH-06823: Application Level Denial of Service [DoS] using SVG file in https://[REDACTED].com (Write Up) ([misc](volumes/misc.md))

## IDOR via ticket print URL enumeration
- BBH-06824: Read other user support tickets in https://support..com (Write Up) ([misc](volumes/misc.md))

## Email verification bypass via predictable base64 token
- BBH-06826: break and bypass verification email ([misc](volumes/misc.md))

## PII and local path disclosure via downloadable XML
- BBH-06836: Disclose any main and 3rd party contributors email address and movie local path thru XML file in Plex TV - plex.tv (Write Up) ([misc](volumes/misc.md))

## Instagram account takeover via password-reset code brute force
- BBH-06839: How I Could Have Hacked Any Instagram Account ([misc](volumes/misc.md))

## Facebook Page admin disclosure via FBLite identity confusion
- BBH-06841: Facebook BugBounty : Short story on Page admin disclosure ([misc](volumes/misc.md))

## IDA Pro installer password recovery via weak PRNG
- BBH-06844: Operation Crack: Hacking IDA Pro Installer PRNG from an Unusual Way ([misc](volumes/misc.md))

## Instagram story reply bypass via keyboard pop-up
- BBH-06853: Reply To Instagram Stories where privacy of who can reply is set to ‘Nobody’. ([misc](volumes/misc.md))

## Secrets leaked in public CI build logs
- BBH-06854: "CI Knew There Would Be Bugs Here" — Exploring Continuous Integration Services as a Bug Bounty Hunter ([misc](volumes/misc.md))

## SOP/CORS bypass — tainted canvas image theft
- BBH-06858: Same-Origin Policy: From birth until today ([misc](volumes/misc.md))

## SHAREit auth bypass + arbitrary file download
- BBH-06866: SHAREit Multiple Vulnerabilities Enable Unrestricted Access to Adjacent Devices’ Files ([misc](volumes/misc.md))

## Facebook page member identity disclosure
- BBH-06876: Facebook BugBounty - Disclosing page members ([misc](volumes/misc.md))

## DNS rebinding remote control of IoT device
- BBH-06878: CVE-2018-20139 - Daikin Emura Series - Arbitrary Remote Control via DNS Rebinding ([misc](volumes/misc.md))

## GitLab RCE via Ruby File.read pipe trick
- BBH-06879: Second bite on GitLab, and some interesting Ruby functions/features ([misc](volumes/misc.md))

## Zoom desktop control hijack via spoofed UDP
- BBH-06884: Remotely Hijacking Zoom Clients ([misc](volumes/misc.md))

## Google @google.com account creation via Issue Tracker email
- BBH-06885: How I managed to get an @Google.com email address, bypassing their previous patch! ([misc](volumes/misc.md))

## Uklon multi-vuln marathon (XSS + IDOR + Blind XSS)
- BBH-06890: HackenProof Customer Story: Uklon ([misc](volumes/misc.md))

## PHP chunked-encoding body reflected into response (CVE-2018-17082)
- BBH-06905: A Story of mishandling the Chunked Data (CVE-2018-17082) ([misc](volumes/misc.md))

## PHP chunked-encoding XSS original report (bug 76582)
- BBH-06906: Original report ([misc](volumes/misc.md))

## Browser address bar spoofing via race condition
- BBH-06916: Apple Safari & Microsoft Edge Browser Address Bar Spoofing - Writeup ([misc](volumes/misc.md))

## Client-side premium access control bypass
- BBH-06918: Bypassing Hotstar Premium with DOM manipulation and some JavaScript ([misc](volumes/misc.md))

## CSRF on YouTube contact invitation accept
- BBH-06919: Send request to Martians. Earthlings are already your friends. ([misc](volumes/misc.md))

## WhatsApp message spoofing via decrypted protobuf manipulation
- BBH-06929: FakesApp: A Vulnerability in WhatsApp ([misc](volumes/misc.md))

## Out-of-band XXE via X-Wap-Profile header
- BBH-06935: CVE-2018-8819 ([misc](volumes/misc.md))

## Out-of-band XXE in Oracle BI Publisher SOAP service
- BBH-06936: CVE-2016-3473 ([misc](volumes/misc.md))

## Multiple vulnerabilities on AT&T subdomains (RCE, clickjacking, XSS, SOME)
- BBH-06945: How I Earned $750 Bounty Reward From AT&T bug Bounty -Adesh Kolte ([misc](volumes/misc.md))

## Default credentials on exposed admin panel via certificate recon
- BBH-06949: How i was able to get admin panel on a private program ([misc](volumes/misc.md))

## Authorization bypass via Google service dependency field
- BBH-06952: $5k Service dependencies ([misc](volumes/misc.md))

## RCE on outdated JBoss via subdomain enumeration
- BBH-06964: How i Hacked into a bugcrowd. public program ([misc](volumes/misc.md))

## Account takeover via Facebook Account Kit token confusion
- BBH-06966: Alternative link ([misc](volumes/misc.md))

## Misconfigured Jenkins servers leaking credentials
- BBH-06976: My Research on Misconfigured Jenkins Servers ([misc](volumes/misc.md))

## Stored XSS via browser extension chained with CSRF
- BBH-06977: $1800 in less than an hour. ([misc](volumes/misc.md))

## CORS misconfiguration chained with copy-paste XSS to steal contacts
- BBH-06978: Chaining Bugs to Steal Yahoo Contacts! ([misc](volumes/misc.md))

## Missing authentication on toy voice-message API plus HTML injection in trusted email
- BBH-06980: "F**k you Thomas" - ToyTalk bug bounty writeup ([misc](volumes/misc.md))

## Organisation takeover via email-change race in claim verification
- BBH-06989: How signing up for an account with an @company.com email can have unexpected results ([misc](volumes/misc.md))

## Case-sensitive check bypass in Craft CMS template rendering leading to XSS
- BBH-07000: Craft CMS – Why case matters ([misc](volumes/misc.md))

## Exposed Jenkins with OAuth login leading to script console RCE
- BBH-07004: Secure Your Jenkins Instance Or Hackers Will Force You To! (Snapchat’s $5,000 Vulnerability) ([misc](volumes/misc.md))

## SSRF via reverse-proxy request misrouting
- BBH-07007: Cracking the lens: targeting HTTP's hidden attack-surface ([misc](volumes/misc.md))

## Mobile lock screen bypass via emergency call flow
- BBH-07021: Nokia Asha Series Lock Screen Bypass ([misc](volumes/misc.md))

## PHP object injection via unserialize in SugarCRM
- BBH-07025: Tales of SugarCRM Security Horrors ([misc](volumes/misc.md))

## Safe Links bypass via whitelisted-domain URL obfuscation
- BBH-07027: Bypassing Safe Links in Exchange Online Advanced Threat Protection ([misc](volumes/misc.md))

## Mass IDOR and stored XSS in a single Bugcrowd programme
- BBH-07030: One company: 262 bugs, 100% acceptance, 2.57 priority, millions of user details saved. ([misc](volumes/misc.md))

## Password theft via AngularJS XSS and client-side decryption
- BBH-07037: Stealing passwords from McDonald's users ([misc](volumes/misc.md))

## Stored DOM XSS via localStorage favourites
- BBH-07038: Cross-site-scripting on one of the largest Dutch franchisors ([misc](volumes/misc.md))

## Backslash-powered scanner for unknown injection classes
- BBH-07042: Backslash Powered Scanning: hunting unknown vulnerability classes ([misc](volumes/misc.md))

## RCE via JasperReports Scriptlet with default admin credentials
- BBH-07043: Hacking JasperReports – The Hidden Shell Feature ([misc](volumes/misc.md))

## Dev and staging access via cracked .htpasswd DES hash
- BBH-07048: Decoding a $😱,000.00 htpasswd bounty ([misc](volumes/misc.md))

## Dangling DNS domain takeover via lax domain import
- BBH-07053: Floating Domains – Taking Over 20K DigitalOcean Domains via a Lax Domain Import System ([misc](volumes/misc.md))

## Android app store MITM — cleartext API and permission dialog bypass
- BBH-07055: Samsung Galaxy Apps MiTM vulnerabilities ([misc](volumes/misc.md))

## Broken access control — self-approving Steam store release
- BBH-07060: Watch Paint Dry: How I got a game on the Steam Store without anyone from Valve ever looking at it. ([misc](volumes/misc.md))

## Facebook page takeover via userpermissions endpoint
- BBH-07070: Hacking Facebook Pages ([misc](volumes/misc.md))

## Secret chat messages stored in plaintext on device
- BBH-07072: Telegram App Store Secret-Chat Messages in Plain-Text Database ([misc](volumes/misc.md))

## Open redirect via subdomain suffix confusion
- BBH-07078: Malicious redirect on mailroom.prezi.com ([misc](volumes/misc.md))

## phpinfo disclosure via netrange sweep
- BBH-07083: Yahoo phpinfo.php disclosure ([misc](volumes/misc.md))

## SSRF filter bypass via IP encoding confusion
- BBH-07084: Bypassing blacklists based on IPy ([misc](volumes/misc.md))

## Redis exploitation over HTTP via SSRF/proxy
- BBH-07085: Trying to hack Redis via HTTP requests ([misc](volumes/misc.md))

## Multiple XSS and privilege escalation across PayPal properties
- BBH-07088: A Tale of 7 Vulnerabilities ([misc](volumes/misc.md))

## Location privacy leak via precise distance triangulation
- BBH-07090: How I was able to track the location of any Tinder user. ([misc](volumes/misc.md))

## OAuth authorization code theft via redirect_uri bypass chain
- BBH-07091: How I hacked Github again. ([misc](volumes/misc.md))

## XXE to Solr XSLT code execution
- BBH-07094: Compromising an unreachable Solr server with CVE-2013-6397 ([misc](volumes/misc.md))

## Blind SQL injection in search form
- BBH-07095: How I Rewarded with USD?K Just With a Simple Search Form ([misc](volumes/misc.md))

## PostgreSQL XXE/XSLT privilege escalation to RCE
- BBH-07098: All your PostgreSQL databases are belong to us ([misc](volumes/misc.md))

## HP SAN appliance pre-auth RCE via hardcoded credentials and command injection
- BBH-07100: Compromising HP SAN appliances ([misc](volumes/misc.md))

## Facebook FBML/FBJS sandbox escape to XSS
- BBH-07102: Hacking Facebook with FBML and DOM ([misc](volumes/misc.md))

