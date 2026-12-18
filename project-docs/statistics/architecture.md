# Website statistics architecture

Status: agreed service topology with implementation details still proposed, updated on 1 December 2026. Saving this document does not enable tracking or authorize deployment. Keep it updated as implementation decisions are agreed.

## Purpose and initial scope

Provide a private view of website traffic and interactions, using counts and tables rather than charts. Start with page views by language, referring hostnames, PDF link clicks, project/demo/source link clicks, and successful contact submissions. The reporting scope and date filters below were agreed on 1 December 2026; collection mechanisms and privacy requirements remain to be settled.

Use a separate Node.js analytics service in the same Railway project as the existing Astro website, with SQLite on a persistent volume. Keep both applications in the same repository initially. The existing website is the sole public entry point and hosts login/statistics pages; analytics is private and owns the authentication backend, reporting, ingestion and storage. Better Auth with administrator-only magic-link login is the proposed authentication approach; confirm this choice before implementation.

## Agreed reporting scope — 1 December 2026

Start with text, counts, and tables:

- Overview and daily activity: approximate browser visits, browser page views, résumé link clicks, PDF requests, project/demo/source clicks, and contact submissions accepted by the email provider.
- Pages and languages: browser page views by page and language.
- Color theme: light/dark theme active at the time of each page view. These are page-view counts, not counts of distinct people.
- Reported browser family and device category: browser page-view counts by family and by Desktop/Mobile/Tablet/Unknown, including combined breakdowns such as Chrome/Mobile. These are approximate classifications, not verified devices or human visitor counts.
- Traffic sources: referring hostnames, with direct/unknown explicitly represented. Campaign tags and UTM parameters are excluded. Source attribution rules remain open.
- Résumé interest: link clicks, visits containing a click, and PDF requests, broken down by résumé/language; totals and hourly breakdowns by event type, without individual timestamped-event listings.
- Server requests: public HTML-page and résumé-PDF request counts, kept separate from browser events, with suspected automation distinguished from unclassified requests where feasible.

Visits are approximate sessions, not unique people. The session mechanism and default expiry rules below are agreed; consent/exemption and remaining counting edge cases are still under assessment.

### Report detail

D01 agreed on 1 December 2026: show period/daily totals and hourly breakdowns, including separate counts for each event type. Do not provide an individual event feed or display when a specific event occurred. Event timestamps and reported time zones remain collected as previously agreed; their storage precision and raw-data retention remain open. Default reporting uses Europe/Paris. Exact small counts and filter combinations still require privacy assessment.

### Browser page-view counting — D04.1

Agreed on 1 December 2026: count one browser page-view event per qualifying display of a public page.

| Action | Count a browser page view? |
| --- | --- |
| Open a public page | Yes |
| Reload a public page | Yes |
| Switch between French and English | Yes, for the destination page |
| Return through Back/Forward navigation, including a restored page | Yes |
| Open the site in another tab | Yes, for that page display |
| Change color theme | No |
| Scroll or jump to a section | No |
| Switch tabs and return to the same page | No |
| Open login or statistics pages | No |
| Browse with exclusion enabled | No |

Capture the page language and active theme at that display. Later theme changes do not revise the recorded page view. Emit only one event for each qualifying display even if several browser lifecycle handlers run; test initial loads and history restoration for duplicate events. The exact browser-hook implementation remains to be specified.

Keep browser page views and server page requests separate; never add them together as a page-view total. These rules do not change session expiry; D04.2 below defines visit counting across reporting boundaries.

### Visit/session counting — D04.2

Agreed on 1 December 2026: reports count **sessions active in the selected period**, not only sessions that started during it. A qualifying browser page view or tracked click with a usable session ID establishes activity. Including clicks allows a visit to count even when its page-view event was lost.

- Count each distinct usable session ID once across qualifying, non-excluded events within the selected period. These are approximate browser sessions, not unique people.
- For each hourly/daily bucket, count distinct sessions with qualifying events in that bucket. A session can appear in multiple buckets but counts once across the combined period. Do not infer activity in intervening hours with no recorded events.
- Midnight does not itself create a new session. Report boundaries use Europe/Paris; the agreed inactivity/absolute expiry rules still determine when a new ID is created.
- “Visits containing a résumé click” counts distinct usable session IDs with a résumé-click event inside the selected period, not clicks elsewhere in the session.
- Server-only page/PDF requests or contact-success events do not establish browser visits. Count those events separately under their own rules.
- Otherwise valid events without usable session IDs still contribute to event totals but not visit totals. Do not invent a session ID to count them as visits. Excluded activity contributes to neither.
- Explain in the interface that hourly/daily visit counts are not additive. Compute distinct sessions across the full selected range instead of summing bucket counts.

Example: one session has a page view Monday at 23:55 and a résumé click Tuesday at 00:05 (Europe/Paris). Monday shows one visit and zero visits with résumé clicks; Tuesday shows one visit and one visit with a résumé click. The combined range shows one visit and one visit with a résumé click.

Schema/retention design must preserve these distinct-session results for the full report-history window. Summed hourly aggregates alone are insufficient; any deletion of raw events/session linkage must retain an adequate reporting representation. The storage design and privacy assessment remain open, not authorization to retain raw records indefinitely.

### Visitor session lifecycle

Agreed on 1 December 2026:

- Generate a random UUID in the browser and keep it in sessionStorage. Reuse it across reloads and language navigation within the same tab.
- On the next tracking event, start a new session if at least 30 minutes have elapsed since the previous recorded activity, or at least 24 hours have elapsed since session creation. The absolute limit is not extended by activity.
- Make both durations configurable, with defaults of 30 minutes for inactivity and 24 hours for absolute lifetime. Configuration is an application setting; an administrator settings screen is not part of this decision. The exact configuration interface and validation bounds remain to be specified.
- Keep visitor IDs internal to counting; do not expose per-session browsing histories. Visitor tracking IDs and administrator authentication sessions are separate concepts.

Quiet reading can cross the inactivity threshold. Tab duplication and browser restoration mean tab-based sessions remain approximate. Storage-unavailable client behavior, clock handling, and deduplication still need specification. D04.2 defines cross-midnight reporting and counting of events without usable session IDs. Configuration changes affect visit counts and must be documented and reviewed against the privacy assessment before enabling them; changing a duration does not establish an exemption. Browser expiry is separate from deletion of stored events/session linkage.

Browser events miss clients that do not execute tracking, and automation can execute JavaScript. Unclassified requests must not be labeled human. Résumé clicks indicate intent; PDF requests do not prove a file was saved or read. Do not add clicks and requests together as a download total. Exact handling of failed, cached, HEAD, and partial requests must be specified before implementation. Server request instrumentation is shown conceptually below; its precise collection design remains open.

### Reported browser and device

Agreed on 1 December 2026: derive browser family and device category transiently from the incoming browser User-Agent header on the website server. Forward/store only the normalized fields, not the raw string. Apply owner exclusion before analytics forwarding.

- Browser family: a constrained set of recognized families (for example Chrome, Safari, Firefox and Edge), with Other/Unknown fallbacks; final enumeration/parser selection remains D06/D10.
- Device category: Desktop, Mobile, Tablet or Unknown. Preserve Unknown for missing or ambiguous information rather than forcing a classification.
- No raw User-Agent in analytics storage, analytics payloads or application analytics logs. Do not retain browser versions, device models or operating-system versions for this feature, and do not request additional high-entropy device information.
- Label reports “Reported browser” and “Reported device category”. Spoofing, reduced headers, desktop mode and tablet behavior can cause errors. Browser/device classification is separate from suspected-bot classification and must not imply human traffic.
- Parse the original website request, not the website server client's User-Agent on its private request to analytics. Define field applicability per event in D06; do not invent browser/device values for background server events. Infrastructure logging remains a separate verification item.

These fields extend the report/filter privacy assessment; they do not establish an exemption or authorize fingerprinting.

### Owner traffic exclusion

D03 agreed on 1 December 2026:

- Provide an “Exclude this browser from statistics” switch and visible status in the private statistics UI on the website.
- Store a persistent first-party exclusion cookie containing only a boolean flag, not an identity or unique identifier. Its lifetime defaults to one year and is configurable. Cookie scope must cover the website's tracked pages, endpoints and PDFs; exact attributes, configuration bounds and renewal behavior remain implementation details to specify.
- Apply exclusion to subsequent browser events and website-observed server events from that browser: page views/requests, résumé clicks/PDF requests, project/demo/source clicks and accepted-contact events. Contact delivery continues normally. Discard excluded events before forwarding to analytics; do not rely solely on browser suppression.
- Keep exclusion independent of administrator login: it remains after logout and browser restarts until disabled, expired or cleared. Enable it separately in each browser/profile/device. Private browsing and clearing site data can remove the preference. It does not remove previously recorded activity.
- Disable analytics collection in local development and test environments. Do not use an IP allowlist for owner exclusion.

This controls application analytics, not infrastructure access/security logs. Verify that deployed PDF request instrumentation receives and honors the cookie; a cookie cannot exclude traffic in a collection layer that never sees it. Browser suppression, already-open tabs and session reset behavior when toggling remain to be specified/tested. D08 visitor information and objection remains a separate decision; the owner switch does not substitute for a public objection mechanism.

### Event time and visitor time zone

Agreed on 1 December 2026: retain event time and the browser-reported time-zone name for browser activity, rather than reducing collection to a local-hour bucket. Store the event instant in UTC; reporting dates and default displayed times remain Europe/Paris. The zone can support interpretation in visitor-local time.

A reported zone is not verified location and must be treated as untrusted input. Use an explicit unknown value when unavailable; server-only requests must not be assigned the server’s zone as the visitor’s zone. Validation, timestamp authority/precision, any propagation to server events, raw-data retention, and any visitor-local-time presentation remain to be specified. This field decision does not establish a consent exemption.

### Date filters

- Presets: today, last 7 days, last 30 days, and all retained data.
- Custom start and end dates, inclusive, applied consistently to all tables and totals.
- Europe/Paris defines reporting dates and displayed times. The 7- and 30-day presets include today and the preceding 6 or 29 calendar days respectively.
- D02 agreed: retain 14 rolling months of reportable history by default, configurable. Preserve the agreed daily/hourly breakdowns and custom date/date-range reports throughout that window; do not reduce older history to monthly totals. Automatically remove history outside the configured window. Increasing retention later cannot recover deleted data.
- Raw events/session linkage may have a shorter lifetime, to be settled during schema design after verifying that aggregation preserves the reports and visit counts correctly across ranges. Raw-data, log and backup lifetimes, cleanup scheduling, and configuration bounds remain open. The 14-month reporting choice alone does not establish a consent exemption.

### Persistence clarification

The proposed SQLite database must reside on the analytics service's persistent Railway volume. A normal service restart or redeployment is not intended to clear recorded statistics. In-memory state can be lost, and storage outside the mounted volume is ephemeral. Retention cleanup, explicit deletion, and backup/restore remain separate concerns; occasional loss of events in flight is still acceptable.

Verified against [Railway volumes documentation](https://docs.railway.com/volumes) and [deployment storage documentation](https://docs.railway.com/deployments/reference) on 1 December 2026. No volume or service has been provisioned as part of this decision.

## Agreed service topology — 1 December 2026

This replaces the earlier proposal to expose login and statistics pages directly from analytics.

- **Website:** public portfolio, login UI, protected statistics UI, and explicit same-origin authentication/reporting routes. Website server code forwards only defined operations to analytics.
- **Analytics:** private Node service in the same Railway project/environment. No public domain or TCP proxy. Owns authentication backend/session verification, ingestion, reporting, aggregation, retention and SQLite storage.
- **Storage:** the persistent volume is attached only to analytics. Website code never opens its SQLite files; no shared filesystem or second auth database is introduced.
- **Authentication:** the browser uses the website's public origin for login, callbacks and cookies. The website forwards the necessary authentication requests privately. Better Auth and administrator-only magic links through Resend remain proposals; exact integration must be verified before implementation.

Private networking supports internal service communication; public exposure is configured separately. Verify the actual absence of public routes/proxies before launch. Reference: [Railway private networking](https://docs.railway.com/networking/private-networking).

## Architecture diagram

```mermaid
flowchart TB
    Visitor["Website visitor"]
    Admin["Administrator browser"]
    subgraph Railway["Railway project / environment"]
        subgraph Website["Existing website · Sole public entry point"]
            Pages["Public pages / browser tracking"]
            Proxy["Same-origin tracking endpoint<br/>Validate browser events"]
            Contact["Contact endpoint"]
            Requests["Public page / PDF request instrumentation<br/>Counting rules pending"]
            Sender["Server event client<br/>Service credential · Short timeout"]
            LoginUI["Login page"]
            AuthRoutes["Explicit auth routes / callbacks<br/>Cookie and redirect handling"]
            Dashboard["Protected statistics pages<br/>Counts / tables / filters"]
            ReportRoutes["Explicit reporting routes<br/>Require valid administrator session"]
            Pages --> Proxy
            Proxy --> Sender
            Contact -->|"After provider acceptance"| Sender
            Requests --> Sender
            LoginUI --> AuthRoutes
            Dashboard --> ReportRoutes
        end
        subgraph Analytics["Private analytics service · No public domain / TCP proxy"]
            Ingest["Ingestion<br/>Verify service credential and event contract"]
            AuthBackend["Authentication backend<br/>Admin-only login / session verification"]
            Reports["Reporting API<br/>Verify service credential and admin session"]
            Store["Storage / aggregation / retention"]
            Ingest --> Store
            Reports -->|"Validate administrator session"| AuthBackend
            Reports --> Store
        end
        subgraph Volume["Persistent volume · Analytics only"]
            Events[("SQLite · Analytics data")]
            AuthDB[("SQLite · Authentication data")]
        end
        Sender -->|"Private network"| Ingest
        AuthRoutes -->|"Private network / service authentication"| AuthBackend
        ReportRoutes -->|"Private network / service credential + session"| Reports
        Store --> Events
        AuthBackend --> AuthDB
    end
    Visitor -->|"HTTPS"| Pages
    Admin -->|"HTTPS"| LoginUI
    Admin -->|"HTTPS"| Dashboard
    Admin -->|"Same-origin requests"| ReportRoutes
    Resend["Resend"]
    Inbox["Administrator inbox"]
    AuthBackend -->|"Send magic link if selected"| Resend
    Resend --> Inbox
    Inbox -->|"Link opens website public callback"| AuthRoutes
```

Arrows indicate request flow, not unrestricted proxy access. Responses, including session cookies and authorized report data, return through the website. Protected page rendering also validates the administrator session through the private backend before returning sensitive content. Browser scripts never call private Railway hostnames directly.

The SQLite boxes describe separate responsibilities, not a requirement for separate files. The contact event means provider acceptance, not confirmed inbox delivery. Request instrumentation is conceptual until counting rules and deployment behavior are verified.

### Forwarding and authorization contract

- Expose an allowlist of routes, methods and operations, not a general-purpose proxy or caller-supplied upstream URL.
- The website must gate every statistics page and reporting route using backend-validated session and administrator identity. Analytics independently checks the session/administrator for report queries; a service credential alone must not grant a browser access to reports.
- Authenticate website-to-analytics requests using server-held credentials, including ingestion. Private networking complements authorization rather than replacing it.
- Login and callback routes necessarily accept unauthenticated browsers, but the backend restricts account access to the permitted administrator. Do not require an existing administrator session to start login.
- Define public origin, callback URLs, trusted origins, cookie scope/flags, Set-Cookie forwarding, redirects and CSRF/origin handling explicitly. Forward only required headers; do not blindly trust client-supplied forwarding or identity headers. Verify the chosen auth library supports this arrangement.
- Auth cookies/tokens must not be logged or included in analytics events. Auth and reporting responses must not be cached publicly.
- Bound private requests. Auth/report failures deny access or show an unavailable state; tracking failures must not break navigation or contact delivery. The website must start and serve the public portfolio even when analytics is unavailable.

## Components to build

| Area | Work |
| --- | --- |
| Shared contract | Typed event names, constrained payloads, runtime validation, and browser/server event distinctions |
| Website integration | Declarative `data-track` listener, typed `track()` function, forwarding endpoint, and server event client |
| Analytics service | Authenticated ingestion, SQLite schema, reporting queries, and retention cleanup |
| Administration | Website login/statistics UI and explicit auth/report forwarding; private authentication backend, provisioning, session checks and reporting authorization |
| Railway setup | Separate service deployment, persistent volume, private-only analytics networking, website public auth URLs, secrets, and backups |

## Integration principles

- Use simple attributes such as `data-track="resume_download"` and `data-track-language="en"`, rather than a custom event/payload parsing language.
- Share event definitions between browser and server modules, while keeping server credentials and storage code out of browser bundles.
- Browser callers use the website's same-origin collection endpoint. Server callers forward events directly through the server event client.
- Keep the storage implementation behind the analytics service interface. Node's built-in `node:sqlite` is the proposed driver; the website currently uses Node 22.23.5 according to the user. Verify the analytics runtime and pinned Better Auth version during implementation.

## Boundaries and behavior

- Protect every statistics page and data endpoint with session validation and an explicit administrator identity check. Do not prerender private statistics or cache private responses publicly.
- Provision the administrator account and disable public sign-up. If magic links are chosen, restrict them to the permitted account and reuse Resend for sending.
- Authenticate ingestion using a server-held credential. Private networking alone is not authorization. Do not expose an analytics public listener through a domain or TCP proxy; ingestion still rejects unauthenticated service requests.
- Validate browser events at the website endpoint and all forwarded events at ingestion. Public browser requests must not be able to create server-only events such as `contact_sent`.
- Apply request size and rate limits. Do not collect contact-form content or arbitrary URL/query-string payloads.
- Tracking must not block navigation or turn a successful contact request into a failure. Use bounded requests; occasional event loss is acceptable initially, without a delivery queue.
- Treat PDF clicks as download intent, not proof of reading. Do not label page views as unique visitors.
- Attach persistent storage only to analytics. Confirm Railway's current volume, deployment, backup, and pricing constraints before provisioning.

## Privacy assessment

See [the draft privacy assessment](privacy-assessment.md) for the criterion register, candidate fields, evidence gaps, and staged verification. No consent exemption has been concluded. Exact small counts and filter combinations remain under assessment; no rounding has been approved. D01 replaces the mockup’s individual event feed with totals and hourly breakdowns.

## Decisions to settle before implementation

The [decision checklist](decisions.md) is the discussion order and resume point.

- Exact event schema and report definitions, including click/PDF request semantics and source attribution; browser page-view and active-session rules are agreed in D04.1/D04.2.
- Privacy/consent approach, raw-event/session-link retention and cleanup details, verification of the agreed self-traffic exclusion, and practical bot filtering. Reportable history defaults to 14 rolling months, configurable.
- Session counting edge cases, configuration interface and bounds, and storage-unavailable behavior; mechanism and default durations are agreed. Unique-visitor estimates remain outside the initial scope.
- Final login method, administrator provisioning, session policy, website login/callback paths, and cookie/origin configuration.
- Analytics framework, directory structure, deployment commands, database layout, and migrations.
- Backup/restore procedure and additional Railway cost; reporting time zone is Europe/Paris.

Section visibility tracking is deferred. If added, define a visibility threshold and deduplication rule; visibility is not evidence that a section was read. Charts, PostgreSQL, message brokers, and general user management are outside the first version.

## Suggested implementation order

1. Agree on the remaining data, privacy, authentication, and hosting decisions.
2. Implement and test the event contract, SQLite storage, and authenticated ingestion locally.
3. Add the website integration and verify that failures leave normal website behavior intact.
4. Add the private authentication backend, website auth/report forwarding and counts/tables UI; test session restrictions, cookies/redirects and failure isolation.
5. Validate both applications and prepare the Railway configuration for review before deployment.
