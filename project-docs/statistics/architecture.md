# Website statistics architecture

Status: proposed implementation blueprint, based on the architecture discussed on 1 December 2026. Saving this document does not enable tracking or authorize deployment. Keep it updated as implementation decisions are agreed.

## Purpose and initial scope

Provide a private view of website traffic and interactions, using counts and tables rather than charts. Start with page views by language, referring hostnames and selected campaign parameters, PDF link clicks, project/demo/source link clicks, and successful contact submissions. Support 7-day, 30-day, and all-time views within the retained data.

Use a separate Node.js analytics service in the same Railway project as the existing Astro website, with SQLite on a persistent volume. Keep both applications in the same repository initially. Better Auth with administrator-only magic-link login is the proposed authentication approach; confirm this choice before implementation.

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
            Contact -->|"After successful email delivery:<br/>contact_sent"| Sender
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

The contact event means that the email provider accepted the send request successfully. It does not prove delivery to an inbox. The diagram's “successful email delivery” label refers to this application-level success.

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

## Decisions to settle before implementation

- Exact event schema and report definitions, including page-view counting and campaign fields.
- Privacy/consent approach, retention period, self-traffic exclusion, and practical bot filtering.
- Whether visits need an identifier at all; unique-visitor estimates are outside the initial scope.
- Final login method, administrator provisioning, session policy, and admin hostname.
- Analytics framework, directory structure, deployment commands, database layout, and migrations.
- Time zone for daily counts, backup/restore procedure, and additional Railway cost.

Section visibility tracking is deferred. If added, define a visibility threshold and deduplication rule; visibility is not evidence that a section was read. Charts, PostgreSQL, message brokers, and general user management are outside the first version.

## Suggested implementation order

1. Agree on the remaining data, privacy, authentication, and hosting decisions.
2. Implement and test the event contract, SQLite storage, and authenticated ingestion locally.
3. Add the website integration and verify that failures leave normal website behavior intact.
4. Add administrator authentication and the counts/tables interface; test access restrictions.
5. Validate both applications and prepare the Railway configuration for review before deployment.
