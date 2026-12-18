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
      title: "Senior Software Engineer - Web Applications & Product",
      tagline: "Web applications · Front-end · UX & accessibility · APIs & backend",
      summary:
        "I build clear, accessible web applications, from user needs through implementation and deployment. I combine strong front-end expertise in React and TypeScript with experience in backend development, APIs, UX, and product delivery. I use Codex throughout discovery, design, implementation, testing, and deployment, with hands-on review and responsibility for the result.",
      meta: [
        { type: "Location", value: "France"},
        { type: "Work type", value:"Remote or Hybrid"},
        { type: "Focus", value:"Enterprise · Product · UX-minded"},
      ],
      focus: ["Front-End Engineering", "Product Engineering", "UX/UI", "Component Architecture", "JavaScript", "TypeScript", "React", "SolidJS", "Vue", "Astro", "Design Systems", "AI-Assisted Development"],
      portraitImageAlt: "Portrait of Renaud Lapoële",
      resumePdfFileUrl: "/pdf/rlapoele_resume_web_product_en_17-Dec-2026.pdf",
      availability: {
        availableFromText: "",
        availabilityPeriodText: 'Open to opportunities',
        openToText: 'Open to permanent or contract opportunities'
      }
    },
    careerOverview: {
      snapshot: {
        title: "Web engineering, product and user experience",
        items: [
          {
            label: "Product delivery",
            description:
              "From understanding user needs to designing, building and deploying web applications",
          },
          {
            label: "Cisco Systems",
            description:
              "Long-term experience in enterprise-scale environments",
          },
          {
            label: "Technical collaboration",
            description:
              "Code reviews, developer coaching and product prioritisation",
          },
          {
            label: "React · TypeScript · APIs",
            description:
              "Front-end expertise with backend and UX experience",
          },
        ],
      },
      selectedImpact: {
        title: "A career shaped by product engineering, user experience, and business impact",
        items: [
          {
            title: "Large-scale partner platforms",
            description:
              "Led front-end and product-facing initiatives across global partner ecosystems, translating complex business requirements into usable, scalable interfaces.",
            highlights: [
              "Bridged engineering, UX, and business constraints",
              "Improved clarity and usability of complex flows",
              "Contributed across delivery, alignment, and product decisions",
            ],
          },
          {
            title: "Search platform redesign",
            description:
              "Helped rethink search experiences with a stronger focus on information architecture, usability, and implementation quality.",
            highlights: [
              "Combined UX thinking with front-end execution",
              "Worked across prototype, design, and delivery phases",
              "Focused on discoverability and reduced interaction friction",
            ],
          },
          {
            title: "Product and engineering leadership",
            description:
              "Operated at the intersection of product ownership, technical leadership, and interface design to move initiatives from ambiguity to execution.",
            highlights: [
              "Facilitated collaboration across disciplines",
              "Helped structure priorities and delivery direction",
              "Maintained attention to both user value and implementation detail",
            ],
          },
        ],
      },
      selectedWork: {
        title: "Selected projects",
        items: [
          {
            name: "Video Session Builder",
            type: "Front-End Engineering + UX & Accessibility",
            description: "A responsive application for preparing video-based career-discovery sessions, built as a recruitment exercise using a supplied mock API.",
            highlights: [
              "Designed a catalogue-to-session flow with responsive React interfaces and accessible keyboard interactions",
              "Implemented search, URL-based criteria, server-side API integration, and persistent local drafts",
              "Used AI-assisted implementation with code review, automated checks, manual browser testing, and Railway deployment"
            ],
            tags: [
              "React",
              "TypeScript",
              "Astro",
              "TanStack Query",
              "Accessibility",
              "Playwright",
              "Railway"
            ],
            repository: {
              url: "https://github.com/rlapoele/metiers360-session-builder",
              title: "Source code — Video Session Builder"
            },
            liveDemo: {
              url: "https://web-production-2e0a66.up.railway.app",
              title: "Live demo — Video Session Builder"
            }
          },
          {
            name: "AgentFlow Live",
            type: "Full-Stack TypeScript + Real-Time UI",
            description: "A service-desk workflow simulation combining a NestJS/RxJS backend with an Astro/React interface. Uses fictional data and simulated operations.",
            highlights: [
              "Built a generic NestJS/RxJS execution engine with validated workflows and isolated runs",
              "Implemented real-time tracking with sequenced Server-Sent Events, refresh restoration, and reconnect recovery",
              "Delivered a responsive interface, automated tests, and public-demo safeguards"
            ],
            tags: [
              "TypeScript",
              "NestJS",
              "React",
              "RxJS",
              "Server-Sent Events",
              "Vitest"
            ],
            repository: {
              url: "https://github.com/rlapoele/realtime-workflow-sim",
              title: "Source code — AgentFlow Live"
            },
            liveDemo: {
              url: "https://agentflowfrontend-production.up.railway.app",
              title: "Live demo — AgentFlow Live"
            }
          },
          {
            name: "AI-Assisted Development — Reusable Project Workflow",
            type: "AI-Assisted Development + Project Workflow",
            description: "A reusable Codex skill for structuring collaboration with AI agents, with documented behavioural evaluations and explicit verification limits.",
            highlights: [
              "Defined project context, scoped increments, responsibilities, reviews, and handoffs",
              "Made assumptions, human decisions, verification evidence, and limitations explicit",
              "Provided reusable guidance for new and existing projects, with documented evaluation scenarios"
            ],
            tags: [
              "Codex",
              "AI-Assisted Development",
              "Project Context",
              "Verification"
            ],
            repository: {
              url: "https://github.com/rlapoele/ai-assisted-project-workflow-skill",
              title: "Source code — AI-Assisted Development — Reusable Project Workflow"
            }
          }
        ]
      },
      skills: {
        title: "A unique blend of engineering, UX, and product expertise",
        groups: [
          {
            name: "Frontend",
            items: [
              "JavaScript",
              "TypeScript",
              "React",
              "Astro",
              "Vue.js",
              "HTML",
              "CSS",
              "Responsive UI",
            ],
          },
          {
            name: "UX / Product",
            items: [
              "UX/UI",
              "Product Thinking",
              "Requirements Analysis",
              "Information Architecture",
              "Software Specification",
              "Wireframing",
              "Prototyping",
              "Design Collaboration",
              "Accessibility"
            ],
          },
          {
            name: "Backend & Architecture",
            items: [
              "Application Architecture",
              "Data Modeling",
              "Web APIs",
              "Node.js",
            ],
          },
          {
            name: "Development & Quality",
            items: [
              "Code Review",
              "Automated Testing",
              "Manual Browser Testing",
              "AI-Assisted Development",
              "Reusable Agent Workflows",
            ],
          },
        ],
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
            "summary": "Hands-on software engineering across React interfaces and Java APIs, combining UX collaboration, technical guidance, and product ownership on global Cisco partner platforms.",
            "responsibilities": [
              "Led front-end development for two global partner-search platforms, collaborating with designers on the UX redesign and providing technical guidance to a team of 5–6 front-end and backend developers and QA staff.",
              "Defined UI architecture and development practices, and implemented React features and Java APIs with Jest and JUnit tests.",
              "Reviewed pull requests and coached developers on component design, code readability, state management, and database topics, using remote pair programming when needed.",
              "Managed backlog and priorities, facilitated technical discussions and story estimation, and aligned delivery with stakeholders while remaining hands-on with development.",
              "Designed and delivered web APIs supporting partner incentive program management.",
              "Acted as Product Owner for partner legal contract management as part of an application portfolio migration to Salesforce.",
              "Mentored a junior Product Owner on backlog management, prioritisation, user stories, and stakeholder communication."
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Front-End Engineering",
                "skills": [
                  "Front-End Development",
                  "Component Architecture",
                  "React",
                  "JavaScript",
                  "HTML",
                  "CSS",
                  "Tailwind CSS"
                ]
              },
              {
                "name": "Back-End & Data",
                "skills": [
                  "Java / Spring Boot",
                  "Web APIs",
                  "Elasticsearch",
                  "Solr",
                  "Kibana"
                ]
              },
              {
                "name": "UX & Product Design",
                "skills": [
                  "UX/UI Design"
                ]
              },
              {
                "name": "Product & Delivery",
                "skills": [
                  "Product Ownership",
                  "User Stories",
                  "Agile Methodologies"
                ]
              },
              {
                "name": "Business Analysis & Communication",
                "skills": [
                  "Requirements Analysis",
                  "Written Communication"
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
            "summary": "Front-End engineer with a strong UX leadership role, focused on improving usability, consistency, and product clarity.",
            "responsibilities": [
              "Promoted UI and UX design practices across teams, helping embed user-centered thinking into delivery and improve overall product usability.",
              "Designed and redesigned user experiences using wireframes, mockups, prototypes, and journey maps.",
              "Implemented complex user interfaces using AngularJS, leveraging prototype-driven approaches.",
              "Contributed as Front-End engineer on a business intelligence dashboard, balancing data density with usability.",
              "Developed Vue.js interfaces, including an API documentation application, and built prototypes to test concepts and inform MVP decisions.",
              "Worked closely with product owners, analysts, and developers in Lean and Agile environments."
            ],
            "keyFocus": "UX-driven Front-End development, prototyping, and cross-functional collaboration.",
            "skillGroups": [
              {
                "name": "UX & Product Design",
                "skills": [
                  "UX/UI Design",
                  "User Experience (UX)",
                  "Wireframing",
                  "Prototyping",
                  "Product Discovery",
                  "Human-Centered Design"
                ]
              },
              {
                "name": "Front-End Engineering",
                "skills": [
                  "Front-End Development",
                  "Component Architecture",
                  "Responsive Web Design",
                  "Vue.js"
                ]
              },
              {
                "name": "Leadership & Collaboration",
                "skills": [
                  "Written Communication",
                  "Cross-Functional Collaboration"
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
            "summary": "Hybrid role at the intersection of business analysis, UX design, and technical leadership.",
            "responsibilities": [
              "Gathered, analyzed, and documented business requirements for worldwide partner management platforms and pricing and discounting initiatives.",
              "Designed user interfaces and user experiences aligned with business processes and user needs, improving usability and alignment between business and IT.",
              "Authored technical specifications, functional documentation, and user manuals.",
              "Acted as technical lead or project lead on multiple initiatives, coordinating small delivery teams.",
              "Served as a key interface between business stakeholders and engineering teams."
            ],
            "keyFocus": "Requirements analysis, UX design, and translating business needs into deliverable solutions.",
            "skillGroups": [
              {
                "name": "Business Analysis & Communication",
                "skills": [
                  "Requirements Analysis",
                  "Requirements Gathering",
                  "Technical Documentation"
                ]
              },
              {
                "name": "Product & Delivery",
                "skills": [
                  "Product Ownership",
                  "User Stories",
                  "Agile Methodologies"
                ]
              },
              {
                "name": "UX & Product Design",
                "skills": [
                  "Human-Centered Design",
                  "Responsive Web Design"
                ]
              },
              {
                "name": "Leadership & Collaboration",
                "skills": [
                  "Cross-Functional Collaboration"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "Software Engineer",
            "location": "San Jose, CA, USA",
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
            "summary": null,
            "responsibilities": [
              "Contributed to a worldwide Partner Deal Registration platform, early Cisco Commerce Workspace.",
              "Gathered and documented business requirements and technical specifications.",
              "Designed user interfaces and led application localization efforts."
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Front-End Engineering",
                "skills": [
                  "Front-End Development",
                  "JavaScript",
                  "HTML",
                  "CSS"
                ]
              },
              {
                "name": "Back-End & Data",
                "skills": [
                  "Back-End Development",
                  "SQL",
                  "PL/SQL",
                  "Java"
                ]
              },
              {
                "name": "Business Analysis & Communication",
                "skills": [
                  "Technical Documentation",
                  "Requirements Gathering",
                  "Requirements Analysis"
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
            "summary": null,
            "responsibilities": [
              "Designed, implemented, and supported full-stack web applications for logistics, marketing, e-learning, finance, and channel organizations across EMEA.",
              "Worked across Front-End and Back-End layers using Java, JavaScript, HTML, CSS, and Oracle technologies."
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Front-End Engineering",
                "skills": [
                  "Front-End Development",
                  "JavaScript",
                  "HTML",
                  "CSS"
                ]
              },
              {
                "name": "Back-End & Data",
                "skills": [
                  "Back-End Development",
                  "Data Modeling",
                  "SQL",
                  "PL/SQL",
                  "Java",
                  "Oracle Web Application Technologies"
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
              snapshot: { label: "Highlights" },
              impacts: { label: "Impact" },
              works: { label: "Work" },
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
          toContactForm: "Start a conversation",
          resumeDownload: "Download Resume",
        }
      },
      careerOverview: {
        label: "Career overview",
        snapshot: { label: "Highlights" },
        selectedImpact: { label: "Selected impact" },
        selectedWork: { label: "Selected work"},
        skills: { label: "Skills & stack" },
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
