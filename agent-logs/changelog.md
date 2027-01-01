# Agent Changelog

Concise history of meaningful agent-made changes.

## 2027-01-02

- Separated the selected theme preference from the displayed colours. Updated bilingual settings labels and language attributes, fixed the French theme button names and kept the site name link on the current language’s profile. Verified preference persistence, system changes, keyboard and touch navigation, forced colours, text resizing, axe, Pa11y, Astro diagnostics and the production build.

- Made the desktop navigation disclosures mutually exclusive, preserved direct section links, improved keyboard dismissal and contrast, and named the mobile dialogs from their headings. Verified both languages and themes with Playwright, axe, Pa11y, Astro diagnostics and the production build. The French light and dark control labels still need to match their accessible names in Stage 3.

## 2027-01-01

- Improved narrow-screen reflow for both languages, including cards, dialog headers, the footer and contact notifications. Checked 17 viewport widths at five text sizes, keyboard and gallery interactions, simulated form responses, axe, Pa11y, Astro diagnostics and the production build.

- Updated both footer taglines, localised the profile link names and left-aligned the technology credits with less bottom padding on stacked layouts. Verified the accessible names, both themes at seven widths from 320 to 1440 px, Astro diagnostics and the production build.

- Matched English and French section labels to the navigation and kept the three Career cards visible. Preserved the previous fragment links and simplified mobile navigation. Addressed form and skip-link accessibility, contrast, reduced motion, text resizing and back-to-top placement. Verified both languages with Astro checks, production build, Playwright, axe and Pa11y, including keyboard navigation and simulated form responses.

- Removed the three Additional Information heading icons and aligned each card’s content with its heading. Verified both languages at 320, 390 and 1440 px, Astro diagnostics and the production build.

- Shared the Additional Information heading typography across Career Overview and Contact through `c-section-group-heading`. Verified matching styles in both languages and themes at four widths, keyboard disclosure behaviour, Astro diagnostics and the production build.

- Revised the bilingual Contact card, LinkedIn link, field layout and validation feedback. Fixed delayed form resets and retry labels. Verified desktop and mobile layouts, enlarged text, sampled contrast, keyboard and emulated touch input, mocked failure and success responses, Astro diagnostics and the production build. No email was sent.

- Replaced six bilingual Additional Information cards with three, using the Access42 certificate title, grouped qualifications and CEFR levels. Verified responsive layouts in both themes, keyboard and emulated touch navigation, Astro diagnostics and the production build. All 12 production preview deep-link checks passed. Initial scrolling was intermittent on the dev server.

- Made Professional Experience visible by default and grouped certifications, education and languages under a bilingual disclosure. Preserved navigation anchors and used the Heroicons outline map-pin. Verified responsive layouts, disclosure controls, direct links, keyboard and touch navigation, sampled contrast, Astro diagnostics and the production build.

- Simplified Professional Experience in English and French to six roles under two employers with a Cisco timeline and three expandable examples. Kept the outer Career Details disclosure. Verified the production build, Astro diagnostics, responsive layouts, keyboard and emulated touch navigation, direct links, reduced motion and sampled contrast.

- Replaced the bilingual Skills cards with six groups of inline lists and reduced the YunikFlow status badge. Verified the production build, Astro diagnostics, list semantics, responsive layouts in both themes and sampled text contrast.

- Matched the three gallery controls to the header icon buttons. Verified sizes, keyboard and emulated touch navigation in both languages, light and dark layouts, axe-core, Astro diagnostics and the production build.

- Added bilingual project galleries with native dialogs, six approved screenshots and full-size links. Verified keyboard and emulated touch navigation, focus return, enlarged text, reduced motion, both themes, Chrome accessibility trees, axe-core checks, Astro diagnostics and the production build.

- Added bilingual previews for AgentFlow Live and Video Session Builder with links to the original screenshots. Verified the production build, Astro diagnostics, light and dark layouts, keyboard access, emulated touch and print visibility in Chrome.

- Updated the bilingual YunikApps projects and AI-assisted engineering content. Shared technical disclosures with Contributions. Verified Astro diagnostics, build, public link responses, keyboard interaction, reduced motion and responsive layouts in Chrome.

- Named Cisco Partner Locator in both card headings and combined the redesign and survey findings in each language. Checked collapsed and expanded layouts on desktop and mobile.

- Replaced Snapshot and the impact summaries with four bilingual contributions and expandable technical details. Preserved old bookmarks and improved keyboard navigation. Verified the production build, Astro diagnostics, responsive layouts, navigation and chevron transitions with and without reduced motion in Chrome.

- Updated the bilingual hero and simplified its layout using existing Tailwind utilities. Verified Astro diagnostics, the production build, responsive layouts in both themes, keyboard navigation and matching no-phone downloads.

- Updated the bilingual three-page résumé templates and website downloads. Verified the production build, PDF contents and links. Only no-phone variants are tracked.

## 2026-12-30

- Updated both résumé subtitles, profiles and skills, including the independent project technology list. Verified four-page PDFs and matching website downloads in the production build.

- Updated the 1998–2007 role in both languages and added optional subsections for related projects. Verified the four-page PDFs, 30 December download links, built pages and unchanged neighbouring roles.

## 2026-12-29

- Updated the 2007–2008 role in both languages with three résumé bullets and three website subsections. Verified the other roles, four-page PDFs, built pages and downloads.

- Updated the 2008–2016 role with four print bullets and three website subsections in each language. Verified the other roles, four-page PDFs, built pages and downloads.

- Updated the 2016–2019 entry in both languages and supported paragraph breaks in project descriptions. Verified unchanged neighbouring roles, four-page PDFs, matching downloads, Astro diagnostics and production build.

- Revised the 2019–2024 experience in both print résumés and site locales. Added titled project descriptions alongside the existing plain bullet format. Verified the four-page PDFs, matching build assets, Astro diagnostics and production build.

## 2026-12-18

- Prepared patch release `v1.6.2` with revised bilingual profile copy, metadata and résumé downloads. Verified the `v1.6.1` backup on `main` before merging `dev` into `releases`.

- Updated both download links and public résumé PDFs to 17 December. Verified local browser downloads against the print originals before removing the previous public copies. Checked links and PDF bytes in the production build.

- Replaced experience counts with product delivery and technical skills in both career overviews, SEO, Open Graph, JSON-LD and the web manifest. Verified both pages after the production build.

- Aligned both hero taglines with the printable résumés, keeping the site’s middle dots and existing introductions. Production build passed.

## 2026-12-04

- Prepared patch release `v1.6.1`: backed up the `v1.6.0` release tree on `main`, merged `dev` into `releases`, and bumped package metadata. Publishes the approved portrait résumé PDFs and bilingual download links. Verified public PDFs match the approved print artifacts; Astro checks and production build passed. Previous deployment/tag `v1.6.0` remains the rollback point.

- Following approval, overwrote both dated résumé PDFs with the chair-free portrait, without additional PDF backups. Verified first-page rendering, identical rendered pages 2–4, unchanged extracted text/order, four-page counts, embedded portraits and PDF tags.

- Replaced `print/images/renaud-portrait.jpg` with the user-approved chair-free image. Kept the existing 20% zoom and centering CSS unchanged; visually verified both HTML previews using a fresh local origin to bypass cached imagery. PDFs remain unchanged pending approval.

- User approved the centred 20% portrait zoom. Regenerated both dated PDFs and visually checked all eight rendered pages: portrait crop and text render correctly. Both remain four pages with embedded portraits and PDF tags; extracted text/order matches the earlier verified extraction after ignoring whitespace and case (allowing the user’s uppercase focus styling).

- Refined portrait centering in both HTML previews with a CSS translation (2% left, 6% down), retaining the 20% zoom and preserving pre-centering backups. Visually checked both previews; PDFs remain unchanged pending approval.

- Added a 20% CSS zoom inside the unchanged circular portrait frame in both HTML résumés, with pre-zoom backups. Preserved the user’s typography edits as found in each file. Visually checked both HTML previews; PDF regeneration is paused pending approval of the closer crop.

- Copied the résumé portrait to `print/images/renaud-portrait.jpg` and updated both active HTML résumés and saved photo variants to reference it, isolating them from future website image changes. Verified the copy is byte-identical and regenerated both PDFs successfully.

- Backed up both standalone HTML résumés in `print/` before adding the existing portrait; also preserved the initial right-side variant. User approved the final circular portrait on the left. Résumé wording and single-column body are unchanged.
- Updated `print/resume_html2pdf.ts` to decode/check images before printing and exclude `.backup-` HTML files from directory batches. Existing tagged PDF, outline, embedded font and readable contact URL behavior is retained.
- Generated English and French PDFs dated 04-Dec-2026; kept the previous PDFs. Rendered and visually inspected all eight pages: circular portraits display correctly, with no clipping or overlap. Each résumé remains four pages.
- Verified extracted text and order match the previous PDFs after whitespace normalization; confirmed embedded fonts, PDF tags and a separate portrait image on page one. These are local parser checks, not certification against every ATS.
- Verification: production build passed during HTML work; `npm run astro -- check` passed with zero diagnostics after generator changes. Batch generation produced only the two active résumés; a temporary missing-image fixture correctly failed before PDF output.

## 2026-10-17

- Added bilingual selected-work content for AgentFlow Live, covering its real-time workflow execution, recovery, accessibility, and full-stack implementation.
- Merged the latest `dev` changes into `releases`, bumped package metadata to `v1.4.0`, and prepared the annotated release tag.

## 2026-10-03

- Merged the latest `dev` changes into `releases`, bumped package metadata to `v1.3.2`, and synchronized the release commit back to `dev`.
- Verified release `v1.3.2` with Astro diagnostics and a production build.

## 2026-09-11

- Merged the latest `dev` changes into `releases`, bumped package metadata to `v1.3.1`, and synchronized the release commit back to `dev`.
- Verified release `v1.3.1` with Astro diagnostics and a production build.
- Merged the latest `dev` changes into `releases` and prepared release `v1.3.0`.
- Verified the release with `npm run astro -- check` and `npm run build`.
- Added print-only compact typography and spacing for work-experience entries in both standalone resume HTML files, preserving the larger summary text and screen layout.
- Regenerated the English and French A4 PDFs; both now fit on two pages and were visually verified for readable type, clean page breaks, and unclipped content.

## 2026-09-10

- Added `print/rlapoele_resume_en_20260910.html`, a standalone Poppins-based HTML/CSS recreation of the supplied English resume screenshot, with matching two-column layout, Font Awesome icons, responsive behavior, and A4 print rules.
- Visually checked the recreation in the in-app browser at the reference's normalized width; Google Fonts loaded, console checks were clean, and `design-qa.md` records the comparison and remaining minor icon-set variance.
- Updated the recreated resume's print stylesheet to reserve 15 mm top and bottom margins on every A4 page and repeat the Work Experience and Skills headings where those sections continue onto page 2. Verified a three-page Chromium PDF render with no clipping, overlap, or unintended fourth page.

## 2026-09-04

- Merged the latest `dev` changes into `releases` and prepared release `v1.2.1`.

## 2026-09-04

- Updated `print/resume_html2pdf.ts` to wait for the required Urbanist and Lora font faces after navigation and fail clearly if any are unavailable before generating a PDF. Regenerated both print resumes and verified each embeds Urbanist and Lora; `npm run astro -- check` passed.

## 2026-08-28

- Merged the LinkedIn profile URL correction from `dev` into `releases` and prepared release `v1.2.0`.

## 2026-08-08

- Merged the selected-work repository URL feature from `dev` into `releases` and prepared release `v1.1.0`.

## 2026-07-22

- Merged the latest selected-work content from `dev` into `releases` and prepared release `v1.0.4`.
## 2026-07-06

- Aligned English and French resume metadata, Open Graph, JSON-LD job titles/descriptions, and hero titles around a consistent recruiter-facing front-end/product engineering positioning.
- Merged the latest `dev` changes into `releases` and prepared release `v1.0.0-beta.1`.
- Added explicit optional `@emnapi/core` and `@emnapi/runtime` dependencies to satisfy `@napi-rs/wasm-runtime` peer resolution during `npm ci` on the `releases` branch.
- Downgraded Astro to `6.4.8`, Vite to `7.3.6`, and `@astrojs/node` to `10.1.4`; kept explicit optional `@emnapi/core` and `@emnapi/runtime` dependencies so `npm ci` resolves Tailwind's WASM runtime peers cleanly.
- Merged the downgraded dependency graph into `releases` and prepared release `v1.0.0-beta.2`.
- Moved `@emnapi/core` and `@emnapi/runtime` from optional dependencies to regular dependencies so npm writes complete lockfile package entries required by Railway `npm ci`.

## 2026-07-07

- Reworded the opening README introduction in first person so the project overview reads more personally while staying concise and professional.
- Adjusted the print resume HTML so PDF page margins are defined with `@page`, giving continued pages the same top margin as the first page.
- Updated the resume HTML-to-PDF utility to derive generated PDF filenames from the source HTML filename and suffix them with a readable production date.
- Added a French print resume HTML file using the same markup and CSS as the English version, adapted from the localized French resume content.
- Refactored the resume HTML-to-PDF utility to accept an HTML file or directory argument, defaulting to the current working directory when no argument is provided.
- Added localized `resumePdfFileUrl` hero content for English and French resume PDFs, removed the now-unused global hero download href config, and wired the Hero download button to the localized content URL.
- Hardened the Hero resume PDF download link with a new-tab fallback, safe `rel` attributes, and a PDF MIME hint so ignored-download cases do not replace the resume page.

## 2026-07-08

- Merged `dev` into `releases` and prepared release `v1.0.0-beta.3`, keeping the release branch version sequence as the source of truth.

## 2026-07-09

- Merged the latest resume PDF updates from `dev` into `releases` and prepared release `v1.0.0`.

## 2026-06-09

- Created `AGENTS.md` with project conventions for Astro, TypeScript, Tailwind CSS, localization, server environment handling, quality checks, and git safety.
- Updated `AGENTS.md` with the project goal: a concise recruiter-facing resume landing page optimized for fast profile evaluation.
- Replaced the default Astro starter `README.md` with a recruiter-facing project overview, high-level technical stack, structure, and local development commands.
- Added persistent agent memory guidance to `AGENTS.md`.
- Created `agent-logs/README.md`, `agent-logs/decisions.md`, and `agent-logs/changelog.md`.
- Updated `.gitignore` to keep raw session logs under `agent-logs/sessions/` untracked.
- Created `docs/experiences.json` by extracting structured work experience data from `docs/linkedin/linkedin_profile.txt`.
- Created `docs/experiences.ts` from `docs/experiences.json` with simple exported TypeScript types for future resume integration.

## 2026-06-11

- Added `src/components/layout/Section.astro` as a structural layout primitive for standard resume sections.
- Refactored `Snapshot`, `Impacts`, `Projects`, and `Skills` to use the shared section shell while preserving their section-specific card markup.
- Verified with `npm run astro -- check` and `npm run build`.
- Updated direct npm dependencies and dev dependencies to current compatible latest versions.
- Added `vite` as an explicit dev dependency on the Astro-compatible `7.3.x` line so Astro and `@tailwindcss/vite` resolve the same Vite peer.
- Added an npm `yaml` override to resolve the `@astrojs/check` transitive audit finding without downgrading `@astrojs/check`.
- Verified with `npm audit --audit-level=moderate`, `npm run astro -- check`, and `npm run build`.

## 2026-06-13

- Fixed localized header navigation labels by aligning English and French `navigation.navItems` data with `NavigationUIType`.
- Narrowed header navigation props to top-level nav bar keys so `Header.astro` can read localized labels without casts or debug logging.
- Verified with `npm run astro -- check` and `npm run build`.

## 2026-06-18

- Regenerated `package-lock.json` with `npm install` to repair npm lockfile metadata for Tailwind's bundled WASM optional dependencies after Railway reported `npm ci` failures around missing `@emnapi` entries.
- Bumped the package version from `0.0.3-alpha.1` to `0.0.3-alpha.2` for the follow-up Railway release.
- Verified the repaired lockfile with `npm --cache ./.npm-cache ci --ignore-scripts` using network access, then removed the temporary npm cache.
- Verified production output with `npm run build`.
- Regenerated `package-lock.json` with npm 10 after Railway's Node 22 build still rejected the npm 11-generated lockfile, then bumped the package version to `0.0.3-alpha.3`.
- Added `packageManager: npm@11.6.2` to make npm explicit for Railway/Railpack package manager detection, then bumped the package version to `0.0.3-alpha.4` for the test release.

## 2026-06-19

- Added explicit logging for Resend API-level contact form send failures in `src/pages/api/sendMessage.ts`, preserving the generic client-facing 500 response while recording safe diagnostic fields.
- Renamed the contact form success log to indicate the email was sent and included the Resend email id when available.
- Verified with `npm run astro -- check`; the command passed with existing unused-code hints.

## 2026-06-26

- Fixed native dialog fade transitions in `src/styles/global.css` by adding `@starting-style` and discrete `display`/`overlay` transitions for the dialog and backdrop.
- Verified with `npm run astro -- check` and `npm run build`; both passed with existing unused-code hints from `astro check`.

## 2026-06-29

- Simplified header navigation typing around `header.navigation.items` in `src/content/config/Types.ts` and corrected the matching config shape in `src/content/config/index.ts`.
- Updated `src/layouts/BaseLayout.astro` and `src/components/layout/Header/NavBar.astro` to use the new navigation config shape and render empty `items` arrays as simple links.
- Verified with `npm run astro -- check` and `npm run build`; `astro check` passed with existing unused-code hints.
- Fixed career details submenu navigation in `src/scripts/client/navigationManagement.ts` by replacing cancelled default anchor navigation plus `window.navigation.navigate()` with explicit hash history update and `scrollIntoView()` after opening the details section.
- Re-verified with `npm run astro -- check` and `npm run build`; browser click verification was blocked because the in-app browser was unavailable and Playwright browser binaries are not installed.
- Adjusted the career details submenu scroll timing to wait for the details `toggle` event and two animation frames before calling `scrollIntoView()`, so the target has an open, settled layout box.
- Re-verified with `npm run astro -- check` and `npm run build`; both passed with existing unused-code hints from `astro check`.
- Added initial hash and `hashchange` handling in `src/scripts/client/navigationManagement.ts` so direct URLs such as `/#certifications` open the containing details section before scrolling to the embedded target.
- Re-verified with `npm run astro -- check` and `npm run build`; both passed with existing unused-code hints from `astro check`.

## 2026-07-01

- Removed the unused `careerDetailsElement` setup reference and now-unused `CAREER_DETAILS` navigation ID from `src/scripts/client/navigationManagement.ts`; hash navigation already opens the closest containing `<details>` for the target.
- Verified with `npm run astro -- check`; it passed with existing unrelated unused-code hints.
- Added a scoped `closeDialog(id)` helper in `src/scripts/client/navigationManagement.ts` that safely finds an open `HTMLDialogElement` by id and closes it via `close()`.
- Re-verified with `npm run astro -- check`; it passed with existing unrelated unused-code hints.
- Wired all mobile navigation menu links into `src/scripts/client/navigationManagement.ts`, validating their DOM IDs during setup and closing the dialog indicated by each clicked link's `data-dialog-id` before scrolling.
- Re-verified with `npm run astro -- check`; it passed with existing unrelated unused-code hints.

## 2026-07-02

- Prepared release `v0.0.3-alpha.6` by bumping package metadata after merging responsive menu/navigation work toward the `releases` branch.

## 2026-07-03

- Added a lightweight custom `src/pages/404.astro` page reusing the existing layout, header/footer shell, typography, buttons, and localized resume links.
- Extended `src/layouts/BaseLayout.astro` with optional page metadata and hash-link prefixing so non-resume pages can keep header navigation pointed at the resume sections.
- Verified with `npm run astro -- check`, `npm run build`, and local preview HTTP checks for a missing route returning `404 Not Found`.
- Localized resume page titles and meta descriptions from `src/components/pages/ResumePage.astro`, adding the profile name to titles and locale-specific recruiter-facing summaries.
- Verified with `npm run astro -- check`, `npm run build`, and generated HTML metadata extraction for `/`, `/en`, and `/fr`.
- Removed stale commented metadata derivation code from `src/components/pages/ResumePage.astro` after moving page metadata into localized content.
- Added canonical and hreflang metadata for the bilingual resume routes: `/` as the English default and `x-default`, `/en` as explicit English, and `/fr` as French.
- Updated the language switcher to send French users back to `/` for the default English page.
- Verified with `npm run astro -- check`, `npm run build`, and generated HTML extraction for canonical, alternate, and language-switch links.
- Integrated localized Open Graph metadata in `src/layouts/BaseLayout.astro`, deriving `og:url` from the active canonical URL to keep `/`, `/en`, and `/fr` aligned with canonical and hreflang tags.
- Corrected seeded resume Open Graph locale data so English alternates to `fr_FR` and French uses `/fr` with `en_GB` as its alternate locale.
- Verified with `npm run astro -- check`, `npm run build`, and generated HTML extraction for canonical, hreflang, and Open Graph metadata.
- Tightened duplicate control for the English resume by canonicalizing `/en` to `/` and pointing `hreflang="en"` at `/`, leaving `/fr` as the French canonical URL.

## 2026-07-04

- Reviewed the `BaseLayout.astro` refactor that moved URL and hash-link helpers into `src/scripts/server/configUtils.ts`; behavior matches the previous inline helpers.
- Verified with `npm run astro -- check` and `npm run build`; both passed, with one unrelated Astro hint in the untracked `src/components/seo/JsonLd.astro`.
- Integrated `src/components/seo/JsonLd.astro` into `BaseLayout.astro`, deriving JSON-LD ProfilePage `@id` and `url` from the actual rendered route so `/`, `/en`, and `/fr` emit locale-consistent schema.
- Corrected the resume JSON-LD person image URLs to an existing hero image asset and verified generated schema output with `SITE_URL=https://renaudlapoele.me npm run build`.
- Added generated `robots.txt` and `sitemap.xml` routes, default `robots` and `theme-color` metadata in `BaseLayout.astro`, and explicit `noindex, nofollow` metadata for the 404 page.
- Verified with `npm run astro -- check`, `SITE_URL=https://renaudlapoele.me npm run build`, and generated HTML/text/XML metadata extraction.
- Upgraded direct npm dependencies to the latest available versions, including Astro 7, `@astrojs/node` 11, Vite 8, Tailwind 4.3.2, Resend 6.17.1, Playwright 1.61.1, and Node 26 type definitions.
- Verified the dependency update with `npm outdated --json`, `npm run astro -- check`, `SITE_URL=https://renaudlapoele.me npm run build`, and `npm audit --audit-level=moderate`.

## 2026-09-10

- Refined the printable English resume with a visible professional headline, ATS-readable role/company/location structure, grouped and normalized skills, and tighter evidence-led experience copy.
- Regenerated the three-page A4 PDF from the HTML source and verified page rendering, print margins, continuation heading, and extracted text.
- Added discovery, scoping, estimation, feasibility, Global Deal Registration workshop, and concise CI/CD evidence; regenerated and re-verified the PDF.
- Moved Education and Certificates into the printable resume sidebar and added narrow-column typography and spacing for clean wrapping.
- Added a recruiter-facing French adaptation of the two-page printable resume, preserving ATS-relevant industry terminology and the English version's visual structure.
- Generated and visually verified the corresponding two-page A4 French PDF, including coherent text extraction and page-2 placement for Formation and Certification.
- Grouped Education and Certificates into a print-only page-two sidebar block so neither section splits across the two-page PDF; regenerated and visually verified both pages.

## 2026-09-21

- Established a local, Markdown-based job-application tracking workflow under `docs/job-applications`, including a pipeline dashboard, controlled status vocabulary, reusable application and interview templates, privacy guidance, and dated per-application records.

## 2026-10-07

- Extended the HTML-to-PDF resume converter to generate both the existing polished PDF and an additional single-column ATS-oriented PDF from each localized HTML source.
- Enabled tagged PDF output and document outlines for both variants, while preserving the polished version's existing filename and layout.
- Generated and visually inspected the English and French outputs; verified A4 pagination, PDF tags and language metadata, and deterministic ATS section extraction order.
- Merged the tagged and ATS-focused resume PDF generation changes from `dev` into `releases`, bumped package metadata to `v1.3.3`, and synchronized the release commit back to `dev`.
- Verified release `v1.3.3` with Astro diagnostics and a production build.

## 2026-11-10

- Request and plan: align both website languages with the updated public professional profile; refresh positioning, recent experience, selected projects and skills, add demo links, then verify. Work remains on `dev` without staging, committing or pushing; printable resumes are deferred.
- Updated localized resume content and metadata, availability wording, selected-project order, and public GitHub identity links. Preserved existing content structures; the only model addition is optional `WorkItemType.liveDemo`, using the existing URL/title shape.
- Rendered localized demo and source links in project cards; corrected the footer GitHub destination. No PDF or print-source changes.
- Verification: Astro check passed with zero errors/warnings/hints; production build passed; production HTML links, metadata and structured data checked; baseline/current object-key comparison confirmed structure preservation; `git diff --check` passed. Browser review covered both languages, English expanded experience, French project layout, and no page overflow at the effective narrow viewport (477 CSS px). The browser did not honor the requested 320 CSS px width, so that breakpoint is not claimed as verified. Demo destination applications were not retested.

## 2026-11-10 — Printable HTML content

- Updated both printable HTML resumes to match the public website/profile positioning: concise introduction, recent independent projects and links, AI-assisted delivery, streamlined experience, and separate AI/accessibility skills.
- Preserved CSS, dates, role count, print-break rules, education, certification, and contact details. Plan: edit content only, inspect both browser renders, then check structure and links.
- Verified both HTML renders in the browser, project destinations in the markup, unchanged CSS/dates, unique IDs and heading references, and clean whitespace. No application runtime changed, so an Astro build was not needed.
- PDF generation, print pagination verification, and website PDF-link updates remain with the user. No PDFs generated; no staging, commit, or push performed.

## 2026-11-10 — Open Graph images

- Refreshed both 1200×630 JPEG social-preview images from current localized hero content, including headline, tagline, summary, metadata and focus tags. Retained the established dark grid, amber accent, local Urbanist/Lora fonts, and existing portrait asset.
- Plan and verification: inspect old graphics, render deterministic HTML compositions using existing project assets, then visually inspect both exports and verify dimensions, font loading, text bounds, and whitespace. Text is read directly from each locale's content module; no content-model change was needed.
- Kept existing image paths and metadata references. No PDFs, commits, pushes or deployment; renderer intermediates remain outside the repository.

## 2026-11-10 — Release v1.5.0

- Prepared a minor release for bilingual profile alignment, localized project demo links and globe icon, refreshed printable resumes/PDF downloads, and updated Open Graph images and metadata. No dependency or breaking interface changes.
- Backed up the previous `releases` content (v1.4.0) onto `main` with a merge commit and verified identical trees before merging `dev` into `releases`.
- Bumped package and lockfile versions to 1.5.0 using npm. Self-review covered the scoped component/type changes and localized content; no blocking finding identified.
- Verification passed: Astro check (98 files, no errors/warnings/hints), production build with the public www site origin, localized built metadata and JSON-LD, current PDF references, demo links, matching package/lockfile versions, and whitespace checks.
- Release process: annotated v1.5.0 tag; synchronize the release version back to dev; push the main backup before publishing releases/dev/tag. Railway is configured to deploy the releases branch. Post-deployment checks are recorded in the handoff response.

## 2026-11-28 — Private résumé artifact

- Created a tailored English résumé and editable HTML source in an ignored documentation directory; existing résumés and public website content remain unchanged.
- Used a single-column layout with standard headings and selectable text. Generated a tagged two-page PDF with a document outline.
- Verified extracted text, page count and both rendered pages for readable layout and absence of clipping. No application code changed; no build or type check was needed.

- Follow-up: clarified that the résumé’s token-conversion tool was a personal open-source project; regenerated the PDF and verified its two-page layout and extracted wording.

- Created a concise English cover letter and editable HTML in the ignored documentation area, consistent with the résumé. Verified the one-page PDF visually and through text extraction.

## 2026-11-30 — Single-column résumé layout preview

- Reorganized both print HTML résumés into contact, profile, grouped skills, experience, education, certifications, and languages beneath the existing header.
- Preserved original paragraphs, bullets, links, fonts, and palette; added a compact skills-and-technologies summary after each experience using its existing description.
- Removed sidebar layout, forced continuation headings, and graphical language bars; kept all sections visible on narrow screens.
- Verified both in Chromium at desktop and mobile widths, checked original paragraph/list text against pre-edit copies, and reviewed rendered screenshots. Astro check passed for 98 files with no errors, warnings, or hints.
- Layout awaits user review. PDF conversion script and existing PDFs remain unchanged.

### Single-PDF converter after layout approval

- User approved the single-column HTML layout. Simplified `print/resume_html2pdf.ts` to generate one dated PDF per HTML file, preserving source order and CSS page sizing; removed the alternate ATS layout and output.
- Retained tags and document outlines, exposed contact URLs as text, omitted decorative icon glyphs, preserved print colors, and replaced obsolete font checks with explicit Poppins loading checks that reject missing font faces.
- Generated both dated PDFs (four pages each). Verified complete extracted text against the HTML in order, embedded fonts with Unicode mappings, language metadata, structure tags, outlines, and seven links per PDF. Visually inspected every page. No commercial ATS tested.
- Astro check passed for 98 files with no errors/warnings/hints; whitespace check passed. Older PDFs and public download references were not modified.

### Broader web/product engineering résumé variants

- Created separate English and French `print/rlapoele_resume_web_product_*.html` drafts with the title Senior Software Engineer — Web & Product / Ingénieur logiciel senior — Web & Produit.
- Broadened the profile and backend/API skills, and made technical leadership concrete through team scope, code reviews, coaching, technical discussions and hands-on implementation. Preserved historical job titles and distinguished earlier database experience.
- Kept the existing résumés and converter unchanged; reused identical CSS. Contact, education, certification, languages and older experience remain unchanged.
- Verified desktop/mobile rendering and section visibility in Chromium; reviewed preview screenshots. Astro check passed (98 files; no errors, warnings or hints). Draft content awaits user review; no new PDFs generated.

- Follow-up: added Vue.js / Nuxt to front-end skills in both broader HTML variants and updated the Vue.js experience bullet to cover API documentation interfaces and MVP prototypes. Verified exactly two text replacements per variant and unchanged original front-end résumés. Layout and PDFs unchanged.

- Generated the approved web/product résumé PDFs in English and French (four pages each), including Vue.js / Nuxt after Astro. Verified complete extracted text and reading order against HTML, accents, embedded Unicode-mapped Poppins fonts, document tags, language metadata, bookmarks and seven links per PDF. Reviewed all eight rendered pages: no clipping or split experience blocks. No commercial ATS tested. Existing front-end PDFs unchanged.

- Refined the broader HTML résumé titles to Senior Software Engineer - Web Applications & Product and its French equivalent. Removed technical leadership from the headlines while preserving historical responsibilities and leadership evidence. PDFs require regeneration after these wording changes.

- Added Wireframing before Prototyping / Prototypage in the Product & UX skills of both web/product HTML résumés. Original front-end versions and PDFs unchanged; verified one targeted replacement per language and whitespace checks.

- Updated the 1998–2007 experience bullet in both web/product HTML résumés with approved wording covering design, development and maintenance of full-stack web applications, and the business domains served. Original front-end versions and PDFs unchanged. Verified one targeted replacement per language; whitespace check passed.

- Linked the accessibility certification title to the supplied credential URL in both web/product HTML résumés and regenerated their PDFs. Verified the exact PDF link target, unchanged extracted text and four-page counts; visually reviewed both affected pages. Front-end variants unchanged.

## 2026-11-30 — Website positioning, approved title change

- Updated only the English and French hero titles to the approved broader software engineering / web applications and product positioning. Taglines, summaries and metadata remain pending separate review.

- Applied the approved English/French hero taglines covering web applications, front-end, APIs/backend, UX and accessibility. Hero introductions remain unchanged pending review.

- Applied the approved English/French hero introductions: delivery from user needs to deployment, front-end depth, backend/API experience, and responsible use of Codex. Other section copy remains pending review.

- Applied the approved career overview headings in English and French, emphasizing web engineering, product and user experience. Supporting overview cards remain unchanged pending review.

- Applied the approved Technical collaboration / Collaboration technique overview card, describing code reviews, developer coaching and product prioritisation. Other cards remain unchanged pending review.

- Applied the approved React / TypeScript / APIs overview card in both languages, emphasizing front-end expertise alongside backend and UX experience.

- Updated the approved Frontend cards in both languages with Astro and Vue.js, in that order. Corrected the French responsive-interface label to Interfaces responsive. UX/Product and Engineering cards remain pending review.

- Added the approved Wireframing skill immediately before Prototyping / Prototypage in both UX/Product cards. Other skills unchanged.

- Split Engineering into the approved Backend & Architecture and Development & Quality cards in both languages. Existing responsive grid accommodates four cards without CSS changes. Astro check passed (98 files; no errors/warnings/hints); Chromium checks passed at 1440, 768 and 390px in both locales with four visible cards and no section overflow. Reviewed desktop/mobile screenshots.

- Added the approved Data Modeling / Modélisation de données skill after Application Architecture / Architecture applicative in both Backend & Architecture cards, reflecting prior database schema design experience.

- Applied approved metadata titles in both languages: page title, Open Graph title and structured ProfilePage name now use Senior Software Engineer / Ingénieur logiciel senior. Descriptions, Person jobTitle and social-image alt text remain pending separate review.

- Applied approved English/French metadata descriptions to the page description, Open Graph description and structured Person description. Other metadata fields remain unchanged pending review.

- Aligned the structured Person jobTitle with the approved visible hero title in English and French. Other structured-data fields unchanged.

- Added the approved backend development, web APIs, Vue.js, data modeling and wireframing entries to localized structured-data skills. Excluded NestJS at the user’s request because their use was limited to a project with AI-written NestJS code. Visible content unchanged pending separate review.

- Removed NestJS from both visible Backend & Architecture skills cards as approved. Kept project descriptions and other contextual references unchanged.

- Replaced both social preview images with approved concise name/title/scope/tagline/URL compositions, retaining the existing portrait, local Urbanist/Lora fonts, dark palette and grid background. Updated localized Open Graph alt text.
- Added `scripts/generate-social-previews.mjs` for reproducible 1200×630 JPEG generation using local assets and Chromium. Checked both rendered images for clipping; Astro check passed (99 files; no errors/warnings/hints).

- Replaced the shared layout’s obsolete English-only description fallback with the current locale’s metadata description. Explicit page descriptions, including the 404 description, retain precedence.

- Completed the three approved consistency fixes: broadened the English career heading, removed NestJS from independent-work skill lists and both web/product résumé skill summaries (retaining project technology references), and aligned structured ProfilePage URLs/IDs with canonical URLs including `/en`.
- Regenerated both four-page web/product PDFs and synchronized their public download copies. Verified full extracted text/order, tags, language, bookmarks, certification links and all eight rendered pages. Optional refinements and Selected Work unchanged.
- Astro check passed (99 files; no errors/warnings/hints), production build passed with an explicit public SITE_URL, and built canonical/Open Graph/JSON-LD URL agreement passed for `/`, `/en` and `/fr`.

- Corrected both localized Cisco experience sections after user clarification: removed modern Angular from the 2016–2019 entry (retained AngularJS) and TypeScript from 2019–2024 skills, as it was not used in Cisco production projects. Independent-project TypeScript references remain unchanged.

- Applied the approved bilingual Cisco 2019–2024 experience rewrite: hands-on React/Java work, team scope, reviews/coaching, delivery responsibilities and legal-contract clarification. Expanded frontend and backend skill lists without TypeScript; localized the French role title.
- Used “sur des plateformes partenaires mondiales de Cisco” in the French summary to accurately limit scope to some platforms. Other experience entries and résumé files unchanged.

- Applied approved remaining experience refinements in both languages: renamed the independent-work skill group to Web Engineering / Développement web; expanded the Vue.js bullet to application interfaces and prototypes; made 1998–2007 full-stack work explicit and added data modeling to that role’s skills.
- Localized the remaining French Cisco role titles to match the résumé and clarified the English university entry’s printed-materials wording. Other responsibilities and résumé files unchanged.

- Final verification: Astro check passed (99 files; no errors/warnings/hints), production build passed with SITE_URL=https://renaudlapoele.me, and built metadata consistency passed on `/`, `/en` and `/fr` (titles, descriptions, canonical/Open Graph/JSON-LD agreement and language alternatives). Built download PDFs match the latest source copies.
- Browser checks passed in both languages at 1440px and 390px: four skill cards, updated experience copy in the DOM, no horizontal overflow or runtime errors, and successful PDF/social-image responses. Reviewed final desktop/mobile screenshots. Changes remain local; no deployment performed.

## 2026-11-30 — Release v1.6.0

- Promoted the approved bilingual website positioning, social previews and web/product resumes from dev to releases. Updated all package version fields to 1.6.0; main preserves the previous v1.5.0 production tree.
- Verification: Astro check passed (99 files; no errors, warnings or hints), production build passed with the existing local environment and public SITE_URL, and git diff --check passed.

## 2026-12-01 — Statistics architecture blueprint

- Added `project-docs/statistics/architecture.md` with the proposed Mermaid architecture, initial counts/table scope, integration boundaries, and outstanding implementation decisions. Documentation only; no tracking enabled or infrastructure changed.

- Moved the statistics blueprint from ignored `docs/statistics/` into Git-visible `project-docs/statistics/` and added a README as the documentation entry point. Existing private documentation ignore rules remain unchanged.

## 2026-12-01 — Statistics reports and date filters agreed

- Updated `project-docs/statistics/architecture.md` with the agreed browser/session, theme, source, résumé, interaction, and server-request reports; added presets and inclusive custom date ranges using Europe/Paris.
- Kept session implementation, privacy/consent, bot classification, and retention unresolved. Clarified persistent-volume survival across restarts and corrected the contact-event diagram label to provider acceptance.
- Documentation only; no tracking, dependency, infrastructure, staging, commit, or deployment changes. Verification: reviewed the documentation diff and ran `git diff --check`.

## 2026-12-01 — Statistics privacy assessment draft

- Added `project-docs/statistics/privacy-assessment.md` with CNIL sources, a status register, candidate data contract, unresolved reporting/lifecycle choices, and pre-launch verification steps.
- Linked the draft from the README and blueprint; removed campaign/UTM tracking from scope while preserving unresolved small-count and timestamp granularity decisions. No exemption claimed.
- Documentation only. Reviewed source logging/redaction behavior and documentation diff; `git diff --check` passed. No implementation, infrastructure, staging, commit, or deployment changes.

## 2026-12-01 — Event time and visitor time zone

- Recorded the agreed event-time and browser-reported time-zone fields in the statistics blueprint and privacy assessment. Kept Europe/Paris reporting boundaries and explicit unknown handling; precision, retention and presentation remain open.
- Documentation only; existing edits preserved. Verification: `git diff --check` passed. No implementation or commit.

## 2026-12-01 — Configurable visitor session lifecycle

- Recorded browser UUID/sessionStorage sessions with configurable defaults of 30-minute inactivity and 24-hour absolute lifetime in the statistics blueprint and privacy assessment. Kept configuration bounds, counting edge cases, retention and exemption verification open.
- Documentation only; reviewed the diff and ran `git diff --check`. No implementation or commit.

## 2026-12-01 — Statistics decision checklist

- Added `project-docs/statistics/decisions.md` with completed decisions, an ordered open-question queue, and D01 report detail as the current discussion point; linked it from the README and blueprint.
- Preserved the distinction between proposals, accepted choices and pending privacy/implementation evidence. Documentation only; `git diff --check` passed. No implementation or commit.

## 2026-12-01 — Statistics agent entry point

- Added a concise root `AGENTS.md` pointer to the statistics README and decision checklist, preserving the private `docs/` boundary.
- Documentation only; reviewed the diff and ran `git diff --check`. No commit.

## 2026-12-01 — Statistics report detail decided

- Recorded D01: totals and hourly breakdowns by event type, without individual timestamped-event listings. Kept event-time/time-zone collection and pending anonymity assessment explicit.
- Aligned the blueprint and privacy assessment; advanced the decision checklist to D02 retention. Documentation only; `git diff --check` passed. No commit.

## 2026-12-01 — Statistics report retention agreed

- Recorded configurable 14 rolling months of reportable history, preserving daily/hourly breakdowns and date-range reports, in the blueprint, assessment and checklist.
- Advanced to D03 self-traffic exclusion; retained explicit D10 raw-event/session-link and D11 log/backup retention follow-ups. Documentation only; `git diff --check` passed. No commit.

## 2026-12-01 — Private analytics service topology adopted

- Updated the statistics blueprint and Mermaid diagram: website hosts login/statistics UI and explicit forwarding routes; private analytics owns authentication, ingestion, reporting and SQLite. No public analytics domain or TCP proxy.
- Recorded A01 in the checklist, aligned README/privacy verification, and kept D03 as current. Added authorization, cookie/callback, proxy-boundary and failure-isolation requirements; auth library/method details remain open.
- Documentation only; reviewed consistency and ran `git diff --check`. No implementation, infrastructure change or commit.

## 2026-12-01 — Browser-specific statistics exclusion agreed

- Recorded D03 in the blueprint, privacy assessment and checklist: private-UI browser exclusion switch with a boolean first-party cookie, configurable one-year lifetime, and browser/server event exclusion independent of login.
- Preserved contact delivery, marked PDF cookie handling for verification, distinguished public objection/infrastructure logs, and advanced to D04 counting rules. Documentation only; `git diff --check` passed. No implementation or commit.

## 2026-12-01 — Browser and device statistics agreed

- Added reported browser-family and device-category counts to the statistics blueprint, decision checklist and privacy field contract. Derive normalized fields transiently on the website server; exclude raw User-Agent storage/payloads/analytics logs, versions and device models.
- Documented unknown handling, approximate classification, combined-filter assessment and pending parser/event applicability. Preserved existing D03 documentation edits; D04 remains current. Documentation only; `git diff --check` passed. No implementation or commit.

## 2026-12-01 — Browser page-view counting agreed

- Recorded D04.1 public-page display/reload/language/history counting rules, exclusions, display-time language/theme and lifecycle deduplication in the statistics blueprint.
- Updated privacy verification and split D04 into subquestions; D04.2 visit/session counting is current. Documentation only; `git diff --check` passed. No implementation or commit.

## 2026-12-01 — Active-session counting agreed

- Recorded D04.2: distinct sessions active through browser views/clicks inside the selected period, non-additive hourly/daily buckets, range-local résumé-click visits, and event-only counts for missing session IDs.
- Aligned privacy/retention verification and advanced the checklist to D04.3 clicks/PDF requests. Documentation only; `git diff --check` passed. No implementation or commit.

## 2026-12-01 — Statistics end-of-day handoff

- Added a dated resume note to `project-docs/statistics/decisions.md`, recording the clean pre-handoff Git state, D04.3 as next, outstanding decisions and documentation-only authorization.
- Verification: `git diff --check` passed. No implementation or commit.
