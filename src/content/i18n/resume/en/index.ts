import type { ResumeType } from "@content/i18n/resume/Types.ts";

export const resumeEN : ResumeType = {
  data: {
    personal: {
      firstName: "Renaud",
      lastName: "Lapoële",
      fullName: "Renaud Lapoële",
      location: "France",
      workStyle: "Hybrid or Remote",
      availability: "Open to opportunities",
      languages: ["English (fluent)", "French (native)", "Spanish (basic)"],
      yearsExperience: 25
    },
  },

  content: {
    pageMetadata: {
      title: "Renaud Lapoële | Senior Software Engineer",
      description: "Senior Software Engineer in France building accessible web applications with React and TypeScript. Expertise in UX, front-end development, APIs and backend services.",
      openGraph: {
        type: "website",
        title: "Renaud Lapoële | Senior Software Engineer",
        description: "Senior Software Engineer in France building accessible web applications with React and TypeScript. Expertise in UX, front-end development, APIs and backend services.",
        url: "https://renaudlapoele.me/en",
        image: {
          url: "https://renaudlapoele.me/images/og/og-image-renaud-lapoele-en.jpg",
          secureUrl: "https://renaudlapoele.me/images/og/og-image-renaud-lapoele-en.jpg",
          alt: "Renaud Lapoële — Senior Software Engineer, Web Applications & Product. Front-end, APIs, backend, UX and accessibility.",
          width: "1200",
          height: "630",
          type: "image/jpeg",
        },
        locale: "en_GB",
        alternateLocale: "fr_FR"
      },
      jsonLdSchema: {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": "https://renaudlapoele.me/en#profilepage",
        "url": "https://renaudlapoele.me/en",
        "name": "Renaud Lapoële | Senior Software Engineer",
        "inLanguage": "en-GB",
        "mainEntity": {
          "@type": "Person",
          "@id": "https://renaudlapoele.me/#person",
          "name": "Renaud Lapoële",
          "url": "https://renaudlapoele.me",
          "image": "https://renaudlapoele.me/images/hero/renaud-hero-desktop.jpg",
          "jobTitle": "Senior Software Engineer - Web Applications & Product",
          "description": "Senior Software Engineer in France building accessible web applications with React and TypeScript. Expertise in UX, front-end development, APIs and backend services.",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "FR"
          },
          "knowsLanguage": [
            "fr-FR",
            "en-GB"
          ],
          "knowsAbout": [
            "Front-End Engineering",
            "TypeScript",
            "JavaScript",
            "React",
            "SolidJS",
            "Astro",
            "Tailwind CSS",
            "Node.js",
            "UX Design",
            "UI Design",
            "Product Engineering",
            "Web Accessibility",
            "WCAG",
            "Design Systems",
            "AI-Assisted Development",
            "Codex",
            "Backend Development",
            "Web APIs",
            "Vue.js",
            "Data Modeling",
            "Wireframing"
          ],
          "sameAs": [
            "https://www.linkedin.com/in/renaud-lapo%C3%ABle-167106/",
            "https://github.com/rlapoele"
          ]
        }
      }
    },
    hero: {
      title: "Senior Software Engineer – Web Applications & Product",
      tagline: [
        "Front-end · UX & accessibility",
        "APIs & backend · Technical leadership"
      ],
      summary: [
        "I design and build accessible web applications that simplify complex business processes. At Cisco, I led front-end development for two global partner search platforms. I worked with UX designers and developed React interfaces to help customers find and compare partners by expertise, services and location.",
        "Through YunikApps, I’m currently developing YunikFlow to help software teams pick up where they left off between AI-assisted development sessions, keeping project requirements, technical decisions and their rationale readily accessible."
      ],
      locationAndWorkStyle: "Angers, France · Remote or hybrid",
      availability: "Open to permanent, fixed‑term and freelance opportunities",
      portraitImageAlt: "Portrait of Renaud Lapoële",
      resumePdfFileUrl: "/pdf/rlapoele_resume_web_product_en_np_01-Jan-2027.pdf",
    },
    careerOverview: {
      selectedImpact: {
        title: "Selected contributions",
        items: [
          {
            title: "Cisco Partner Locator — Simplifying partner search",
            description: "Our first redesign reduced a complex search interface to a single field. Customers still needed to understand Cisco’s qualifications. Working with UX designers, I refocused the search on partner roles and capabilities, with subsequent Cisco surveys showing greater satisfaction among customers and partners.",
            detailsTitle: "How I integrated React into an existing Java application",
            details: [
              "I introduced React to the development team and built the new interfaces using JavaScript. I adapted the existing Java application to serve React and automated front-end builds with Maven.",
              "I also preserved incoming links from Cisco websites, allowing customers to continue their search with criteria such as country and expertise already selected."
            ],
          },
          {
            title: "Building reusable foundations for development teams",
            description: "I developed AngularJS and Vue.js application starter kits that gave teams a common starting point for new business applications, with reusable interface components, consistent styling and automated builds.",
            detailsTitle: "Component architecture and knowledge sharing",
            details: [
              "I incorporated Cisco’s visual guidelines into the starter kits and delivered technical presentations on component architecture, CSS organisation and design tokens.",
              "Alongside this work, I independently developed a modular CSS framework to explore reusable styling utilities, responsive layouts and automated style guide generation."
            ],
          },
          {
            title: "Giving Finance teams control over invoice corrections",
            description: "I designed and developed an application that enabled Cisco Finance teams to correct tax amounts on previously issued invoices without requiring developer intervention for each adjustment.",
            detailsTitle: "From business requirements to Oracle ERP integration",
            details: [
              "I worked directly with Finance to define the requirements, designed the interface and implemented both the front end and backend.",
              "The application allowed users to create credit and debit memos, which I integrated with Oracle ERP using PL/SQL. I implemented financial validation checks and resolved rounding issues in JavaScript."
            ],
          },
          {
            title: "Reconciling global pricing and discounting requirements",
            description: "As part of Cisco’s Global Deal Registration initiative, I represented EMEA and consolidated requirements across four commercial regions to help define a common worldwide approach to partner pricing and discounting.",
            detailsTitle: "International workshops and complex business rules",
            details: [
              "I organised and facilitated workshops in Europe, the US and Singapore, working with executives and programme managers to reconcile differing regional priorities.",
              "One of the challenges was defining how several incentive programmes could apply to the same product on a quotation. I translated eligibility criteria, programme compatibility, cumulative discounts and maximum discount thresholds into functional specifications."
            ],
          },
        ],
      },
      selectedWork: {
        title: "Independent projects",
        gallery: {
          open: "View screenshots",
          close: "Close gallery",
          previous: "Previous screenshot",
          next: "Next screenshot",
          screenshot: "Screenshot",
          of: "of",
          fullSize: "Full size",
          newTab: "new tab"
        },
        items: [
          {
            name: "YunikFlow",
            status: "In development",
            description: [
              "Important project decisions can disappear into AI conversations, making it difficult to understand why a feature was designed a particular way or what remains to be done.",
              "I’m developing YunikFlow to help software teams preserve requirements, technical decisions and delivery evidence in files they own, independently of any AI provider."
            ],
            detailsTitle: "Preserving project knowledge across development sessions",
            details: [
              "I’m designing a protocol that connects product requirements, technical decisions, implementation tasks and verification results.",
              "Developers and AI agents can use these records to resume work, understand previous decisions and identify outstanding questions. The documentation remains readable and editable without an AI assistant.",
              "I’m evaluating the approach on independent projects and refining it through practical use."
            ],
          },
          {
            name: "AgentFlow Live",
            description: [
              "I built a full-stack application that simulates IT service-desk workflows, such as onboarding an employee or granting access to an application.",
              "Users can follow each operation in real time, inspect execution logs and resume monitoring after refreshing the page or losing their connection."
            ],
            note: "The application uses fictional data and simulated operations.",
            screenshots: [
              {
                src: "/images/projects/agentflow-live.png",
                alt: "Two of five steps are complete. A laptop is being reserved, two steps are pending and the log lists the checks already performed.",
                caption: "Follow a simulated employee onboarding workflow as each step runs and the log updates."
              },
              {
                src: "/images/projects/agentflow-live-access.png",
                alt: "The first three steps succeeded. No simulated Figma Editor licences remain, so access could not be granted and the notification step was skipped.",
                caption: "See why an approved access request still needs manual follow-up."
              },
              {
                src: "/images/projects/agentflow-live-mobile.png",
                alt: "All five steps succeeded in 15 seconds. Below the progress bar, the request details are collapsed and the first two results are visible.",
                caption: "Check the outcome on a phone and review the steps individually."
              }
            ],
            detailsTitle: "Real-time execution and connection recovery",
            details: [
              "I developed a TypeScript workflow engine using NestJS and RxJS, with validation, isolated executions and automated tests.",
              "The React interface receives live updates through Server-Sent Events. I implemented event sequencing and state recovery so that reconnecting users can resume monitoring without losing track of execution progress.",
              "I also designed the execution log to pause automatic scrolling when users review earlier events."
            ],
            tags: ["TypeScript", "React", "NestJS", "RxJS", "Server-Sent Events"],
            liveDemo: {
              url: "https://agentflowfrontend-production.up.railway.app",
              title: "Live demo"
            },
            repository: {
              url: "https://github.com/rlapoele/realtime-workflow-sim",
              title: "Source code"
            }
          },
          {
            name: "Video Session Builder",
            description: [
              "I designed and developed a responsive application that helps teachers and careers advisers prepare video-based career discovery sessions.",
              "Users can search a catalogue, select and reorder videos, and return to an unfinished session without losing their work."
            ],
            note: "Built as a recruitment exercise using a supplied mock API.",
            screenshots: [
              {
                src: "/images/projects/video-session-builder.png",
                alt: "The Omar and Pico 4 filters return nine videos. The session panel lists two videos totalling 10 minutes 13 seconds, with controls to reorder or remove them.",
                caption: "Filter the catalogue and arrange videos without losing sight of the session."
              },
              {
                src: "/images/projects/video-session-builder-details.png",
                alt: "A side panel over the catalogue shows a gardening video, its duration, the recommended audience and four compatible VR headsets. The add button sits at the bottom.",
                caption: "Check whether a video suits the audience and the available equipment before adding it."
              },
              {
                src: "/images/projects/video-session-builder-mobile.png",
                alt: "The session “Atelier découverte des métiers” lists gardening first and pastry making second. A confirmation states that both videos work with the Pico 4.",
                caption: "Name the session, check headset compatibility and review the playback order before saving."
              }
            ],
            detailsTitle: "Accessible interactions and persistent drafts",
            details: [
              "I built the interface with React and TypeScript, integrating the catalogue API on the server and keeping search criteria in the URL.",
              "I implemented keyboard and touch interactions for organising videos, including focus management when an item is removed.",
              "Drafts are stored locally and synchronised across browser tabs. I combined automated tests with manual browser and accessibility checks."
            ],
            tags: ["React", "TypeScript", "Astro", "TanStack Query", "Playwright"],
            liveDemo: {
              url: "https://web-production-2e0a66.up.railway.app",
              title: "Live demo"
            },
            repository: {
              url: "https://github.com/rlapoele/metiers360-session-builder",
              title: "Source code"
            }
          }
        ],
        engineeringPractices: {
          title: "My approach to AI‑assisted engineering",
          description: "I use AI assistants throughout specification, design, implementation and testing. I review proposed solutions, challenge assumptions and verify the resulting software through code reviews, automated tests and manual checks. I remain responsible for technical decisions, quality and delivery.",
          workflow: {
            url: "https://github.com/rlapoele/ai-assisted-project-workflow-skill",
            title: "Explore my reusable AI-assisted development workflow"
          }
        }
      },
      skills: {
        title: "Technologies and practices",
        groups: [
          {
            name: "Front-end engineering",
            items: [
              "React",
              "TypeScript",
              "JavaScript",
              "Redux",
              "Astro",
              "Vue.js",
              "HTML",
              "CSS",
              "Tailwind CSS",
              "component architecture",
              "design systems"
            ]
          },
          {
            name: "Product & UX",
            items: [
              "Product ownership",
              "requirements analysis",
              "business rules modelling",
              "information architecture",
              "wireframing",
              "prototyping",
              "functional specifications"
            ]
          },
          {
            name: "Web accessibility",
            items: [
              "Semantic HTML",
              "keyboard navigation",
              "focus management",
              "WCAG and RGAA practices"
            ]
          },
          {
            name: "Backend & data",
            items: [
              "Node.js",
              "REST APIs",
              "data modelling",
              "Java",
              "SQL",
              "PL/SQL",
              "Oracle",
              "ERP integration"
            ]
          },
          {
            name: "Technical leadership",
            items: [
              "Technical decision-making",
              "developer mentoring",
              "code reviews",
              "pair programming",
              "workshop facilitation"
            ]
          },
          {
            name: "Testing & delivery",
            items: [
              "Automated testing",
              "manual browser testing",
              "Vitest",
              "Playwright",
              "Jest",
              "Git",
              "CI/CD",
              "Maven",
              "Jenkins"
            ]
          }
        ]
      },
    },
    careerDetails: {
      experiences: {
        title: 'A career spanning software engineering, UX and product',
        items: [
          {
            "company": "YunikApps",
            "role": "Founder | Independent Software & Product Development",
            "location": "France",
            "startDate": {
              "label": "May 2024",
              "year": 2024,
              "month": 5
            },
            "endDate": {
              "label": "Present",
              "year": null,
              "month": null
            },
            "duration": null,
            "summary": "Independent software and product development, combining hands-on engineering, UX, accessibility, and AI-assisted delivery.",
            responsibilities: [
              "Developed and deployed Video Session Builder, a recruitment exercise with responsive React interfaces, server-side API integration, persistent local drafts, and URL-based search criteria.",
              "Built and deployed AgentFlow Live with a NestJS/RxJS backend and Astro/React interface, including live execution tracking, reconnect recovery, and automated tests.",
              "Developed reusable AI-agent skills for project collaboration and front-end implementation, covering context, scoped increments, review, accessibility, verification, and handoffs.",
              "Used Codex across discovery, design, implementation, testing, and deployment, reviewing outputs, challenging proposals, and making hands-on code and interface adjustments.",
              "Continued development of Product Engineering Workbench and applied accessibility practices informed by Access42 training and certification.",
              "Provided occasional pro bono guidance on web, UX, and product development."
            ],
            keyFocus: null,
            "skillGroups": [
              {
                name: "Web Engineering",
                skills: [
                  "Front-End Development",
                  "Component Architecture",
                  "TypeScript",
                  "React",
                  "Astro",
                  "Tailwind CSS",
                  "Node.js",
                  "Automated Testing",
                  "SolidJS"
                ]
              },
              {
                name: "Product Development & Accessibility",
                skills: [
                  "Product Specification",
                  "Prototyping",
                  "Web Accessibility",
                  "Inclusive Design",
                  "WCAG / RGAA Accessibility Practices"
                ]
              },
              {
                name: "AI-Assisted Product Workflow",
                skills: [
                  "AI-Assisted Development",
                  "Codex",
                  "ChatGPT",
                  "Reusable Agent Instructions",
                  "Project Context Preparation"
                ]
              },
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "Senior Front-End Engineer / Tech Lead / Product Owner",
            "location": "France",
            "startDate": {
              "label": "July 2019",
              "year": 2019,
              "month": 7
            },
            "endDate": {
              "label": "May 2024",
              "year": 2024,
              "month": 5
            },
            "duration": null,
            "summary": "I led front-end development for two global partner search platforms and served as Product Owner for a Salesforce application managing direct partner contracts.",
            "responsibilities": [
              {
                "title": "Cisco Partner Locator",
                "details": "Our first redesign simplified search to a single field, but customers still had to understand Cisco qualifications. I worked with UX designers to reorganize search around partner roles and levels. Customers could compare companies by expertise, services and location. Feedback from customers and partners improved markedly in subsequent surveys."
              },
              {
                "title": "Cisco Partner Managed Services Locator",
                "details": "Customers could start with a specific managed service and find providers offering it. I built React and Redux interfaces for the catalogue and its approval process. Partners could submit offers, and Cisco reviewers could approve them or request changes."
              },
              {
                "title": "Technical leadership",
                "details": "I introduced React, adapted the Java application to preserve links from Cisco pages and automated front-end builds with Maven. A teammate handled the move from Solr to Elasticsearch. I set priorities with input from business teams and coached developers through code reviews and pair programming. At its peak, our team had six developers across both platforms."
              },
              {
                "title": "Salesforce · Direct partner contracts",
                "details": "I worked with a contract specialist to understand how agreements determined partner classifications. I translated those rules into Jira stories linked to epics in Jira Align. I initially handled product ownership, then focused on technical delivery while coaching a first-time business Product Owner through several releases."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Front-End Engineering",
                "skills": [
                  "React",
                  "Redux",
                  "JavaScript",
                  "HTML",
                  "CSS",
                  "Tailwind CSS"
                ]
              },
              {
                "name": "Backend & APIs",
                "skills": [
                  "Java",
                  "REST APIs"
                ]
              },
              {
                "name": "Testing & Build",
                "skills": [
                  "Jest",
                  "JUnit",
                  "Maven",
                  "Jenkins"
                ]
              },
              {
                "name": "Design & Leadership",
                "skills": [
                  "UI Architecture",
                  "UX",
                  "Technical Leadership",
                  "Product Ownership"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "UX Lead / Front-End Engineer",
            "location": "France",
            "startDate": {
              "label": "August 2016",
              "year": 2016,
              "month": 8
            },
            "endDate": {
              "label": "June 2019",
              "year": 2019,
              "month": 6
            },
            "duration": null,
            "summary": "I combined hands-on front-end engineering with UX leadership across Cisco partner applications, designing business interfaces, developing reusable application foundations and helping teams incorporate user-centred design into their development practices.",
            "responsibilities": [
              {
                "title": "Partner Self Service",
                "details": "Cisco partners used this global platform to manage their company profiles, office locations and administrative responsibilities. The existing application relied on website templates poorly suited to complex business workflows. Partner surveys highlighted usability issues that prompted a redesign.\n\nI contributed to the UX/UI redesign, created interface mockups and introduced AngularJS to the development team. I also participated in front-end implementation, testing and the preparation of the user guide.\n\nSubsequent partner feedback was very positive, particularly regarding the ease of keeping company information accurate and up to date."
              },
              {
                "title": "Partner performance dashboards",
                "details": "I worked on a business intelligence application helping Cisco account managers analyse partner performance and prepare quarterly business reviews.\n\nWorking directly with the business sponsor, I designed dashboard mockups and contributed to the implementation of interactive Angular interfaces presenting financial performance across geographical regions, technologies and product architectures. A central design challenge was making dense business information easy to explore, understand and compare."
              },
              {
                "title": "UX leadership and application starter kits",
                "details": "I promoted user-centred design practices across development teams through wireframes, interactive prototypes and customer journey mapping. This included early interface prototypes for Cisco Partner Locator.\n\nI developed AngularJS and Vue.js application starter kits incorporating reusable application structures, common interface components, Cisco visual guidelines and automated build tooling.\n\nI also prepared and delivered technical presentations covering component architecture, CSS organisation, design tokens and front-end development practices."
              },
              {
                "title": "UI frameworks and design system exploration",
                "details": "Alongside my assigned responsibilities, I independently developed UIX, a modular CSS framework exploring scalable and maintainable styling architecture.\n\nThe framework separated reusable styling foundations from Cisco-specific visual guidelines and included responsive layouts, configurable styling utilities and reusable interface elements.\n\nI also explored design tokens, automated style guide generation and component libraries using Angular and Vue.js."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Front-End Engineering",
                "skills": [
                  "JavaScript",
                  "ES6",
                  "AngularJS",
                  "Angular",
                  "Vue.js",
                  "HTML"
                ]
              },
              {
                "name": "Styling & UI Architecture",
                "skills": [
                  "CSS",
                  "LESS",
                  "Sass",
                  "Responsive Design",
                  "Component Architecture",
                  "Design Tokens"
                ]
              },
              {
                "name": "UX & Product Design",
                "skills": [
                  "UX/UI Design",
                  "Wireframing",
                  "Prototyping",
                  "Customer Journey Mapping",
                  "Data Visualisation"
                ]
              },
              {
                "name": "Developer Tooling",
                "skills": [
                  "Gulp",
                  "Webpack",
                  "Application Starter Kits"
                ]
              },
              {
                "name": "Technical Leadership",
                "skills": [
                  "Knowledge Sharing",
                  "Technical Presentations",
                  "Cross-Team Collaboration"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "IT Analyst / Technical Lead",
            "location": "France",
            "startDate": {
              "label": "March 2008",
              "year": 2008,
              "month": 3
            },
            "endDate": {
              "label": "July 2016",
              "year": 2016,
              "month": 7
            },
            "duration": null,
            "summary": "Drawing on my previous experience developing partner management applications, I specialised in business analysis, functional design and technical coordination for global Cisco partner platforms. I worked closely with business executives, programme managers and engineering teams to translate complex commercial requirements into functional specifications.",
            "responsibilities": [
              {
                "title": "Global Deal Registration",
                "details": "I spent at least three years working full-time on a strategic initiative to rethink Cisco’s worldwide partner pricing and discounting model.\n\nOne of the objectives was to move beyond fixed discounts and enable partners to benefit from multiple incentive programmes on the same deal, encouraging sales across specific product lines, technologies and services.\n\nRepresenting EMEA within a team of three business analysts, I gathered regional requirements and consolidated contributions from Cisco’s four major commercial regions into a global set of business and functional requirements.\n\nI organised and facilitated workshops in Europe, the US and Singapore, working directly with channel operations and finance executives and partner programme managers to reconcile differing commercial priorities and build support for a common approach.\n\nA central challenge was defining how several incentive programmes could apply to the same product or service within a quotation, taking into account partner qualifications, product eligibility, programme compatibility, additive and compounded discounts, and maximum discount thresholds.\n\nMy involvement covered the analysis and requirements definition phases. Elements of this work were subsequently introduced progressively through Cisco Commerce Workspace and the evolution of partner incentive programmes."
              },
              {
                "title": "Cisco Commerce Workspace",
                "details": "I contributed to the evolution of Cisco’s global commerce platform, particularly its partner deal registration and quoting capabilities.\n\nMy responsibilities included analysing business requirements, contributing to the design of user interfaces and participating in functional testing.\n\nMy previous hands-on experience developing partner discounting applications helped me understand the technical implications of commercial requirements and communicate them to engineering teams."
              },
              {
                "title": "Partner programmes and technical coordination",
                "details": "Having developed extensive knowledge of Cisco’s partner ecosystem, I advised teams working on partner enrolment, programme administration and relationship management applications.\n\nI helped clarify business rules governing partner qualifications, programme eligibility and financial incentives. I also contributed to requirements analysis, UX/UI design and application testing.\n\nAcross these initiatives, I worked closely with business stakeholders and development teams, coordinated technical activities and helped establish implementation priorities and functional scope."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Business Analysis",
                "skills": [
                  "Requirements Engineering",
                  "Business Process Analysis",
                  "Business Rules Modelling",
                  "Functional Specifications"
                ]
              },
              {
                "name": "Stakeholder Management",
                "skills": [
                  "International Collaboration",
                  "Workshop Facilitation",
                  "Requirements Negotiation",
                  "Executive Communication"
                ]
              },
              {
                "name": "Product & UX",
                "skills": [
                  "Functional Design",
                  "UX/UI Design",
                  "User Workflows",
                  "Functional Testing"
                ]
              },
              {
                "name": "Technical Leadership",
                "skills": [
                  "Technical Coordination",
                  "Technical Specifications",
                  "Cross-Functional Collaboration",
                  "Knowledge Transfer"
                ]
              },
              {
                "name": "Business Domain",
                "skills": [
                  "Partner Relationship Management",
                  "Deal Registration",
                  "Pricing",
                  "Discounting",
                  "Partner Incentive Programmes"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "Software Engineer",
            "location": "San Jose, California, USA",
            "startDate": {
              "label": "February 2007",
              "year": 2007,
              "month": 2
            },
            "endDate": {
              "label": "February 2008",
              "year": 2008,
              "month": 2
            },
            "duration": null,
            "summary": "I relocated to Cisco’s headquarters in California for a one-year assignment with the team developing Partner Deal Registration (PDR), a global platform that preceded the deal registration and quoting capabilities of Cisco Commerce Workspace. My previous experience developing partner discounting applications in Europe had given me extensive knowledge of Cisco’s partner programmes, eligibility criteria and commercial rules.",
            "responsibilities": [
              {
                "title": "Partner Deal Registration",
                "details": "I joined the project during its initial requirements and design phase, sharing the business and technical knowledge acquired while developing Channel Partner Authorization (CPA), an earlier application supporting partner discount requests.\n\nI participated in requirements workshops, explained existing eligibility and discounting mechanisms, documented functional requirements and contributed to the design of user interfaces.\n\nI also contributed to backend development using Oracle PL/SQL within a Java and Oracle application environment."
              },
              {
                "title": "Application localisation",
                "details": "I coordinated the localisation of the application for international users, working directly with approximately a dozen translators.\n\nI introduced them to the application, explained its business workflows and clarified the terminology associated with partner programmes, deal registration and discounting.\n\nI ensured translation deliverables were prepared in the appropriate format for integration by the development team and subsequently led localisation testing.\n\nI retained responsibility for localisation after the application went live, gathering feedback from stakeholders and coordinating translation corrections with developers."
              },
              {
                "title": "Business and engineering coordination",
                "details": "My responsibilities extended beyond software development and localisation. I acted as a liaison between business stakeholders, support teams and developers, drawing on my knowledge of Cisco’s partner ecosystem.\n\nI helped prioritise enhancement requests, negotiate functional scope and determine development priorities."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Software Engineering",
                "skills": [
                  "Oracle",
                  "SQL",
                  "PL/SQL"
                ]
              },
              {
                "name": "Business Analysis",
                "skills": [
                  "Requirements Analysis",
                  "Functional Specifications",
                  "Business Rules"
                ]
              },
              {
                "name": "UX & Product",
                "skills": [
                  "UX/UI Design",
                  "Application Localisation",
                  "Functional Testing"
                ]
              },
              {
                "name": "Collaboration",
                "skills": [
                  "International Coordination",
                  "Knowledge Transfer",
                  "Stakeholder Management",
                  "Prioritisation"
                ]
              },
              {
                "name": "Business Domain",
                "skills": [
                  "Partner Programmes",
                  "Deal Registration",
                  "Partner Eligibility",
                  "Discounting"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "Software Engineer",
            "location": "France",
            "startDate": {
              "label": "March 1998",
              "year": 1998,
              "month": 3
            },
            "endDate": {
              "label": "January 2007",
              "year": 2007,
              "month": 1
            },
            "duration": null,
            "summary": "I began my Cisco career designing and developing full-stack web applications for logistics, finance, sales, marketing and partner management teams. Working directly with business stakeholders, I translated operational needs into software solutions and took responsibility for requirements analysis, interface design, development, testing, deployment and ongoing application support.",
            "responsibilities": [
              {
                "title": "Demonstration equipment loan management",
                "details": "Cisco’s pre-sales engineers borrowed networking equipment to prepare customer demonstrations. Loan requests were largely managed through telephone calls, email and fax, making it difficult for logistics teams to track equipment and ensure timely returns.\n\nI visited Cisco’s logistics facilities in Amsterdam to understand the existing processes and helped design and develop Demo Depot, a web application managing equipment loans across EMEA.\n\nThe application introduced approval workflows, return deadlines, automated reminders, loan extensions, overdue equipment reporting and escalation mechanisms.\n\nI developed the entire front end and shared backend development with a senior Oracle developer. Following the initial release, I became solely responsible for the application’s maintenance, support and evolution.\n\nThe application significantly improved loan management across EMEA and subsequently inspired a similar initiative at Cisco’s headquarters for worldwide use."
              },
              {
                "title": "Finance and e-learning workflow automation",
                "details": "I independently delivered several business applications, working directly with their users throughout the development lifecycle.",
                "subsections": [
                  {
                    "title": "Tax adjustment management",
                    "details": "I developed an application enabling Finance teams to correct tax amounts on previously issued invoices by creating credit and debit memos without requiring developer intervention.\n\nI integrated the application with Oracle ERP through PL/SQL stored procedures and interface tables, implementing extensive financial validation and resolving numerical precision issues in JavaScript."
                  },
                  {
                    "title": "E-learning production management",
                    "details": "I designed and developed an application that centralised requests for video and training content previously managed through email and telephone calls.\n\nBusiness teams could submit requests, monitor progress and receive notifications when their content was ready, while production teams managed the workflow within the same application."
                  }
                ]
              },
              {
                "title": "Partner promotions and discount management",
                "details": "I designed and developed WebVoucher, an application enabling resellers to obtain promotional discounts on equipment purchased for customer demonstrations.\n\nThe application used configurable business rules stored in Oracle Database to determine programme eligibility and applicable discounts based on partner qualifications and product categories.\n\nNew promotional programmes could be introduced through database configuration without modifying or redeploying the application."
              },
              {
                "title": "Partner quoting and pricing",
                "details": "I contributed to the development of Channel Partner Authorization (CPA), a web-based quoting application supporting Cisco’s reseller ecosystem.\n\nUsers could build a bill of materials by browsing the product catalogue and review applicable discounts, list prices and net prices across multiple currencies.\n\nThe application automatically selected the appropriate price list based on partner type and geography, evaluated programme eligibility and applied discounts to individual product lines according to partner qualifications and product eligibility.\n\nI designed the user experience and interfaces, implemented the Java application layer and JSP-based front end, and contributed to Oracle backend development. I later assumed responsibility for maintaining the entire application.\n\nThe expertise I acquired in partner programmes, pricing and discounting subsequently led to a one-year assignment at Cisco’s headquarters in California."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Front-End Engineering",
                "skills": [
                  "JavaScript",
                  "HTML",
                  "CSS",
                  "JSP"
                ]
              },
              {
                "name": "Back-End Engineering",
                "skills": [
                  "Java",
                  "Oracle Database",
                  "SQL",
                  "PL/SQL",
                  "Oracle Web Application"
                ]
              },
              {
                "name": "Application Architecture",
                "skills": [
                  "Full-Stack Development",
                  "Business Rules",
                  "Workflow Automation",
                  "ERP Integration"
                ]
              },
              {
                "name": "Product & UX",
                "skills": [
                  "Requirements Analysis",
                  "Functional Specifications",
                  "UX/UI Design",
                  "Prototyping"
                ]
              },
              {
                "name": "Application Lifecycle",
                "skills": [
                  "Testing",
                  "Deployment",
                  "Application Support",
                  "Maintenance"
                ]
              },
              {
                "name": "Business Domain",
                "skills": [
                  "Logistics",
                  "Finance",
                  "Partner Management",
                  "Pricing",
                  "Discounting"
                ]
              }
            ]
          },
          {
            "company": "Nantes University",
            "role": "Technical Support Engineer",
            "location": "Nantes, Pays de la Loire, France",
            "startDate": {
              "label": "July 1996",
              "year": 1996,
              "month": 7
            },
            "endDate": {
              "label": "December 1997",
              "year": 1997,
              "month": 12
            },
            "duration": "1 year 6 months",
            "summary": null,
            "responsibilities": [
              "System administration and support of computer local networks, servers, workstations, and printers.",
              "Designed and implemented a text to Unimarc file format converter. Unimarc is a bibliographic file format.",
              "Designed, implemented, and maintained web pages and printed materials for library events."
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "UX & Product Design",
                "skills": [
                  "Web Design"
                ]
              },
              {
                "name": "Systems & Support",
                "skills": [
                  "System administration",
                  "Unix"
                ]
              },
              {
                "name": "Business Analysis & Communication",
                "skills": [
                  "Written Communication"
                ]
              },
              {
                "name": "Back-End & Data",
                "skills": [
                  "Turbo Pascal"
                ]
              }
            ]
          },
          {
            "company": "Hegler France",
            "role": "Junior Developer",
            "location": "France",
            "startDate": {
              "label": "1995",
              "year": 1995,
              "month": null
            },
            "endDate": null,
            "duration": null,
            "summary": null,
            "responsibilities": [
              "Designed and implemented a billing management application in Microsoft Access."
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Business Analysis & Communication",
                "skills": [
                  "Requirements Gathering",
                  "Requirements Analysis"
                ]
              },
              {
                "name": "Back-End & Data",
                "skills": [
                  "Database Design",
                  "Microsoft Access"
                ]
              }
            ]
          },
          {
            "company": "Celia",
            "role": "Junior Developer",
            "location": "France",
            "startDate": {
              "label": "1994",
              "year": 1994,
              "month": null
            },
            "endDate": null,
            "duration": null,
            "summary": null,
            "responsibilities": [
              "Designed and implemented a trademark management application in Microsoft Access."
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Business Analysis & Communication",
                "skills": [
                  "Requirements Gathering",
                  "Requirements Analysis"
                ]
              },
              {
                "name": "Back-End & Data",
                "skills": [
                  "Database Design",
                  "Microsoft Access"
                ]
              }
            ]
          },

        ]
      },
      educationDegrees: {
        title: 'Strong technical foundations in computer science',
        items: [
          {
            institution: "Nantes University",
            degree: "Master's Degree (Maîtrise)",
            location: "France",
            fieldOfStudy: "Computer Science and Software Engineering",
            startDate: null,
            endDate: {
              label: "1996",
              year: 1996,
              month: null
            },
            duration: "1 year",
            summary: null
          },
          {
            institution: "Nantes University",
            degree: "Bachelor's Degree (Licence)",
            location: "France",
            fieldOfStudy: "Computer Science and Software Engineering",
            startDate: null,
            endDate: {
              label: "1995",
              year: 1995,
              month: null
            },
            duration: "1 year",
            summary: null
          },
          {
            institution: "Nantes University",
            degree: "University Diploma of Technology (DUT)",
            location: "France",
            fieldOfStudy: "Computer Science and Software Engineering",
            startDate: null,
            endDate: {
              label: "1994",
              year: 1994,
              month: null
            },
            duration: "2 years",
            summary: null
          },
          {
            institution: "Nantes University",
            degree: "High School Diploma",
            location: "France",
            fieldOfStudy: "Biology and Mathematics",
            startDate: null,
            endDate: {
              label: "1992",
              year: 1992,
              month: null
            },
            duration: null,
            summary: null
          }
        ]
      },
      certifications: {
        title: 'Continuous learning with a focus on accessibility',
        items: [
          {
            name: "Développer des sites et des applications web accessibles",
            institution: "Access42",
            fieldOfStudy: "Accessibility",
            startDate: null,
            endDate: {
              label: "October 2024",
              year: 2024,
              month: 10
            },
            duration: null,
            summary: null,
            certificateURL: "https://certificate.bcdiploma.com/check/A5B83C3A8F1FAC493938BB27FBB0F509A0D418B9803F5D6D00BB736DDAED0EFAVEpoSTBnMjNUY0c2TUNtWEZ5MkxsWm1pU250YlVma2RpelZkdWRMTzkwU0dvcFBZ"
          }
        ]
      },
      languages: {
        title: 'Collaborating across global teams and cultures',
        items: [
          {
            name: "French",
            level: "Native"
          },
          {
            name: "English",
            level: "Fluent"
          },
          {
            name: "Spanish",
            level: "Basic"
          }
        ]
      },
    },
    contact: {
      title: "Let’s build better digital products",
      description:
        "Whether you are hiring for a permanent role, looking for contract support, or exploring a product-facing engineering need, feel free to get in touch.",
      note: "Usually replies within 24–48 hours.",
    },

    footer: {
      tagline:
        "Crafting usable, scalable, and thoughtful digital products",
    },
  },

  ui: {
    header: {
      navigation: {
        menu: {
          title: "Navigation",
          openTriggerLabel: "Open navigation menu",
          closeTriggerLabel: "Close navigation menu",
        },
        navItems: {
          about: { label: "Profile" },
          careerOverview: {
            label: "Overview",
            items: {
              impacts: { label: "Contributions" },
              works: { label: "Projects" },
              skills: { label: "Skills" },
            },
          },
          careerDetails: {
            label: "Details",
            items: {
              experiences: { label: "Experience" },
              certifications: { label: "Certifications" },
              education: { label: "Education" },
              languages: { label: "Languages" },
            },
          },
          contact: { label: "Contact" }
        }
      },
      settings: {
        menu: {
          title: "Settings",
          openTriggerLabel: "Open Settings",
          closeTriggerLabel: "Close Settings",
          languageLabel: "Language",
          colorThemeLabel: "Color Theme",
          buttonSystemLabel: "System",
          buttonLightLabel: "Light",
          buttonDarkLabel: "Dark",
        },
        language: {
          selectorTitle: "Choisir le français",
          selectorLabel: "Français"
        },
        colorTheme: {
          osThemeSelectorTitle: "Use System Color Theme",
          osThemeSelectorActiveTitle: "System Color Theme is active",
          lightThemeSelectorTitle: "Use Light Color Theme",
          lightThemeSelectorActiveTitle: "Light Color Theme is active",
          darkThemeSelectorTitle: "Use Dark Color Theme",
          darkThemeSelectorActiveTitle: "Dark Color Theme is active",
        }
      },
    },

    sections: {
      hero: {
        links: {
          toContactForm: "Get in touch",
          resumeDownload: "Download CV",
        }
      },
      careerOverview: {
        label: "Career overview",
        selectedImpact: { label: "Cisco Systems" },
        selectedWork: { label: "YunikApps" },
        skills: { label: "Skills" },
      },
      careerDetails: {
        label: "Career details",
        experiences: {
          label: "Experience",
          keyFocus: { label: "Key focus" },
          skills: { label: "Skills" }
        },
        education: { label: "Education" },
        certifications: { label: "Certifications" },
        languages: { label: "Languages" },
      },
      contact: {
        label: "Contact",
        cardLabel: "Get in touch",
        form: {
          ariaLabel: "Contact form",
          inputs: {
            locale: {
              errorMessages: {
                required: "Language is required",
              }
            },
            name: {
              label: "Name",
              placeholder: "Your name",
              errorMessages: {
                required: "Your name is required",
                min: "{MIN} characters minimum required",
                max: "{MAX} characters maximum allowed",
              }
            },
            email: {
              label: "Email",
              placeholder: "you@company.com",
              errorMessages: {
                required: "Your email is required",
                email: "Please enter a valid email address",
                min: "{MIN} characters minimum required",
                max: "{MAX} characters maximum allowed",
              }
            },
            message: {
              label: "Message",
              placeholder: "Tell me a bit about the role, project, or context.",
              errorMessages: {
                required: "A message is required",
                min: "{MIN} characters minimum required",
                max: "{MAX} characters maximum allowed",
              }
            },
            subject: {
              label: "Subject",
              placeholder: "Message subject",
              errorMessages: {
                length: "Subject must remain empty",
              }
            }
          },
          requiredFieldMessage: "Required information",
          notifications: {
            success: "Your message has been sent successfully. Thank you for contacting me!",
            validation: "Some fields need attention. Please review the form and try again.",
            sessionExpired: "This form session expired. Please try sending your message again.",
            rateLimited: "Too many attempts in a short time. Please wait a few minutes before retrying.",
            network: "I could not reach the server. Check your connection, then try again.",
            serviceUnavailable: "The message service is temporarily unavailable. Please try again later.",
            unknown: "Your message could not be sent. Please try again later.",
          },
          controls: {
            submitButton: {
              labels: {
                send: "Send message",
                sending: "Sending message...",
                done: "Message sent!",
              }
            }
          }
        }
      }
    },
    misc: {
      poweredBy: "Powered by ",
      responseTime: "Usually replies within 24–48 hours",
      scrollToTopA11yLabel: "Scroll to top",
    },
    footer: {
      copyright: (year: number, name: string) =>
        `© ${year} ${name}`,
    },
  },
};
