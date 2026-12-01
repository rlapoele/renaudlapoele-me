# Website statistics architecture

Status: proposed implementation blueprint, based on the architecture discussed on 1 December 2026. Saving this document does not enable tracking or authorize deployment. Keep it updated as implementation decisions are agreed.

## Purpose and initial scope

Provide a private view of website traffic and interactions, using counts and tables rather than charts. Start with page views by language, referring hostnames, PDF link clicks, project/demo/source link clicks, and successful contact submissions. The reporting scope and date filters below were agreed on 1 December 2026; collection mechanisms and privacy requirements remain to be settled.

Use a separate Node.js analytics service in the same Railway project as the existing Astro website, with SQLite on a persistent volume. Keep both applications in the same repository initially. Better Auth with administrator-only magic-link login is the proposed authentication approach; confirm this choice before implementation.

## Agreed reporting scope — 1 December 2026

Start with text, counts, and tables:

- Overview and daily activity: approximate browser visits, browser page views, résumé link clicks, PDF requests, project/demo/source clicks, and contact submissions accepted by the email provider.
- Pages and languages: browser page views by page and language.
- Color theme: light/dark theme active at the time of each page view. These are page-view counts, not counts of distinct people.
- Traffic sources: referring hostnames, with direct/unknown explicitly represented. Campaign tags and UTM parameters are excluded. Source attribution rules remain open.
- Résumé interest: link clicks, visits containing a click, and PDF requests, broken down by résumé/language; totals and hourly breakdowns by event type, without individual timestamped-event listings.
- Server requests: public HTML-page and résumé-PDF request counts, kept separate from browser events, with suspected automation distinguished from unclassified requests where feasible.

Visits are approximate sessions, not unique people. The session mechanism and default expiry rules below are agreed; consent/exemption and remaining counting edge cases are still under assessment.

### Report detail

D01 agreed on 1 December 2026: show period/daily totals and hourly breakdowns, including separate counts for each event type. Do not provide an individual event feed or display when a specific event occurred. Event timestamps and reported time zones remain collected as previously agreed; their storage precision and raw-data retention remain open. Default reporting uses Europe/Paris. Exact small counts and filter combinations still require privacy assessment.

### Visitor session lifecycle

Agreed on 1 December 2026:

- Generate a random UUID in the browser and keep it in sessionStorage. Reuse it across reloads and language navigation within the same tab.
- On the next tracking event, start a new session if at least 30 minutes have elapsed since the previous recorded activity, or at least 24 hours have elapsed since session creation. The absolute limit is not extended by activity.
- Make both durations configurable, with defaults of 30 minutes for inactivity and 24 hours for absolute lifetime. Configuration is an application setting; an administrator settings screen is not part of this decision. The exact configuration interface and validation bounds remain to be specified.
- Keep visitor IDs internal to counting; do not expose per-session browsing histories. Visitor tracking IDs and administrator authentication sessions are separate concepts.

Quiet reading can cross the inactivity threshold. Tab duplication and browser restoration mean tab-based sessions remain approximate. Storage-unavailable behavior, clock handling, cross-midnight reporting, and deduplication still need specification. Configuration changes affect visit counts and must be documented and reviewed against the privacy assessment before enabling them; changing a duration does not establish an exemption. Browser expiry is separate from deletion of stored events/session linkage.

Browser events miss clients that do not execute tracking, and automation can execute JavaScript. Unclassified requests must not be labeled human. Résumé clicks indicate intent; PDF requests do not prove a file was saved or read. Do not add clicks and requests together as a download total. Exact handling of failed, cached, HEAD, and partial requests must be specified before implementation. Server request instrumentation is additional scope beyond the original browser/contact-only integration; the diagram below is not yet a complete collection design for it.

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

## Architecture diagram

```mermaid
flowchart TB
    Visitor["Website visitor"]
    Admin["You · Administrator"]

    subgraph Railway["Railway project"]
        subgraph Website["Existing website service · Astro / Node.js"]
            Pages["Public pages<br/>data-track attributes"]
            Client["Browser tracking module<br/>typed track() function"]
            Proxy["POST /api/track<br/>Validate browser events · Rate limit"]
            Contact["Existing contact endpoint"]
            Sender["Server event client<br/>Authenticated requests · Short timeout"]

            Pages --> Client
            Proxy --> Sender
            Contact -->|"After email provider acceptance:<br/>contact_sent"| Sender
        end

        subgraph Analytics["New analytics service · Node.js"]
            Ingest["Internal event endpoint<br/>Verify service credential<br/>Validate event type and payload"]
            Store["Event storage and queries"]
            Login["Better Auth<br/>Magic-link login · Admin account only"]
            Guard["Server-side access checks<br/>Valid session + permitted administrator"]
            Dashboard["Statistics page<br/>Date filters · Counts · Tables"]
            Data["Protected statistics queries"]

            Ingest --> Store
            Login --> Guard
            Guard --> Dashboard
            Dashboard --> Data
            Data --> Store
        end

        subgraph Volume["Persistent volume · Analytics service only"]
            Events[("SQLite<br/>Analytics events")]
            Auth[("SQLite<br/>Users · Sessions · Verification tokens")]
        end

        Sender -->|"Railway private network<br/>Server-held credential"| Ingest
        Store --> Events
        Login --> Auth
    end

    Resend["Resend"]
    Inbox["Your email inbox"]

    Visitor -->|"HTTPS"| Pages
    Client -->|"Same-origin request"| Proxy
    Admin -->|"HTTPS · Admin hostname"| Login
    Admin -->|"Authenticated request"| Guard
    Login -->|"Send login link"| Resend
    Resend --> Inbox
    Inbox -->|"Open expiring login link"| Login
```

The browser tracking module runs in the visitor's browser; its placement inside the website box indicates which service delivers it. The two SQLite boxes describe separate responsibilities, not a requirement for separate database files.

The contact event means that the email provider accepted the send request successfully. It does not prove delivery to an inbox.

## Components to build

| Area | Work |
| --- | --- |
| Shared contract | Typed event names, constrained payloads, runtime validation, and browser/server event distinctions |
| Website integration | Declarative `data-track` listener, typed `track()` function, forwarding endpoint, and server event client |
| Analytics service | Authenticated ingestion, SQLite schema, reporting queries, and retention cleanup |
| Administration | Better Auth integration, account provisioning, administrator checks, and counts/tables interface |
| Railway setup | Separate service deployment, persistent volume, private connection, admin hostname, secrets, and backups |

## Integration principles

- Use simple attributes such as `data-track="resume_download"` and `data-track-language="en"`, rather than a custom event/payload parsing language.
- Share event definitions between browser and server modules, while keeping server credentials and storage code out of browser bundles.
- Browser callers use the website's same-origin collection endpoint. Server callers forward events directly through the server event client.
- Keep the storage implementation behind the analytics service interface. Node's built-in `node:sqlite` is the proposed driver; the website currently uses Node 22.23.5 according to the user. Verify the analytics runtime and pinned Better Auth version during implementation.

## Boundaries and behavior

- Protect every statistics page and data endpoint with session validation and an explicit administrator identity check. Do not prerender private statistics or cache private responses publicly.
- Provision the administrator account and disable public sign-up. If magic links are chosen, restrict them to the permitted account and reuse Resend for sending.
- Authenticate ingestion using a server-held credential. Private networking alone is not authorization. If the admin and ingestion routes share a public listener, ingestion must still reject unauthenticated requests.
- Validate browser events at the website endpoint and all forwarded events at ingestion. Public browser requests must not be able to create server-only events such as `contact_sent`.
- Apply request size and rate limits. Do not collect contact-form content or arbitrary URL/query-string payloads.
- Tracking must not block navigation or turn a successful contact request into a failure. Use bounded requests; occasional event loss is acceptable initially, without a delivery queue.
- Treat PDF clicks as download intent, not proof of reading. Do not label page views as unique visitors.
- Attach persistent storage only to analytics. Confirm Railway's current volume, deployment, backup, and pricing constraints before provisioning.

## Privacy assessment

See [the draft privacy assessment](privacy-assessment.md) for the criterion register, candidate fields, evidence gaps, and staged verification. No consent exemption has been concluded. Exact small counts and filter combinations remain under assessment; no rounding has been approved. D01 replaces the mockup’s individual event feed with totals and hourly breakdowns.

## Decisions to settle before implementation

The [decision checklist](decisions.md) is the discussion order and resume point.

- Exact event schema and report definitions, including page-view counting and source attribution.
- Privacy/consent approach, raw-event/session-link retention and cleanup details, self-traffic exclusion, and practical bot filtering. Reportable history defaults to 14 rolling months, configurable.
- Session counting edge cases, configuration interface and bounds, and storage-unavailable behavior; mechanism and default durations are agreed. Unique-visitor estimates remain outside the initial scope.
- Final login method, administrator provisioning, session policy, and admin hostname.
- Analytics framework, directory structure, deployment commands, database layout, and migrations.
- Backup/restore procedure and additional Railway cost; reporting time zone is Europe/Paris.

Section visibility tracking is deferred. If added, define a visibility threshold and deduplication rule; visibility is not evidence that a section was read. Charts, PostgreSQL, message brokers, and general user management are outside the first version.

## Suggested implementation order

1. Agree on the remaining data, privacy, authentication, and hosting decisions.
2. Implement and test the event contract, SQLite storage, and authenticated ingestion locally.
3. Add the website integration and verify that failures leave normal website behavior intact.
4. Add administrator authentication and the counts/tables interface; test access restrictions.
5. Validate both applications and prepare the Railway configuration for review before deployment.
