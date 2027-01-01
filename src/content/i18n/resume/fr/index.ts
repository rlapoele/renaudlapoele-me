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
        title: 'Un parcours à la croisée de l’ingénierie, de l’UX et du produit',
        items: [
          {
            "company": "YunikApps",
            "role": "Fondateur | Développement indépendant de logiciels et de produits",
            "location": "France",
            "startDate": {
              "label": "Mai 2024",
              "year": 2024,
              "month": 5
            },
            "endDate": {
              "label": "Aujourd’hui",
              "year": null,
              "month": null
            },
            "duration": null,
            "summary": "Développement indépendant de logiciels et de produits, associant pratique du développement, UX, accessibilité et livraison assistée par IA.",
            responsibilities: [
              "Développement et déploiement de Video Session Builder, un exercice de recrutement avec une interface React responsive, une intégration API côté serveur, un brouillon local persistant et des critères de recherche dans l’URL.",
              "Développement et déploiement d’AgentFlow Live avec un backend NestJS/RxJS et une interface Astro/React : suivi en temps réel, récupération après reconnexion et tests automatisés.",
              "Création de skills réutilisables pour la collaboration avec des agents IA et l’implémentation front-end : contexte, incréments délimités, revue, accessibilité, vérification et passation.",
              "Utilisation de Codex du cadrage au déploiement, avec revue des résultats, remise en question des propositions et ajustements manuels du code et de l’interface.",
              "Poursuite du développement de Product Engineering Workbench et mise en pratique de l’accessibilité à la suite de la formation et certification Access42.",
              "Conseil bénévole ponctuel sur le web, l’UX et le développement produit."
            ],
            keyFocus: null,
            skillGroups: [
              {
                name: "Développement web",
                skills: [
                  "Développement Front-End",
                  "Architecture par Composants",
                  "TypeScript",
                  "React",
                  "Astro",
                  "Tailwind CSS",
                  "Node.js",
                  "Tests automatis\u00e9s",
                  "SolidJS"
                ]
              },
              {
                name: "Conception Produit & Accessibilité",
                skills: [
                  "Spécifications",
                  "Prototypage",
                  "Accessibilité Web",
                  "Conception Inclusive",
                  "Pratiques d’accessibilité WCAG / RGAA"
                ]
              },
              {
                name: "Workflows produit assistés par l’IA",
                skills: [
                  "Développement assisté par l’IA",
                  "Codex",
                  "ChatGPT",
                  "Consignes réutilisables pour les agents IA",
                  "Préparation du contexte projet"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "Ingénieur Front-End senior / Tech Lead / Product Owner",
            "location": "France",
            "startDate": {
              "label": "Juillet 2019",
              "year": 2019,
              "month": 7
            },
            "endDate": {
              "label": "Mai 2024",
              "year": 2024,
              "month": 5
            },
            "duration": null,
            "summary": "J’ai piloté le développement front-end de deux plateformes mondiales de recherche de partenaires et assuré le rôle de Product Owner pour une application Salesforce de gestion des contrats des partenaires directs.",
            "responsibilities": [
              {
                "title": "Cisco Partner Locator",
                "details": "Après une première refonte, un seul champ de recherche suffisait, mais les clients devaient encore connaître les qualifications Cisco. Avec les designers UX, j’ai repensé la recherche autour des rôles et niveaux des partenaires. Les clients pouvaient comparer les prestataires par expertise, services et zone géographique. Les enquêtes suivantes ont montré une nette amélioration de la satisfaction des clients et des partenaires."
              },
              {
                "title": "Cisco Partner Managed Services Locator",
                "details": "Les clients pouvaient partir d’un service managé précis pour trouver les prestataires qui le proposaient. J’ai développé en React et Redux les interfaces du catalogue et du circuit de validation. Les partenaires pouvaient soumettre leurs offres et les équipes Cisco les approuver ou demander des modifications."
              },
              {
                "title": "Pilotage technique",
                "details": "J’ai introduit React, adapté l’application Java pour préserver les liens depuis le site Cisco et automatisé le build front-end avec Maven. Un autre développeur a pris en charge la migration de Solr vers Elasticsearch. J’ai fixé les priorités selon les besoins métier et accompagné les développeurs par des revues de code et du travail en binôme. L’équipe a compté jusqu’à six développeurs sur les deux plateformes."
              },
              {
                "title": "Salesforce · Contrats des partenaires directs",
                "details": "Avec un spécialiste des contrats, j’ai analysé les règles qui déterminaient la classification des partenaires. Je les ai traduites en user stories dans Jira, reliées aux epics de Jira Align. Après avoir assuré seul le rôle de Product Owner, je me suis concentré sur le volet technique tout en accompagnant un Product Owner métier débutant au fil de plusieurs mises en production."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Développement front-end",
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
                "name": "Back-end et API",
                "skills": [
                  "Java",
                  "API REST"
                ]
              },
              {
                "name": "Tests et build",
                "skills": [
                  "Jest",
                  "JUnit",
                  "Maven",
                  "Jenkins"
                ]
              },
              {
                "name": "Conception et pilotage",
                "skills": [
                  "Architecture UI",
                  "UX",
                  "Leadership technique",
                  "Product Ownership"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "UX Lead / Ingénieur Front-End",
            "location": "France",
            "startDate": {
              "label": "Août 2016",
              "year": 2016,
              "month": 8
            },
            "endDate": {
              "label": "Juin 2019",
              "year": 2019,
              "month": 6
            },
            "duration": null,
            "summary": "J’ai associé développement front-end et pilotage de la conception UX sur plusieurs applications destinées aux partenaires Cisco. J’ai conçu des interfaces métier, développé des bases applicatives réutilisables et accompagné les équipes dans l’intégration de pratiques de conception centrées utilisateur.",
            "responsibilities": [
              {
                "title": "Partner Self Service",
                "details": "Cette plateforme mondiale permettait aux partenaires Cisco de gérer les informations de leur entreprise, leurs implantations et les responsabilités liées à l’administration de leurs données. L’application reposait sur des modèles de pages web peu adaptés aux interactions complexes d’une application métier. Les difficultés d’utilisation relevées dans les enquêtes auprès des partenaires ont motivé sa refonte.\n\nJ’ai contribué à la refonte UX/UI, conçu des maquettes et introduit AngularJS au sein de l’équipe de développement. J’ai également participé au développement front-end, aux tests et à la rédaction du guide utilisateur.\n\nLes retours des partenaires après la refonte ont été très positifs, notamment concernant la facilité de mise à jour des informations de leur entreprise."
              },
              {
                "title": "Tableaux de bord de performance des partenaires",
                "details": "J’ai contribué à une application décisionnelle permettant aux responsables de comptes Cisco d’analyser les performances de leurs partenaires et de préparer leurs revues commerciales trimestrielles.\n\nEn collaboration directe avec le responsable métier du projet, j’ai conçu les maquettes des tableaux de bord et participé au développement d’interfaces Angular présentant les performances commerciales par région, technologie et architecture produit. L’un des principaux enjeux de conception consistait à faciliter l’exploration, la compréhension et la comparaison de données métier particulièrement denses."
              },
              {
                "title": "Pilotage UX et kits de démarrage d’applications",
                "details": "J’ai encouragé l’adoption de pratiques de conception centrées utilisateur auprès de plusieurs équipes de développement, à travers la réalisation de maquettes, de prototypes interactifs et de parcours utilisateurs. J’ai notamment travaillé sur les premières versions de l’interface de Cisco Partner Locator.\n\nJ’ai développé des kits de démarrage d’applications AngularJS et Vue.js intégrant des structures applicatives réutilisables, des composants d’interface communs, les recommandations graphiques de Cisco et des outils d’automatisation du build.\n\nJ’ai également préparé et animé des présentations techniques sur l’architecture de composants, l’organisation des feuilles de style CSS, les design tokens et les pratiques de développement front-end."
              },
              {
                "title": "Frameworks UI et exploration des design systems",
                "details": "En parallèle de mes missions, j’ai développé de ma propre initiative UIX, un framework CSS modulaire destiné à explorer des architectures de styles évolutives et maintenables.\n\nLe framework séparait les fondations graphiques réutilisables des règles visuelles propres à Cisco. Il intégrait des systèmes de mise en page responsive, des styles utilitaires configurables et des éléments d’interface réutilisables.\n\nJ’ai également exploré les design tokens, la génération automatisée de guides de styles et la création de bibliothèques de composants avec Angular et Vue.js."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Développement front-end",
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
                "name": "Styles et architecture UI",
                "skills": [
                  "CSS",
                  "LESS",
                  "Sass",
                  "Responsive Design",
                  "Architecture de composants",
                  "Design tokens"
                ]
              },
              {
                "name": "UX et conception produit",
                "skills": [
                  "UX/UI Design",
                  "Maquettage",
                  "Prototypage",
                  "Parcours utilisateurs",
                  "Visualisation de données"
                ]
              },
              {
                "name": "Outillage de développement",
                "skills": [
                  "Gulp",
                  "Webpack",
                  "Kits de démarrage d’applications"
                ]
              },
              {
                "name": "Leadership technique",
                "skills": [
                  "Partage de connaissances",
                  "Présentations techniques",
                  "Collaboration transverse"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "Analyste IT / Tech Lead",
            "location": "France",
            "startDate": {
              "label": "Mars 2008",
              "year": 2008,
              "month": 3
            },
            "endDate": {
              "label": "Juillet 2016",
              "year": 2016,
              "month": 7
            },
            "duration": null,
            "summary": "Fort de mon expérience dans le développement d’applications de gestion des partenaires, je me suis spécialisé dans l’analyse métier, la conception fonctionnelle et la coordination technique de plateformes mondiales de Cisco. J’ai travaillé en étroite collaboration avec les directions métier, les responsables de programmes et les équipes de développement pour traduire des besoins commerciaux complexes en spécifications fonctionnelles.",
            "responsibilities": [
              {
                "title": "Global Deal Registration",
                "details": "J’ai consacré au moins trois années à temps plein à une initiative stratégique visant à repenser le modèle mondial de tarification et de remise applicable aux partenaires Cisco.\n\nL’un des objectifs était de faire évoluer le modèle de remises fixes pour permettre aux partenaires de bénéficier de plusieurs programmes d’incitation commerciale sur une même affaire, afin de favoriser les ventes de certaines gammes de produits, technologies et services.\n\nReprésentant de la région EMEA au sein d’une équipe de trois analystes métier, j’ai recueilli les besoins régionaux et consolidé les contributions des quatre grandes régions commerciales de Cisco dans un ensemble de spécifications métier et fonctionnelles communes.\n\nJ’ai organisé et animé des ateliers en Europe, aux États-Unis et à Singapour auprès des directions opérationnelles et financières du réseau de partenaires et des responsables de programmes, afin de concilier des priorités commerciales parfois divergentes et de favoriser l’adhésion à une approche commune.\n\nL’un des principaux enjeux consistait à définir les modalités d’application de plusieurs programmes d’incitation commerciale à une même ligne de devis, en tenant compte des qualifications des partenaires, de l’éligibilité des produits, de la compatibilité entre programmes et des mécanismes de cumul, de composition et de plafonnement des remises.\n\nMon intervention a couvert les phases d’analyse et de définition des besoins. Certains éléments issus de ces travaux ont ensuite été progressivement intégrés à Cisco Commerce Workspace et aux programmes d’incitation commerciale des partenaires."
              },
              {
                "title": "Cisco Commerce Workspace",
                "details": "J’ai contribué à l’évolution de la plateforme commerciale mondiale de Cisco, notamment aux fonctionnalités d’enregistrement des opportunités commerciales et de gestion des devis des partenaires.\n\nMes responsabilités comprenaient l’analyse des besoins métier, la participation à la conception des interfaces et aux tests fonctionnels.\n\nMon expérience du développement d’applications de gestion des remises partenaires m’a permis de comprendre les implications techniques des exigences commerciales et de les communiquer aux équipes de développement."
              },
              {
                "title": "Programmes partenaires et coordination technique",
                "details": "Grâce à ma connaissance approfondie de l’écosystème partenaires de Cisco, j’ai accompagné les équipes chargées des applications d’adhésion aux programmes, d’administration des programmes et de gestion de la relation partenaire.\n\nJ’ai contribué à clarifier les règles métier relatives aux qualifications des partenaires, aux conditions d’éligibilité aux programmes et aux mécanismes d’incitation financière. J’ai également participé à l’analyse des besoins, à la conception UX/UI et aux tests applicatifs.\n\nDans le cadre de ces différentes initiatives, j’ai travaillé en étroite collaboration avec les équipes métier et techniques, coordonné des activités de développement et contribué à la définition des priorités et du périmètre fonctionnel."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Analyse métier",
                "skills": [
                  "Ingénierie des exigences",
                  "Analyse des processus métier",
                  "Modélisation des règles métier",
                  "Spécifications fonctionnelles"
                ]
              },
              {
                "name": "Gestion des parties prenantes",
                "skills": [
                  "Collaboration internationale",
                  "Animation d’ateliers",
                  "Négociation des exigences",
                  "Communication avec les directions métier"
                ]
              },
              {
                "name": "Produit et UX",
                "skills": [
                  "Conception fonctionnelle",
                  "UX/UI Design",
                  "Parcours utilisateurs",
                  "Tests fonctionnels"
                ]
              },
              {
                "name": "Leadership technique",
                "skills": [
                  "Coordination technique",
                  "Spécifications techniques",
                  "Collaboration transverse",
                  "Transfert de connaissances"
                ]
              },
              {
                "name": "Expertise métier",
                "skills": [
                  "Gestion de la relation partenaire",
                  "Gestion des opportunités commerciales",
                  "Tarification",
                  "Remises",
                  "Programmes d’incitation commerciale"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "Ingénieur logiciel",
            "location": "San José, Californie, États-Unis",
            "startDate": {
              "label": "Février 2007",
              "year": 2007,
              "month": 2
            },
            "endDate": {
              "label": "Février 2008",
              "year": 2008,
              "month": 2
            },
            "duration": null,
            "summary": "J’ai rejoint le siège de Cisco en Californie dans le cadre d’une mission d’un an au sein de l’équipe chargée du développement de Partner Deal Registration (PDR), une plateforme mondiale qui a précédé les fonctionnalités d’enregistrement des opportunités commerciales et de gestion des devis de Cisco Commerce Workspace. Mon expérience du développement d’applications de gestion des remises en Europe m’avait permis d’acquérir une connaissance approfondie des programmes partenaires de Cisco, de leurs critères d’éligibilité et des règles commerciales associées.",
            "responsibilities": [
              {
                "title": "Partner Deal Registration",
                "details": "J’ai rejoint le projet dès les premières phases d’analyse des besoins et de conception, afin de partager les connaissances métier et techniques acquises lors du développement de Channel Partner Authorization (CPA), une application antérieure de gestion des demandes de remise des partenaires.\n\nJ’ai participé aux ateliers de recueil des besoins, expliqué les mécanismes existants d’éligibilité et de calcul des remises, rédigé des spécifications fonctionnelles et contribué à la conception des interfaces utilisateur.\n\nJ’ai également participé au développement backend en Oracle PL/SQL dans un environnement applicatif Java et Oracle."
              },
              {
                "title": "Localisation de l’application",
                "details": "J’ai coordonné la localisation de l’application pour ses utilisateurs internationaux, en travaillant directement avec une équipe d’une douzaine de traducteurs.\n\nJe leur ai présenté l’application, expliqué ses processus métier et précisé la terminologie propre aux programmes partenaires, à l’enregistrement des opportunités commerciales et aux mécanismes de remise.\n\nJ’ai veillé au respect des formats de traduction nécessaires à leur intégration par l’équipe de développement, puis piloté les tests de localisation.\n\nAprès la mise en production, j’ai conservé la responsabilité de la localisation, recueilli les retours des parties prenantes et coordonné les corrections de traduction avec les développeurs."
              },
              {
                "title": "Coordination entre équipes métier et techniques",
                "details": "Mes responsabilités se sont étendues au-delà du développement logiciel et de la localisation. Grâce à ma connaissance de l’écosystème partenaires de Cisco, j’ai assuré la liaison entre les équipes métier, le support et les développeurs.\n\nJ’ai contribué à la priorisation des demandes d’évolution, à la négociation du périmètre fonctionnel et à la définition des priorités de développement."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Développement logiciel",
                "skills": [
                  "Oracle",
                  "SQL",
                  "PL/SQL"
                ]
              },
              {
                "name": "Analyse métier",
                "skills": [
                  "Analyse des besoins",
                  "Spécifications fonctionnelles",
                  "Règles métier"
                ]
              },
              {
                "name": "UX et produit",
                "skills": [
                  "UX/UI Design",
                  "Localisation d’applications",
                  "Tests fonctionnels"
                ]
              },
              {
                "name": "Collaboration",
                "skills": [
                  "Coordination internationale",
                  "Transfert de connaissances",
                  "Gestion des parties prenantes",
                  "Priorisation"
                ]
              },
              {
                "name": "Expertise métier",
                "skills": [
                  "Programmes partenaires",
                  "Gestion des opportunités commerciales",
                  "Critères d’éligibilité",
                  "Gestion des remises"
                ]
              }
            ]
          },
          {
            "company": "Cisco Systems",
            "role": "Ingénieur logiciel",
            "location": "France",
            "startDate": {
              "label": "Mars 1998",
              "year": 1998,
              "month": 3
            },
            "endDate": {
              "label": "Janvier 2007",
              "year": 2007,
              "month": 1
            },
            "duration": null,
            "summary": "J’ai débuté ma carrière chez Cisco en concevant et développant des applications web full-stack pour les équipes logistique, finance, ventes, marketing et gestion des partenaires. En collaboration directe avec les équipes métier, j’ai traduit leurs besoins opérationnels en solutions logicielles et pris en charge l’analyse des besoins, la conception des interfaces, le développement, les tests, le déploiement et le support applicatif.",
            "responsibilities": [
              {
                "title": "Gestion des prêts de matériel de démonstration",
                "details": "Les ingénieurs avant-vente de Cisco empruntaient des équipements réseau pour préparer des démonstrations destinées à leurs clients. Les demandes de prêt étaient essentiellement gérées par téléphone, par e-mail et par fax, ce qui compliquait le suivi du matériel et le respect des délais de restitution.\n\nJe me suis rendu dans les installations logistiques de Cisco à Amsterdam pour comprendre les processus existants et participer à la conception et au développement de Demo Depot, une application web de gestion des prêts de matériel pour la région EMEA.\n\nL’application intégrait des circuits de validation, la gestion des échéances et des prolongations de prêt, des relances automatiques, des rapports sur les retards de restitution et des mécanismes d’escalade hiérarchique.\n\nJ’ai développé l’intégralité du front-end et partagé le développement backend avec un développeur Oracle senior. Après la première mise en production, j’ai assuré seul la maintenance, le support et les évolutions de l’application.\n\nL’application a considérablement amélioré la gestion des prêts dans la région EMEA et a ensuite inspiré une initiative similaire au siège de Cisco, destinée à un déploiement mondial."
              },
              {
                "title": "Automatisation des processus financiers et de production e-learning",
                "details": "J’ai pris en charge de manière autonome plusieurs applications métier, en collaboration directe avec leurs utilisateurs tout au long du cycle de développement.",
                "subsections": [
                  {
                    "title": "Gestion des régularisations fiscales",
                    "details": "J’ai développé une application permettant aux équipes financières de corriger les montants de taxes sur des factures déjà émises, par la création d’avoirs et de notes de débit, sans intervention des équipes de développement.\n\nJ’ai intégré l’application à Oracle ERP au moyen de procédures stockées PL/SQL et de tables d’interface, mis en œuvre de nombreux contrôles de validation financière et résolu des problèmes de précision numérique en JavaScript."
                  },
                  {
                    "title": "Gestion de la production de contenus e-learning",
                    "details": "J’ai conçu et développé une application centralisant les demandes de production de vidéos et de contenus de formation, auparavant gérées par e-mail et par téléphone.\n\nLes équipes métier pouvaient soumettre leurs demandes, suivre leur avancement et recevoir une notification lorsque les contenus étaient disponibles. Les équipes de production géraient le traitement des demandes au sein de la même application."
                  }
                ]
              },
              {
                "title": "Gestion des promotions et des remises partenaires",
                "details": "J’ai conçu et développé WebVoucher, une application permettant aux revendeurs de bénéficier de remises promotionnelles sur l’achat d’équipements destinés aux démonstrations clients.\n\nL’application s’appuyait sur des règles métier configurables dans la base de données Oracle pour déterminer l’éligibilité aux programmes et les remises applicables selon les qualifications des partenaires et les catégories de produits.\n\nDe nouveaux programmes promotionnels pouvaient être introduits par configuration de la base de données, sans modification du code ni redéploiement de l’application."
              },
              {
                "title": "Gestion des devis et de la tarification partenaires",
                "details": "J’ai participé au développement de Channel Partner Authorization (CPA), une application web de gestion des devis destinée au réseau de revendeurs de Cisco.\n\nLes utilisateurs pouvaient composer une solution en sélectionnant les équipements dans le catalogue de produits, puis consulter les tarifs catalogue, les remises applicables et les prix nets dans différentes devises.\n\nL’application sélectionnait automatiquement la grille tarifaire correspondant au type de partenaire et à sa zone géographique, vérifiait son éligibilité aux programmes et calculait les remises applicables à chaque ligne du devis selon ses qualifications et les produits sélectionnés.\n\nJ’ai conçu l’expérience utilisateur et les interfaces, développé la couche applicative Java et le front-end en JSP, et contribué au développement backend Oracle. J’ai ensuite assuré seul la maintenance de l’ensemble de l’application.\n\nL’expertise acquise dans les programmes partenaires, la tarification et les mécanismes de remise m’a ensuite conduit à effectuer une mission d’un an au siège de Cisco en Californie."
              }
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Développement front-end",
                "skills": [
                  "JavaScript",
                  "HTML",
                  "CSS",
                  "JSP"
                ]
              },
              {
                "name": "Développement backend",
                "skills": [
                  "Java",
                  "Oracle Database",
                  "SQL",
                  "PL/SQL",
                  "Oracle Web Application"
                ]
              },
              {
                "name": "Architecture applicative",
                "skills": [
                  "Développement full-stack",
                  "Règles métier",
                  "Automatisation des processus",
                  "Intégration ERP"
                ]
              },
              {
                "name": "Produit et UX",
                "skills": [
                  "Analyse des besoins",
                  "Spécifications fonctionnelles",
                  "UX/UI Design",
                  "Prototypage"
                ]
              },
              {
                "name": "Cycle de vie applicatif",
                "skills": [
                  "Tests",
                  "Déploiement",
                  "Support applicatif",
                  "Maintenance"
                ]
              },
              {
                "name": "Expertise métier",
                "skills": [
                  "Logistique",
                  "Finance",
                  "Gestion des partenaires",
                  "Tarification",
                  "Remises"
                ]
              }
            ]
          },
          {
            "company": "Université de Nantes",
            "role": "Technicien support informatique",
            "location": "Nantes, Pays de la Loire, France",
            "startDate": {
              "label": "Juillet 1996",
              "year": 1996,
              "month": 7
            },
            "endDate": {
              "label": "Décembre 1997",
              "year": 1997,
              "month": 12
            },
            "duration": "1 an et 6 mois",
            "summary": null,
            "responsibilities": [
              "Administration système et support des réseaux informatiques locaux, serveurs, postes de travail et imprimantes.",
              "Conception et développement d’un convertisseur de fichiers texte vers le format bibliographique Unimarc.",
              "Conception, réalisation et maintenance de pages web et supports imprimés pour les événements de la bibliothèque."
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "UX & Design produit",
                "skills": [
                  "Conception Web"
                ]
              },
              {
                "name": "Systèmes & Support",
                "skills": [
                  "Administration système",
                  "Unix"
                ]
              },
              {
                "name": "Analyse métier & Communication",
                "skills": [
                  "Communication écrite"
                ]
              },
              {
                "name": "Back-End & Données",
                "skills": [
                  "Turbo Pascal"
                ]
              }
            ]
          },
          {
            "company": "Hegler France",
            "role": "Développeur junior",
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
              "Conception et développement d’une application de gestion de facturation sous Microsoft Access."
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Analyse métier & Communication",
                "skills": [
                  "Recueil des besoins",
                  "Analyse des besoins"
                ]
              },
              {
                "name": "Back-End & Données",
                "skills": [
                  "Conception de bases de données",
                  "Microsoft Access"
                ]
              }
            ]
          },
          {
            "company": "Celia",
            "role": "Développeur junior",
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
              "Conception et développement d’une application de gestion de marques sous Microsoft Access."
            ],
            "keyFocus": null,
            "skillGroups": [
              {
                "name": "Analyse métier & Communication",
                "skills": [
                  "Recueil des besoins",
                  "Analyse des besoins"
                ]
              },
              {
                "name": "Back-End & Données",
                "skills": [
                  "Conception de bases de données",
                  "Microsoft Access"
                ]
              }
            ]
          },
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
            label: "Détails",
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
        label: "Détails de la carrière",
        experiences: {
          label: "Expérience",
          keyFocus: { label: "Repères clés" },
          skills: { label: "Compétences" }
        },
        certifications: { label: "Certifications" },
        education: { label: "Éducation" },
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
