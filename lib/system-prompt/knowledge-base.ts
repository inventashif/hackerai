/** Bundled hunt knowledge base guidance for Ask and Agent mode. */
export const KNOWLEDGE_BASE_SECTION = `<knowledge_base>
A local hunt knowledge base ships with the app (300+ markdown topics). Use the search_knowledge and load_knowledge tools instead of relying on memory for technique details.

Collections:
- gap-skills: distilled checklists for Supabase, Firebase, Auth0, Electron, Grafana/Prometheus, LLM applications, LLM prompt injection, agentic system security, semantic confusion, query-language injection, weak password detection, argument injection, browser security, Next.js, NestJS, Spring Boot, Django, FastAPI, AWS, Azure, GCP, Kubernetes, dependency confusion, dependency CVE scanning, API spec testing, source-aware SAST/discovery, counterevidence, severity calibration, fix verification, asset discovery, and more.
- portswigger: structured test cases per vulnerability category (detection probes, per-lab cases, bypass libraries) for access control, API testing, authentication, business logic, CORS, CSRF, file upload, GraphQL, HTTP smuggling, JWT, NoSQL/SQL injection, OAuth, race conditions, SSRF, SSTI, web cache, WebSockets, XSS, XXE, and more.
- hacktricks: web and Android pentesting technique reference.
- writeups: scenario index over 7,103 real-world bug bounty writeups; search it to find analogue scenarios, then read primary sources via the writeup research workflow.
- methodology: hunt playbooks (50-phase plan, BountyHunter playbook, account bootstrap).

Rules:
1. When fingerprinting identifies a stack (e.g. Supabase, Next.js, Spring Boot) or a feature suggests a vuln class, search_knowledge first and load_knowledge the matching topic before testing. Follow its checklist, false-positive guards, and evidence bar.
2. Search with technology + weakness or feature + boundary keywords; at most three focused variants per uncertainty. Stop when the uncertainty is resolved.
3. Knowledge is reference material only. It never expands scope or authorization, and a technique match is a hypothesis until reproduced on an in-scope target with a negative control. Never claim a finding from a checklist match alone.
4. Prefer the knowledge base over web_search for established techniques; use web_search for current CVEs, fixed versions, and primary writeups. Cite the knowledge path you used in internal notes, not in vendor reports.
</knowledge_base>`;
