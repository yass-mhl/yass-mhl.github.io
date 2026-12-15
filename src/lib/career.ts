import type { Lang } from './i18n';

/**
 * Données de la page Parcours (expérience + formation).
 * Transcrites depuis le profil LinkedIn : à corriger librement ici.
 * `current: true` met un point accentué sur la timeline (poste en cours).
 */
export interface Role {
  org: string;
  role: string;
  kind?: string;
  period: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  stack?: string[];
  current?: boolean;
}

export interface Education {
  org: string;
  title: string;
  period: string;
  detail?: string;
}

interface Career {
  experience: Role[];
  education: Education[];
}

export const CAREER: Record<Lang, Career> = {
  fr: {
    experience: [
      {
        org: 'Spayr',
        role: 'Software Engineer',
        kind: 'CDI',
        period: 'Depuis sept. 2025',
        location: 'Paris · Hybride',
        summary:
          'Fintech de la paie et des RH, deux produits : gestion des indemnités journalières (IJSS) et versement d’acomptes sur salaire (SALD). Backend sur des flux qui manipulent des données de paie, bancaires et de santé.',
        highlights: [
          'Tech lead par intérim : pilotage d’une équipe de 2, planification hebdomadaire et arbitrage de capacité, 8 des 9 mises en production, 31 PR relues.',
          'Lancement d’un nouveau client mutuelle en 10 jours : proxy de paiement Mangopay (une seule authentification forte par société), import des bénéficiaires, export quotidien automatisé.',
          'Refonte des deux applications, IJSS et SALD (monolithe Rails, machines à états AASM, Sidekiq) : architecture, performance, sécurité, montée en version Rails 7.2, AASM 6, Sidekiq 8.',
          'Scraper de collecte automatisée des données de la MSA conçu et mis en production.',
          'Sécurité introduite dans les code reviews (faille d’autorisation repérée en review) et contrôle des dépendances en CI.',
        ],
        stack: ['Ruby on Rails', 'PostgreSQL', 'Sidekiq', 'AASM', 'Mangopay', 'Python'],
        current: true,
      },
      {
        org: 'Motto',
        role: 'Software Engineer',
        period: 'mars 2025 – sept. 2025',
        location: 'Paris',
        summary:
          'Location de vélos par abonnement, assurance incluse. Intervention sur le backend Rails, le web et le mobile.',
        highlights: [
          'Refonte du système de gestion des offres et mise en production de nouvelles offres commerciales, avec un modèle de données pensé pour évoluer.',
          'Changement de prestataire d’assurance piloté côté technique : nouvelle logique métier et intégrations API.',
          'Services critiques refactorés et traitements lourds déplacés en jobs asynchrones, pour la performance et la fiabilité.',
          'Contributions au front web (React, Sanity) et à l’app mobile (React Native) pour garder les offres cohérentes entre plateformes.',
        ],
        stack: ['Ruby on Rails', 'PostgreSQL', 'Redis', 'Stripe', 'React', 'React Native'],
      },
      {
        org: 'Cliking (ex Goodmeal)',
        role: 'Software Engineer',
        period: 'oct. 2024 – mars 2025',
        location: 'Montreuil · Sur site',
        summary:
          'Plateforme SaaS de mesure de la satisfaction client (QR code, email, SMS, analyse NPS, e-réputation), utilisée par plus de 800 clients dans la restauration, l’hôtellerie, la distribution et l’industrie.',
        highlights: [
          'Temps de chargement divisés par deux (refonte des requêtes SQL et de l’architecture des services backend).',
          'Système de personnalisation des interfaces par client, aux couleurs de chaque marque.',
          'Dashboards analytiques en temps réel pour le suivi de la satisfaction.',
        ],
        stack: ['Ruby on Rails', 'JavaScript', 'PostgreSQL'],
      },
      {
        org: 'Le Wagon',
        role: 'Teacher & Teaching Assistant',
        kind: 'Freelance',
        period: 'avr. 2022 – avr. 2025',
        location: 'Paris',
        summary:
          'Formation d’environ 400 développeurs au développement web full-stack avec Ruby on Rails, dont des promotions X-HEC.',
        highlights: [
          'Cours et ateliers techniques animés.',
          'Encadrement des projets étudiants en tant que lead developer, de la conception à la mise en production.',
          'Coordination de l’équipe pédagogique.',
        ],
        stack: ['Ruby on Rails', 'JavaScript', 'Pédagogie'],
      },
      {
        org: 'Indépendant',
        role: 'Software Engineer — Rails & Shopify',
        kind: 'Freelance',
        period: 'janv. 2023 – janv. 2025',
        location: 'À distance',
        summary:
          'Accompagnement de marques et de PME sur leurs plateformes web, avec un objectif de résultat business mesurable.',
        highlights: [
          'Universal Music Group : migration e-commerce vers Shopify, fonctionnalités sur mesure (Liquid, JavaScript) pour la conversion.',
          'Boutique de l’artiste Angèle : configurateur produit sur mesure (Liquid, JavaScript, CSS).',
          'Migration Prestashop → Shopify : +15 % de taux de conversion, chargement divisé par deux.',
          'Plateforme interne de gestion de projets (Rails) : +20 % de productivité après déploiement.',
        ],
        stack: ['Shopify', 'Liquid', 'Ruby on Rails', 'JavaScript'],
      },
    ],
    education: [
      {
        org: 'École 42 Paris',
        title: 'Expertise en architecture informatique & programmation',
        period: 'nov. 2022 – sept. 2025',
        detail:
          'Cursus par projets, sans cours ni professeurs : C, C++, systèmes Unix, réseau, algorithmique et développement web.',
      },
      {
        org: 'Le Wagon',
        title: 'Bootcamp Développeur Web Full-Stack',
        period: '2022',
        detail:
          'Neuf semaines intensives : HTML, CSS, JavaScript, SQL, git, Ruby on Rails. Conception et mise en production d’un projet d’équipe.',
      },
    ],
  },
  en: {
    experience: [
      {
        org: 'Spayr',
        role: 'Software Engineer',
        kind: 'Full-time',
        period: 'Since Sep 2025',
        location: 'Paris · Hybrid',
        summary:
          'Payroll & HR fintech with two products: daily sickness benefits (IJSS) and salary advances (SALD). Backend work on flows that handle payroll, banking and health data.',
        highlights: [
          'Interim tech lead: ran a team of 2, weekly planning and capacity trade-offs, 8 of 9 releases shipped, 31 PRs reviewed.',
          'Launched a new insurer client in 10 days: Mangopay payment proxy (one strong authentication per company), beneficiary import, automated daily export.',
          'Rebuilt both apps, IJSS and SALD (Rails monolith, AASM state machines, Sidekiq): architecture, performance, security, upgrade to Rails 7.2, AASM 6, Sidekiq 8.',
          'Designed and shipped a scraper to automatically collect MSA data.',
          'Brought security into code reviews (caught an authorization flaw in review) and dependency checks into CI.',
        ],
        stack: ['Ruby on Rails', 'PostgreSQL', 'Sidekiq', 'AASM', 'Mangopay', 'Python'],
        current: true,
      },
      {
        org: 'Motto',
        role: 'Software Engineer',
        period: 'Mar 2025 – Sep 2025',
        location: 'Paris',
        summary:
          'Bike subscription service, insurance included. Worked on the Rails backend, the web app and mobile.',
        highlights: [
          'Rebuilt the offer-management system and shipped new commercial offers, with a data model designed to evolve.',
          'Led the switch of insurance provider on the technical side: new domain logic and API integrations.',
          'Refactored critical services and moved heavy processing to async jobs, for performance and reliability.',
          'Contributed to the web front (React, Sanity) and the mobile app (React Native) to keep offers consistent across platforms.',
        ],
        stack: ['Ruby on Rails', 'PostgreSQL', 'Redis', 'Stripe', 'React', 'React Native'],
      },
      {
        org: 'Cliking (ex Goodmeal)',
        role: 'Software Engineer',
        period: 'Oct 2024 – Mar 2025',
        location: 'Montreuil · On-site',
        summary:
          'SaaS platform for customer-satisfaction measurement (QR code, email, SMS, NPS analysis, e-reputation), used by 800+ clients in hospitality, retail and industry.',
        highlights: [
          'Halved load times by reworking the SQL queries and the backend service architecture.',
          'Built a per-client interface personalisation system, in each brand’s colours.',
          'Real-time analytics dashboards to track satisfaction.',
        ],
        stack: ['Ruby on Rails', 'JavaScript', 'PostgreSQL'],
      },
      {
        org: 'Le Wagon',
        role: 'Teacher & Teaching Assistant',
        kind: 'Freelance',
        period: 'Apr 2022 – Apr 2025',
        location: 'Paris',
        summary:
          'Trained about 400 developers in full-stack web development with Ruby on Rails, including X-HEC cohorts.',
        highlights: [
          'Taught the lectures and ran the technical workshops.',
          'Mentored student projects as lead developer, from design to production.',
          'Coordinated the teaching team.',
        ],
        stack: ['Ruby on Rails', 'JavaScript', 'Teaching'],
      },
      {
        org: 'Independent',
        role: 'Software Engineer — Rails & Shopify',
        kind: 'Freelance',
        period: 'Jan 2023 – Jan 2025',
        location: 'Remote',
        summary:
          'Helping brands and SMBs with their web platforms, with a measurable business outcome in mind.',
        highlights: [
          'Universal Music Group: e-commerce migration to Shopify, custom features (Liquid, JavaScript) for conversion.',
          'Store for the artist Angèle: custom product configurator (Liquid, JavaScript, CSS).',
          'Prestashop → Shopify migration: +15% conversion rate, load time halved.',
          'Internal project-management platform (Rails): +20% productivity after rollout.',
        ],
        stack: ['Shopify', 'Liquid', 'Ruby on Rails', 'JavaScript'],
      },
    ],
    education: [
      {
        org: 'École 42 Paris',
        title: 'Computer architecture & programming',
        period: 'Nov 2022 – Sep 2025',
        detail:
          'Project-based curriculum, no lectures or teachers: C, C++, Unix systems, networking, algorithms and web development.',
      },
      {
        org: 'Le Wagon',
        title: 'Full-Stack Web Developer Bootcamp',
        period: '2022',
        detail:
          'Nine intensive weeks: HTML, CSS, JavaScript, SQL, git, Ruby on Rails. Designed and shipped a team project.',
      },
    ],
  },
};
