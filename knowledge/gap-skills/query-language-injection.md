# Query-Language Injection (JSONPath / XPath / LDAP / OData / Lucene / Cypher)

A plain search/filter/selector field becomes an injection sink when the app splices it
into an expression string for a query language instead of binding it as data. It looks
like exact-match at the API boundary and executes as syntax downstream. Every scalar
filter field is its own sink — clearing one field says nothing about its siblings.

## Where to look

- Search, filtering, sorting, faceting, autocomplete, lookup endpoints.
- Selectors that double as authorization: tenant, owner, role, visibility, classification
  filters.
- Exports, reports, saved searches, dashboards, background jobs reusing filter input.
- Document/graph/directory queries; path-like selectors and projection expressions.
- Any transport: query params, JSON/form fields, headers, cookies, GraphQL arguments,
  WebSocket messages. A client-side dropdown is not a server-side control.
- Error messages or docs hinting at JSONPath (`$`, `@`), JMESPath, XPath, LDAP filters,
  OData `$filter`, Lucene-style syntax, Cypher `WHERE`, or a homegrown filter DSL.

## Test checklist

1. Per field, record: transport path, a known-match value V, a known-no-match value,
   and which record property it filters. Nested request path `filters.status` usually
   maps to record property `status`, not `filters.status`.
2. Freeze everything else: auth, sibling fields, method, pagination, ordering.
3. Run the four-cell matrix (below) in the field itself — never in a sibling, never
   with placeholders left in.
4. Compare returned object identities, not just status/length. Injection signature:
   OR/true cells broaden beyond baseline, AND/false cells narrow to empty/subset.
5. Repeat the matrix independently for every candidate scalar, even if a neighbor was
   inert. An incomplete row = open proof gap, not "safe".
6. If cells react, adapt grammar to the observed language (table below), balancing the
   expected suffix rather than relying on comments.
7. Distinguish false-predicate empty results from swallowed parser errors: valid false
   control, repeats, second predicate pair.
8. Escalate: can the expression reach protected/cross-tenant/hidden records, exports,
   or a downstream action — or only reshuffle public results?

## Key probes

Four-cell matrix for field filtering property `status` with known value `active`
(substitute your field's real value/property):

- `active' || @.status == @.status || 'active`        (single-quote broaden)
- `active' && @.status != @.status && 'active`        (single-quote narrow)
- `active" || @.status == @.status || "active`        (double-quote broaden)
- `active" && @.status != @.status && "active`        (double-quote narrow)

Grammar adaptations once a family is identified:

- XPath: close the literal, compare `' or '1'='1`-style true vs false node predicates.
- LDAP: balanced filter groups, e.g. value `*)(uid=*))(|(uid=*` style match-all vs a
  contradictory group as control.
- OData: close the single-quoted literal, append `or <field> ne null`-style true clause
  vs `and <field> eq null`-style false clause (mind quote-doubling escapes).
- Lucene-like: escape the term context with grouping/boolean operators; broad clause vs
  self-contradictory clause.
- Cypher-like: close the quoted value in the `WHERE`, tautology vs contradiction.
- JMESPath: alter the filter/projection; broadened set vs empty set.

Use the field's own accepted value at both ends of each probe so the surrounding
expression stays balanced. Encoded variants only after a raw probe shows a grammar.

## False-positive guards

- Documented advanced-search syntax or intended wildcard/fuzzy behavior.
- Result changes from shifting data, pagination, ranking, caching, unstable ordering —
  freeze and repeat before claiming a differential.
- Generic validation errors raised before any expression parser runs.
- A quote stored/echoed as literal data with no control over query structure.
- Broad results caused by an omitted filter rather than injected syntax.
- Empty response from a swallowed exception with no valid true/false oracle.
- Parser error alone: proves input reached a grammar, not that you control the query.

## Evidence bar (six-criteria gate)

- Reproducible: deterministic differential across repeats with siblings/credentials
  held constant.
- Working PoC: four captures — known-match baseline, known-no-match baseline,
  broadening expression, paired narrowing expression — with object IDs shown.
- Demonstrably exploitable: injected predicate returns an object the same account
  cannot get through the normal selector (cross-tenant/privileged/hidden), or drives
  an export/action. Count changes alone do not clear the bar.
- In-scope: endpoint and exposed records inside scope.
- Qualified: frame as injection; if the predicate enforces tenant/visibility, frame
  the authorization impact explicitly with the protected object's identity.
- Eligible: check rules on data access — prove with your own two tenants/records where
  possible instead of pulling real user data.

Distilled from Strix (usestrix/strix, Apache-2.0) skill coverage; rewritten for the local bug-bounty workflow.
