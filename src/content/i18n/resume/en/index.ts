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
        title: "Professional experience",
        employers: [
          {
            name: "YunikApps",
            roles: [
              {
                id: "experience-0",
                role: "Founder & Software Engineer",
                startDate: { label: "May 2024", dateTime: "2024-05" },
                endDate: { label: "Present" },
                location: "France",
                summary: [
                  "I design, develop and deploy web applications, combining front-end and backend development, UX, accessibility and automated testing.",
                  "I’m currently developing YunikFlow, building on my experience with AI-assisted software engineering and the development of AgentFlow Live and Video Session Builder."
                ],
                projectsLinkLabel: "Explore my independent projects"
              }
            ]
          },
          {
            name: "Cisco Systems",
            roles: [
              {
                id: "experience-1",
                role: "Senior Front-End Engineer / Tech Lead / Product Owner",
                startDate: { label: "July 2019", dateTime: "2019-07" },
                endDate: { label: "May 2024", dateTime: "2024-05" },
                location: "France",
                summary: [
                  "I led front-end development for two global partner search platforms, introduced React and built interfaces using JavaScript and Redux. I guided a team of up to six developers through technical decisions, code reviews and pair programming.",
                  "I also served as Product Owner for a Salesforce application managing direct partner contracts and coached a business colleague taking on the Product Owner role for the first time."
                ],
                example: {
                  title: "Developing the managed services catalogue",
                  paragraphs: [
                    "I built the catalogue and approval interfaces for Cisco Partner Managed Services Locator. Customers could find providers offering a particular service, partners could submit their offers, and Cisco reviewers could approve them or request changes."
                  ]
                }
              },
              {
                id: "experience-2",
                role: "UX Lead / Front-End Engineer",
                startDate: { label: "August 2016", dateTime: "2016-08" },
                endDate: { label: "June 2019", dateTime: "2019-06" },
                location: "France",
                summary: [
                  "I helped redesign Cisco’s Partner Self Service platform and introduced AngularJS to the development team. Partners subsequently reported that updating their company information had become easier.",
                  "I also designed and helped develop interactive dashboards that account managers used to analyse partner performance and prepare quarterly business reviews."
                ],
                example: {
                  title: "Introducing user-centred design practices",
                  paragraphs: [
                    "I created wireframes, interactive prototypes and customer journey maps to help development teams explore user needs before implementation. This included early prototypes for Cisco Partner Locator."
                  ]
                }
              },
              {
                id: "experience-3",
                role: "IT Analyst / Technical Lead",
                startDate: { label: "March 2008", dateTime: "2008-03" },
                endDate: { label: "July 2016", dateTime: "2016-07" },
                location: "France",
                summary: [
                  "I worked with business and engineering teams to define how Cisco’s partner programmes, pricing and discounting rules should be supported by its global applications.",
                  "I represented EMEA in the Global Deal Registration initiative and contributed to requirements analysis, interface design and functional testing for Cisco Commerce Workspace."
                ]
              },
              {
                id: "experience-4",
                role: "Software Engineer",
                startDate: { label: "February 2007", dateTime: "2007-02" },
                endDate: { label: "February 2008", dateTime: "2008-02" },
                location: "San Jose, California, USA",
                summary: [
                  "I relocated to Cisco’s headquarters for a one-year assignment, contributing to the design and development of the global Partner Deal Registration platform. My work included requirements analysis, interface design, Oracle PL/SQL development and coordination of application localisation."
                ]
              },
              {
                id: "experience-5",
                role: "Software Engineer",
                startDate: { label: "March 1998", dateTime: "1998-03" },
                endDate: { label: "January 2007", dateTime: "2007-01" },
                location: "France",
                summary: [
                  "I designed and developed full-stack web applications for Cisco’s business teams across EMEA, taking responsibility for several applications from requirements gathering and interface design through deployment, maintenance and support.",
                  "I automated equipment loans, invoice corrections and partner quoting processes using Java, JavaScript, Oracle and PL/SQL."
                ],
                example: {
                  title: "Configurable business rules with WebVoucher",
                  paragraphs: [
                    "I developed WebVoucher to help resellers obtain promotional discounts on demonstration equipment. I stored eligibility and discount rules in Oracle so that new promotional programmes could be introduced through configuration, without changing or redeploying the application."
                  ]
                }
              }
            ]
          }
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
            label: "Career",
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
        label: "Additional information",
        experiences: { label: "Career" },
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
