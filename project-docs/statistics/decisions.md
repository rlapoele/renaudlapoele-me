# Statistics decision checklist

Last updated: 1 December 2026.

## Resume here

**Current question: D04.3 — clicks and PDF request counting.** D04.1 page-view and D04.2 active-session rules are agreed. D02 reporting history is agreed; raw-data and infrastructure retention remain explicit follow-ups.

Phase: design decisions only. Tracking, dependencies, infrastructure and deployment are not authorized by this checklist. The privacy assessment is unfinished.

Use this file as the discussion index. Ask one consequential question at a time, explain the recommendation and trade-offs, record the answer in the owning document, mark the item decided, then move the current-question marker. Keep proposals distinct from accepted decisions. Include a suggested commit message whenever project files change; do not commit automatically.

## End-of-day handoff — 1 December 2026

The owner stopped for the day after approving D04.2. Resume with D04.3; do not reopen agreed choices unless new evidence warrants it. Start by recommending click-counting rules, then discuss PDF request semantics separately. No D04.3 rules have been approved yet.

At handoff inspection the working tree was clean and HEAD was `06d1e32` (`docs: define active-session counting across reporting periods`). This handoff is a new documentation change; recheck Git status on resumption.

The decision table below and architecture are the source of truth. Today's accepted direction includes private analytics behind the website, totals/hourly reports, event time and reported zone, normalized browser/device metrics without raw User-Agent, configurable session expiry, 14-month reporting history, browser-specific owner exclusion, and D04.1/D04.2 counting rules.

Remaining consequential work: click/PDF rules, source and bot classification, session edge cases, exact schema, privacy exemption/notice/objection, authentication method, framework/runtime compatibility, raw-data retention, hosting/logging/backups/cost. Better Auth/magic links and node:sqlite remain proposals to verify. No tracking implementation, dependency installation, infrastructure provisioning or deployment was performed in this discussion. Approval of documentation is not permission to start those tasks.

Resume by reading this checklist, the [architecture](architecture.md), and the [privacy assessment](privacy-assessment.md). Discuss one consequential decision at a time, maintain these documents, verify current technical/platform guidance, preserve private `docs/`, and provide a commit message after each project edit.

## Decisions already recorded

| Decision | State | Detail |
| --- | --- | --- |
| Reporting scope | Agreed | Counts/tables for browser visits/views, pages/languages/themes, reported browser families/device categories, referring hosts, résumé clicks/PDF requests, project/demo/source clicks, accepted contact submissions, and separate server requests. Bot classification is approximate. |
| Browser page views | Agreed (D04.1) | One per public-page display, reload, language navigation or Back/Forward restoration; exclude theme changes, section jumps, tab refocus, admin pages and excluded browsers. |
| Report detail | Agreed (D01) | Period/daily totals and hourly breakdowns by event type; no individual event list or exact occurrence-time display. |
| Report retention | Agreed (D02) | Configurable 14 rolling months, preserving daily/hourly reports and custom ranges. Raw-event/session-link and log/backup lifetimes remain open. |
| Date selection | Agreed | Today, last 7/30 days, all retained data, inclusive custom ranges; Europe/Paris boundaries. |
| Time fields | Agreed | Retain event time and browser-reported zone when available; not local-hour-only collection. Report presentation is settled in D01; storage precision and raw-data retention remain open. |
| Visit counting | Agreed (D04.2) | Distinct usable session IDs with browser page views or tracked clicks in the selected period; bucket counts are not additive. Missing IDs count as events only. Résumé-click visits require a click within the selected period. |
| Session mechanism | Agreed | Browser UUID in sessionStorage; internal counting, no per-session browsing-history interface. |
| Session expiry | Agreed | Configurable defaults: 30 minutes without recorded activity and 24 hours absolute; rotate at next event when either is reached. |
| Owner exclusion | Agreed (D03) | Browser-specific switch in private statistics UI; boolean first-party cookie with configurable one-year lifetime. Covers subsequent browser/server analytics, persists after logout, no retrospective deletion. |
| Browser/device metrics | Agreed | Derive reported browser family and Desktop/Mobile/Tablet/Unknown transiently on the website server. Store normalized fields only; no raw User-Agent, versions or exact device models. |
| Campaign tracking | Excluded | No UTM/campaign parameters; referring hostnames remain in scope. |
| Service topology | Agreed (A01) | Website is sole public entry point with login/statistics UI and explicit auth/report forwarding. Private analytics owns auth backend, ingestion, reporting and SQLite on its own volume; no public domain/TCP proxy. Framework and auth-method details remain open. |

See [architecture](architecture.md) for accepted behavior and [privacy assessment](privacy-assessment.md) for evidence and unresolved exemption criteria.

## A01 — architecture revision agreed

On 1 December 2026 the owner adopted website-hosted login and statistics pages with a private-only analytics service. This supersedes direct public access to analytics. Keep auth/session storage with SQLite in analytics; expose only defined website forwarding routes. Enforce service authentication and administrator authorization, verify public-origin cookie/callback handling, and preserve portfolio/contact availability during analytics failures. This decision resolves service placement, not the Better Auth/magic-link choice. The ordered queue below records the current product question.

## Ordered discussion queue

These are discussion topics, not implementation tasks. Subquestions within a topic can take separate turns.

| ID | Status | Question to resolve | Output |
| --- | --- | --- | --- |
| D01 | Decided | Report detail | Totals and hourly breakdowns by event type; no individual event feed. Anonymity assessment remains D07. |
| D02 | Reporting window decided; follow-ups open | How long is report history retained? | 14 rolling months, configurable. Raw-event/session-link retention to resolve in D10 schema design; log/backup retention in D11. |
| D03 | Decided; implementation verification pending | Owner traffic exclusion | Browser-specific switch and configurable one-year cookie; honor across browser/server collection, verify PDFs. Local development/test collection disabled. |
| D04 | In progress — D04.3 current | What counts as a view, visit, résumé request and source? | D04.1 page views and D04.2 active-session counting agreed; next clicks/PDF requests, then sources and bots. |
| D05 | Open | How should session edge cases and configuration work? | Storage failure, cloned/restored tabs, clock handling, bounds and configuration changes, including exclusion-cookie attributes/renewal and session behavior when toggling. |
| D06 | Open | What exact fields should each event carry? | Allowlist, browser/server event split, time-zone availability, browser/device applicability and family enumeration, contact-event linkage decision. |
| D07 | Open | Does the complete reporting design support the consent exemption? | Document filter/small-count analysis, any required changes, and narrowly scoped external clarification if needed. No automatic exemption claim. |
| D08 | Open | How will visitors be informed and able to object? | Bilingual notice and durable opt-out behavior, or consent flow if required by the assessment. |
| D09 | Open | Which administrator login and session policy should we use? | Decide Better Auth/magic-link proposal, account provisioning, session limits, website callback URLs, cookie/origin rules and private auth forwarding. |
| D10 | Open | Which analytics framework and repository layout? | Verify runtime/SQLite/auth compatibility; implementation of the agreed A01 boundaries, shared contracts, migrations, and raw-event/session-link retention that preserves D02 reports. |
| D11 | Open | Which hosting, logging, backup and cost settings? | Read-only verification of Railway constraints, processor/transfer arrangements, log retention, restore policy and cost; verify private-only analytics exposure and website routing; no provisioning. |
| D12 | Open | Is the design ready for implementation? | Reconcile docs, resolve material privacy gaps, prepare bounded implementation plan and seek implementation instruction. |

D07 is a design-stage conclusion; hosting evidence from D11 and implementation verification remain necessary before launch. Reopen earlier items if later evidence changes their assumptions. No fabricated certainty is needed to move between discussion topics: explicitly carry unresolved evidence forward.

## D01 — recorded answer

On 1 December 2026 the owner chose totals plus hourly breakdowns and counts for individual event types, without interest in the exact time each event occurred. Keep the previously agreed event-time/time-zone collection. No individual timestamped-event feed. This is a presentation decision, not an exemption conclusion.

## D02 — recorded answer

On 1 December 2026 the owner confirmed 14 rolling months of reportable history, configurable, to support complete-month year-over-year comparisons with some margin. This supersedes the briefly considered 12-month choice. Preserve agreed daily/hourly reports and date/date-range filters for the full retained window. Automatically remove history outside it; extending the window cannot recover deleted data.

Raw events and session linkage do not necessarily need the same lifetime. Set their duration in D10 after proving aggregation preserves report and visit-count semantics. Resolve logs/backups in D11. These follow-ups are not completed by accepting the report window.

## D03 — recorded answer

On 1 December 2026 the owner adopted an “Exclude this browser from statistics” switch in the private statistics UI, with visible status and a first-party boolean exclusion cookie whose lifetime defaults to one year and is configurable. It excludes subsequent browser events and website-observed server requests/contact-success events before forwarding to analytics, while preserving contact delivery. It survives logout and browser restarts, but must be enabled per browser/profile/device and is lost on expiry or cookie clearing. No retrospective deletion or IP exclusion. Local development/test collection is disabled.

Verify deployed PDF cookie visibility and exclusion behavior. Specify exact cookie attributes, renewal/configuration bounds and session reset behavior in D05; public visitor objection remains D08. This decision does not change infrastructure logging or establish a consent exemption.

## Browser/device metrics — recorded addition

On 1 December 2026 the owner adopted browser-family and device-category counts, including combined breakdowns, without retaining raw User-Agent strings. Derive normalized fields from the incoming browser request on the website; do not classify the private service client as the visitor. Preserve unknown categories and approximate-report labels. Parser selection, event applicability and combined-filter privacy analysis remain follow-ups; D04 stays current.

## D04 — counting-rule progress

- **D04.1 decided:** count one page view for opening/reloading a public page, language navigation, a second tab displaying a page, and Back/Forward restoration. Do not count theme changes, scrolling/section jumps, tab refocus, login/statistics pages or excluded browsers. Capture language/theme at display; deduplicate lifecycle handlers for that display. Server requests remain separate. Full rules are in [architecture](architecture.md#browser-page-view-counting--d041).
- **D04.2 decided:** count distinct usable session IDs with qualifying browser views/clicks inside the selected period. Sessions may appear in multiple hourly/daily buckets but once across a combined range; midnight does not reset them. Résumé-click visits require a click within the selected range. Server-only events do not establish visits; otherwise valid events lacking a usable ID count only toward event totals. Excluded events do not count. Preserve these semantics during aggregation/retention and explain non-additive visit counts.
- **D04.3 current:** résumé/project/demo/source click counts and PDF request rules (HEAD, ranges, caching, failed requests). Keep clicks distinct from requests; neither proves reading or a unique person.
- **D04.4 open:** referring-host attribution and direct/unknown handling.
- **D04.5 open:** suspected-bot classification and presentation of server-request counts.

## Later verification (not started)

- Inspect actual payloads, database contents, logs and browser storage after implementation is separately authorized.
- Verify expiry, retention cleanup, opt-out, access controls, filter behavior and failure isolation.
- Reconcile the exemption conclusion with deployed configuration and processor evidence before activating tracking.
