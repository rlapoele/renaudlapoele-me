# Statistics decision checklist

Last updated: 1 December 2026.

## Resume here

**Current question: D02 — retention.** No retention durations agreed yet.

Phase: design decisions only. Tracking, dependencies, infrastructure and deployment are not authorized by this checklist. The privacy assessment is unfinished.

Use this file as the discussion index. Ask one consequential question at a time, explain the recommendation and trade-offs, record the answer in the owning document, mark the item decided, then move the current-question marker. Keep proposals distinct from accepted decisions. Include a suggested commit message whenever project files change; do not commit automatically.

## Decisions already recorded

| Decision | State | Detail |
| --- | --- | --- |
| Reporting scope | Agreed | Counts/tables for browser visits/views, pages/languages/themes, referring hosts, résumé clicks/PDF requests, project/demo/source clicks, accepted contact submissions, and separate server requests. Bot classification is approximate. |
| Report detail | Agreed (D01) | Period/daily totals and hourly breakdowns by event type; no individual event list or exact occurrence-time display. |
| Date selection | Agreed | Today, last 7/30 days, all retained data, inclusive custom ranges; Europe/Paris boundaries. |
| Time fields | Agreed | Retain event time and browser-reported zone when available; not local-hour-only collection. Report presentation is settled in D01; storage precision and retention remain open. |
| Session mechanism | Agreed | Browser UUID in sessionStorage; internal counting, no per-session browsing-history interface. |
| Session expiry | Agreed | Configurable defaults: 30 minutes without recorded activity and 24 hours absolute; rotate at next event when either is reached. |
| Campaign tracking | Excluded | No UTM/campaign parameters; referring hostnames remain in scope. |
| Infrastructure direction | Blueprint proposal | Separate Node analytics service, SQLite on its persistent Railway volume; implementation/runtime/framework/auth details still need agreement. Normal restarts should not erase persisted statistics. |

See [architecture](architecture.md) for accepted behavior and [privacy assessment](privacy-assessment.md) for evidence and unresolved exemption criteria.

## Ordered discussion queue

These are discussion topics, not implementation tasks. Subquestions within a topic can take separate turns.

| ID | Status | Question to resolve | Output |
| --- | --- | --- | --- |
| D01 | Decided | Report detail | Totals and hourly breakdowns by event type; no individual event feed. Anonymity assessment remains D07. |
| D02 | Current | How long should raw events/session linkage and aggregate reports be retained? | Separate lifetimes, deletion/aggregation behavior, and limits on historical queries. |
| D03 | Open | How should the owner exclude their own visits? | Browser/device scope and treatment of server requests; avoid skew from testing. |
| D04 | Open | What counts as a view, visit, résumé request and source? | Reload, cross-midnight, PDF HEAD/range/cache/failure rules, source attribution and bot categories. |
| D05 | Open | How should session edge cases and configuration work? | Storage failure, cloned/restored tabs, clock handling, bounds and configuration changes. |
| D06 | Open | What exact fields should each event carry? | Allowlist, browser/server event split, time-zone availability, contact-event linkage decision. |
| D07 | Open | Does the complete reporting design support the consent exemption? | Document filter/small-count analysis, any required changes, and narrowly scoped external clarification if needed. No automatic exemption claim. |
| D08 | Open | How will visitors be informed and able to object? | Bilingual notice and durable opt-out behavior, or consent flow if required by the assessment. |
| D09 | Open | Which administrator login and session policy should we use? | Decide Better Auth/magic-link proposal, account provisioning, admin hostname and session limits. |
| D10 | Open | Which analytics framework and repository layout? | Verify runtime/SQLite/auth compatibility; service boundaries, shared contracts and migrations. |
| D11 | Open | Which hosting, logging, backup and cost settings? | Read-only verification of Railway constraints, processor/transfer arrangements, log retention, restore policy and cost; no provisioning. |
| D12 | Open | Is the design ready for implementation? | Reconcile docs, resolve material privacy gaps, prepare bounded implementation plan and seek implementation instruction. |

D07 is a design-stage conclusion; hosting evidence from D11 and implementation verification remain necessary before launch. Reopen earlier items if later evidence changes their assumptions. No fabricated certainty is needed to move between discussion topics: explicitly carry unresolved evidence forward.

## D01 — recorded answer

On 1 December 2026 the owner chose totals plus hourly breakdowns and counts for individual event types, without interest in the exact time each event occurred. Keep the previously agreed event-time/time-zone collection. No individual timestamped-event feed. This is a presentation decision, not an exemption conclusion.

## D02 — next discussion

Decide how long to retain raw events/session linkage and aggregate reports separately. Browser session expiry does not delete database history. Explain the trade-off between historical analysis and data minimization before proposing durations. Logs and backups must also receive retention rules, verified with hosting constraints in D11. No duration is approved yet.

## Later verification (not started)

- Inspect actual payloads, database contents, logs and browser storage after implementation is separately authorized.
- Verify expiry, retention cleanup, opt-out, access controls, filter behavior and failure isolation.
- Reconcile the exemption conclusion with deployed configuration and processor evidence before activating tracking.
