export type PageId =
  | 'home'
  | 'presentation'
  | 'espace-info'
  | 'outils-pedagogiques'
  | 'tarifs'
  | 'bts-detail'
  | 'campus-champs'
  | 'campus-distance'
  | 'alternance'
  | 'entreprises'
  | 'candidater'
  | 'paiements'
  | 'contact'
  | 'espace-en-ligne'
  | 'legal';

export interface BtsProgram {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | 'Commerce – Vente'
    | 'Finance'
    | 'Tourisme et Hôtellerie'
    | 'Technologie et data innovation'
    | 'Management et Gestion'
    | 'Mode et Luxe';
  rncp: string;
  rncpExpiry: string;
  level: string;
  summary: string;
  poursuite: string;
  modalities: string[];
  image: string;
}

export const IMAGES = {
  heroCampus: '/src/assets/images/hero_campus_descartes_1796734552270.jpg',
  campusChamps: '/src/assets/images/campus_champs_sur_marne_1796734553392.jpg',
  campusDistance: '/src/assets/images/campus_distance_etudiant_1796736242467.jpg',
  commerceVente: '/src/assets/images/filiere_commerce_vente_1796734554161.jpg',
  techData: '/src/assets/images/filiere_tech_data_1796734553307.jpg',
  alternance: '/src/assets/images/student_life_alternance_1796734555027.jpg',
};

export const SCHOOL_INFO = {
  name: 'MARNE LA VALLÉE BTS',
  announcement:
    'Inscriptions Ouvertes pour la rentrée décalée de Janvier - Février 2027, Inscriptions en cours pour la rentrée de Septembre 2026',
  address: '14 Rue Albert Einstein, 77420 Champs-sur-Marne, France',
  phoneAbroad: '(+33) 01 84 80 24 88',
  phoneFrance: '(+33) 07 81 12 01 66',
  phonesShort: '01 84 80 24 88 / 07 81 12 01 66',
  emailContact: 'contact@marnelavallee-bts.fr',
  emailAdmission: 'admission@marnelavallee-bts.fr',
  hours: 'Lundi – Vendredi 9H – 18H / Samedi 10H – 14H',
  transport: [
    { mode: 'RER A', detail: 'Gare de Noisy-Champs (sortie 3 – Cité Descartes)' },
    { mode: 'Bus', detail: 'Lignes 312 et 313 ( Arrêt Einstein-Galilée).' },
    { mode: 'Route', detail: 'Autoroute A4, sortie n° 10 (Champs-sur-Marne – Cité Descartes).' },
  ],
};

export const BTS_CATEGORIES = [
  'Commerce – Vente',
  'Finance',
  'Tourisme et Hôtellerie',
  'Technologie et data innovation',
  'Management et Gestion',
  'Mode et Luxe',
] as const;

export const BTS_PROGRAMS: BtsProgram[] = [
  {
    id: 'ndrc',
    slug: 'bts-ndrc',
    title: 'BTS NDRC (Négociation et Digitalisation de la Relation Client)',
    shortTitle: 'BTS NDRC',
    category: 'Commerce – Vente',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Négociation et Digitalisation de la Relation Client (NDRC) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des commerciaux polyvalents capables de gérer la relation client dans sa globalité, en s’appuyant fortement sur les outils numériques.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel', 'À distance'],
    image: IMAGES.commerceVente,
  },
  {
    id: 'mco',
    slug: 'bts-mco',
    title: 'BTS MCO (Management Commercial Opérationnel)',
    shortTitle: 'BTS MCO',
    category: 'Commerce – Vente',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Management Commercial Opérationnel (MCO) forme les étudiants à prendre la responsabilité opérationnelle de tout ou partie d’une unité commerciale, physique ou digitale, en pilotant l’offre produit, l’expérience client et l’animation d’équipe.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel', 'À distance'],
    image: IMAGES.commerceVente,
  },
  {
    id: 'ci',
    slug: 'bts-commerce-international',
    title: 'BTS Commerce International',
    shortTitle: 'BTS Commerce International',
    category: 'Commerce – Vente',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Commerce International prépare de futurs professionnels capables de développer l’activité commerciale d’une entreprise à l’export comme à l’import, de négocier en environnement multiculturel et de coordonner les opérations logistiques internationales.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel', 'À distance'],
    image: IMAGES.commerceVente,
  },
  {
    id: 'cg',
    slug: 'bts-cg',
    title: 'BTS Comptabilité et Gestion (CG)',
    shortTitle: 'BTS Comptabilité et Gestion (CG)',
    category: 'Finance',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Comptabilité et Gestion (CG) forme des spécialistes capables d’organiser et de réaliser la gestion des obligations comptables, fiscales et sociales ainsi que l’analyse financière et prévisionnelle au sein des entreprises ou cabinets.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel', 'À distance'],
    image: IMAGES.alternance,
  },
  {
    id: 'banque',
    slug: 'bts-banque',
    title: 'BTS Banque',
    shortTitle: 'BTS BANQUE',
    category: 'Finance',
    rncp: 'RNCP Niveau 5',
    rncpExpiry: 'Enregistré au RNCP',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Banque de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des professionnels opérationnels capables d’exercer des activités de conseil, de gestion de portefeuille client et de commercialisation de produits bancaires.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel'],
    image: IMAGES.alternance,
  },
  {
    id: 'assurance',
    slug: 'bts-assurance',
    title: 'BTS Assurance',
    shortTitle: 'BTS ASSURANCE',
    category: 'Finance',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Assurance prépare aux métiers de la relation client, de la souscription et de la gestion des contrats et sinistres en compagnie d’assurance, agence générale ou cabinet de courtage.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel'],
    image: IMAGES.alternance,
  },
  {
    id: 'muh',
    slug: 'bts-muh',
    title: 'BTS Management d’Unité d’Hébergement',
    shortTitle: 'BTS Management d’Unité d’Hébergement',
    category: 'Tourisme et Hôtellerie',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Ce BTS forme des responsables opérationnels capables de gérer les services d’accueil, d’étages et la commercialisation des prestations d’hébergement au sein d’établissements hôteliers et touristiques.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel'],
    image: IMAGES.heroCampus,
  },
  {
    id: 'mur',
    slug: 'bts-mur',
    title: 'BTS Management d’Unité de Restauration',
    shortTitle: 'BTS Management d’Unité de Restauration',
    category: 'Tourisme et Hôtellerie',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Management d’Unité de Restauration forme des cadres intermédiaires aptes à superviser le service en salle, piloter la rentabilité d’un point de restauration et manager les équipes.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Il offre également la possibilité de poursuivre les études en intégrant directement une troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel'],
    image: IMAGES.heroCampus,
  },
  {
    id: 'tourisme',
    slug: 'bts-tourisme',
    title: 'BTS Tourisme',
    shortTitle: 'BTS Tourisme',
    category: 'Tourisme et Hôtellerie',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Tourisme prépare à concevoir, promouvoir et commercialiser des séjours et prestations touristiques, accompagner les voyageurs et gérer l’information touristique multicanale.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Il offre également la possibilité de poursuivre les études en intégrant directement une troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel', 'À distance'],
    image: IMAGES.heroCampus,
  },
  {
    id: 'mupc',
    slug: 'bts-mupc',
    title: 'BTS Management d’Unité de Production Culinaire',
    shortTitle: 'BTS Management d’Unité de Production Culinaire',
    category: 'Tourisme et Hôtellerie',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Management d’Unité de Production Culinaire prépare au pilotage technique, créatif et économique d’une brigade de cuisine dans le respect des normes d’hygiène et de qualité.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel'],
    image: IMAGES.heroCampus,
  },
  {
    id: 'sio',
    slug: 'bts-sio',
    title: 'BTS Services Informatiques aux Organisations (SIO)',
    shortTitle: 'BTS Services Informatiques aux Organisations',
    category: 'Technologie et data innovation',
    rncp: 'RNCP35340',
    rncpExpiry: '01-09-2020',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Services Informatiques aux Organisations (SIO) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former professionnels capables de répondre aux besoins informatiques des entreprises. Le BTS SIO permet de développer les compétences nécessaires en informatiques avec une expertise dans la gestion des solutions informatiques.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel', 'À distance'],
    image: IMAGES.techData,
  },
  {
    id: 'ciel',
    slug: 'bts-cybersecurite',
    title: 'BTS Cybersécurité (CIEL)',
    shortTitle: 'BTS Cybersécurité',
    category: 'Technologie et data innovation',
    rncp: 'RNCP35340',
    rncpExpiry: '01-09-2020',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Cybersécurité, Informatique et Réseaux, Électronique (CIEL) prépare des techniciens supérieurs spécialisés dans la sécurisation des systèmes d’information, l’administration des réseaux et la maintenance des infrastructures connectées.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel'],
    image: IMAGES.techData,
  },
  {
    id: 'cgpme',
    slug: 'bts-cgpme',
    title: 'BTS GPME / CGPME (Gestion de la PME)',
    shortTitle: 'BTS CGPME',
    category: 'Management et Gestion',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS CGPME forme les futurs collaborateurs directs des dirigeants de petites et moyennes entreprises, polyvalents en gestion administrative, relation commerciale, ressources humaines et comptabilité.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Les étudiants peuvent également continuer en licence pro métiers du commerce international, licence pro commerce et distribution, licence pro e-commerce et marketing numérique.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel', 'À distance'],
    image: IMAGES.commerceVente,
  },
  {
    id: 'sam',
    slug: 'bts-sam',
    title: 'BTS SAM (Support à l’Action Managériale)',
    shortTitle: 'BTS SAM',
    category: 'Management et Gestion',
    rncp: 'RNCP Niveau 5',
    rncpExpiry: 'Enregistré au RNCP',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Support à l’Action Managériale (SAM) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des professionnels polyvalents capables d’accompagner les managers dans la gestion de projets, la communication et les ressources humaines.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel', 'À distance'],
    image: IMAGES.commerceVente,
  },
  {
    id: 'm2v',
    slug: 'bts-mode',
    title: 'BTS Métiers de la Mode – Vêtements (M2V)',
    shortTitle: 'BTS Métiers de la mode : vêtements',
    category: 'Mode et Luxe',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS Métiers de la Mode – Vêtements (M2V) forme des techniciens supérieurs impliqués dans la conception, le prototypage, l’industrialisation et le suivi qualité des collections de prêt-à-porter et de création.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel'],
    image: IMAGES.alternance,
  },
  {
    id: 'mco-luxe',
    slug: 'bts-mco-luxe',
    title: 'BTS MCO (Management Commercial et Opérationnel) – Option Luxe',
    shortTitle: 'BTS MCO Option Luxe',
    category: 'Mode et Luxe',
    rncp: 'RNCP38368',
    rncpExpiry: '31-12-2028',
    level: 'Niveau 5 (Bac+2)',
    summary:
      'Le BTS MCO Option Luxe allie maîtrise du management commercial opérationnel et codes d’excellence du secteur du luxe, pour animer une boutique haut de gamme et fidéliser une clientèle exigeante.',
    poursuite:
      'Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor.',
    modalities: ['Formation Initiale', 'Alternance', 'Présentiel'],
    image: IMAGES.alternance,
  },
];

export const HOME_PILLARS = [
  {
    title: 'BTS en alternance et en initial',
    description: 'Choisissez entre formation classique ou expérience professionnelle rémunérée en entreprise.',
  },
  {
    title: 'Diplômes reconnus par l’État',
    description: 'Obtenez un diplôme officiel, valorisé et reconnu sur tout le territoire.',
  },
  {
    title: 'présentiel ou à distance',
    description: 'À Marne-la-Vallée BTS, choisissez votre rythme de formation, selon vos besoins et vos disponibilités.',
  },
  {
    title: 'accompagnement par un professeur référent',
    description: 'Bénéficiez d’un accompagnement personnalisé par un professeur référent tout au long de votre formation.',
  },
];

export const HEADLINE_FILIERES = [
  {
    id: 'tech',
    category: 'Technologie et data innovation' as const,
    title: 'TECHNOLOGIE ET DATA INNOVATION',
    description:
      'Développez compétences recherchées dans les domaines du numérique, de l’analyse des données et de l’innovation technologique. Cette filière prépare les étudiants à accompagner la transformation digitale des entreprises grâce à des outils et méthodes adaptés aux enjeux de demain.',
    exactDescription:
      "Développez des compétences recherchées dans les domaines du numérique, de l'analyse des données et de l'innovation technologique. Cette filière prépare les étudiants à accompagner la transformation digitale des entreprises grâce à des outils et méthodes adaptés aux enjeux de demain.",
    image: IMAGES.techData,
  },
  {
    id: 'commerce',
    category: 'Commerce – Vente' as const,
    title: 'COMMERCE VENTE',
    exactDescription:
      "Maîtrisez les techniques de négociation, de développement commercial et de gestion de la relation client. Cette filière permet d'acquérir les compétences nécessaires pour évoluer dans les métiers du commerce, de la vente et du développement d'affaires.",
    image: IMAGES.commerceVente,
  },
  {
    id: 'management',
    category: 'Management et Gestion' as const,
    title: 'MANAGEMENT GESTION',
    exactDescription:
      'Acquérez les fondamentaux du management, de la gestion et du pilotage des organisations. Cette filière prépare les étudiants à coordonner des équipes, gérer des projets et contribuer à la performance des entreprises dans un environnement en constante évolution.',
    image: IMAGES.alternance,
  },
];

export const REASONS_TO_CHOOSE = [
  {
    title: 'Formation reconnue et adaptée',
    description: 'Des BTS conçus selon les besoins réels du marché du travail.',
  },
  {
    title: 'Apprentissage pratique',
    description: 'une pédagogie basée sur des cas concrets et des mises en situation.',
  },
  {
    title: 'Accompagnement personnalisé',
    description: 'un suivi individuel pour guider chaque étudiant vers la réussite.',
  },
  {
    title: 'Stages et alternance',
    description: 'des opportunités professionnelles grâce à un réseau d’entreprises partenaires.',
  },
  {
    title: 'Insertion professionnelle',
    description: 'un objectif centré sur l’employabilité rapide et durable après le BTS.',
  },
  {
    title: 'Encadrement pédagogique de qualité',
    description: 'des enseignants et intervenants engagés pour garantir un apprentissage efficace.',
  },
];

export const CFA_14_MISSIONS = [
  'Effectuer un suivi des apprentis, y compris ceux en situation de handicap, sur les différents plans que sont : les connaissances, les compétences et l’intégration vers l’emploi, tout en suivant un projet professionnel établi.Le CFA se veut être un soutien important pour les personnes en situation de handicap en recherche d’un emploi. De l’entrée en CFA à l’intégration en entreprise, le CFA ajuste le contrat d’apprentissage afin que tout se passe pour le mieux sur le lieu de travail. Pour cela, dans chaque CFA, des référents sont désignés pour aider à l’intégration des personnes en situation de handicap.',
  'Guider les apprentis dans leur recherche d’emploi et les recommander aux employeurs ;',
  'Garantir une cohérence entre la formation à l’école et en entreprise, avec la mise en place d’une communication privilégiée entre les formateurs et les maîtres d’apprentissage ;',
  'Dès la rentrée, communiquer aux apprentis leurs droits et devoirs en tant qu’apprentis et en tant que salariés et des règles applicables en matière de santé et de sécurité en milieu professionnel ;',
  'Autoriser les apprentis à poursuivre leur formation pendant 6 mois malgré une rupture de contrat avec leur employeur et les accompagner dans la recherche d’un nouveau contrat d’apprentissage, en partenariat avec le service public de l’emploi ;',
  'En parallèle du service public de l’emploi, spécifiquement les missions locales, accompagner les apprentis dans leurs difficultés sociales et matériel susceptibles de compromettre le bon déroulement de leur apprentissage ;',
  'Encourager l’égalité homme/femme et communiquer sur la prévention du harcèlement sexuel au travail au sein des structures d’accueil des apprentis en sensibilisant les formateurs, les maîtres d’apprentissage et les apprentis. Les objectifs sont de promouvoir les formations qui mettent en avant les avantages de la mixité et de lutter contre la répartition sexuée des métiers ;',
  'Favoriser la mixité des métiers et l’égalité professionnelle entre les femmes et les hommes en mettant en place des actions de communication pour les apprentis',
  'Favoriser, au-delà de l’égalité entre les femmes et les hommes, la diversité au sein de leurs structures en sensibilisant les formateurs, les maîtres d’apprentissage et les apprentis à l’égalité des chances et à la lutte contre toutes formes de discriminations et en menant une politique d’orientation et de promotion des formations qui mette en avant les avantages de la diversité ;',
  'Encourager la mobilité nationale et internationale des apprentis en nommant un personnel dédié, qui peut comprendre un référent mobilité mobilisant, au niveau national, les ressources locales et, au niveau international, les programmes de l’Union européenne, et en mentionnant, le cas échéant, dans le contenu de la formation, la période de mobilité ;',
  'Garantir un suivi et un accompagnement des apprentis lorsque la formation est dispensée en tout ou partie à distance ;',
  'Évaluer les compétences acquises par les apprentis, y compris sous la forme d’un contrôle continu, dans le respect des règles définies par chaque organisme certificateur ;',
  'Accompagner les apprentis ayant interrompu leur formation et ceux n’ayant pas, à l’issue de leur formation, obtenu de diplôme ou de titre à finalité professionnelle vers les personnes et les organismes susceptibles de les accompagner dans la définition d’un projet de poursuite de formation ;',
  'Orienter les apprentis dans leurs démarches pour accéder aux aides auxquelles ils peuvent prétendre au regard de la législation et de la réglementation en vigueur.',
];

export const TUITION_ROWS = [
  { level: 'Titre Professionnel', initial: '4 990 €', reg: '1 000 €', deposit: '1 000 €', e1: '1 596 €', e2: '1 197 €', e3: '1 197 €', app: '10 000 €', appReg: 'Pas de frais' },
  { level: 'BTS 1', initial: '5 990 €', reg: '1 000 €', deposit: '1 000 €', e1: '1 996 €', e2: '1 497 €', e3: '1 497 €', app: '10 000 €', appReg: 'Pas de frais' },
  { level: 'BTS 2', initial: '5 990 €', reg: '1 000 €', deposit: '1 000 €', e1: '1 996 €', e2: '1 497 €', e3: '1 497 €', app: '10 000 €', appReg: 'Pas de frais' },
  { level: 'Bachelor 1', initial: '6 490 €', reg: '1 000 €', deposit: '1 000 €', e1: '2 196 €', e2: '1 647 €', e3: '1 647 €', app: '10 000 €', appReg: 'Pas de frais' },
  { level: 'Bachelor 2', initial: '6 490 €', reg: '1 000 €', deposit: '1 000 €', e1: '2 196 €', e2: '1 647 €', e3: '1 647 €', app: '10 000 €', appReg: 'Pas de frais' },
  { level: 'Bachelor 3', initial: '6 490 €', reg: '1 000 €', deposit: '1 000 €', e1: '2 196 €', e2: '1 647 €', e3: '1 647 €', app: '10 000 €', appReg: 'Pas de frais' },
  { level: 'Mastère 1', initial: '7 990 €', reg: '1 000 €', deposit: '1 000 €', e1: '2 796 €', e2: '2 097 €', e3: '2 097 €', app: '11 500 € dont 750 € reste à charge (loi finances 2025)', appReg: 'Pas de frais' },
  { level: 'Mastère 2', initial: '7 990 €', reg: '1 000 €', deposit: '1 000 €', e1: '2 796 €', e2: '2 097 €', e3: '2 097 €', app: '11 500 € dont 750 € reste à charge (loi finances 2025)', appReg: 'Pas de frais' },
  { level: 'Mastère Spécialisé', initial: '5 990 €', reg: '1 000 €', deposit: '1 000 €', e1: '1 996 €', e2: '1 497 €', e3: '1 497 €', app: '11 500 € dont 750 € reste à charge (loi finances 2025)', appReg: 'Pas de frais' },
  { level: 'MBA', initial: '8 990 €', reg: '1 000 €', deposit: '1 000 €', e1: '3 596 €', e2: '2 697 €', e3: '2 697 €', app: '10 500 € dont 750 € reste à charge (loi finances 2025)', appReg: 'Pas de frais' },
];
