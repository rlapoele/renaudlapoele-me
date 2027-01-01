import type { ResumeType } from "@content/i18n/resume/Types.ts";

export const resumeFR: ResumeType = {
  data: {
    personal: {
      firstName: "Renaud",
      lastName: "Lapoële",
      fullName: "Renaud Lapoële",
      location: "France",
      workStyle: "Hybride ou télétravail",
      availability: "Ouvert à de nouvelles opportunités",
      languages: ["Français (natif)", "Anglais (courant)", "Espagnol (notions)"],
      yearsExperience: 25,
    },
  },

  content: {
    pageMetadata: {
      title: "Renaud Lapoële | Ingénieur logiciel senior",
      description: "Ingénieur logiciel senior en France, spécialisé en développement web accessible avec React et TypeScript. Expertise en UX, front-end, API et services backend.",
      openGraph: {
        type: "website",
        title: "Renaud Lapoële | Ingénieur logiciel senior",
        description: "Ingénieur logiciel senior en France, spécialisé en développement web accessible avec React et TypeScript. Expertise en UX, front-end, API et services backend.",
        url: "https://renaudlapoele.me/fr",
        image: {
          url: "https://renaudlapoele.me/images/og/og-image-renaud-lapoele-fr.jpg",
          secureUrl: "https://renaudlapoele.me/images/og/og-image-renaud-lapoele-fr.jpg",
          alt: "Renaud Lapoële — Ingénieur logiciel senior, Applications web & Produit. Front-end, API, backend, UX et accessibilité.",
          width: "1200",
          height: "630",
          type: "image/jpeg",
        },
        locale: "fr_FR",
        alternateLocale: "en_GB",
      },
      jsonLdSchema: {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": "https://renaudlapoele.me/fr#profilepage",
        "url": "https://renaudlapoele.me/fr",
        "name": "Renaud Lapoële | Ingénieur logiciel senior",
        "inLanguage": "fr-FR",
        "mainEntity": {
          "@type": "Person",
          "@id": "https://renaudlapoele.me/#person",
          "name": "Renaud Lapoële",
          "url": "https://renaudlapoele.me",
          "image": "https://renaudlapoele.me/images/hero/renaud-hero-desktop.jpg",
          "jobTitle": "Ingénieur logiciel senior - Applications web & Produit",
          "description": "Ingénieur logiciel senior en France, spécialisé en développement web accessible avec React et TypeScript. Expertise en UX, front-end, API et services backend.",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "FR"
          },
          "knowsLanguage": [
            "fr-FR",
            "en-GB"
          ],
          "knowsAbout": [
            "Ingénierie Front-End",
            "TypeScript",
            "JavaScript",
            "Astro",
            "Tailwind CSS",
            "SolidJS",
            "React",
            "Node.js",
            "UX Design",
            "UI Design",
            "Ingénierie Produit",
            "Accessibilité numérique",
            "WCAG",
            "Design Systems",
            "Développement assisté par IA",
            "Codex",
            "Développement backend",
            "API web",
            "Vue.js",
            "Modélisation de données",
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
      title: "Ingénieur logiciel senior – Applications web & Produit",
      tagline: [
        "Front-end · UX et accessibilité",
        "API et back-end · Leadership technique"
      ],
      summary: [
        "Je conçois et développe des applications web accessibles qui simplifient des processus métier complexes. Chez Cisco, j’ai piloté le développement front-end de deux plateformes mondiales de recherche de partenaires. Avec les designers UX, j’ai conçu et développé en React des interfaces permettant aux clients de comparer les partenaires selon leurs expertises, leurs services et leur localisation.",
        "Dans le cadre de mon activité indépendante chez YunikApps, je développe actuellement YunikFlow pour aider les équipes à reprendre le fil de leurs projets entre les sessions de développement assisté par IA, en conservant les exigences, les décisions techniques et les raisons qui les ont motivées."
      ],
      locationAndWorkStyle: "Angers, France · Télétravail ou hybride",
      availability: "Ouvert aux CDI, aux CDD et aux missions freelance",
      portraitImageAlt: "Portrait de Renaud Lapoële",
      resumePdfFileUrl: "/pdf/rlapoele_resume_web_product_fr_np_01-Jan-2027.pdf",
    },
    careerOverview: {
      selectedImpact: {
        title: "Contributions marquantes",
        items: [
          {
            title: "Cisco Partner Locator — Simplifier la recherche de partenaires",
            description: "Une première refonte avait réduit une interface de recherche complexe à un seul champ. Les clients devaient toutefois connaître les qualifications de Cisco. Avec les designers UX, j’ai recentré la recherche sur les rôles et les compétences des partenaires, une refonte qui s’est accompagnée d’une satisfaction accrue des clients et des partenaires, selon les enquêtes réalisées par Cisco.",
            detailsTitle: "Intégrer React à une application Java existante",
            details: [
              "J’ai introduit React au sein de l’équipe et développé les nouvelles interfaces en JavaScript. J’ai adapté l’application Java existante pour servir les interfaces React et automatisé le build front-end avec Maven.",
              "J’ai également préservé les liens provenant des sites de Cisco afin que les clients puissent poursuivre leur recherche avec certains critères déjà renseignés, comme le pays et le domaine d’expertise."
            ],
          },
          {
            title: "Concevoir des bases applicatives réutilisables",
            description: "J’ai développé des kits de démarrage AngularJS et Vue.js pour fournir aux équipes un socle commun pour leurs nouvelles applications métier, avec des composants d’interface réutilisables, des styles cohérents et une automatisation du build.",
            detailsTitle: "Architecture de composants et partage de connaissances",
            details: [
              "J’ai intégré les recommandations graphiques de Cisco à ces kits et animé des présentations techniques sur l’architecture de composants, l’organisation des feuilles de style CSS et les design tokens.",
              "En parallèle, j’ai développé de ma propre initiative un framework CSS modulaire pour explorer la création d’utilitaires de style réutilisables, de mises en page responsives et la génération automatique de guides de style."
            ],
          },
          {
            title: "Rendre les équipes financières autonomes dans la correction des factures",
            description: "J’ai conçu et développé une application permettant aux équipes financières de Cisco de corriger les montants de taxe sur les factures déjà émises, sans solliciter un développeur pour chaque ajustement.",
            detailsTitle: "De l’analyse des besoins à l’intégration avec Oracle ERP",
            details: [
              "J’ai travaillé directement avec les équipes financières pour définir les besoins, conçu l’interface et développé le front-end et le back-end de l’application.",
              "Les utilisateurs pouvaient créer des avoirs et des notes de débit, synchronisés avec Oracle ERP grâce à une intégration que j’ai développée en PL/SQL. J’ai également mis en place des contrôles de validation et résolu des problèmes d’arrondi en JavaScript."
            ],
          },
          {
            title: "Concilier les règles de tarification et de remise à l’échelle mondiale",
            description: "Dans le cadre de l’initiative Global Deal Registration de Cisco, j’ai représenté la région EMEA et consolidé les besoins des quatre régions commerciales pour contribuer à la définition d’un modèle commun de tarification et de remise applicable aux partenaires.",
            detailsTitle: "Ateliers internationaux et formalisation de règles métier complexes",
            details: [
              "J’ai organisé et animé des ateliers en Europe, aux États-Unis et à Singapour avec des membres de la direction et des responsables de programmes afin de concilier les priorités des différentes régions.",
              "L’un des enjeux consistait à déterminer comment plusieurs programmes d’incitation commerciale pouvaient s’appliquer à une même ligne de devis. J’ai traduit les critères d’éligibilité, les règles de compatibilité entre programmes et les mécanismes de cumul et de plafonnement des remises en spécifications fonctionnelles."
            ],
          },
        ],
      },
      selectedWork: {
        title: "Projets indépendants",
        gallery: {
          open: "Voir les captures",
          close: "Fermer la galerie",
          previous: "Capture précédente",
          next: "Capture suivante",
          screenshot: "Capture",
          of: "sur",
          fullSize: "Taille réelle",
          newTab: "nouvel onglet"
        },
        items: [
          {
            name: "YunikFlow",
            status: "En cours de développement",
            description: [
              "Des décisions importantes peuvent se perdre dans les conversations avec une IA. Il devient alors difficile de comprendre pourquoi une fonctionnalité a été conçue d’une certaine manière ou ce qu’il reste à réaliser.",
              "Je développe YunikFlow pour aider les équipes à conserver leurs exigences, leurs décisions techniques et les résultats de leurs vérifications dans des fichiers qu’elles maîtrisent, indépendamment du fournisseur d’IA utilisé."
            ],
            detailsTitle: "Préserver les connaissances d’un projet entre les sessions de développement",
            details: [
              "Je conçois un protocole qui relie les exigences produit, les décisions techniques, les tâches de développement et les résultats des vérifications.",
              "Les développeurs et les agents IA peuvent s’appuyer sur ces informations pour reprendre le travail, comprendre les décisions précédentes et identifier les questions en suspens. La documentation reste consultable et modifiable sans assistant IA.",
              "J’évalue cette approche sur des projets indépendants et la fais évoluer au fil de son utilisation."
            ],
          },
          {
            name: "AgentFlow Live",
            description: [
              "J’ai développé une application full-stack qui simule des processus de support informatique, comme l’intégration d’un nouveau collaborateur ou l’attribution de droits d’accès à une application.",
              "Les utilisateurs peuvent suivre chaque opération en temps réel, consulter les journaux d’exécution et reprendre le suivi après une actualisation de la page ou une interruption de connexion."
            ],
            note: "Les données et les opérations sont fictives.",
            screenshots: [
              {
                src: "/images/projects/agentflow-live.png",
                alt: "Deux étapes sur cinq sont terminées. La réservation d’un ordinateur portable est en cours, deux étapes sont en attente et le journal récapitule les vérifications effectuées.",
                caption: "Suivre l’intégration simulée d’un collaborateur à mesure que les étapes s’enchaînent et que le journal se met à jour."
              },
              {
                src: "/images/projects/agentflow-live-access.png",
                alt: "Les trois premières étapes ont réussi. Faute de licence Figma Editor disponible dans la simulation, l’attribution de l’accès a échoué et l’étape de notification a été ignorée.",
                caption: "Identifier pourquoi une demande d’accès approuvée nécessite encore une intervention manuelle."
              },
              {
                src: "/images/projects/agentflow-live-mobile.png",
                alt: "Les cinq étapes ont réussi en 15 secondes. Sous la barre de progression, le volet de la demande est replié et les deux premiers résultats sont visibles.",
                caption: "Vérifier sur smartphone le résultat de l’intégration et consulter le détail de chaque étape."
              }
            ],
            detailsTitle: "Exécution en temps réel et gestion des reconnexions",
            details: [
              "J’ai développé en TypeScript un moteur de workflows avec NestJS et RxJS, intégrant la validation des scénarios, l’isolation des exécutions et des tests automatisés.",
              "L’interface React reçoit les mises à jour en temps réel via Server-Sent Events. J’ai mis en place un mécanisme de séquencement des événements et de restauration de l’état pour permettre la reprise du suivi après une reconnexion.",
              "J’ai également conçu le journal d’exécution pour suspendre le défilement automatique lorsque l’utilisateur consulte des événements antérieurs."
            ],
            tags: ["TypeScript", "React", "NestJS", "RxJS", "Server-Sent Events"],
            liveDemo: {
              url: "https://agentflowfrontend-production.up.railway.app",
              title: "Démo en ligne"
            },
            repository: {
              url: "https://github.com/rlapoele/realtime-workflow-sim",
              title: "Code source"
            }
          },
          {
            name: "Video Session Builder",
            description: [
              "J’ai conçu et développé une application responsive qui aide les enseignants et les conseillers d’orientation à préparer des séances de découverte des métiers à partir de vidéos.",
              "Les utilisateurs peuvent rechercher des vidéos dans un catalogue, les sélectionner, organiser leur ordre de lecture et reprendre une séance en cours de préparation sans perdre leur travail."
            ],
            note: "Application réalisée dans le cadre d’un exercice de recrutement, à partir d’une API simulée fournie.",
            screenshots: [
              {
                src: "/images/projects/video-session-builder.png",
                alt: "Les filtres « Omar » et « Pico 4 » donnent neuf résultats. Le volet « Ma séance » affiche deux vidéos, une durée totale de 10 min 13 s et les commandes de réorganisation et de suppression.",
                caption: "Filtrer le catalogue et organiser les vidéos tout en gardant la séance sous les yeux."
              },
              {
                src: "/images/projects/video-session-builder-details.png",
                alt: "Un volet latéral présente une vidéo sur le métier de jardinier, sa durée, le public conseillé et quatre casques VR compatibles. Le bouton d’ajout figure en bas du volet.",
                caption: "Vérifier qu’une vidéo convient au public et au matériel disponible avant de l’ajouter à la séance."
              },
              {
                src: "/images/projects/video-session-builder-mobile.png",
                alt: "La séance « Atelier découverte des métiers » présente d’abord le métier de jardinier, puis celui de pâtissier tourier. Un message confirme la compatibilité des deux vidéos avec le Pico 4.",
                caption: "Nommer la séance, vérifier la compatibilité du casque et contrôler l’ordre de lecture avant l’enregistrement."
              }
            ],
            detailsTitle: "Accessibilité des interactions et conservation des brouillons",
            details: [
              "J’ai développé l’interface avec React et TypeScript, intégré l’API du catalogue côté serveur et conservé les critères de recherche dans l’URL.",
              "J’ai conçu les interactions au clavier et sur écran tactile pour organiser les vidéos, en veillant notamment à la gestion du focus après le retrait d’un élément.",
              "Les brouillons sont enregistrés localement et synchronisés entre les onglets du navigateur. J’ai associé tests automatisés, vérifications manuelles dans le navigateur et contrôles d’accessibilité."
            ],
            tags: ["React", "TypeScript", "Astro", "TanStack Query", "Playwright"],
            liveDemo: {
              url: "https://web-production-2e0a66.up.railway.app",
              title: "Démo en ligne"
            },
            repository: {
              url: "https://github.com/rlapoele/metiers360-session-builder",
              title: "Code source"
            }
          }
        ],
        engineeringPractices: {
          title: "Ma pratique du développement assisté par IA",
          description: "J’utilise des assistants IA lors des phases de spécification, de conception, de développement et de test. J’examine les solutions proposées, remets en question les hypothèses et vérifie le logiciel produit par des revues de code, des tests automatisés et des contrôles manuels. Je conserve la responsabilité des décisions techniques, de la qualité et de la livraison.",
          workflow: {
            url: "https://github.com/rlapoele/ai-assisted-project-workflow-skill",
            title: "Découvrir mon workflow de développement assisté par IA"
          }
        }
      },
      skills: {
        title: "Technologies et pratiques",
        groups: [
          {
            name: "Développement front-end",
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
              "architecture de composants",
              "design systems"
            ]
          },
          {
            name: "Produit et UX",
            items: [
              "Pilotage produit",
              "analyse des besoins",
              "modélisation des règles métier",
              "architecture de l’information",
              "maquettage",
              "prototypage",
              "spécifications fonctionnelles"
            ]
          },
          {
            name: "Accessibilité numérique",
            items: [
              "HTML sémantique",
              "navigation au clavier",
              "gestion du focus",
              "pratiques WCAG et RGAA"
            ]
          },
          {
            name: "Back-end et données",
            items: [
              "Node.js",
              "API REST",
              "modélisation des données",
              "Java",
              "SQL",
              "PL/SQL",
              "Oracle",
              "intégration ERP"
            ]
          },
          {
            name: "Leadership technique",
            items: [
              "Choix techniques",
              "accompagnement des développeurs",
              "revues de code",
              "programmation en binôme",
              "animation d’ateliers"
            ]
          },
          {
            name: "Tests et livraison",
            items: [
              "Tests automatisés",
              "tests manuels dans le navigateur",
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
        title: "Expérience professionnelle",
        employers: [
          {
            name: "YunikApps",
            roles: [
              {
                id: "experience-0",
                role: "Fondateur et ingénieur logiciel",
                startDate: { label: "Mai 2024", dateTime: "2024-05" },
                endDate: { label: "Aujourd’hui" },
                location: "France",
                summary: [
                  "Je conçois, développe et déploie des applications web en associant développement front-end et back-end, UX, accessibilité et tests automatisés.",
                  "Je développe actuellement YunikFlow, en m’appuyant sur mon expérience du développement assisté par IA et sur la réalisation d’AgentFlow Live et de Video Session Builder."
                ],
                projectsLinkLabel: "Découvrir mes projets indépendants"
              }
            ]
          },
          {
            name: "Cisco Systems",
            roles: [
              {
                id: "experience-1",
                role: "Ingénieur front-end senior / Tech Lead / Product Owner",
                startDate: { label: "Juillet 2019", dateTime: "2019-07" },
                endDate: { label: "Mai 2024", dateTime: "2024-05" },
                location: "France",
                summary: [
                  "J’ai piloté le développement front-end de deux plateformes mondiales de recherche de partenaires, introduit React et développé des interfaces en JavaScript avec Redux. J’ai accompagné une équipe comptant jusqu’à six développeurs dans les choix techniques, les revues de code et le travail en binôme.",
                  "J’ai également assuré le rôle de Product Owner d’une application Salesforce de gestion des contrats des partenaires directs et accompagné un collègue métier dans sa première prise de fonction en tant que Product Owner."
                ],
                example: {
                  title: "Développement du catalogue de services managés",
                  paragraphs: [
                    "J’ai développé les interfaces du catalogue et du circuit de validation de Cisco Partner Managed Services Locator. Les clients pouvaient rechercher des prestataires proposant un service précis, les partenaires soumettre leurs offres et les équipes Cisco les approuver ou demander des modifications."
                  ]
                }
              },
              {
                id: "experience-2",
                role: "UX Lead / Ingénieur front-end",
                startDate: { label: "Août 2016", dateTime: "2016-08" },
                endDate: { label: "Juin 2019", dateTime: "2019-06" },
                location: "France",
                summary: [
                  "J’ai contribué à la refonte de la plateforme Partner Self Service de Cisco et introduit AngularJS auprès de l’équipe de développement. Les partenaires ont ensuite souligné la facilité de mise à jour des informations de leur entreprise.",
                  "J’ai également conçu des tableaux de bord interactifs et participé à leur développement pour permettre aux responsables de comptes d’analyser les performances des partenaires et de préparer leurs revues commerciales trimestrielles."
                ],
                example: {
                  title: "Introduction de pratiques de conception centrée utilisateur",
                  paragraphs: [
                    "J’ai réalisé des maquettes, des prototypes interactifs et des cartographies de parcours utilisateurs pour aider les équipes de développement à mieux comprendre les besoins avant la réalisation des applications. J’ai notamment conçu les premiers prototypes de Cisco Partner Locator."
                  ]
                }
              },
              {
                id: "experience-3",
                role: "Analyste IT / Tech Lead",
                startDate: { label: "Mars 2008", dateTime: "2008-03" },
                endDate: { label: "Juillet 2016", dateTime: "2016-07" },
                location: "France",
                summary: [
                  "J’ai travaillé avec les équipes métier et techniques pour définir la manière dont les applications mondiales de Cisco devaient prendre en compte les programmes partenaires et les règles de tarification et de remise.",
                  "J’ai représenté la région EMEA dans le cadre de l’initiative Global Deal Registration et contribué à l’analyse des besoins, à la conception des interfaces et aux tests fonctionnels de Cisco Commerce Workspace."
                ]
              },
              {
                id: "experience-4",
                role: "Ingénieur logiciel",
                startDate: { label: "Février 2007", dateTime: "2007-02" },
                endDate: { label: "Février 2008", dateTime: "2008-02" },
                location: "San José, Californie, États-Unis",
                summary: [
                  "Lors d’une mission d’un an au siège de Cisco, j’ai contribué à la conception et au développement de la plateforme mondiale Partner Deal Registration. Mes responsabilités couvraient l’analyse des besoins, la conception des interfaces, le développement en PL/SQL sous Oracle et la coordination de la localisation de l’application."
                ]
              },
              {
                id: "experience-5",
                role: "Ingénieur logiciel",
                startDate: { label: "Mars 1998", dateTime: "1998-03" },
                endDate: { label: "Janvier 2007", dateTime: "2007-01" },
                location: "France",
                summary: [
                  "J’ai conçu et développé des applications web full-stack pour les équipes métier de Cisco dans la région EMEA, en prenant en charge plusieurs applications depuis le recueil des besoins et la conception des interfaces jusqu’au déploiement, à la maintenance et au support.",
                  "J’ai automatisé des processus de prêt de matériel, de régularisation de factures et d’établissement de devis partenaires en utilisant Java, JavaScript, Oracle et PL/SQL."
                ],
                example: {
                  title: "Des règles métier configurables avec WebVoucher",
                  paragraphs: [
                    "J’ai développé WebVoucher pour permettre aux revendeurs de bénéficier de remises promotionnelles sur le matériel de démonstration. J’ai enregistré les règles d’éligibilité et de remise dans Oracle afin de pouvoir introduire de nouveaux programmes promotionnels par simple paramétrage, sans modifier ni redéployer l’application."
                  ]
                }
              }
            ]
          }
        ]
      },
      educationDegrees: {
        title: 'Des bases solides en informatique et en génie logiciel',
        items: [
          {
            institution: "Université de Nantes",
            degree: "Maîtrise",
            location: "France",
            fieldOfStudy: "Informatique et Génie Logiciel",
            startDate: null,
            endDate: {
              label: "1996",
              year: 1996,
              month: null
            },
            duration: "1 an",
            summary: null
          },
          {
            institution: "Université de Nantes",
            degree: "Licence",
            location: "France",
            fieldOfStudy: "Informatique et Génie Logiciel",
            startDate: null,
            endDate: {
              label: "1995",
              year: 1995,
              month: null
            },
            duration: "1 an",
            summary: null
          },
          {
            institution: "Université de Nantes",
            degree: "Diplôme Universitaire de Technologie (DUT)",
            location: "France",
            fieldOfStudy: "Informatique et Génie Logiciel",
            startDate: null,
            endDate: {
              label: "1994",
              year: 1994,
              month: null
            },
            duration: "2 ans",
            summary: null
          },
          {
            institution: "Université de Nantes",
            degree: "Baccalauréat",
            location: "France",
            fieldOfStudy: "Biologie et Mathématiques",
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
        title: 'Une démarche d’apprentissage continu tournée vers l’accessibilité',
        items: [
          {
            name: "Développer des sites et des applications web accessibles",
            institution: "Access42",
            fieldOfStudy: "Accessibilité",
            startDate: null,
            endDate: {
              label: "Octobre 2024",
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
        title: 'Collaborer efficacement dans des environnements internationaux',
        items: [
          {
            name: "Français",
            level: "Natif"
          },
          {
            name: "Anglais",
            level: "Courant"
          },
          {
            name: "Espagnol",
            level: "Notions"
          }
        ]
      },
    },
    contact: {
      title:
        "Construisons de meilleurs produits numériques",
      description:
        "Que ce soit pour un poste permanent, une mission freelance ou un besoin spécifique en ingénierie orienté produit, n’hésitez pas à me contacter.",
      note: "Réponse généralement sous 24 à 48 heures.",
    },

    footer: {
      tagline:
        "Concevoir des produits numériques utiles, utilisables et durables",
    },
  },

  ui: {
    header: {
      navigation: {
        menu: {
          title: "Navigation",
          openTriggerLabel: "Ouvrir le menu de navigation",
          closeTriggerLabel: "Fermer le menu de navigation",
        },
        navItems: {
          about: { label: "Profil" },
          careerOverview: {
            label: "Aperçu",
            items: {
              impacts: { label: "Contributions" },
              works: { label: "Projets" },
              skills: { label: "Compétences" },
            },
          },
          careerDetails: {
            label: "Parcours",
            items: {
              experiences: { label: "Expérience" },
              education: { label: "Formation" },
              certifications: { label: "Certifications" },
              languages: { label: "Langues" },
            },
          },
          contact: { label: "Contact" }
        }
      },
      settings: {
        menu: {
          title: "Paramétrage",
          openTriggerLabel: "Ouvrir le menu de paramétrage",
          closeTriggerLabel: "Fermer le menu de paramétrage",
          languageLabel: "Langage",
          colorThemeLabel: "Thème Couleur",
          buttonSystemLabel: "Système",
          buttonLightLabel: "Clair",
          buttonDarkLabel: "Sombre",
        },
        language: {
          selectorTitle: "Choose English",
          selectorLabel: "English"
        },
        colorTheme: {
          osThemeSelectorTitle: "Utiliser le thème couleurs système",
          osThemeSelectorActiveTitle: "Le thème couleurs système est actif",
          lightThemeSelectorTitle: "Utiliser le thème couleurs claires",
          lightThemeSelectorActiveTitle: "Le thème couleurs claires est actif",
          darkThemeSelectorTitle: "Utiliser le thème couleurs sombres",
          darkThemeSelectorActiveTitle: "Le thème couleurs sombres est actif",
        }
      },
    },

    sections: {
      hero: {
        links: {
          toContactForm: "Me contacter",
          resumeDownload: "Télécharger mon CV",
        }
      },
      careerOverview: {
        label: "Aperçu de la carrière",
        selectedImpact: { label: "Cisco Systems" },
        selectedWork: { label: "YunikApps" },
        skills: { label: "Compétences" },
      },
      careerDetails: {
        label: "Informations complémentaires",
        experiences: { label: "Parcours" },
        certifications: { label: "Certifications" },
        education: { label: "Formation" },
        languages: { label: "Langues" },
      },
      contact: {
        label: "Contact",
        cardLabel: "Contactez-moi",
        form: {
          ariaLabel: "Formulaire de contact",
          inputs: {
            locale: {
              errorMessages: {
                required: "Le langage est requis",
              }
            },
            name: {
              label: "Nom",
              placeholder: "Votre nom",
              errorMessages: {
                required: "Votre nom est requis",
                min: "{MIN} caractères minimum sont requis",
                max: "{MAX} caractères maximum sont acceptés",
              }
            },
            email: {
              label: "Email",
              placeholder: "vous@entreprise.com",
              errorMessages: {
                required: "Votre email est nécessaire",
                email: "Merci d'indiquer une adresse mail valide",
                min: "{MIN} caractères minimum sont requis",
                max: "{MAX} caractères maximum sont acceptés",
              }
            },
            message: {
              label: "Message",
              placeholder: "Décrivez brièvement le contexte, le poste ou le projet.",
              errorMessages: {
                required: "Un message est obligatoire",
                min: "{MIN} caractères minimum sont requis",
                max: "{MAX} caractères maximum sont acceptés"
              }
            },
            subject: {
              label: "Sujet",
              placeholder: "Sujet du message",
              errorMessages: {
                length: "Le sujet doit rester vide",
              }
            }
          },
          requiredFieldMessage: "Information requise",
          notifications: {
            success: "Votre message a bien été envoyé. Merci de m'avoir contacté!",
            validation: "Certains champs demandent votre attention. Vérifiez le formulaire puis réessayez.",
            sessionExpired: "Cette session de formulaire a expiré. Merci de renvoyer votre message.",
            rateLimited: "Trop de tentatives en peu de temps. Merci d'attendre quelques minutes avant de réessayer.",
            network: "Le serveur est momentanément inaccessible. Vérifiez votre connexion, puis réessayez.",
            serviceUnavailable: "Le service d'envoi est temporairement indisponible. Merci de réessayer plus tard.",
            unknown: "Votre message n'a pas pu être envoyé. Merci de réessayer plus tard.",
          },
          controls: {
            submitButton: {
              labels: {
                send: "Envoyer votre message",
                sending: "Envoi en cours...",
                done: "Message envoyé!",
              }
            }
          }
        }
      },
    },
    misc: {
      poweredBy: "Propulsé par ",
      responseTime: "Réponse sous 24 à 48 heures",
      scrollToTopA11yLabel: "Retour en haut de la page",
    },
    footer: {
      copyright: (year: number, name: string) =>
        `© ${year} ${name}`,
    },
  },
};
