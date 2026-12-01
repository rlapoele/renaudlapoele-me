# Statistics and tracking

Version-controlled documentation for the website's statistics and tracking sub-project.

Resume the discussion from [the decision checklist](decisions.md), which records completed choices, the current question, and the remaining sequence.

Read [the architecture blueprint](architecture.md), which records the proposed design, initial scope, boundaries, and decisions still to settle before implementation.

The agreed topology uses the existing website for public login/statistics pages and explicit forwarding routes, with authentication, reporting, ingestion and SQLite in a private-only analytics service.

The [draft privacy assessment](privacy-assessment.md) records the consent-exemption questions, proposed data boundaries, and evidence needed before launch. It does not establish an exemption.

Keep future specifications, implementation plans, and durable decisions for this sub-project here. Update the blueprint when decisions change. Do not store credentials, raw analytics events, visitor identifiers, or private account details in this directory.

The existing `docs/` directory remains ignored and is not part of this documentation area.
