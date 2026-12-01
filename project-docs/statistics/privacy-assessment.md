# Statistics privacy assessment

Status: draft, 1 December 2026. No conclusion that consent is unnecessary has been reached. This assesses the proposed design, not an implemented or deployed system. It does not authorize implementation or provisioning.

## Purpose and evidence

The owner wants to know how often the site is visited, when activity happens, which pages/languages/themes are used, and whether résumé and project links or the contact form are used. Identifying people, advertising attribution, and individual browsing histories are not objectives. Low traffic is expected; useful small counts matter.

Sources checked on 1 December 2026:

- [CNIL audience-measurement exemption guidance](https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience), dated 4 July 2025.
- [CNIL self-assessment](https://www.cnil.fr/sites/default/files/2025-07/outil_d_auto-evaluation_mesure_d_audience.pdf), July 2025, especially pages 2–4.

The guidance permits a conditional exemption, not automatic exemption for self-hosted or cookieless analytics. The self-assessment concerns consent, not overall GDPR compliance. It permits link/function usage measurement, excludes campaign/UTM collection, limits referrers to hosts, and requires anonymous reports across filter combinations. Its suggested aggregation rounds to tens; alternatives require an anonymity analysis. It also addresses objection mechanisms where personal data is processed. These criteria motivate the open questions below; they do not prove this design qualifies.

## Status meanings

- **Satisfied by design:** current scope contains the restriction; implementation still needs verification.
- **Needs a decision:** the owner has not approved the required detail.
- **Needs verification:** evidence from code, configuration, contracts, or testing is still missing.

## Assessment register

| Area | Status | Current position and remaining work |
| --- | --- | --- |
| Purpose | Satisfied by design | Site audience and feature usage only. No advertising, targeting, campaigns, or contact lead profiles. Keep contact counts operational rather than attribution funnels. |
| Data boundaries | Satisfied by design | No contact content or arbitrary URL payloads in analytics. No cross-site tracking or external identity joins. Campaign parameters are removed from scope. |
| Field minimization | Needs a decision | Finalize the candidate fields below; require an explicit reason for each. |
| Session identifier | Needs verification; edge cases need specification | Browser UUID in sessionStorage agreed, with configurable defaults of 30-minute inactivity and 24-hour absolute lifetime. Rotate on the next event when either limit is reached; activity never extends absolute lifetime. Specify configuration bounds, storage failure, clock handling, and tab duplication/restoration. D04.2 active-session counting is agreed: distinct IDs within each range, no invented IDs for missing values, and no visit from server-only events. |
| Anonymous reports | Needs assessment | D01 approves totals and hourly breakdowns by event type, with no individual timestamped-event feed. Evaluate exact small counts and custom-range combinations. Removing IP/agent fields is not proof of anonymity; rounding/suppression remains undecided. |
| Retention | Reporting window agreed; internal lifetimes open | D02: configurable 14 rolling months of reportable history, preserving daily/hourly breakdowns and date-range reports. Automatic removal beyond the window. Raw-event/session-link lifetime remains a schema-design decision; verify aggregation preserves D04.2 distinct-session results across arbitrary retained date ranges; summed hourly counts alone are insufficient. Logs, backups, cleanup scheduling and configuration bounds remain open. Anonymity is not established by retention alone. |
| Information and objection | Needs a decision | Draft bilingual notice and decide a durable opt-out, including whether it covers browser and server collection. No tracking preference interface exists yet. |
| Hosting/processors | Needs verification | Check Railway region, processing terms, subprocessors, access, reuse restrictions, transfers and log/backup retention. Do not equate private networking or an EU region with complete compliance. |
| Logs and correlation | Needs verification | Inspect actual website/analytics/platform logging. Contact records and analytics must remain separate, without shared contact/provider IDs. No production logs have been inspected. |
| Self-traffic exclusion | Agreed; needs verification | D03: private-UI browser exclusion switch, boolean first-party cookie with configurable one-year lifetime; independent of login. Suppress subsequent browser and website-observed server analytics before forwarding, including PDF/contact-success events. No identity/IP allowlist or retrospective deletion. Verify PDF cookie visibility, expiry/toggling and development/test disablement. Public visitor objection is still D08; infrastructure logs are separate. |
| Bot classification | Needs a decision | If retained, classify transiently and store only a coarse category; do not retain raw IP/agent data for analytics. Classification is approximate. |
| Access and security | Topology agreed; needs verification | A01: website is the sole public entry point; private analytics owns authentication and storage. Verify no analytics public domain/TCP proxy, explicit forwarding routes, service credentials, backend-validated administrator sessions on pages/data, cookies/callbacks/origin handling, private response caching and separation of auth from visitor IDs. |
| GDPR basis and rights | Needs verification | Record the applicable basis and rights for any personal-data processing, independently of the tracker exemption. A random ID is not automatically anonymous. |

## Data contract — agreed fields and pending details

| Field | Intended use | Proposed constraint |
| --- | --- | --- |
| Event kind | Distinguish page view, click, accepted contact and server request | Fixed names; enforce browser/server boundary |
| Event timestamp — agreed | Date filtering and chronological aggregation | Retain event time, not only a local-hour bucket. UTC internally; Europe/Paris reports; timestamp authority, exact precision and raw retention open |
| Browser-reported time zone — agreed | Interpret event time in the visitor’s reported zone | Zone name when available, otherwise unknown. Not verified location. No inference from IP; validate untrusted input. Server-only events have no visitor zone unless explicitly supplied under an agreed contract |
| Page and language | Page/language totals | Known route IDs and locale values, no query strings |
| Theme | Theme at page view | Light/dark at the qualifying page display; later changes do not revise it or create a page view (D04.1) |
| Reported browser family — agreed | Browser-family and combined browser/device page-view counts | Derive transiently on the website server from the incoming browser request; normalized family with Other/Unknown fallbacks. No raw User-Agent or browser version retained |
| Reported device category — agreed | Desktop/mobile/tablet distribution and combined counts | Desktop/Mobile/Tablet/Unknown; approximate, no exact device models or OS versions. Not an identifier or evidence of human traffic |
| Résumé/project/link reference | Which resource was used | Known content IDs and action kinds, not arbitrary destination URLs |
| Referring hostname | Basic source counts | Host only; no path, query or UTM; attribution semantics open |
| Session ID — mechanism/defaults agreed | Count approximate visits and visits containing a résumé click | Browser UUID in sessionStorage; configurable 30-minute inactivity and 24-hour absolute limits. Temporary internal linkage only; no dashboard session lookup or cross-site reuse. Database deletion remains a separate retention decision |
| Request category | Separate server requests and suspected automation | Coarse validated values; request counting semantics open |

Agreed browser-metadata boundary: no raw User-Agent in analytics payloads, database or application analytics logs; derive only browser family and device category. Do not collect versions, exact device models or additional high-entropy hints. Infrastructure/header logging must be checked separately. Browser/device breakdowns and combinations with time, language and other filters need the same anonymity analysis as other reports.

Other proposed exclusions: stored IP addresses, fingerprinting, precise location, campaign parameters, names/emails/messages, Resend message IDs and administrator identity in visitor events. Infrastructure may still process network metadata; verify separately rather than claim no IP processing anywhere.

Recommendation: accepted contact events should be unlinked aggregate counters, without visitor session IDs. Their timestamps could still correlate with messages, so reporting precision requires assessment. This recommendation has not yet been approved.

## Report granularity: D01 decided; anonymity assessment pending

On 1 December 2026 the owner explicitly chose to keep event time and browser-reported time zone. This settles inclusion of those fields, not raw-data retention or storage precision. D01 subsequently settled presentation as totals and hourly breakdowns by event type, without individual event times. Assess them together with other fields and filters; do not silently replace them with local-hour-only collection.

The accepted mockup included exact daily totals and individual résumé events with timestamps. The owner correctly noted that timestamps alone do not normally reveal identity and that the mockup did not contain campaigns. Neither timestamps nor a count of one are automatically prohibited; nor is every small-count report automatically anonymous.

Agreed presentation: period/daily totals and hourly breakdowns by event type, with presets/custom date ranges. No displayed session IDs, per-session histories, or individual event feed. This supersedes the timestamped recent-activity table in the mockup. Evaluate possible correlation with known contact messages and successive overlapping range queries; hiding one table cell alone may not prevent deduction from totals.

If exact small counts are retained, document why the complete reporting design provides anonymous outputs or seek targeted clarification. Rounding everything to tens would materially reduce usefulness on this site; it must not be introduced without agreement. Conversely, usefulness alone does not establish an exemption.

## Existing repository observations

- The blueprint describes proposed tracking; this assessment adds no collection code.
- `src/pages/api/sendMessage.ts` supplies contact fields to the logger, but `src/scripts/server/logger.ts` configures redaction for email, name and message. Do not describe those fields as demonstrably exposed in production logs. The endpoint also supplies a client key and provider message ID; actual retention/access and possible correlation require verification.
- No production settings, contracts, logs, or analytics infrastructure were inspected for this draft.

## Completion and pre-launch verification

1. Continue with D04.3 clicks/PDF requests (D04.1 page-view and D04.2 active-session rules are agreed), then the remaining checklist questions one at a time; resolve raw-data retention during schema design and log/backup retention with hosting; assess anonymity for the agreed report granularity. Session mechanism and configurable default expiry are agreed; any duration change needs a documented privacy review.
2. Finish the field allowlist, including browser/device applicability and unknown handling, and map every CNIL criterion to evidence or a documented reason it is inapplicable. Record any alternative to the suggested technical measures explicitly.
3. Verify processor/logging arrangements and document remaining GDPR considerations.
4. After separately authorized implementation, inspect storage, network payloads, database records and logs using synthetic activity. Test one browser page view per qualifying load/reload/language navigation/history restoration, no extra views for tab refocus/theme changes, and no views for admin pages. Test distinct-session totals across hours/midnight/custom ranges, résumé clicks inside versus outside the range, missing IDs, click-only sessions, and server-only events. Test expiry, deletion, opt-out, owner exclusion (browser events, PDF/page requests and contact-success events), filter combinations, administrator access and server-only event rejection. Owner exclusion must persist after logout without blocking contact delivery. Verify raw User-Agent never enters analytics payloads/storage/logs, classification uses the original browser request, unknowns are preserved, and reports label the derived fields as approximate. Check backup expiry and restoration behavior too. Verify website auth forwarding, public callback/cookie behavior, no unrestricted proxy, rejection without administrator authorization, analytics network isolation, and continued public portfolio/contact operation during analytics outages.
5. Record a dated conclusion: exemption supported for the verified configuration, design changes needed, or a specific unresolved question for CNIL/privacy advice. No claim of CNIL certification or validation.

Current conclusion: exemption is a design objective under assessment, not an established result. Do not activate visitor tracking on the basis of this draft alone. Reassess when purposes, fields, reporting, providers or retention change.
