// Contenu exact extrait directement des pages WordPress de https://marnevalleebts.fr/

export interface ExactContentItem {
  type: 'p' | 'li' | 'sub';
  text: string;
}

export interface ExactBtsSection {
  heading: string;
  items: ExactContentItem[];
}

export interface ExactBtsPage {
  h1: string;
  sections: ExactBtsSection[];
}

export interface ExactBlock {
  tag: string;
  text: string;
}

export const EXACT_CFA_14_MISSIONS: string[] = [
  "Effectuer un suivi des apprentis, y compris ceux en situation de handicap, sur les différents plans que sont : les connaissances, les compétences et l’intégration vers l’emploi, tout en suivant un projet professionnel établi.Le CFA se veut être un soutien important pour les personnes en situation de handicap en recherche d’un emploi. De l’entrée en CFA à l’intégration en entreprise, le CFA ajuste le contrat d’apprentissage afin que tout se passe pour le mieux sur le lieu de travail. Pour cela, dans chaque CFA, des référents sont désignés pour aider à l’intégration des personnes en situation de handicap.",
  "Guider les apprentis dans leur recherche d’emploi et les recommander aux employeurs ;",
  "Garantir une cohérence entre la formation à l’école et en entreprise, avec la mise en place d’une communication privilégiée entre les formateurs et les maîtres d’apprentissage ;",
  "Dès la rentrée, communiquer aux apprentis leurs droits et devoirs en tant qu’apprentis et en tant que salariés et des règles applicables en matière de santé et de sécurité en milieu professionnel ;",
  "Autoriser les apprentis à poursuivre leur formation pendant 6 mois malgré une rupture de contrat avec leur employeur et les accompagner dans la recherche d’un nouveau contrat d’apprentissage, en partenariat avec le service public de l’emploi ;",
  "En parallèle du service public de l’emploi, spécifiquement les missions locales, accompagner les apprentis dans leurs difficultés sociales et matériel susceptibles de compromettre le bon déroulement de leur apprentissage ;",
  "Encourager l’égalité homme/femme et communiquer sur la prévention du harcèlement sexuel au travail au sein des structures d’accueil des apprentis en sensibilisant les formateurs, les maîtres d’apprentissage et les apprentis. Les objectifs sont de promouvoir les formations qui mettent en avant les avantages de la mixité et de lutter contre la répartition sexuée des métiers ;",
  "Favoriser la mixité des métiers et l’égalité professionnelle entre les femmes et les hommes en mettant en place des actions de communication pour les apprentis",
  "Favoriser, au-delà de l’égalité entre les femmes et les hommes, la diversité au sein de leurs structures en sensibilisant les formateurs, les maîtres d’apprentissage et les apprentis à l’égalité des chances et à la lutte contre toutes formes de discriminations et en menant une politique d’orientation et de promotion des formations qui mette en avant les avantages de la diversité ;",
  "Encourager la mobilité nationale et internationale des apprentis en nommant un personnel dédié, qui peut comprendre un référent mobilité mobilisant, au niveau national, les ressources locales et, au niveau international, les programmes de l’Union européenne, et en mentionnant, le cas échéant, dans le contenu de la formation, la période de mobilité ;",
  "Garantir un suivi et un accompagnement des apprentis lorsque la formation est dispensée en tout ou partie à distance ;",
  "Évaluer les compétences acquises par les apprentis, y compris sous la forme d’un contrôle continu, dans le respect des règles définies par chaque organisme certificateur ;",
  "Accompagner les apprentis ayant interrompu leur formation et ceux n’ayant pas, à l’issue de leur formation, obtenu de diplôme ou de titre à finalité professionnelle vers les personnes et les organismes susceptibles de les accompagner dans la définition d’un projet de poursuite de formation ;",
  "Orienter les apprentis dans leurs démarches pour accéder aux aides auxquelles ils peuvent prétendre au regard de la législation et de la réglementation en vigueur."
];

export const EXACT_ESPACE_INFO = {
  "h1": "Espace Infos",
  "stageHeading": "Stage et emploi",
  "stageParagraphs": [
    "MARNE LA VALLÉE BTS soutient l’accès à la professionnalisation en proposant à ses étudiants des offres de stages et d’alternance auprès de ses entreprises partenaires. Vous pouvez contacter l’établissement au moment de votre inscription.",
    "Par ailleurs, MARNE LA VALLÉE BTS se veut le relais des meilleures opportunités de stages pour les étudiants en France. Nous mettons à disposition des ressources et des liens utiles vers des plateformes de stages en France et à l’international."
  ],
  "indicateurHeading": "Indicateur de performance",
  "indicateurDownloadLabel": "Télécharger le fichier",
  "indicateurPlatforms": [
    "la-releve.com",
    "stage.fr",
    "kapstages.com",
    "jobs-stages.letudiant.fr",
    "jd.apec.fr",
    "studyrama-emploi.com",
    "directetudiant.com",
    "iquesta.com",
    "monstageenligne.fr",
    "linkedIn.com",
    "emploi.trovit.fr",
    "keljob.com",
    "monster.fr",
    "jobaroundme.org",
    "Glassdoor.fr",
    "Emploi-Evenementiel.fr",
    "jobteaser.com"
  ],
  "missionsHeading": "Les 14 missions d’un CFA",
  "missions": [
    "Effectuer un suivi des apprentis, y compris ceux en situation de handicap, sur les différents plans que sont : les connaissances, les compétences et l’intégration vers l’emploi, tout en suivant un projet professionnel établi.Le CFA se veut être un soutien important pour les personnes en situation de handicap en recherche d’un emploi. De l’entrée en CFA à l’intégration en entreprise, le CFA ajuste le contrat d’apprentissage afin que tout se passe pour le mieux sur le lieu de travail. Pour cela, dans chaque CFA, des référents sont désignés pour aider à l’intégration des personnes en situation de handicap.",
    "Guider les apprentis dans leur recherche d’emploi et les recommander aux employeurs ;",
    "Garantir une cohérence entre la formation à l’école et en entreprise, avec la mise en place d’une communication privilégiée entre les formateurs et les maîtres d’apprentissage ;",
    "Dès la rentrée, communiquer aux apprentis leurs droits et devoirs en tant qu’apprentis et en tant que salariés et des règles applicables en matière de santé et de sécurité en milieu professionnel ;",
    "Autoriser les apprentis à poursuivre leur formation pendant 6 mois malgré une rupture de contrat avec leur employeur et les accompagner dans la recherche d’un nouveau contrat d’apprentissage, en partenariat avec le service public de l’emploi ;",
    "En parallèle du service public de l’emploi, spécifiquement les missions locales, accompagner les apprentis dans leurs difficultés sociales et matériel susceptibles de compromettre le bon déroulement de leur apprentissage ;",
    "Encourager l’égalité homme/femme et communiquer sur la prévention du harcèlement sexuel au travail au sein des structures d’accueil des apprentis en sensibilisant les formateurs, les maîtres d’apprentissage et les apprentis. Les objectifs sont de promouvoir les formations qui mettent en avant les avantages de la mixité et de lutter contre la répartition sexuée des métiers ;",
    "Favoriser la mixité des métiers et l’égalité professionnelle entre les femmes et les hommes en mettant en place des actions de communication pour les apprentis",
    "Favoriser, au-delà de l’égalité entre les femmes et les hommes, la diversité au sein de leurs structures en sensibilisant les formateurs, les maîtres d’apprentissage et les apprentis à l’égalité des chances et à la lutte contre toutes formes de discriminations et en menant une politique d’orientation et de promotion des formations qui mette en avant les avantages de la diversité ;",
    "Encourager la mobilité nationale et internationale des apprentis en nommant un personnel dédié, qui peut comprendre un référent mobilité mobilisant, au niveau national, les ressources locales et, au niveau international, les programmes de l’Union européenne, et en mentionnant, le cas échéant, dans le contenu de la formation, la période de mobilité ;",
    "Garantir un suivi et un accompagnement des apprentis lorsque la formation est dispensée en tout ou partie à distance ;",
    "Évaluer les compétences acquises par les apprentis, y compris sous la forme d’un contrôle continu, dans le respect des règles définies par chaque organisme certificateur ;",
    "Accompagner les apprentis ayant interrompu leur formation et ceux n’ayant pas, à l’issue de leur formation, obtenu de diplôme ou de titre à finalité professionnelle vers les personnes et les organismes susceptibles de les accompagner dans la définition d’un projet de poursuite de formation ;",
    "Orienter les apprentis dans leurs démarches pour accéder aux aides auxquelles ils peuvent prétendre au regard de la législation et de la réglementation en vigueur."
  ]
};

export const EXACT_TARIFS_SCOLARITE_TABLE: string[][] = [
  [
    "Niveau d'études",
    "Formation en Initiale",
    "Formation en Apprentissage"
  ],
  [
    "Frais annuels de scolarité",
    "Frais d’Inscription (non remboursable, valable pour 2 rentrées)",
    "Acompte de scolarité (min 1 000 € – remboursable en cas de refus de visa)",
    "1re échéance (40 %)",
    "2e échéance (30 %)",
    "3e échéance (30 %)",
    "Frais annuels de scolarité",
    "Frais d'inscription"
  ],
  [
    "Titre Professionnel",
    "4 990 €",
    "1 000 €",
    "1 000 €",
    "1 596 €",
    "1 197 €",
    "1 197 €",
    "10 000 €",
    "Pas de frais"
  ],
  [
    "BTS 1",
    "5 990 €",
    "1 000 €",
    "1 000 €",
    "1 996 €",
    "1 497 €",
    "1 497 €",
    "10 000 €",
    "Pas de frais"
  ],
  [
    "BTS 2",
    "5 990 €",
    "1 000 €",
    "1 000 €",
    "1 996 €",
    "1 497 €",
    "1 497 €",
    "10 000 €",
    "Pas de frais"
  ],
  [
    "Bachelor 1",
    "6 490 €",
    "1 000 €",
    "1 000 €",
    "2 196 €",
    "1 647 €",
    "1 647 €",
    "10 000 €",
    "Pas de frais"
  ],
  [
    "Bachelor 2",
    "6 490 €",
    "1 000 €",
    "1 000 €",
    "2 196 €",
    "1 647 €",
    "1 647 €",
    "10 000 €",
    "Pas de frais"
  ],
  [
    "Bachelor 3",
    "6 490 €",
    "1 000 €",
    "1 000 €",
    "2 196 €",
    "1 647 €",
    "1 647 €",
    "10 000 €",
    "Pas de frais"
  ],
  [
    "Mastère 1",
    "7 990 €",
    "1 000 €",
    "1 000 €",
    "2 796 €",
    "2 097 €",
    "2 097 €",
    "11 500 € dont 750 € reste à charge (loi finances 2025)",
    "Pas de frais"
  ],
  [
    "Mastère 2",
    "7 990 €",
    "1 000 €",
    "1 000 €",
    "2 796 €",
    "2 097 €",
    "2 097 €",
    "11 500 € dont 750 € reste à charge (loi finances 2025)",
    "Pas de frais"
  ],
  [
    "Mastère Spécialisé",
    "5 990 €",
    "1 000 €",
    "1 000 €",
    "1 996 €",
    "1 497 €",
    "1 497 €",
    "11 500 € dont 750 € reste à charge (loi finances 2025)",
    "Pas de frais"
  ],
  [
    "MBA",
    "8 990 €",
    "1 000 €",
    "1 000 €",
    "3 596 €",
    "2 697 €",
    "2 697 €",
    "10 500 € dont 750 € reste à charge (loi finances 2025)",
    "Pas de frais"
  ]
];

export const EXACT_MOYENS_FINANCEMENT_TABLE: string[][] = [
  [
    "Type de financement",
    "Description",
    "Public concerné",
    "Avantages",
    "Conditions / Modalités",
    "Observations"
  ],
  [
    "💳 Financement personnel",
    "La formation est financée par les ressources personnelles de l’étudiant, incluant l’épargne personnelle et/ou le soutien financier familial.",
    "Tous les étudiants",
    "Mise en place simple, rapide, sans intermédiaire.",
    "Disposer de fonds propres ou d’un accompagnement familial.",
    "Solution directe pour les étudiants souhaitant gérer eux-mêmes le financement de leurs études."
  ],
  [
    "🏦 Prêt étudiant",
    "Recours possible à un prêt étudiant auprès de la Caisse d’Épargne ou via MBN Global Finance, en se rapprochant du campus de Torcy.",
    "Étudiants ayant besoin d’un financement bancaire",
    "Permet de couvrir les frais de scolarité avec un remboursement différé après les études.",
    "Possibilité d’ouverture de compte avec le code de partenariat du groupe MBN pour bénéficier de conditions préférentielles.",
    "Intéressant pour étaler la charge financière dans le temps."
  ],
  [
    "💼 Job étudiant / Stage alterné",
    "L’exercice d’un emploi étudiant ou la réalisation de stages rémunérés permet de générer un revenu complémentaire pendant la formation.",
    "Étudiants souhaitant financer partiellement leurs études",
    "Aide à financer les études tout en développant une première expérience professionnelle.",
    "Nécessite une bonne organisation entre études et activité professionnelle.",
    "Solution adaptée aux profils autonomes et motivés."
  ],
  [
    "📄 France Travail (AIF)",
    "Une demande de financement peut être effectuée auprès de France Travail dans le cadre de l’Aide Individuelle à la Formation (AIF).",
    "Demandeurs d’emploi ou personnes en reconversion",
    "Peut permettre une prise en charge totale ou partielle du coût de la formation.",
    "La formation doit s’inscrire dans un projet professionnel validé.",
    "Sous réserve de validation du dossier par France Travail."
  ],
  [
    "🎓 Bourse régionale",
    "Une demande de bourse régionale peut être envisagée selon les dispositifs disponibles pour obtenir un soutien financier complémentaire.",
    "Étudiants éligibles selon les critères de la région concernée",
    "Allège le coût des études grâce à un appui financier complémentaire.",
    "Dépend des aides et critères d’attribution en vigueur.",
    "À vérifier selon le profil de l’étudiant et sa localisation."
  ],
  [
    "🔄 Alternance",
    "La formation peut être suivie dans le cadre d’un contrat d’apprentissage ou de professionnalisation.",
    "Étudiants souhaitant étudier tout en travaillant",
    "L’entreprise prend en charge les frais de formation et verse une rémunération mensuelle à l’étudiant.",
    "Signature d’un contrat d’alternance avec une entreprise.",
    "Solution très avantageuse pour allier formation et expérience professionnelle."
  ],
  [
    "📚 Plan de Développement des Compétences (PDC)",
    "Financement de la formation par l’employeur dans le cadre d’un projet d’évolution ou de montée en compétences.",
    "Salariés ou professionnels en activité",
    "La formation peut être prise en charge par l’employeur.",
    "Nécessite l’accord de l’entreprise dans le cadre du plan de formation.",
    "Particulièrement adapté aux personnes en poste souhaitant évoluer."
  ]
];

export const EXACT_TARIFS_DISTANCE_TABLE: string[][] = [
  [
    "Niveau d’études",
    "Inscription (Non remboursable)",
    "Frais de scolarité",
    "Total",
    "1ère tranche (40%), À la rentrée",
    "2ème tranche (30%), Avant partiels 1e semestre",
    "3ème tranche (30%), Avant partiels 2e semestre"
  ],
  [
    "BTS 1",
    "1 000 €",
    "3 245 €",
    "4 245 €",
    "1 298 €",
    "973.5 €",
    "973.5 €"
  ],
  [
    "BTS 2",
    "1 000 €",
    "3 245 €",
    "4 245 €",
    "1 298 €",
    "973.5 €",
    "973.5 €"
  ],
  [
    "BACHELOR 1",
    "1 000 €",
    "3 495 €",
    "4 495 €",
    "1 398 €",
    "1 048.5 €",
    "1 048.5 €"
  ],
  [
    "BACHELOR 2",
    "1 000 €",
    "3 495 €",
    "4 495 €",
    "1 398 €",
    "1 048.5 €",
    "1 048.5 €"
  ],
  [
    "BACHELOR 3",
    "1 000 €",
    "3 495 €",
    "4 495 €",
    "1 398 €",
    "1 048.5 €",
    "1 048.5 €"
  ],
  [
    "MASTER 1",
    "1 000 €",
    "4 500 €",
    "5 500 €",
    "1 800 €",
    "1 350 €",
    "1 350 €"
  ],
  [
    "MASTER 2",
    "1 000 €",
    "4 500 €",
    "5 500 €",
    "1 800 €",
    "1 350 €",
    "1 350 €"
  ]
];

export const EXACT_BTS_PAGES: Record<string, ExactBtsPage> = {
  "ndrc": {
    "h1": "BTS NDRC",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Négociation et Digitalisation de la Relation Client (NDRC) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des commerciaux polyvalents capables de gérer la relation client dans sa globalité, en s’appuyant fortement sur les outils numériques."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés de la gestion de la clientèle, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS NDRC permet de développer les compétences nécessaires en management commercial et en digitalisation de l’activité commerciale afin de répondre aux besoins des personnes fragiles et de leurs familles."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3"
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Négociation et Digitalisation de la Relation Client (NDRC) de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Organiser et mener des visites commerciales ou des rendez-vous de prospection (sur le terrain ou en point de vente)"
          },
          {
            "type": "li",
            "text": "Élaborer des offres commerciales sur mesure et négocier les conditions de vente."
          },
          {
            "type": "li",
            "text": "Assurer le suivi et la fidélisation du portefeuille client."
          },
          {
            "type": "li",
            "text": "Créer, animer et optimiser un site e-commerce ou des vitrines digitales"
          },
          {
            "type": "li",
            "text": "Produire du contenu pour les réseaux sociaux et développer les ventes via le social selling."
          },
          {
            "type": "li",
            "text": "Analyser l’audience et le comportement des acheteurs en ligne pour améliorer la conversion."
          },
          {
            "type": "li",
            "text": "Développer et animer un réseau de partenaires, de distributeurs ou de vente directe."
          },
          {
            "type": "li",
            "text": "Organiser des événements commerciaux et stimuler le réseau de vente."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation:"
          },
          {
            "type": "p",
            "text": "Etudes de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Négociateur.rice"
          },
          {
            "type": "li",
            "text": "Délégué commercial."
          },
          {
            "type": "li",
            "text": "Conseiller commercial"
          },
          {
            "type": "li",
            "text": "Chargé d’affaires ou de clientèle"
          },
          {
            "type": "li",
            "text": "Technico-commercial"
          },
          {
            "type": "li",
            "text": "Télévendeur.se"
          },
          {
            "type": "li",
            "text": "Téléconseiller"
          },
          {
            "type": "li",
            "text": "Conseiller client à distance"
          },
          {
            "type": "li",
            "text": "Conseiller clientèle"
          },
          {
            "type": "li",
            "text": "ne de la vente à distance"
          },
          {
            "type": "li",
            "text": "Animateur commercial site e-commerce"
          },
          {
            "type": "li",
            "text": "Assistant responsable e-commerce"
          },
          {
            "type": "li",
            "text": "Commercial e-commerce"
          },
          {
            "type": "li",
            "text": "Commercial web-e-commerce"
          },
          {
            "type": "li",
            "text": "Chef de secteur"
          },
          {
            "type": "li",
            "text": "e-marchandiseur.se"
          },
          {
            "type": "li",
            "text": "Animateur réseau"
          },
          {
            "type": "li",
            "text": "Animateur des ventes"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Négociation et Digitalisation de la Relation Client (NDRC) de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac STMG (sciences et technologies du management et de la gestion), un bac pro métiers du commerce et de la vente (option animation et gestion de l’espace commercial ou option prospection clientèle et valorisation de l’offre commerciale)."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS NDRC se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "li",
            "text": "Culture économique, juridique et managériale pour l’informatique"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Relation client et négociation-vente"
          },
          {
            "type": "li",
            "text": "Relation client à distance et digitalisation"
          },
          {
            "type": "li",
            "text": "Relation client et animation de réseaux"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "mco": {
    "h1": "BTS MCO",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Management Commercial Opérationnel (MCO) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des professionnels capables de prendre la responsabilité de tout ou partie d’une unité commerciale pour développer ses ventes et sa rentabilité."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés de la gestion commerciale, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS MCO permet de développer les compétences nécessaires en management des opérations commerciales."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3"
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "6Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2027"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Management Commercial Opérationnel (MCO) de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Accueillir, conseiller et fidéliser la clientèle."
          },
          {
            "type": "li",
            "text": "Conduire des négociations commerciales."
          },
          {
            "type": "li",
            "text": "Exploiter les données clients (CRM) pour personnaliser les offres."
          },
          {
            "type": "li",
            "text": "Agencer l’espace de vente (merchandising) et mettre en valeur les produits."
          },
          {
            "type": "li",
            "text": "Organiser des opérations promotionnelles et des événements commerciaux."
          },
          {
            "type": "li",
            "text": "Développer la présence digitale de l’unité commerciale (click & collect, réseaux sociaux)."
          },
          {
            "type": "li",
            "text": "Gérer les approvisionnements, les stocks et la chaîne logistique du point de vente."
          },
          {
            "type": "li",
            "text": "Fixer les prix, établir des prévisions de ventes et élaborer des budgets."
          },
          {
            "type": "li",
            "text": "Analyser les indicateurs de performance (chiffre d’affaires, panier moyen, marge)."
          },
          {
            "type": "li",
            "text": "Participer au recrutement, à l’intégration et à la formation des collaborateurs."
          },
          {
            "type": "li",
            "text": "Organiser le travail de l’équipe (plannings, répartition des tâches)."
          },
          {
            "type": "li",
            "text": "Évaluer les performances individuelles et collectives."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation:"
          },
          {
            "type": "p",
            "text": "Etudes de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Conseiller de vente et de services"
          },
          {
            "type": "li",
            "text": "Vendeur/conseil"
          },
          {
            "type": "li",
            "text": "Vendeur/conseiller e-commerce"
          },
          {
            "type": "li",
            "text": "Chargé de clientèle"
          },
          {
            "type": "li",
            "text": "Chargé du service client"
          },
          {
            "type": "li",
            "text": "Marchandiseur"
          },
          {
            "type": "li",
            "text": "Manageur adjoint"
          },
          {
            "type": "li",
            "text": "Second de rayon"
          },
          {
            "type": "li",
            "text": "Manager d’une unité commerciale de proximité"
          },
          {
            "type": "li",
            "text": "Chef des ventes"
          },
          {
            "type": "li",
            "text": "Chef de rayon"
          },
          {
            "type": "li",
            "text": "Responsable e-commerce"
          },
          {
            "type": "li",
            "text": "Responsable de drive"
          },
          {
            "type": "li",
            "text": "Responsable adjoint"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Management Commercial Opérationnel (MCO) de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac STMG (sciences et technologies du management et de la gestion), un bac pro métiers du commerce et de la vente."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS MCO se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "li",
            "text": "Culture économique, juridique et managériale pour l’informatique"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Développement de la relation client et vente conseil"
          },
          {
            "type": "li",
            "text": "Gestion opérationnelle"
          },
          {
            "type": "li",
            "text": "Management de l’équipe commerciale"
          },
          {
            "type": "li",
            "text": "Gestion de l’offre commerciale"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "ci": {
    "h1": "bTS commerce international",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Commerce International (CI) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des spécialistes de l’opérationnel et du développement commercial à l’étranger, capables d’évoluer dans un environnement multilingue et interculturel."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés du pilotage des activités d’import/export, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS CI permet de développer les compétences nécessaires à la conduite des opérations commerciales internationales."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se poursuivent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          }
        ]
      },
      {
        "heading": "Modalités",
        "items": []
      },
      {
        "heading": "L’accès à nos formations peut être initié :",
        "items": [
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "À l’initiative du salarié avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Par alternance"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissances et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Commerce International (CI) de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Analyser les marchés cibles et effectuer une veille d’information."
          },
          {
            "type": "li",
            "text": "Définir une stratégie d’approche et organiser des actions de prospection."
          },
          {
            "type": "li",
            "text": "Négocier et adapter l’offre aux marchés visés."
          },
          {
            "type": "li",
            "text": "Établir les propositions commerciales et négocier les contrats d’achat/vente."
          },
          {
            "type": "li",
            "text": "Coordonner la chaîne logistique internationale (transport, douane, assurances)."
          },
          {
            "type": "li",
            "text": "Gérer le suivi administratif, les paiements et le risque de change"
          },
          {
            "type": "li",
            "text": "Travailler au quotidien dans au moins deux langues étrangères (dont l’anglais)."
          },
          {
            "type": "li",
            "text": "Adapter sa communication aux codes culturels des partenaires commerciaux."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation:"
          },
          {
            "type": "p",
            "text": "Etudes de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Assistant commercial export/import"
          },
          {
            "type": "li",
            "text": "Assistant transit"
          },
          {
            "type": "li",
            "text": "Gestionnaire administration des ventes (ADV) international"
          },
          {
            "type": "li",
            "text": "Assistant représentant en douane"
          },
          {
            "type": "li",
            "text": "Assistant référent douane"
          },
          {
            "type": "li",
            "text": "Assistant logistique international"
          },
          {
            "type": "li",
            "text": "Assistant acheteur international"
          },
          {
            "type": "li",
            "text": "Chargé de zone export"
          },
          {
            "type": "li",
            "text": "Responsable des achats internationaux"
          },
          {
            "type": "li",
            "text": "Courtier international"
          },
          {
            "type": "li",
            "text": "Chef de produit international"
          },
          {
            "type": "li",
            "text": "Chargé de mission « conformité internationale »"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Commerce International (CI) de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac STMG (sciences et technologies du management et de la gestion), un bac pro (Organisation de transport de marchandise ou assistance à la gestion des organisations et de leurs activités)."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS CI se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "li",
            "text": "Culture économique, juridique et managériale pour l’informatique"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Relations Commerciales Interculturelles"
          },
          {
            "type": "li",
            "text": "Mise en Opérations Internationales"
          },
          {
            "type": "li",
            "text": "Développement commercial International"
          },
          {
            "type": "li",
            "text": "Stage professionnel (4 semaines consécutives à l’étranger, hors zone francophone)"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "cg": {
    "h1": "BTS Comptabilité et Gestion (CG)",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Comptabilité et Gestion (CG) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des techniciens capables de traduire en comptabilité toutes les opérations commerciales, financières ou administratives d’une organisation, tout en participant à son pilotage de gestion."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés du pilotage de la gestion comptable, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS CG permet de développer les compétences nécessaires pour garantir de la fiabilité des comptes et du respect des obligations légales et fiscales."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se poursuivent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          }
        ]
      },
      {
        "heading": "Modalités",
        "items": []
      },
      {
        "heading": "L’accès à nos formations peut être initié :",
        "items": [
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "À l’initiative du salarié avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Par alternance"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Comptabilité et Gestion (CG) de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Traiter les opérations courantes (achats, ventes, trésorerie) et les travaux d’inventaire de fin d’année."
          },
          {
            "type": "li",
            "text": "Établir les déclarations fiscales (TVA, impôts) et assurer la conformité avec la réglementation."
          },
          {
            "type": "li",
            "text": "Préparer les bulletins de paie et établir les déclarations sociales auprès des organismes."
          },
          {
            "type": "li",
            "text": "Analyser la santé financière de l’entreprise (bilan, compte de résultat, ratios)."
          },
          {
            "type": "li",
            "text": "Calculer des coûts de revient, élaborer des budgets prévisionnels et mesurer les écarts."
          },
          {
            "type": "li",
            "text": "Produire des tableaux de bord pour aider les dirigeants à la prise de décision."
          },
          {
            "type": "li",
            "text": "Exploiter les logiciels de comptabilité et les progiciels de gestion intégrés (PGI)."
          },
          {
            "type": "li",
            "text": "Veiller à la sécurité, à l’archivage et à la fiabilité des données financières."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation :"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Comptable unique (en PME)"
          },
          {
            "type": "li",
            "text": "Assistant / Collaborateur en cabinet d’expertise comptable"
          },
          {
            "type": "li",
            "text": "Comptable spécialisé (en grand groupe)"
          },
          {
            "type": "li",
            "text": "Assistant contrôleur de gestion"
          },
          {
            "type": "li",
            "text": "Gestionnaire de paie"
          },
          {
            "type": "li",
            "text": "Comptable principal / Chef comptable"
          },
          {
            "type": "li",
            "text": "Responsable de la paie"
          },
          {
            "type": "li",
            "text": "Contrôleur de gestion"
          },
          {
            "type": "li",
            "text": "Chef de mission en cabinet d’expertise"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Assurance de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac STMG (sciences et technologies du management et de la gestion), un bac pro."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS CG se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "li",
            "text": "Culture économique, juridique et managériale pour l’informatique"
          },
          {
            "type": "li",
            "text": "Mathématiques appliquées"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Processus comptable des opérations commerciales"
          },
          {
            "type": "li",
            "text": "Contrôle et production de l’information financière"
          },
          {
            "type": "li",
            "text": "Gestion des obligations fiscales"
          },
          {
            "type": "li",
            "text": "Analyse et prévision de l’activité"
          },
          {
            "type": "li",
            "text": "Gestion des relations sociales"
          },
          {
            "type": "li",
            "text": "Analyse de la situation financière"
          },
          {
            "type": "li",
            "text": "Fiabilisation de l’information et du système d’Information comptable (SIC)"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "banque": {
    "h1": "BTS BANQUE",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Banque de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des professionnels opérationnels capables d’exercer des activités de conseil, de développement et de gestion de la relation client dans le secteur bancaire."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés de la gestion des produits et services bancaires ainsi que du développement commercial en banque, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS Banque permet de développer les compétences nécessaires à la promotion des services bancaires et financiers et au développement commercial."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Banque de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Accueillir et accompagner les clients dans leurs démarches et leurs projets bancaires."
          },
          {
            "type": "li",
            "text": "Analyser les besoins et la situation du client afin de proposer des solutions adaptées."
          },
          {
            "type": "li",
            "text": "Conseiller et commercialiser les produits et services bancaires, d’épargne, de crédit et d’assurance."
          },
          {
            "type": "li",
            "text": "Développer et fidéliser un portefeuille clients en utilisant des techniques de relation commerciale adaptées."
          },
          {
            "type": "li",
            "text": "Maîtriser l’environnement économique, juridique et réglementaire du secteur bancaire."
          },
          {
            "type": "li",
            "text": "Utiliser efficacement les systèmes d’information et les outils numériques dans les activités bancaires et la relation client."
          },
          {
            "type": "li",
            "text": "Communiquer professionnellement, à l’oral comme à l’écrit, avec différents types de clients et d’interlocuteurs."
          },
          {
            "type": "li",
            "text": "Assurer une veille sur l’évolution du secteur bancaire, des produits, de la réglementation et des pratiques professionnelles."
          },
          {
            "type": "li",
            "text": "Adopter une posture professionnelle fondée sur l’éthique, la confidentialité, la qualité de service et la responsabilité."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation :"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Assistant conseiller clientèle – particuliers"
          },
          {
            "type": "li",
            "text": "Assistant chargé de clientèle bancaire"
          },
          {
            "type": "li",
            "text": "Assistant conseiller commercial bancaire"
          },
          {
            "type": "li",
            "text": "Assistant chargé de clientèle"
          },
          {
            "type": "li",
            "text": "Assistant conseiller en services bancaires"
          },
          {
            "type": "li",
            "text": "Gestionnaire de clientèle"
          },
          {
            "type": "li",
            "text": "Conseiller à distance / téléconseiller bancaire"
          },
          {
            "type": "li",
            "text": "Assistant commercial dans le secteur bancaire"
          },
          {
            "type": "li",
            "text": "Chargé d’accueil bancaire"
          },
          {
            "type": "li",
            "text": "Assistant dans les activités de crédit et de financement"
          },
          {
            "type": "li",
            "text": "Assistant conseiller en assurance au sein d’un établissement bancaire"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Banque de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac STMG (sciences et technologies du management et de la gestion), un bac pro."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS Banque se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Relation client bancaire"
          },
          {
            "type": "li",
            "text": "Développement commercial"
          },
          {
            "type": "li",
            "text": "Conseil et expertise en solutions bancaires et financières"
          },
          {
            "type": "li",
            "text": "Veille bancaire et environnement professionnel"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "assurance": {
    "h1": "BTS ASSURANCE",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Assurance de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des professionnels capables de concevoir, commercialiser et gérer des contrats d’assurance destinés aux particuliers, aux professionnels ou aux entreprises, tout en assurant l’accompagnement du client lors de la survenance de sinistres."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés de la gestion des sinistres, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS Assurance permet de développer les compétences nécessaires au développement commercial et à la gestion des sinistres."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Assurance de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Analyser les besoins des prospects et clients pour proposer des garanties adaptées (auto, habitation, santé, prévoyance, responsabilité civile)."
          },
          {
            "type": "li",
            "text": "Conduire des entretiens de vente, négocier et finaliser la souscription des contrats."
          },
          {
            "type": "li",
            "text": "Assurer la fidélisation et la gestion du portefeuille clients."
          },
          {
            "type": "li",
            "text": "Établir les contrats et traiter les modifications de garanties au cours de la vie du contrat."
          },
          {
            "type": "li",
            "text": "Enregistrer les déclarations de sinistres et vérifier l’application des garanties."
          },
          {
            "type": "li",
            "text": "Évaluer les dommages (avec ou sans l’appui d’un expert) et régler les indemnités aux assurés ou aux tiers."
          },
          {
            "type": "li",
            "text": "Manipuler les outils de gestion de la relation client (CRM) et les bases de données d’assurances."
          },
          {
            "type": "li",
            "text": "Exploiter les canaux digitaux dans les démarches de prospection et de suivi des dossiers."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation :"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Conseiller en assurances,"
          },
          {
            "type": "li",
            "text": "Collaborateur d’agent général"
          },
          {
            "type": "li",
            "text": "Conseiller souscripteur"
          },
          {
            "type": "li",
            "text": "Gestionnaire de contrats"
          },
          {
            "type": "li",
            "text": "Gestionnaire de sinistres"
          },
          {
            "type": "li",
            "text": "Agent général d’assurance"
          },
          {
            "type": "li",
            "text": "Assistant courtier"
          },
          {
            "type": "li",
            "text": "Assistant souscripteur risques complexes"
          },
          {
            "type": "li",
            "text": "Inspecteur commercial"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Assurance de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac STMG (sciences et technologies du management et de la gestion), un bac pro."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS Assurance se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Culture professionnelle et suivi du client"
          },
          {
            "type": "li",
            "text": "Développement commercial et conduite d’entretien"
          },
          {
            "type": "li",
            "text": "Accueil en situation de sinistre"
          },
          {
            "type": "li",
            "text": "Gestion des sinistres"
          },
          {
            "type": "li",
            "text": "Outils numériques et communication professionnelle"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "muh": {
    "h1": "BTS Management d’Unité d’Hébergement",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Management d’Unité d’Hébergement (MUH) de MARNE LA VALLÉE BTS est un diplôme inscrit au RNCP, de niveau 5, qui a pour objectif de former des professionnels polyvalents capables d’assurer la gestion complète d’une unité d’hébergement (hôtellerie, hôtellerie de plein air, résidences de tourisme, établissements de santé et sociaux, entre autres)."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des responsables d’établissements d’hébergement et/ou touristiques à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS MUH permet de développer les compétences nécessaires pour prendre des responsabilités d’encadrement intermédiaire dans une unité d’hébergement, avec une double compétence en gestion et en relation client."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès la première expérience professionnelle ou de poursuivre des études vers un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Management d’Unité d’Hébergement (MUH) de MARNE LA VALLÉE BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Maîtriser le cadre juridique et réglementaire propre à l’activité"
          },
          {
            "type": "li",
            "text": "Savoir élaborer, suivre et analyser les budgets d’exploitation spécifiques à l’hébergement afin de garantir la rentabilité"
          },
          {
            "type": "li",
            "text": "Diriger, motiver et former le personnel des différents services"
          },
          {
            "type": "li",
            "text": "Mettre en place des procédures de contrôle qualité et veiller au respect des normes d’hygiène, de sécurité et des standards de l’établissement"
          },
          {
            "type": "li",
            "text": "Assurer la maintenance préventive des installations ainsi que la gestion des fournisseurs et des stocks"
          },
          {
            "type": "li",
            "text": "Maîtriser les techniques de Revenue Management afin d’ajuster les prix et les canaux de distribution en temps réel pour maximiser le chiffre d’affaires"
          },
          {
            "type": "li",
            "text": "Gérer l’ensemble du parcours client afin de fidéliser la clientèle et améliorer l’e-réputation"
          },
          {
            "type": "li",
            "text": "Maîtriser les Property Management Systems, les outils de e-réputation et les techniques de marketing digital appliquées à l’hôtellerie"
          },
          {
            "type": "li",
            "text": "Mettre en place des procédures de gestion des risques liés à la sécurité des biens et des personnes, incluant la gestion de crise"
          },
          {
            "type": "li",
            "text": "Déployer des actions écoresponsables et sociales répondant aux enjeux actuels du secteur du tourisme"
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation :"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Assistant(e) gouvernant(e),"
          },
          {
            "type": "li",
            "text": "Gouvernant(e) d’étages,"
          },
          {
            "type": "li",
            "text": "Community Manager,"
          },
          {
            "type": "li",
            "text": "Chef de brigade réception,"
          },
          {
            "type": "li",
            "text": "Assistant(e) chef de réception"
          },
          {
            "type": "li",
            "text": "Correspondant local"
          },
          {
            "type": "li",
            "text": "Chargé de marketing"
          },
          {
            "type": "li",
            "text": "Chargé de promotion"
          },
          {
            "type": "li",
            "text": "Médiateur culturel"
          },
          {
            "type": "li",
            "text": "Responsable de l’accueil"
          },
          {
            "type": "li",
            "text": "Gouvernant(e) général(e)"
          },
          {
            "type": "li",
            "text": "Revenue ou Yield Manager"
          },
          {
            "type": "li",
            "text": "Directeur de l’hébergement"
          },
          {
            "type": "li",
            "text": "Directeur adjoint d’hébergement"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac ou tout diplôme de Niveau 4"
          },
          {
            "type": "p",
            "text": "Prérequis : Le BTS Management d’Unité d’Hébergement (MUH) est accessible aux titulaires d’un baccalauréat : Bac général, Bac professionnel (Métiers d’accueil, du commerce…), Bac technologique STHR (Sciences et Technologies de l’Hôtellerie et de la Restauration. Accessible également aux étudiants ayant validé un diplôme de niveau 4 ou une 1ère année BTS en lien avec la formation."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Matières de tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Anglais"
          },
          {
            "type": "li",
            "text": "Environnement économique et juridique"
          },
          {
            "type": "li",
            "text": "Une seconde langue étrangère"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Entrepreneuriat et pilotage de l’entreprise hôtelière"
          },
          {
            "type": "li",
            "text": "Management de l’entreprise hôtelière et mercatique des services"
          },
          {
            "type": "li",
            "text": "Conduite du projet entrepreneurial"
          },
          {
            "type": "li",
            "text": "Sciences et technologies de services en hébergement (1ere et 2e année)"
          },
          {
            "type": "li",
            "text": "Sciences en hôtellerie-restauration"
          },
          {
            "type": "li",
            "text": "Sciences et technologies culinaires"
          },
          {
            "type": "li",
            "text": "Sciences et technologies de services en restauration"
          },
          {
            "type": "li",
            "text": "Ingénierie en hôtellerie-restauration"
          },
          {
            "type": "li",
            "text": "Démarches éco-responsables en établissements touristiques"
          },
          {
            "type": "li",
            "text": "Stage Professionnel (Projet fin d’études)"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "mur": {
    "h1": "BTS Management d’Unité de Restauration",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Il offre également la possibilité de poursuivre les études en intégrant directement une troisième année de Bachelor."
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Management d’Unité de Restauration (MUR) de MARNE LA VALLÉE BTS est un diplôme inscrit au RNCP, de niveau 5, qui a pour objectif de former des professionnels capables de gérer l’ensemble des opérations d’une unité de restauration, qu’elle soit commerciale (traditionnelle, rapide, à thème) ou collective (scolaire, d’entreprise, hospitalière)."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des responsables des établissements de restauration à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS MUR permet de développer les compétences nécessaires pour prendre en charge la gestion complète et quotidienne d’une unité de restauration, en assurant à la fois sa performance économique et la qualité du service."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès la première expérience professionnelle ou de poursuivre des études vers un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Management d’Unité de Restauration (MUR) de MARNE LA VALLÉE BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Savoir analyser les performances et élaborer des budgets prévisionnels"
          },
          {
            "type": "li",
            "text": "Gérer les relations fournisseurs, négocier les prix, contrôler la qualité des produits et assurer la gestion des stocks afin de réduire le gaspillage et optimiser la rentabilité"
          },
          {
            "type": "li",
            "text": "Appliquer rigoureusement les normes d’hygiène et de sécurité alimentaire, ainsi que la législation du travail et des débits de boisson"
          },
          {
            "type": "li",
            "text": "Recruter, former, planifier et encadrer le personnel de salle et de cuisine, tout en développant la motivation et la cohésion d’équipe"
          },
          {
            "type": "li",
            "text": "Optimiser l’organisation du travail afin de garantir la qualité du service, même en période de forte affluence"
          },
          {
            "type": "li",
            "text": "Maîtriser les techniques de communication et de gestion des conflits, aussi bien au sein de l’équipe qu’avec la clientèle"
          },
          {
            "type": "li",
            "text": "Participer à l’élaboration de la carte, des menus et des prix en fonction des tendances du marché, des coûts et des objectifs de l’entreprise"
          },
          {
            "type": "li",
            "text": "Assurer un service de qualité, gérer les plaintes et les réclamations, et mettre en place des actions de fidélisation"
          },
          {
            "type": "li",
            "text": "Utiliser les outils numériques et les techniques de vente afin d’améliorer la visibilité et le chiffre d’affaires de l’établissement"
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation :"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Assistant de direction de restaurant"
          },
          {
            "type": "li",
            "text": "Responsable d’équipe ou de salle"
          },
          {
            "type": "li",
            "text": "Manager de restauration rapide ou thématique"
          },
          {
            "type": "li",
            "text": "Gérant d’unité de restauration collective"
          },
          {
            "type": "li",
            "text": "Maître d’hôtel (MH)"
          },
          {
            "type": "li",
            "text": "Premier Maître d’hôtel"
          },
          {
            "type": "li",
            "text": "Sommelier"
          },
          {
            "type": "li",
            "text": "Chef barman"
          },
          {
            "type": "li",
            "text": "Assistant de direction de restauration"
          },
          {
            "type": "li",
            "text": "Chef sommelier"
          },
          {
            "type": "li",
            "text": "Directeur adjoint"
          },
          {
            "type": "li",
            "text": "Directeur établissements de restauration"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac ou tout diplôme de Niveau 4"
          },
          {
            "type": "p",
            "text": "Prérequis : Le BTS Management d’Unité de Restauration (MUR) est accessible aux titulaires d’un baccalauréat : Bac général, Bac professionnel (Métiers d’accueil, du commerce…), Bac technologique STHR (Sciences et Technologies de l’Hôtellerie et de la Restauration. Accessible également aux étudiants ayant validé un diplôme de niveau 4 ou une 1ère année BTS en lien avec la formation"
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Matières de tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Anglais"
          },
          {
            "type": "li",
            "text": "Environnement économique et juridique"
          },
          {
            "type": "li",
            "text": "Une seconde langue étrangère"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Entrepreneuriat et pilotage de l’entreprise hôtelière"
          },
          {
            "type": "li",
            "text": "Management de l’entreprise hôtelière et mercatique des services"
          },
          {
            "type": "li",
            "text": "Conduite du projet entrepreneurial"
          },
          {
            "type": "li",
            "text": "Sciences et technologies de services en restauration (1ere et 2e année)"
          },
          {
            "type": "li",
            "text": "Sciences en hôtellerie-restauration"
          },
          {
            "type": "li",
            "text": "Sciences et technologies culinaires"
          },
          {
            "type": "li",
            "text": "Sciences et technologies de services en hébergement"
          },
          {
            "type": "li",
            "text": "Ingénierie en hôtellerie-restauration"
          },
          {
            "type": "li",
            "text": "Sommellerie et technique de bar"
          },
          {
            "type": "li",
            "text": "Démarches éco-responsables en établissements touristiques"
          },
          {
            "type": "li",
            "text": "Stage Professionnel (Projet fin d’études)"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "tourisme": {
    "h1": "BTS Tourisme",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Il offre également la possibilité de poursuivre les études en intégrant directement une troisième année de Bachelor."
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Tourisme de MARNE LA VALLÉE BTS est un diplôme inscrit au RNCP, de niveau 5, qui a pour objectif de former des professionnels polyvalents, capables d’informer et de conseiller les clients sur des prestations touristiques et de commercialiser l’offre d’un territoire ou d’une entreprise du secteur."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des responsables d’établissements touristiques et/ou d’hébergement à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS Tourisme permet de développer les compétences nécessaires pour assumer des fonctions de vente, de conception et d’accompagnement dans la diversité des métiers du tourisme."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès la première expérience professionnelle ou de poursuivre des études vers un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Tourisme de MARNE LA VALLÉE BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Maîtriser les techniques de vente de produits touristiques en B2C et en B2B"
          },
          {
            "type": "li",
            "text": "Être capable de concevoir, assembler et tarifer de nouvelles offres touristiques en tenant compte des marges et de la législation"
          },
          {
            "type": "li",
            "text": "Assurer l’accueil, l’information et le conseil auprès de clientèles diversifiées en adoptant une posture professionnelle adaptée"
          },
          {
            "type": "li",
            "text": "Maîtriser l’utilisation des systèmes d’information touristique et les procédures administratives liées aux voyages"
          },
          {
            "type": "li",
            "text": "Développer une connaissance approfondie des zones géographiques afin de conseiller de manière pertinente"
          },
          {
            "type": "li",
            "text": "Identifier les acteurs du tourisme et comprendre les tendances actuelles (e-tourisme, tourisme durable, impacts environnementaux et sociaux du tourisme)"
          },
          {
            "type": "li",
            "text": "Comprendre l’influence du contexte économique, des crises sanitaires et des risques géopolitiques sur les flux touristiques"
          },
          {
            "type": "li",
            "text": "Savoir rédiger des documents professionnels et utiliser les outils de communication numérique dans un contexte commercial"
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation :"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Agent d’accueil aéroportuaire"
          },
          {
            "type": "li",
            "text": "Conseiller billetterie"
          },
          {
            "type": "li",
            "text": "Agent de réception"
          },
          {
            "type": "li",
            "text": "Guide accompagnateur"
          },
          {
            "type": "li",
            "text": "Chef de produit touristique"
          },
          {
            "type": "li",
            "text": "Conseiller forfaitiste"
          },
          {
            "type": "li",
            "text": "Agent d’escale,"
          },
          {
            "type": "li",
            "text": "Correspondant local"
          },
          {
            "type": "li",
            "text": "Chargé de marketing ou de promotion"
          },
          {
            "type": "li",
            "text": "Animateur de tourisme local"
          },
          {
            "type": "li",
            "text": "Chargé de promotion"
          },
          {
            "type": "li",
            "text": "Médiateur culturel"
          },
          {
            "type": "li",
            "text": "Technicien d’accueil touristique"
          },
          {
            "type": "li",
            "text": "Animateur, gestionnaire d’équipement ou de site"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac ou tout diplôme de Niveau 4"
          },
          {
            "type": "p",
            "text": "Prérequis : Le BTS Tourisme est accessible aux titulaires d’un baccalauréat : Bac général, Bac professionnel (Métiers d’accueil, du commerce…), Bac technologique STHR (Sciences et Technologies de l’Hôtellerie et de la Restauration. Accessible également aux étudiants ayant validé un diplôme de niveau 4 ou une 1ère année BTS en lien avec la formation."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Matières de tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Anglais"
          },
          {
            "type": "li",
            "text": "Environnement économique et juridique"
          },
          {
            "type": "li",
            "text": "Technique d’accueil et d’accompagnement des visiteurs"
          },
          {
            "type": "li",
            "text": "Gestion administrative et financière liée au tourisme"
          },
          {
            "type": "li",
            "text": "Gestion opérationnelle"
          },
          {
            "type": "li",
            "text": "Une seconde langue étrangère"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Conception et commercialisation de produits touristiques"
          },
          {
            "type": "li",
            "text": "Gestion de la relation client"
          },
          {
            "type": "li",
            "text": "Culture touristique approfondie"
          },
          {
            "type": "li",
            "text": "Marketing touristique et communication"
          },
          {
            "type": "li",
            "text": "Informatique appliquée la vente touristique et aux systèmes de réservation"
          },
          {
            "type": "li",
            "text": "Démarches éco-responsables en établissements touristiques"
          },
          {
            "type": "li",
            "text": "Stage Professionnel (Projet fin d’études)"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "mupc": {
    "h1": "BTS Management d’Unité de Production Culinaire",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Management d’Unité de Production Culinaire (UPC) de MARNE LA VALLÉE BTS est un diplôme inscrit au RNCP, de niveau 5, qui a pour objectif de former des professionnels capables d’assurer la responsabilité complète de la production culinaire au sein de tous types de structures de restauration (commerciale ou collective)."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des responsables des établissements de restauration à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS UPC permet de développer les compétences nécessaires pour garantir la rentabilité, la conformité aux normes d’hygiène ainsi que la gestion efficace des ressources humaines et matérielles."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès la première expérience professionnelle ou de poursuivre des études vers un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Management d’Unité de Production Culinaire (UPC) de MARNE LA VALLÉE BTS est un diplôme inscrit au RNCP, de niveau 5, qui a pour objectif de former des professionnels capables d’assurer la responsabilité complète de la production culinaire au sein de tous types de structures de restauration (commerciale ou collective)."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des responsables des établissements de restauration à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS UPC permet de développer les compétences nécessaires pour garantir la rentabilité, la conformité aux normes d’hygiène ainsi que la gestion efficace des ressources humaines et matérielles."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès la première expérience professionnelle ou de poursuivre des études vers un cycle Bac+3."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation :"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Manager de production"
          },
          {
            "type": "li",
            "text": "Demi-chef de partie"
          },
          {
            "type": "li",
            "text": "Chef de partie"
          },
          {
            "type": "li",
            "text": "Contrôleur de gestion en restauration"
          },
          {
            "type": "li",
            "text": "Second de cuisine"
          },
          {
            "type": "li",
            "text": "Chef de cuisine"
          },
          {
            "type": "li",
            "text": "Responsable de production"
          },
          {
            "type": "li",
            "text": "Directeur adjoint"
          },
          {
            "type": "li",
            "text": "Directeur"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac ou tout diplôme de Niveau 4"
          },
          {
            "type": "p",
            "text": "Prérequis : Le BTS Management d’Unité de Production Culinaire (UPC) est accessible aux titulaires d’un baccalauréat : Bac général, Bac professionnel (Métiers d’accueil, du commerce…), Bac technologique STHR (Sciences et Technologies de l’Hôtellerie et de la Restauration. Accessible également aux étudiants ayant validé un diplôme de niveau 4 ou une 1ère année BTS en lien avec la formation."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Matières de tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Anglais"
          },
          {
            "type": "li",
            "text": "Environnement économique et juridique"
          },
          {
            "type": "li",
            "text": "Une seconde langue étrangère"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Entrepreneuriat et pilotage de l’entreprise hôtelière"
          },
          {
            "type": "li",
            "text": "Management de l’entreprise hôtelière et mercatique des services"
          },
          {
            "type": "li",
            "text": "Conduite du projet entrepreneurial"
          },
          {
            "type": "li",
            "text": "Sciences et technologies culinaires (1ere et 2e année)"
          },
          {
            "type": "li",
            "text": "Sciences et technologies de services en hébergement"
          },
          {
            "type": "li",
            "text": "Sciences en hôtellerie-restauration"
          },
          {
            "type": "li",
            "text": "Sciences et technologies de services en restauration"
          },
          {
            "type": "li",
            "text": "Ingénierie en hôtellerie-restauration"
          },
          {
            "type": "li",
            "text": "Stage Professionnel (Projet fin d’études)"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "sio": {
    "h1": "BTS Services Informatiques aux Organisations",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Certification : Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP35340, Date de l’enregistrement : 01-09-2020 délivré par le ministère de l’Enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Services Informatiques aux Organisations (SIO) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former professionnels capables de répondre aux besoins informatiques des entreprises."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés des services informatiques, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS SIO permet de développer les compétences nécessaires en informatiques avec une expertise dans la gestion des solutions informatiques."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se poursuivent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          }
        ]
      },
      {
        "heading": "Modalités",
        "items": []
      },
      {
        "heading": "L’accès à nos formations peut être initié :",
        "items": [
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "À l’initiative du salarié avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Par alternance"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissances et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Services Informatiques aux Organisations (SIO) de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Assurer la disponibilité des réseaux, la protection des données et le bon fonctionnement du parc informatique."
          },
          {
            "type": "li",
            "text": "Concevoir, coder et maintenir des logiciels, sites web ou applications mobiles répondant aux besoins des utilisateurs"
          },
          {
            "type": "li",
            "text": "Administrer les réseaux, les serveurs et les systèmes d’exploitation."
          },
          {
            "type": "li",
            "text": "Assurer la cybersécurité des infrastructures et la gestion des accès."
          },
          {
            "type": "li",
            "text": "Intervenir en support technique et accompagner les utilisateurs."
          },
          {
            "type": "li",
            "text": "Intégrer et configurer de nouveaux équipements matériels et logiciels."
          },
          {
            "type": "li",
            "text": "Analyser le besoin client et rédiger un cahier des charges fonctionnel."
          },
          {
            "type": "li",
            "text": "Programmer et intégrer des applications (Web, mobile, lourd) en respectant les normes de sécurité."
          },
          {
            "type": "li",
            "text": "Gérer et exploiter des bases de données relationnelles ou non relationnelles."
          },
          {
            "type": "li",
            "text": "Assurer la maintenance corrective et évolutive des logiciels existants."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Méthode pédagogique et évaluation"
          },
          {
            "type": "p",
            "text": "Modalités d’évaluation:"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de cours (formats pdf, et/ou Word et/ou ppt), des études de cas et/ou des supports audio et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Technicien réseau / système"
          },
          {
            "type": "li",
            "text": "Administrateur système et réseau (junior)"
          },
          {
            "type": "li",
            "text": "Technicien support / Helpdesk"
          },
          {
            "type": "li",
            "text": "Technicien de maintenance ou d’exploitation"
          },
          {
            "type": "li",
            "text": "Développeur Web / Web mobile"
          },
          {
            "type": "li",
            "text": "Développeur d’applications Analyste programmeur"
          },
          {
            "type": "li",
            "text": "Technicien bases de données"
          },
          {
            "type": "li",
            "text": "Technicien en cybersécurité"
          },
          {
            "type": "li",
            "text": "DevOps / Architecte cloud"
          },
          {
            "type": "li",
            "text": "Chef de projet informatique / Lead developer"
          },
          {
            "type": "li",
            "text": "Technicien en système d’information"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Services Informatiques aux Organisations (SIO) de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac technologique (STMG ou STI2D), un Bac Pro CIEL."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS SIO se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "li",
            "text": "Culture économique, juridique et managériale pour l’informatique"
          },
          {
            "type": "li",
            "text": "Mathématiques pour l’informatique"
          },
          {
            "type": "li",
            "text": "Support et mise à disposition de services informatiques"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Cybersécurité des services informatiques (Option A)"
          },
          {
            "type": "li",
            "text": "Cybersécurité des services informatiques (Option B)"
          },
          {
            "type": "li",
            "text": "Administration des systèmes et des réseaux (Option A)"
          },
          {
            "type": "li",
            "text": "Conception et développement d’applications (Option B)"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "ciel": {
    "h1": "BTS CIEL",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Certification : Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP35340, Date de l’enregistrement : 01-09-2020 délivré par le ministère de l’Enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Cybersécurité, Informatique et réseaux, Électronique (CIEL) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des techniciens supérieurs capables de concevoir, développer, maintenir et sécuriser des systèmes électroniques ainsi que des réseaux informatiques communicants."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés de la sécurité des réseaux électroniques et informatiques, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS CIEL permet de développer les compétences nécessaires Cybersécurité, Informatique et réseaux, Électronique."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se poursuivent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          }
        ]
      },
      {
        "heading": "Modalités",
        "items": []
      },
      {
        "heading": "L’accès à nos formations peut être initié :",
        "items": [
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "À l’initiative du salarié avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Par alternance"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Cybersécurité, Informatique et réseaux, Électronique (CIEL) de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Concevoir et coder des applications pour des systèmes embarqués, des réseaux ou le Web."
          },
          {
            "type": "li",
            "text": "Configurer, installer et maintenir les équipements réseau (routeurs, switchs, serveurs)."
          },
          {
            "type": "li",
            "text": "Appliquer les bonnes pratiques de sécurité informatique, détecter les vulnérabilités et protéger les systèmes contre les attaques."
          },
          {
            "type": "li",
            "text": "Étudier et réaliser des cartes électroniques et des sous-ensembles matériels."
          },
          {
            "type": "li",
            "text": "Programmer des microcontrôleurs et faire communiquer des composants électroniques avec des réseaux."
          },
          {
            "type": "li",
            "text": "Analyser les pannes sur des équipements électroniques complexes et assurer leur réparation."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation:"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de cours (formats pdf, et/ou Word et/ou ppt), des études de cas et/ou des supports audio et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Technicien d’études informatiques."
          },
          {
            "type": "li",
            "text": "Technicien réseaux et télécoms"
          },
          {
            "type": "li",
            "text": "Technicien en cybersécurité (junior)"
          },
          {
            "type": "li",
            "text": "Développeur de systèmes embarqués / web"
          },
          {
            "type": "li",
            "text": "Technicien support et d’exploitation"
          },
          {
            "type": "li",
            "text": "Technicien supérieur en électronique"
          },
          {
            "type": "li",
            "text": "Technicien de maintenance électronique"
          },
          {
            "type": "li",
            "text": "Technicien en intégration domotique / IoT"
          },
          {
            "type": "li",
            "text": "Technicien d’essais ou de contrôle qualité"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Cybersécurité, Informatique et réseaux, Électronique (CIEL) de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac technologique (STMG ou STI2D), un Bac Pro CIEL."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS CIEL se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "li",
            "text": "Mathématiques pour l’informatique"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Étude et conception de réseaux informatiques (Option A)"
          },
          {
            "type": "li",
            "text": "Étude et conception de produits électroniques (Option B)"
          },
          {
            "type": "li",
            "text": "Exploitation et maintenance de réseaux informatiques (Option A)"
          },
          {
            "type": "li",
            "text": "Mise en œuvre de réseaux informatiques (Option B)"
          },
          {
            "type": "li",
            "text": "Valorisation de la donnée et cybersécurité (Option A)"
          },
          {
            "type": "li",
            "text": "Réalisation et maintenance de produits électroniques (Option B)"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "cgpme": {
    "h1": "BTS CGPME",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Les étudiants peuvent également continuer en licence pro métiers du commerce international, licence pro commerce et distribution, licence pro e-commerce et marketing numérique."
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "L’environnement économique et juridique connaît aujourd’hui de profondes mutations, liées à la mondialisation ainsi qu’à l’essor des technologies de l’information et de la communication."
          },
          {
            "type": "p",
            "text": "Dans ce contexte, MARNE LA VALLÉE BTS forme des étudiants capables d’accompagner un ou plusieurs responsables, une équipe projet ou encore les collaborateurs d’une organisation."
          },
          {
            "type": "p",
            "text": "Le titulaire du diplôme développe des compétences lui permettant d’assurer des missions essentielles d’interface, de coordination et d’organisation, principalement dans le domaine administratif, en réponse aux exigences actuelles des entreprises et des institutions."
          },
          {
            "type": "p",
            "text": "Cette formation est équivalente à toutes les formations de niveau 5 enregistrées au RNCP et elle possède 120 crédits ECTS. Elle ne possède pas de passerelle et vous avez la possibilité de valider un ou plusieurs blocs de compétences."
          },
          {
            "type": "p",
            "text": "Pour valider le diplôme de BTS, il est nécessaire d’obtenir une note moyenne supérieure à 10/20 à l’ensemble des épreuves. Le candidat ayant déjà validé des blocs de compétences peut-être dispensé des épreuves correspondantes."
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "À l’issue de la formation proposée par MARNE LA VALLÉE BTS, les étudiants seront capables de développer des compétences professionnelles solides et directement opérationnelles dans les domaines administratifs, de la gestion de projet et des ressources humaines."
          },
          {
            "type": "li",
            "text": "conduire l’action administrative en appui aux membres de l’entité,"
          },
          {
            "type": "li",
            "text": "gérer et suivre des dossiers administratifs,"
          },
          {
            "type": "li",
            "text": "contribuer à la pérennisation et à l’amélioration des processus internes,"
          },
          {
            "type": "li",
            "text": "optimiser et rationaliser l’utilisation des ressources de l’organisation."
          },
          {
            "type": "li",
            "text": "formaliser et structurer le cadre d’un projet,"
          },
          {
            "type": "li",
            "text": "assurer une veille informationnelle efficace,"
          },
          {
            "type": "li",
            "text": "suivre, contrôler et accompagner le déroulement du projet,"
          },
          {
            "type": "li",
            "text": "évaluer les résultats et impacts du projet."
          },
          {
            "type": "li",
            "text": "gérer les relations de travail au sein de l’organisation,"
          },
          {
            "type": "li",
            "text": "mettre en œuvre des actions favorisant la qualité de vie au travail,"
          },
          {
            "type": "li",
            "text": "organiser et suivre les activités liées aux relations sociales,"
          },
          {
            "type": "li",
            "text": "mobiliser des outils de développement de la performance individuelle et collective."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "L’ensemble des modalités d’évaluation à l’examen :"
          },
          {
            "type": "li",
            "text": "Contrôle continu"
          },
          {
            "type": "li",
            "text": "Exercice de mise en situation"
          },
          {
            "type": "li",
            "text": "Présentation Orale"
          },
          {
            "type": "p",
            "text": "Méthode pédagogique réalisée :"
          },
          {
            "type": "li",
            "text": "Apport théorique"
          },
          {
            "type": "li",
            "text": "Méthode active"
          },
          {
            "type": "li",
            "text": "Méthode interrogative"
          },
          {
            "type": "li",
            "text": "Jeux de rôle et mise en situation"
          },
          {
            "type": "li",
            "text": "Méthode participative"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Le contrat d’alternance (uniquement en cycle BTS) : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Assistant(e) de direction"
          },
          {
            "type": "li",
            "text": "Assistant(e) de gestion"
          },
          {
            "type": "li",
            "text": "Assistant(e) administratif(ve)"
          },
          {
            "type": "li",
            "text": "Assistant(e) de manager"
          },
          {
            "type": "li",
            "text": "Chargé(e) de gestion administrative"
          },
          {
            "type": "li",
            "text": "Chargé(e) de projet administratif"
          },
          {
            "type": "li",
            "text": "Gestionnaire de dossiers"
          },
          {
            "type": "li",
            "text": "Assistant(e) ressources humaines"
          },
          {
            "type": "li",
            "text": "Gestionnaire RH débutant(e)"
          },
          {
            "type": "li",
            "text": "Collaborateur(trice) de service RH"
          },
          {
            "type": "li",
            "text": "Agent administratif polyvalent"
          },
          {
            "type": "li",
            "text": "Coordinateur(trice) administratif(ve)"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Première année"
          },
          {
            "type": "p",
            "text": "Avoir le Bac ou un équivalent"
          },
          {
            "type": "p",
            "text": "Deuxième année :"
          },
          {
            "type": "p",
            "text": "Vous avez la possibilité d’accéder directement à la deuxième année dans les cas suivants :"
          },
          {
            "type": "li",
            "text": "Si vous avez suivi au moins 700 heures de formation au cours de votre première année."
          },
          {
            "type": "li",
            "text": "Si vous avez effectué 4 mois de stage ou 4 mois en alternance"
          },
          {
            "type": "li",
            "text": "Si vous avez obtenu une moyenne minimale de 11/20 sur votre bulletin de notes de première année."
          },
          {
            "type": "p",
            "text": "Dans ce cas, vous passerez un test de positionnement qui nous permettra d’évaluer vos acquis et de concevoir un parcours personnalisé pour vous."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "1500 heures sur 2 ans de formation pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "p",
            "text": "STAGE / ALTERNANCE"
          },
          {
            "type": "li",
            "text": "600 heures minimum sur 2 ans"
          },
          {
            "type": "p",
            "text": "Type de formation :"
          },
          {
            "type": "li",
            "text": "En présentiel"
          },
          {
            "type": "li",
            "text": "En e-learning asynchrone"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "1ère et 2ème année : Troc Commun:Campus de paris Marne la vallé (Noisiel)"
          },
          {
            "type": "p",
            "text": "Objectif: Se former aux outils de gestion"
          },
          {
            "type": "p",
            "text": "Liste des cours:"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère (Anglais)"
          },
          {
            "type": "li",
            "text": "Culture économique, juridique et managériale (CEJM)"
          },
          {
            "type": "li",
            "text": "Outils de gestion et bureautique"
          },
          {
            "type": "li",
            "text": "Gestion administrative et organisation"
          },
          {
            "type": "li",
            "text": "Gestion de projet"
          },
          {
            "type": "li",
            "text": "Ressources humaines (initiation)"
          },
          {
            "type": "li",
            "text": "Communication professionnelle"
          },
          {
            "type": "li",
            "text": "Techniques de recherche et traitement de l’information"
          },
          {
            "type": "p",
            "text": "Programme de 3 ème année du titre certifié :"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "sam": {
    "h1": "BTS SAM",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Support à l’Action Managériale (SAM) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des des professionnels polyvalents capables d’accompagner les managers et les équipes dans la réalisation de leurs activités."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés de l’organisation et du fonctionnement d’une entreprise ou d’une organisation, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS SAM permet de développer les compétences nécessaires pour garantir de le suivi administratif, la communication, la coordination et la gestion de projets de la structure."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se poursuivent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          }
        ]
      },
      {
        "heading": "Modalités",
        "items": []
      },
      {
        "heading": "L’accès à nos formations peut être initié :",
        "items": [
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "À l’initiative du salarié avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Par alternance"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Support à l’Action Managériale (SAM) de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Savoir planifier, prioriser et coordonner les activités d’un manager ou d’une équipe."
          },
          {
            "type": "li",
            "text": "Maîtriser la communication professionnelle efficacement à l’écrit comme à l’oral avec différents interlocuteurs."
          },
          {
            "type": "li",
            "text": "Participer à la gestion de projets de la préparation, à l’évaluation d’un projet en passant par le suivi."
          },
          {
            "type": "li",
            "text": "Développer des compétences numériques en utilisant des outils bureautiques, collaboratifs et de gestion."
          },
          {
            "type": "li",
            "text": "Acquérir des compétences en gestion administrative afin d’assurer le suivi des dossiers, des documents et des informations."
          },
          {
            "type": "li",
            "text": "Développer l’autonomie et la prise d’initiative afin de proposer des solutions et d’anticiper les besoins du manager ou de l’équipe."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation :"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Assistant(e) de manager"
          },
          {
            "type": "li",
            "text": "Assistant(e) administratif(ve)"
          },
          {
            "type": "li",
            "text": "Assistant(e) de direction"
          },
          {
            "type": "li",
            "text": "Assistant(e) RH"
          },
          {
            "type": "li",
            "text": "Assistant(e) commercial(e)"
          },
          {
            "type": "li",
            "text": "Assistant(e) de projet"
          },
          {
            "type": "li",
            "text": "Assistant(e) communication"
          },
          {
            "type": "li",
            "text": "Office manager"
          },
          {
            "type": "li",
            "text": "Chargé(e) de recrutement junior"
          },
          {
            "type": "li",
            "text": "Assistant(e) formation"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Support à l’Action Managériale (SAM) de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac STMG (sciences et technologies du management et de la gestion), un bac pro."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS CG se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "li",
            "text": "Culture économique, juridique et managériale"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Optimisation des processus administratifs"
          },
          {
            "type": "li",
            "text": "Gestion de projet"
          },
          {
            "type": "li",
            "text": "Gestion des ressources humaines"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "m2v": {
    "h1": "BTS Métiers de la Mode - Vêtements (M2V)",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Métiers de la Mode – Vêtements (M2V) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des professionnels qualifiés dans les métiers de la conception et du développement des produits vestimentaires, capables de transformer une intention créative en solutions techniques et industrielles."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés de la production de vêtements, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS M2V permet de développer les compétences nécessaires en management des opérations commerciales."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se poursuivent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          }
        ]
      },
      {
        "heading": "Modalités",
        "items": []
      },
      {
        "heading": "L’accès à nos formations peut être initié :",
        "items": [
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "À l’initiative du salarié avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Par alternance"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Métiers de la Mode – Vêtements (M2V) de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Analyser les tendances, les besoins des consommateurs et les évolutions du marchéde la mode et du vêtement."
          },
          {
            "type": "li",
            "text": "Participer à la conception de produits vestimentaires."
          },
          {
            "type": "li",
            "text": "Interpréter et exploiter un dossier de style"
          },
          {
            "type": "li",
            "text": "Concevoir et développer des modèlesen mobilisant les techniques de modélisme et de construction des vêtements."
          },
          {
            "type": "li",
            "text": "Réaliser et exploiter des prototypesafin de vérifier la conformité du produit et d’en assurer la mise au point."
          },
          {
            "type": "li",
            "text": "Maîtriser les techniques de patronage, de gradation et de transformationdes modèles."
          },
          {
            "type": "li",
            "text": "Utiliser les outils numériques et les logiciels professionnels"
          },
          {
            "type": "li",
            "text": "Élaborer et exploiter les dossiers techniques"
          },
          {
            "type": "li",
            "text": "Participer à l’industrialisation des vêtements"
          },
          {
            "type": "li",
            "text": "Contrôler la qualité des produits vestimentaires."
          },
          {
            "type": "li",
            "text": "Communiquer et travailler en équipe avec les différents acteurs de la chaîne de création et de production"
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation:"
          },
          {
            "type": "p",
            "text": "Etudes de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Modéliste"
          },
          {
            "type": "li",
            "text": "Technicien produit"
          },
          {
            "type": "li",
            "text": "Assistant chef de produit"
          },
          {
            "type": "li",
            "text": "Technicien en bureau d’études"
          },
          {
            "type": "li",
            "text": "Technicien méthodes"
          },
          {
            "type": "li",
            "text": "Technicien industrialisation"
          },
          {
            "type": "li",
            "text": "Assistant responsable de production"
          },
          {
            "type": "li",
            "text": "Assistant responsable d’atelier"
          },
          {
            "type": "li",
            "text": "Technicien qualité"
          },
          {
            "type": "li",
            "text": "Technicien de fabrication"
          },
          {
            "type": "li",
            "text": "Chargé du développement produit"
          },
          {
            "type": "li",
            "text": "Assistant développement et mise au point des collections"
          },
          {
            "type": "li",
            "text": "Patronnier-gradueur"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le BTS Métiers de la Mode – Vêtements (M2V) de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac technologique (STD2A ou STI2D spécialité innovation technologique et écoconception), le bac pro métiers de la couture et de la confection."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS M2V se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "li",
            "text": "Culture économique, juridique et managériale pour l’informatique"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Concevoir et développer les produits"
          },
          {
            "type": "li",
            "text": "Industrialiser les produits et préparer la production"
          },
          {
            "type": "li",
            "text": "Communiquer avec les partenaires"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  },
  "mco-luxe": {
    "h1": "BTS MCO – Option LUXE",
    "sections": [
      {
        "heading": "Poursuite d'étude",
        "items": [
          {
            "type": "p",
            "text": "Ce BTS a une finalité professionnelle et débouche donc sur un emploi. Vous avez aussi la possibilité de vous inscrire en troisième année de Bachelor"
          }
        ]
      },
      {
        "heading": "Présentation",
        "items": [
          {
            "type": "p",
            "text": "Titre enregistré au répertoire national des certifications professionnelles N° de fiche RNCP38368, Date d’échéance de l’enregistrement : 31-12-2028 délivré par le Ministère de l’enseignement supérieur et de la recherche"
          },
          {
            "type": "p",
            "text": "Le BTS Management Commercial Opérationnel option Luxe (Luxe) de Marne la Vallée BTS est un diplôme inscrit au RNCP, Niveau 5 qui a pour objectif de former des professionnels capables de prendre la responsabilité de tout ou partie d’une unité commerciale pour développer ses ventes et sa rentabilité."
          },
          {
            "type": "p",
            "text": "Cette formation s’adapte parfaitement aux besoins des professionnels d’entreprise chargés de la gestion commerciale, qui sont à la recherche de collaborateurs créatifs, passionnés, curieux et motivés."
          },
          {
            "type": "p",
            "text": "Le BTS Luxe permet de développer les compétences nécessaires en management des opérations commerciales."
          },
          {
            "type": "p",
            "text": "Cette formation permet d’être très opérationnel dès votre première expérience professionnelle ou de continuer vos études sur un cycle Bac+3."
          },
          {
            "type": "sub",
            "text": "Cette formation ne possède pas d’équivalence et de passerelle"
          },
          {
            "type": "sub",
            "text": "Bloc de compétence"
          },
          {
            "type": "p",
            "text": "Les étudiants qui entrent en première année doivent obligatoirement valider tous les blocs de compétences"
          }
        ]
      },
      {
        "heading": "Modalités et délais d’accès",
        "items": [
          {
            "type": "p",
            "text": "Délais d’accès"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026"
          },
          {
            "type": "li",
            "text": "Les inscriptions pour la rentrée décalée de Janvier 2027 se poursuivent jusqu’au 18 du mois de décembre"
          },
          {
            "type": "p",
            "text": "Modalités"
          },
          {
            "type": "p",
            "text": "L’accès à nos formations peut être initié :"
          },
          {
            "type": "li",
            "text": "Par l’employeur,"
          },
          {
            "type": "li",
            "text": "A l’initiative du salarié, avec l’accord de ce dernier,"
          },
          {
            "type": "li",
            "text": "Par un étudiant ou son tuteur légal"
          },
          {
            "type": "li",
            "text": "Alternance possible"
          },
          {
            "type": "p",
            "text": "Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures."
          },
          {
            "type": "p",
            "text": "Si la formation nécessite des prérequis, nous vous proposerons alors, et ce quel que soit le mode de financement que vous envisagez, un test de connaissance et/ou un entretien de positionnement (par appel téléphonique ou en visioconférence) et/ou une étude de votre dossier."
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac et Bac+2"
          },
          {
            "type": "p",
            "text": "Prérequis : le bachelor Achats et logistiques (AL) de l’ESETH est accessible aux titulaires d’un baccalauréat et en 3ème année, aux titulaires d’un BTS ou tout autre diplôme de niveau 5."
          },
          {
            "type": "p",
            "text": "Accès sur étude de dossier et éventuellement entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "p",
            "text": "3 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent\nAlternance possible."
          }
        ]
      },
      {
        "heading": "Objectifs de la formation",
        "items": [
          {
            "type": "p",
            "text": "Le BTS Management Commercial Opérationnel option Luxe (Luxe) de Marne la Vallée BTS est un diplôme reconnu par l’État de niveau 5 qui vise à atteindre les objectifs suivants :"
          },
          {
            "type": "li",
            "text": "Accueillir, conseiller et fidéliser la clientèle."
          },
          {
            "type": "li",
            "text": "Conduire des négociations commerciales."
          },
          {
            "type": "li",
            "text": "Exploiter les données clients (CRM) pour personnaliser les offres."
          },
          {
            "type": "li",
            "text": "Agencer l’espace de vente (merchandising) et mettre en valeur les produits."
          },
          {
            "type": "li",
            "text": "Organiser des opérations promotionnelles et des événements commerciaux."
          },
          {
            "type": "li",
            "text": "Développer la présence digitale de l’unité commerciale (click & collect, réseaux sociaux)."
          },
          {
            "type": "li",
            "text": "Gérer les approvisionnements, les stocks et la chaîne logistique du point de vente."
          },
          {
            "type": "li",
            "text": "Fixer les prix, établir des prévisions de ventes et élaborer des budgets."
          },
          {
            "type": "li",
            "text": "Analyser les indicateurs de performance (chiffre d’affaires, panier moyen, marge)."
          },
          {
            "type": "li",
            "text": "Participer au recrutement, à l’intégration et à la formation des collaborateurs."
          },
          {
            "type": "li",
            "text": "Organiser le travail de l’équipe (plannings, répartition des tâches)."
          },
          {
            "type": "li",
            "text": "Évaluer les performances individuelles et collectives."
          }
        ]
      },
      {
        "heading": "Méthode pédagogique et évaluation",
        "items": [
          {
            "type": "p",
            "text": "Modalités d’évaluation :"
          },
          {
            "type": "p",
            "text": "Études de cas et/ou tests et/ou dissertations et/ou analyses de texte et/ou QCM et/ou évaluation orale et/ou travaux de recherche / Contrôle continu / Bilan de l’alternance et des compétences (écrit + oral) / Soutenance des mémoires / Évaluation professionnelle en entreprise"
          },
          {
            "type": "p",
            "text": "Documents récapitulatifs de la formation :"
          },
          {
            "type": "p",
            "text": "Supports de Cours (formats pdf, et/ou word et/ou ppt), des études de cas et/ou des supports audios et vidéos, d’éventuels exercices à faire en cours de formation"
          }
        ]
      },
      {
        "heading": "Financement",
        "items": [
          {
            "type": "li",
            "text": "Le contrat d’alternance : l’entreprise s’acquitte des frais de scolarité en lieu et place de l’étudiant."
          },
          {
            "type": "li",
            "text": "Le Congé Individuel de Formation (CIF)."
          },
          {
            "type": "li",
            "text": "L’aide individuelle à la formation (AIF), si vous êtes demandeur d’emploi"
          },
          {
            "type": "li",
            "text": "Le financement personnel via un job étudiant ou un prêt bancaire."
          },
          {
            "type": "li",
            "text": "Vous avez la possibilité de payer vos frais de scolarité en plusieurs fois."
          },
          {
            "type": "li",
            "text": "Séminaire de recherche d’entreprises"
          },
          {
            "type": "li",
            "text": "Coaching individuel"
          },
          {
            "type": "li",
            "text": "Mise en relation avec les partenaires de l’école"
          }
        ]
      },
      {
        "heading": "Débouchés",
        "items": [
          {
            "type": "li",
            "text": "Conseiller de vente luxe"
          },
          {
            "type": "li",
            "text": "Vendeur spécialisé luxe"
          },
          {
            "type": "li",
            "text": "Conseiller clientèle"
          },
          {
            "type": "li",
            "text": "Conseiller en boutique / Sales Advisor"
          },
          {
            "type": "li",
            "text": "Assistant responsable de boutique"
          },
          {
            "type": "li",
            "text": "Adjoint responsable de magasin"
          },
          {
            "type": "li",
            "text": "Responsable de rayon ou d’espace de vente, après expérience"
          },
          {
            "type": "li",
            "text": "Assistant manager de point de vente"
          },
          {
            "type": "li",
            "text": "Responsable de boutique, après expérience"
          },
          {
            "type": "li",
            "text": "Assistant commercial"
          },
          {
            "type": "li",
            "text": "Chargé de clientèle"
          },
          {
            "type": "li",
            "text": "Conseiller e-commerce / vente omnicanale"
          },
          {
            "type": "li",
            "text": "Assistant merchandising"
          },
          {
            "type": "li",
            "text": "Assistant développement commercial"
          },
          {
            "type": "li",
            "text": "Animateur des ventes"
          }
        ]
      },
      {
        "heading": "Prérequis",
        "items": [
          {
            "type": "p",
            "text": "NIVEAU(X) DE RECRUTEMENT"
          },
          {
            "type": "p",
            "text": "Bac"
          },
          {
            "type": "p",
            "text": "Prérequis :"
          },
          {
            "type": "p",
            "text": "Le Management Commercial Opérationnel option Luxe (Luxe) de Marne la Vallée BTS est accessible aux titulaires d’un baccalauréat : bac général, un bac STMG (sciences et technologies du management et de la gestion), un bac pro métiers du commerce et de la vente."
          },
          {
            "type": "p",
            "text": "Accès sur dossier, voire tests et/ou entretien."
          }
        ]
      },
      {
        "heading": "Durée",
        "items": [
          {
            "type": "p",
            "text": "DURÉE DES ÉTUDES :"
          },
          {
            "type": "li",
            "text": "2 ans pour les étudiants titulaires d’un BAC ou d’un diplôme équivalent"
          },
          {
            "type": "li",
            "text": "1 an pour les étudiants titulaires d’un BAC +1"
          }
        ]
      },
      {
        "heading": "Programme de la formation",
        "items": [
          {
            "type": "p",
            "text": "Conformément au référentiel officiel de BTS défini par le Ministère, le programme de BTS MCO se décline ainsi qu’il suit :"
          },
          {
            "type": "p",
            "text": "Matières de Tronc commun"
          },
          {
            "type": "li",
            "text": "Culture générale et expression"
          },
          {
            "type": "li",
            "text": "Langue vivante étrangère : Anglais"
          },
          {
            "type": "li",
            "text": "Culture économique, juridique et managériale pour l’informatique"
          },
          {
            "type": "p",
            "text": "Matières de spécialisation"
          },
          {
            "type": "li",
            "text": "Développement de la relation client et vente conseil dans le luxe"
          },
          {
            "type": "li",
            "text": "Gestion opérationnelle dans le luxe"
          },
          {
            "type": "li",
            "text": "Management de l’équipe commerciale dans le luxe"
          },
          {
            "type": "li",
            "text": "Gestion de l’offre commerciale dans le luxe"
          },
          {
            "type": "p",
            "text": "Examen National de BTS en 2ème Année"
          }
        ]
      },
      {
        "heading": "Prix",
        "items": [
          {
            "type": "p",
            "text": "Les informations relatives au coût de cette formation sont accessibles en cliquant sur le lien suivant : https://marnevalleebts.fr/tarifs-et-financements/"
          }
        ]
      }
    ]
  }
};

export const EXACT_PAGE_BLOCKS: Record<string, ExactBlock[]> = {
  "presentation": [
    {
      "tag": "h1",
      "text": "Présentation"
    },
    {
      "tag": "txt",
      "text": "Un Cadre Propice"
    },
    {
      "tag": "p",
      "text": "Nous offrons un environnement d’apprentissage moderne, encadré par une équipe pédagogique qualifiée et engagée dans la réussite de chaque étudiant."
    },
    {
      "tag": "txt",
      "text": "nous proposons"
    },
    {
      "tag": "p",
      "text": "Un environnement académique moderne et exigeant, Marne-la-Vallée BTS propose des formations adaptées aux réalités du marché, combinant excellence pédagogique, approche pratique et ouverture sur le monde professionnel."
    },
    {
      "tag": "h6",
      "text": "tout savoir sur marne la vallée bts"
    },
    {
      "tag": "h2",
      "text": "qui sommes-nous ?"
    },
    {
      "tag": "p",
      "text": "Marne-la-Vallée BTS est un établissement d’enseignement supérieur spécialisé dans les domaines du business, du management et du digital, dédié à la formation de professionnels compétents, capables de répondre aux exigences du marché actuel."
    },
    {
      "tag": "p",
      "text": "L’école s’inscrit dans une dynamique d’excellence académique et de professionnalisation, en proposant des formations adaptées aux réalités économiques et aux évolutions constantes du monde de l’entreprise. à travers ses programmes, Marne-la-Vallée BTS accompagne les étudiants dans l’acquisition de compétences solides, autant théoriques que pratiques, indispensables à leur réussite."
    },
    {
      "tag": "p",
      "text": "Consciente des enjeux liés à l’employabilité des jeunes, Marne-la-Vallée BTS met un accent particulier sur l’encadrement pédagogique, l’accompagnement individualisé et l’immersion professionnelle, afin de favoriser une insertion rapide et durable dans le monde du travail."
    },
    {
      "tag": "h2",
      "text": "une approche orientée vers l'emploi"
    },
    {
      "tag": "p",
      "text": "À MARNE LA VALLÉE BTS, la formation ne se limite pas à la théorie. Nous intégrons :"
    },
    {
      "tag": "li",
      "text": "Des études de cas réels"
    },
    {
      "tag": "li",
      "text": "Des projets pratiques"
    },
    {
      "tag": "li",
      "text": "Des stages et missions en entreprise"
    },
    {
      "tag": "li",
      "text": "Des interventions régulières de professionnels"
    },
    {
      "tag": "p",
      "text": "Notre objectif est clair : rendre chaque étudiant opérationnel dès la fin de son parcours."
    },
    {
      "tag": "p",
      "text": "MARNE LA VALLÉE BTS propose des cursus structurés autour de ses filières phares :"
    },
    {
      "tag": "p",
      "text": "Métiers du commerce et de la Vente"
    },
    {
      "tag": "li",
      "text": "Négociation et relation client"
    },
    {
      "tag": "li",
      "text": "Commerce et distribution"
    },
    {
      "tag": "li",
      "text": "Marketing digital"
    },
    {
      "tag": "p",
      "text": "Métiers du management et de la Gestion"
    },
    {
      "tag": "li",
      "text": "Management des équipes et des organisations"
    },
    {
      "tag": "li",
      "text": "Gestion de la PME"
    },
    {
      "tag": "li",
      "text": "Comptabilité et finance"
    },
    {
      "tag": "li",
      "text": "Entrepreneuriat"
    },
    {
      "tag": "h2",
      "text": "une approche orientée vers l'emploi"
    },
    {
      "tag": "h3",
      "text": "01"
    },
    {
      "tag": "txt",
      "text": "Un encadrement de qualité"
    },
    {
      "tag": "p",
      "text": "Les enseignements sont dispensés par des professionnels expérimentés et des intervenants qualifiés."
    },
    {
      "tag": "h3",
      "text": "02"
    },
    {
      "tag": "txt",
      "text": "Une pédagogie axée sur la pratique"
    },
    {
      "tag": "p",
      "text": "Les études de cas, projets et mises en situation permettent un apprentissage concret et efficace."
    },
    {
      "tag": "h3",
      "text": "03"
    },
    {
      "tag": "txt",
      "text": "Un accompagnement personnalisé"
    },
    {
      "tag": "p",
      "text": "Chaque étudiant bénéficie d’un suivi adapté pour construire et réussir son projet professionnel."
    },
    {
      "tag": "h3",
      "text": "04"
    },
    {
      "tag": "txt",
      "text": "Une ouverture vers l’emploi"
    },
    {
      "tag": "p",
      "text": "Stages, partenariats et immersion en entreprise facilitent l’intégration professionnelle des diplômés."
    },
    {
      "tag": "h3",
      "text": "05"
    },
    {
      "tag": "txt",
      "text": "Une formation professionnalisante"
    },
    {
      "tag": "p",
      "text": "Nos programmes sont conçus pour répondre aux exigences du marché et favoriser une insertion rapide dans le monde du travail."
    },
    {
      "tag": "h4",
      "text": "Notre Objectif"
    },
    {
      "tag": "p",
      "text": "Notre objectif est clair : rendre chaque étudiant opérationnel dès la fin de son parcours, en lui apportant des compétences concrètes, directement applicables en entreprise. À travers une pédagogie axée sur la pratique, l’accompagnement personnalisé et l’immersion professionnelle, nous préparons nos étudiants à s’intégrer rapidement et efficacement dans le monde du travail."
    },
    {
      "tag": "p",
      "text": "Intégrez une école qui forme bien plus que des diplômés : MARNE LA VALLÉE BTS forme des professionnels compétents, autonomes et capables de s’adapter aux évolutions du marché, de relever les défis actuels et de devenir de véritables acteurs du changement."
    },
    {
      "tag": "h4",
      "text": "Notre Mission"
    },
    {
      "tag": "p",
      "text": "Former des profils qualifiés capables de répondre aux défis du monde de l’entreprise, des organisations et des institutions, en France et à l’international."
    },
    {
      "tag": "p",
      "text": "Nous mettons un point d’honneur à développer chez nos étudiants :"
    },
    {
      "tag": "li",
      "text": "Une solide maîtrise des fondamentaux théoriques"
    },
    {
      "tag": "li",
      "text": "Une capacité d’analyse et de prise de décision"
    },
    {
      "tag": "li",
      "text": "Un esprit critique et professionnel"
    },
    {
      "tag": "li",
      "text": "Une forte employabilité dès la sortie"
    },
    {
      "tag": "h4",
      "text": "Une ouverture nationale et internationale"
    },
    {
      "tag": "p",
      "text": "MARNE LA VALLÉE BTS s’inscrit dans une dynamique d’ouverture :"
    },
    {
      "tag": "li",
      "text": "Partenariats académiques et professionnels"
    },
    {
      "tag": "li",
      "text": "Possibilités de poursuite d’études"
    },
    {
      "tag": "li",
      "text": "Mobilité académique"
    },
    {
      "tag": "li",
      "text": "Programmes adaptés aux standards internationaux"
    }
  ],
  "outils-pedagogiques": [
    {
      "tag": "h1",
      "text": "Outils et Méthodes Pédagogiques"
    },
    {
      "tag": "h2",
      "text": "L’enseignement théorique constitué du cours"
    },
    {
      "tag": "txt",
      "text": "En effet, il faut en premier lieu apprendre le cours, pour acquérir les connaissances de base sur lesquelles votre réflexion va s’étayer.\nVous retrouverez, tout au long de vos études, une organisation pédagogique similaire dans toutes vos leçons, ce qui vous aidera dans votre progression.\nÀ la fin de certaines leçons, des QCM sous la rubrique « tests d’autocontrôle », avec correction immédiate, valideront votre compréhension des grandes lignes du cours.\nPour approfondir vos connaissances, nous pouvons également vous recommander ponctuellement des lectures complémentaires dans notre bibliographie (ouvrages et sites de référence)."
    },
    {
      "tag": "p",
      "text": "Une mise en situation professionnelle : ce sont les travaux pratiques"
    },
    {
      "tag": "p",
      "text": "Vous pourrez aussi avoir à réaliser : des exercices de synthèse auto-contrôlés (avec correction immédiate) que nous vous conseillons de rédiger ; des devoirs à soumettre à la correction. Votre copie sera notée, annotée et vous disposerez d’une solution type via votre espace élève. Nous vous conseillons de rédiger et d’envoyer le devoir correspondant à un thème avant de commencer le thème suivant."
    },
    {
      "tag": "h2",
      "text": "Comment vais-je réussir ma formation ?"
    },
    {
      "tag": "p",
      "text": "Nous mettons tout en oeuvre, avec : Votre agenda de travail hebdomadaire"
    },
    {
      "tag": "p",
      "text": "Des quiz, des cas pratiques, des annales, des corrigés et des devoirs blancs pour vous exercer"
    },
    {
      "tag": "p",
      "text": "Des séances de travail tous les soirs et des séances de révision avant les examens, en vidéo chat, animées par vos formateurs"
    },
    {
      "tag": "h4",
      "text": "Comment vais-je être accompagner ?"
    },
    {
      "tag": "p",
      "text": "Par mes formateurs : Vous les questionnez à tout moment, ils vous répondent sous 24h ouvrées maximum. Ils dispensent des cours en live, corrigent mes copies et répondent à vos questions.\nPar mon coach : Pour vous soutenir et vous motiver !\nTutorat avec bilans individuels réguliers par téléphone.\nPlanning personnalisé ajustable toute l’année pour travailler à votre rythme.\nPar ma communauté : en échangeant avec d’autres élèves"
    },
    {
      "tag": "h2",
      "text": "Promotion par alternance (Pro-A)"
    },
    {
      "tag": "p",
      "text": "(Pro-A)\nLa promotion par alternance (ou Pro-A) est un dispositif entré en vigueur le 1er janvier 2019. Il s’adresse particulièrement aux salariés peu qualifiés afin de favoriser leur évolution, leur réorientation et d’accompagner leur montée en compétences. La Pro-A peut être activée à l’initiative de l’employeur, mais aussi du salarié lui-même qu’il soit en CDI, en CDD ou en CUI."
    },
    {
      "tag": "p",
      "text": "Conseils régionaux"
    },
    {
      "tag": "p",
      "text": "Les conseils régionaux consacrent chaque année des budgets à la formation des citoyens installés sur leurs territoires. Chaque région possède son fonctionnement propre et ses dispositifs d’accompagnement. Il s’agit, la plupart du temps, de dispositifs d’abondements. Ils viennent donc en complément d’autres dispositifs de financement déjà mobilisés comme le CPF ou le financement personnel par exemple."
    },
    {
      "tag": "p",
      "text": "CPF de transition"
    },
    {
      "tag": "p",
      "text": "Mis en place depuis le 1er Janvier 2019 le CPF de transition est un dispositif permettant à un salarié de changer de métier ou de profession en se formant. En effet, Le CPF de transition permet de bénéficier d’un congé spécifique afin de suivre une formation éligible. La salarié conserve alors sa rémunération et se forme durant son temps de travail"
    },
    {
      "tag": "h2",
      "text": "L’inscription à une formation"
    },
    {
      "tag": "p",
      "text": "L’inscription à une formation à se déroule tout au long de l’année. Modalités d’inscriptions : Les inscriptions se font en ligne, par chèque ou par prélèvement bancaire. On vous propose un étalement sur 1 an de votre paiement, qui vous permettra de payer à votre rythme, par prélèvement mensuel, ou par un dépôt de plusieurs chèques encaissables tous les mois."
    },
    {
      "tag": "h2",
      "text": "Nos formations certifiées"
    },
    {
      "tag": "p",
      "text": "Les formations permettent d’acquérir des compétences attestées. Elles vous permettront d’élargir vos connaissances, d’apprendre un métier ou de développer des compétences professionnelles."
    },
    {
      "tag": "p",
      "text": "Ces compétences sont reconnues et validées par différents types de certifications : Titre certifié, diplôme d’État, Certificat"
    },
    {
      "tag": "p",
      "text": "Permanences téléphoniques : vous pouvez également contacter vos professeurs et votre responsable pédagogique directement sur simple appel, ou par SMS"
    },
    {
      "tag": "h2",
      "text": "Nos Outils Pédagogiques"
    },
    {
      "tag": "p",
      "text": "Devoir en ligne : Vous accédez à votre plateforme de gestion des devoirs depuis votre espace élève. En quelques clics, vous pouvez rapidement télécharger vos exercices, rédiger vos réponses, puis nous renvoyer vos devoirs à la correction par le même canal. Vos professeurs les corrigent et vous les renvoient avec votre note, le corrigé, et des commentaires personnalisés, pour que vous puissiez progresser. Vos devoirs sont archivés : vous les consultez quand vous voulez."
    },
    {
      "tag": "p",
      "text": "Cours en ligne : Où que vous soyez et quand vous le souhaitez, vous avez la possibilité d’étudier vos cours en ligne sur une tablette numérique."
    },
    {
      "tag": "h2",
      "text": "Les cours vidéos en live et replay"
    },
    {
      "tag": "p",
      "text": "Ces cours vidéos live, participatifs, ont lieu une fois par semaine et sont ensuite stockés dans la plateforme e-learning pour être vus et revus à volonté."
    },
    {
      "tag": "h2",
      "text": "Les outils au service de votre réussite"
    },
    {
      "tag": "p",
      "text": "Votre formation est composée de supports traditionnels de cours sur papier, disponibles en version numérique. Des modules de formation e-learning, pratiques, ludiques et modernes, complètent votre étude."
    },
    {
      "tag": "h2",
      "text": "Espace élève"
    },
    {
      "tag": "p",
      "text": "Cet espace vous est personnel et complètement dédié. Il vous permet de suivre votre parcours tout au long de votre formation. Vous y retrouvez vos notes, les mises à jour de vos cours, les coordonnées de vos professeurs"
    }
  ],
  "campus-champs": [
    {
      "tag": "h1",
      "text": "Campus de Champs-sur-Marne"
    },
    {
      "tag": "h6",
      "text": "marne la vallée bts"
    },
    {
      "tag": "h2",
      "text": "Campus de Champs-sur-Marne"
    },
    {
      "tag": "p",
      "text": "Notre campus se situe au coeur de Cité Descartes, à Marne la vallée, dans les anciens locaux du CFA Descartes. La Cité Descartes est le principal pôle universitaire, scientifique et économique de l’est de la région île de France, situé à cheval sur Champs-sur-Marne et Noisy-le-Grand (Marne-la-Vallée). Créée en 1983, elle s’étend sur plus de 120 hectares et s’est imposée comme un centre de référence européen dédié à l’innovation urbaine et à la ville durable"
    },
    {
      "tag": "h6",
      "text": "POURQUOI CE CAMPUS ?"
    },
    {
      "tag": "h2",
      "text": "Ce Campus Est Accessible Aux Personnes En Situation de handicap"
    },
    {
      "tag": "h2",
      "text": "Enseignement supérieur et recherche"
    },
    {
      "tag": "p",
      "text": "Le campus rassemble environ 17 000 étudiants et plus de 1 200 chercheurs autour d’établissements majeurs :"
    },
    {
      "tag": "li",
      "text": "L’Université Gustave Eiffel. Établissement leader dans l’étude des villes, des transports et de la transition écologique."
    },
    {
      "tag": "li",
      "text": "Des grandes écoles d’ingénieurs et d’architecture. L’École nationale des ponts et chaussées (ENPC), ESIEE Paris, l’École d’architecture de la ville et des territoires Paris-Est, l’EIVP et l’ENSG."
    },
    {
      "tag": "li",
      "text": "Des organismes de recherche. Le CSTB (Centre scientifique et technique du bâtiment) ou encore l’institut Efficacity."
    },
    {
      "tag": "p",
      "text": "Pôle économique et innovation"
    },
    {
      "tag": "li",
      "text": "• Un bassin d’emploi dynamique. Le site accueille plus de 500 entreprises (telles que l’UGAP, la CASDEN ou Celeste) représentant plus de 7 000 salariés."
    },
    {
      "tag": "li",
      "text": "Accompagnement des start-up. La Maison de l’Entreprise Innovante (MEI) regroupe l’incubateur Descartes, une pépinière d’entreprises, un espace de coworking et un Fablab dédiés aux projets de la Smart City et de la transition écologique."
    },
    {
      "tag": "h2",
      "text": "Pourquoi la ville de Champs-sur-Marne pour étudier ?"
    },
    {
      "tag": "p",
      "text": "Accès et transports"
    },
    {
      "tag": "li",
      "text": "RER A. Gare de Noisy-Champs (sortie 3 – Cité Descartes)"
    },
    {
      "tag": "li",
      "text": "Bus. Lignes 312 et 313 ( Arrêt Einstein-Galilée)."
    },
    {
      "tag": "li",
      "text": "Route. Autoroute A4, sortie n° 10 (Champs-sur-Marne – Cité Descartes)."
    }
  ],
  "campus-distance": [
    {
      "tag": "h1",
      "text": "Campus A Distance"
    },
    {
      "tag": "h6",
      "text": "marne la vallée bts"
    },
    {
      "tag": "h2",
      "text": "Notre Campus à Distance"
    },
    {
      "tag": "p",
      "text": "Une fois inscrit à ESJM, vous recevrez par la Poste vos premiers supports de cours ainsi que tous les conseils nécessaires pour organiser votre étude. Vous recevrez les supports suivants lorsque vous aurez étudié les leçons du 1er envoi et réalisé la totalité des devoirs qui s’y rapportent. Chaque devoir renvoyé à ESJM est corrigé et annotée par vos professeurs. À réception de votre copie corrigée vous relirez votre travail en prenant note des corrections et des commentaires de vos professeurs pour progresser et consolider les connaissances acquises."
    },
    {
      "tag": "h2",
      "text": "Ce Campus Est Accessible Aux Personnes En Situation de handicap"
    },
    {
      "tag": "h2",
      "text": "L'avantage Pédagogique De La Formation A Distance"
    },
    {
      "tag": "p",
      "text": "Grâce à cette méthode, vous pourrez apprendre à votre rythme et avancer pas à pas dans votre formation, en bénéficiant du soutien permanent de l’équipe pédagogique et de votre professeur référent que vous pouvez contacter à tout moment pour résoudre une question ou un passage particulier de vos cours."
    },
    {
      "tag": "p",
      "text": "En complément des cours papiers, vous avez accès aux cours en ligne, aux cours vidéo participatifs et aux modules de e-learning. Vos professeurs sont également disponibles tout au long de votre formation : mail, téléphone, espace apprenant, webcam, cours participatifs… (Pour plus d’informations, consultez la page de nos outils pédagogiques)"
    },
    {
      "tag": "h2",
      "text": "La plateforme de formation e-learning"
    },
    {
      "tag": "txt",
      "text": "LES OUTILS AU SERVICE DE VOTRE RÉUSSITE"
    },
    {
      "tag": "txt",
      "text": "Votre formation est composée de supports traditionnels de cours sur papier, disponibles en version numérique. Choisi Une Formation, Inscrit-Toi, Choisi Ton Plan De Travail, Valide Et Rejoint Nous."
    },
    {
      "tag": "h2",
      "text": "Votre formation se déroulent en deux temps"
    },
    {
      "tag": "p",
      "text": "Un enseignement théorique structuré\nLes cours permettent d’acquérir des connaissances solides et indispensables dans votre domaine de formation."
    },
    {
      "tag": "p",
      "text": "Une mise en situation professionnelle\nles travaux pratiques vous plongent dans des cas concrets, proches de la réalité du monde de l’entreprise, afin de développer vos compétences opérationnelles."
    }
  ],
  "alternance-guide": [
    {
      "tag": "h1",
      "text": "En savoir plus sur l'Alternance"
    },
    {
      "tag": "h2",
      "text": "Qu’est ce qu’une alternance ?"
    },
    {
      "tag": "h4",
      "text": "L’alternance s’apparente plus ou moins à un contrat de travail qui aurait été adapté aux spécificités d’un stage en entreprise, au sein d’une administration publique ou de tout autre organisme. Signé par le stagiaire, l’organisme d’accueil et l’établissement de formation, ce document tient lieu de preuve d’engagement de chacun des acteurs."
    },
    {
      "tag": "txt",
      "text": "Plus de détail pour l'étudiant"
    },
    {
      "tag": "p",
      "text": "Ainsi l’étudiant stagiaire s’engage à réaliser les missions qui lui ont été confiées par l’organisme d'accueil, qui doit, pour sa part, respecter la loi et ses obligations (missions, rémunération, période de stage, etc.). Enfin, l’établissement de formation (université, école ou institut) s’assure du respect des clauses indiquées dans la convention et, d’une manière générale, de sa validité."
    },
    {
      "tag": "txt",
      "text": "A quoi sert une alternance ?"
    },
    {
      "tag": "p",
      "text": "Une alternance associée à la convention de stage est un document indispensable qui permet de clairement définir le cadre légal de la réalisation du stage ainsi que les droits et les obligations de chacun.\n\nDepuis la loi du 10 juillet 2014 et le décret du 27 novembre 2014, les droits des stagiaires ont été grandement consolidés. Cette disposition s’est également accompagnée d’un renforcement des obligations des entreprises et des organismes de formation."
    },
    {
      "tag": "txt",
      "text": "Quel sont les protections et encadrements"
    },
    {
      "tag": "p",
      "text": "Par ailleurs, sans sa convention, l’étudiant(e) ne dispose d’aucune protection sociale. Enfin, pour répondre à une question récurrente : non, il n’est pas possible de s’inscrire à une alternance sans être étudiant ! En effet, l’établissement de formation est indissociable de la réalisation d’une alternance."
    },
    {
      "tag": "h2",
      "text": "Peut-on faire une alternance ?"
    },
    {
      "tag": "p",
      "text": "Effectuer une alternance est autorisé par la loi. La raison est simple : l’alternance permet de protéger l’étudiant(e) des éventuels abus dont il pourrait être la victime."
    },
    {
      "tag": "p",
      "text": "Sans cet encadrement, l’étudiant(e) peut donc se retrouver sans possibilité de recours en cas de non-versement de sa rémunération, par exemple.\nFaire une alternance, c’est aussi prendre le risque de ne pas être couvert en cas d’accident du travail."
    }
  ],
  "alternance-offres": [
    {
      "tag": "h1",
      "text": "Candidater à nos offres d'Alternance"
    },
    {
      "tag": "h2",
      "text": "Le contrat d'apprentissage : les termes"
    },
    {
      "tag": "p",
      "text": "Contrat\nContrat de travail de type particulier qui peut être conclu sous 2 formes :"
    },
    {
      "tag": "li",
      "text": "CDD de 12 à 36 mois (6 mois sous conditions de compétences)"
    },
    {
      "tag": "li",
      "text": "Période d’apprentissage égale au cycle de formation pour un salarié en CDI"
    },
    {
      "tag": "p",
      "text": "Rémunération"
    },
    {
      "tag": "li",
      "text": "De 18 à 20 ans : 1ère année 43% du SMIC / 2ème année 51% / 3ème année 67%"
    },
    {
      "tag": "li",
      "text": "De 21 à 25 ans : 1ère année 53% du SMIC / 2ème année 61% / 3ème année 78%\n26 ans et + : 100% du SMIC"
    },
    {
      "tag": "p",
      "text": "La rémunération de l’apprenti peut être supérieure en fonction des accords applicables par l’entreprise : convention collective, accord de groupe ou d’entreprise."
    },
    {
      "tag": "p",
      "text": "Statut"
    },
    {
      "tag": "li",
      "text": "L’apprenti bénéficie de l’ensemble des dispositions applicables aux autres salariés de l’entreprise : protection sociale, durée du travail, cotisations retraite, congés payés…"
    },
    {
      "tag": "h2",
      "text": "Le contrat de professionnalisation"
    },
    {
      "tag": "p",
      "text": "Public concerné : jeunes de 16 à 25 ans révolus et demandeurs d’emploi de plus de 26 ans.\nLes alternants étrangers doivent détenir une autorisation de travail en France."
    },
    {
      "tag": "p",
      "text": "Financement de la formation : Les frais de scolarité de l’école sont généralement pris en charge par l’entreprise d’accueil et/ou (en fonction du contrat)."
    },
    {
      "tag": "txt",
      "text": "Rémunération"
    },
    {
      "tag": "p",
      "text": "Pour les moins de 21 ans : 65% du SMIC De 21 à 25 ans : 80% du SMIC Pour les plus de 26 ans : 100% du SMIC SMIC horaire brut au 1er janvier 2020: 10,15 € SMIC mensuel brut pour 151,67 heures au 1er janvier 2020 : 1 539,42 €"
    },
    {
      "tag": "txt",
      "text": "Contrat"
    },
    {
      "tag": "p",
      "text": "Contrat à durée déterminée conclu pour une durée de 10 à 12 mois, ou 24 mois si prévu par un accord de branche. Ou contrat à durée indéterminée dont l’action de professionnalisation est d’une durée de 10 à 12 mois."
    },
    {
      "tag": "txt",
      "text": "Statut"
    },
    {
      "tag": "p",
      "text": "L’alternant a le statut de salarié et à ce titre, bénéficie de l’ensemble des dispositions applicables aux salariés. Le temps passé à l’école est compris dans le temps hebdomadaire de\ntravail."
    },
    {
      "tag": "h2",
      "text": "Le contrat d'apprentissage"
    },
    {
      "tag": "p",
      "text": "Public concerné : jeunes de 16 à 29 ans révolus – travailleurs handicapés – porteurs de projet de création ou reprise d’entreprise, à condition que le projet nécessite d’être titulaire d’un diplôme ou d’un titre particulier. Grâce à son réseau d’entreprises partenaires, l’école peut vous accompagner dans la recherche du stage et d’un contrat en alternance."
    },
    {
      "tag": "h2",
      "text": "Parcours en alternance"
    },
    {
      "tag": "p",
      "text": "L’alternance permet de combiner apprentissage académique et expérience professionnelle en entreprise. Ce parcours professionnalisant s’inscrit pleinement dans notre philosophie former des profils entreprenants, innovants et opérationnels dès la fin de leurs études."
    }
  ],
  "entreprises-offre": [
    {
      "tag": "h1",
      "text": "Déposez une offre"
    },
    {
      "tag": "h2",
      "text": "MARNE LA VALEE BTS"
    },
    {
      "tag": "h4",
      "text": "Les offres"
    },
    {
      "tag": "p",
      "text": "Vous avez une offre de stage, d’alternance ou d’emploi ?MARNE LA VALEE BTS sera ravie de la diffuser auprès de nos apprenants. Merci de remplir le formulaire ci-dessous et de nous adresser votre offre afin que nous puissions la partager avec nos étudiants en formation."
    },
    {
      "tag": "li",
      "text": "Offres de stage"
    },
    {
      "tag": "li",
      "text": "Alternance et d'emploi"
    },
    {
      "tag": "txt",
      "text": "offre"
    },
    {
      "tag": "h4",
      "text": "Programme Innovant"
    },
    {
      "tag": "txt",
      "text": "Un programme pédagogique constamment mis à jour, conçu pour répondre aux exigences actuelles du monde du business et du management."
    },
    {
      "tag": "h4",
      "text": "Professeurs Experts"
    },
    {
      "tag": "txt",
      "text": "Nos formateurs sont des professionnels en activité, issus du monde de l'entreprise, qui transmettent un savoir concret et directement applicable sur le terrain."
    },
    {
      "tag": "h4",
      "text": "Diplôme RNCP"
    },
    {
      "tag": "txt",
      "text": "Nos formations sont reconnues par l'État et enregistrées au Répertoire National des Certifications Professionnelles, garantissant la valeur de votre diplôme auprès des employeurs."
    },
    {
      "tag": "h2",
      "text": "Formulez Votre Offre"
    },
    {
      "tag": "p",
      "text": "À travers des programmes modernes, des enseignements pratiques, des stages encadrés et un accompagnement personnalisé"
    }
  ],
  "entreprises-salaries": [
    {
      "tag": "h1",
      "text": "Déposez une offre d'alternance"
    },
    {
      "tag": "h2",
      "text": "MARNE LA VALEE BTS"
    },
    {
      "tag": "h4",
      "text": "Les offres"
    },
    {
      "tag": "p",
      "text": "MARNE LA VALEE BTS fait de la formation continue des salariés l’une de ses priorités. Nos conseillers pédagogiques vous accompagnent à chaque étape de votre projet de développement des compétences : de la définition de vos besoins en formation jusqu’à la transmission de vos dossiers auprès de votre OPCO.\n\nGrâce à notre programme de formations continues 100% e-learning, vos collaborateurs restent pleinement disponibles pour leurs missions en entreprise, tout en montant en compétences à leur propre rythme."
    },
    {
      "tag": "li",
      "text": "Formez vos collaborateurs avec MARNE LA VALEE BTS"
    },
    {
      "tag": "txt",
      "text": "offre"
    },
    {
      "tag": "h4",
      "text": "Programme Innovant"
    },
    {
      "tag": "txt",
      "text": "Un programme pédagogique constamment mis à jour, conçu pour répondre aux exigences actuelles du monde du business et du management."
    },
    {
      "tag": "h4",
      "text": "Professeurs Experts"
    },
    {
      "tag": "txt",
      "text": "Nos formateurs sont des professionnels en activité, issus du monde de l'entreprise, qui transmettent un savoir concret et directement applicable sur le terrain."
    },
    {
      "tag": "h4",
      "text": "Diplôme RNCP"
    },
    {
      "tag": "txt",
      "text": "Nos formations sont reconnues par l'État et enregistrées au Répertoire National des Certifications Professionnelles, garantissant la valeur de votre diplôme auprès des employeurs."
    },
    {
      "tag": "h2",
      "text": "Formulez Votre Offre"
    },
    {
      "tag": "p",
      "text": "À travers des programmes modernes, des enseignements pratiques, des stages encadrés et un accompagnement personnalisé"
    }
  ],
  "candidater-post-bac": [
    {
      "tag": "h1",
      "text": "Admissions Post-BAC"
    },
    {
      "tag": "p",
      "text": "Bienvenue sur le formulaire de candidature en ligne."
    },
    {
      "tag": "p",
      "text": "À la recherche de ta prochaine école après ton BAC ? Intègre notre école en admission directe au parcours supérieur.\nCandidate à l’un de nos BTS ou Bachelors ici"
    },
    {
      "tag": "p",
      "text": "Cette candidature se déroule en quelques étapes et ne devrait pas vous prendre plus de quelques minutes."
    },
    {
      "tag": "p",
      "text": "Vous devez vous acquittez des frais de dossier de 40€ à joindre à cette candidature payable en ligne via le menu Paiement frais de dossier"
    },
    {
      "tag": "p",
      "text": "Cliquez sur « Commencer », et laissez vous guider…"
    },
    {
      "tag": "txt",
      "text": "COMMENCER"
    }
  ],
  "candidater-france": [
    {
      "tag": "h1",
      "text": "Admission étudiant en France"
    },
    {
      "tag": "p",
      "text": "Bienvenue sur le formulaire de candidature en ligne."
    },
    {
      "tag": "p",
      "text": "Cette candidature se déroule en quelques étapes et ne devrait pas vous prendre plus de quelques minutes."
    },
    {
      "tag": "p",
      "text": "Vous devez vous acquittez des frais de dossier de 40€ à joindre à cette candidature payable en ligne via le menu Paiement frais de dossier"
    },
    {
      "tag": "p",
      "text": "Cliquez sur « Commencer », et laissez vous guider…"
    },
    {
      "tag": "txt",
      "text": "COMMENCER"
    }
  ],
  "candidater-hors-france": [
    {
      "tag": "h1",
      "text": "Admission étudiant hors France"
    },
    {
      "tag": "p",
      "text": "Bienvenue sur le formulaire de candidature en ligne."
    },
    {
      "tag": "p",
      "text": "Cette candidature se déroule en quelques étapes et ne devrait pas vous prendre plus de quelques minutes."
    },
    {
      "tag": "p",
      "text": "Vous devez vous acquittez des frais de dossier de 40€ à joindre à cette candidature payable en ligne via le menu Paiement frais de dossier"
    },
    {
      "tag": "p",
      "text": "Cliquez sur « Commencer », et laissez vous guider…"
    },
    {
      "tag": "txt",
      "text": "COMMENCER"
    }
  ],
  "candidater-distance": [
    {
      "tag": "h1",
      "text": "Admission étudiant à distance"
    },
    {
      "tag": "p",
      "text": "Bienvenue sur le formulaire de candidature en ligne."
    },
    {
      "tag": "p",
      "text": "Cette candidature se déroule en quelques étapes et ne devrait pas vous prendre plus de quelques minutes."
    },
    {
      "tag": "p",
      "text": "Vous devez vous acquittez des frais de dossier de 40€ à joindre à cette candidature payable en ligne via le menu Paiement frais de dossier"
    },
    {
      "tag": "p",
      "text": "Cliquez sur « Commencer », et laissez vous guider…"
    },
    {
      "tag": "txt",
      "text": "COMMENCER"
    }
  ],
  "paiement-dossier": [
    {
      "tag": "h1",
      "text": "Paiement frais de dossier"
    },
    {
      "tag": "h2",
      "text": "Les candidatures"
    },
    {
      "tag": "p",
      "text": "Les inscriptions se font tout au long de l’année. Les frais d’inscription pour chaque formation proposée s’élèvent à 40 euros TTC. Vous pouvez payer en ligne, par chèque ou par virement bancaire (RIB sur demande). A quoi servent vos frais de dossier ? Ils servent à mobiliser les équipes qui étudient et délibèrent vos candidatures afin de vous apporter une réponse dans les 24-48 h maximum. Ces frais de dossier sont remboursables en cas de rejet de votre candidature. Aucune candidature ne sera traitée sans le paiement des frais de dossier."
    },
    {
      "tag": "h4",
      "text": "Peut-on faire Candidater maintenant"
    },
    {
      "tag": "p",
      "text": "Afin de vous inscrire, veuillez nous envoyer par mail : contact@marnelavallee-bts.fr / admission@marnelavallee-bts.fr"
    },
    {
      "tag": "li",
      "text": "Dossier D’admission (À Télécharger Sur Le Site)"
    },
    {
      "tag": "li",
      "text": "Copie Des Diplômes Obtenus"
    },
    {
      "tag": "li",
      "text": "Copie des relevés de notes des 2 dernières années"
    },
    {
      "tag": "li",
      "text": "Lettre de motivation"
    },
    {
      "tag": "li",
      "text": "CV"
    },
    {
      "tag": "li",
      "text": "Copie de la carte d’identité ou passeport"
    },
    {
      "tag": "li",
      "text": "40€ de Frais dossier"
    },
    {
      "tag": "txt",
      "text": "DOSSIER"
    },
    {
      "tag": "h6",
      "text": "MARNE LA VALEE BTS"
    },
    {
      "tag": "h2",
      "text": "Traitement de votre candidature"
    },
    {
      "tag": "p",
      "text": "Votre candidature sera traitée à partir de la réception de vos documents et de votre paiement."
    },
    {
      "tag": "p",
      "text": "En cas d’acceptation de votre candidature, nous vous enverrons :"
    },
    {
      "tag": "li",
      "text": "Votre lettre d’admission (à ne pas confondre avec l’attestation d’admission)"
    },
    {
      "tag": "li",
      "text": "Vos identifiants pour suivre en ligne votre candidature"
    },
    {
      "tag": "p",
      "text": "Payez vos frais de dossier en ligne, Nos paiements sont sécurisés."
    },
    {
      "tag": "txt",
      "text": "payer en ligne"
    }
  ],
  "paiement-inscription": [
    {
      "tag": "h1",
      "text": "Paiement frais d'inscription"
    },
    {
      "tag": "h2",
      "text": "Cycle BTS, Bachelor, Mastère"
    },
    {
      "tag": "p",
      "text": "Les inscriptions en cycle BTS, Bachelor et Master sont ouvertes à une date précise en fonction des formations (voir brochures). Les frais d’inscription ne sont payables qu’a la suite de l’acceptation de votre candidature par votre école. Les frais d’inscription en cycle Bachelor s’élèvent à 1 000 euros TTC. Vous pouvez payer en ligne, par chèque ou par virement bancaire (RIB sur demande). Ces frais d’inscription sont payables en une fois et ne sont pas déductibles des frais de scolarité restants."
    },
    {
      "tag": "h4",
      "text": "Attestation d'inscription"
    },
    {
      "tag": "p",
      "text": "L’inscription sera validée définitivement à la réception de votre paiement des frais d’inscription de 1000 €."
    },
    {
      "tag": "p",
      "text": "Dès réception de vos frais inscription, vous recevrez :"
    },
    {
      "tag": "p",
      "text": "POUR LES ÉTUDIANTS EN FRANCE"
    },
    {
      "tag": "li",
      "text": "Votre certificat de scolarité"
    },
    {
      "tag": "li",
      "text": "Votre carte d’étudiant (sur demande)"
    },
    {
      "tag": "txt",
      "text": "INSCRIPTION"
    },
    {
      "tag": "h6",
      "text": "MARNE LA VALEE BTS"
    },
    {
      "tag": "h2",
      "text": "Pour les étudiants hors France"
    },
    {
      "tag": "p",
      "text": "Votre attestation d’inscription est valable pour 2 rentrées. Elle comporte les informations précises sur votre formation, la référence du diplôme préparé, le code RNCP, la date de début, la date de fin de formation, la date de rentrée et la date limite d’arrivée."
    },
    {
      "tag": "p",
      "text": "Cette attestation d’inscription est ensuite envoyée à CAmpus France pour confirmation de votre inscription."
    },
    {
      "tag": "p",
      "text": "Pour rappel l’école vous accompagne pour l’obtention de visa auprès des autorités consulaires françaises de votre pays."
    },
    {
      "tag": "p",
      "text": "Votre école transmet la liste des étudiants régulièrement inscrits directement à l’ambassade accompagnée d’une lettre de motivation afin de faciliter l’obtention de votre VISA."
    },
    {
      "tag": "p",
      "text": "Payez vos frais de dossier en ligne, Nos paiements sont sécurisés."
    },
    {
      "tag": "txt",
      "text": "payer en ligne"
    }
  ],
  "paiement-acompte": [
    {
      "tag": "h1",
      "text": "Paiement Acompte Scolarité"
    },
    {
      "tag": "h2",
      "text": "Acompte sur les frais de scolarité – 1 000 €"
    },
    {
      "tag": "p",
      "text": "Ce paiement correspond au premier versement sur les frais de scolarité de votre formation.\nIl permet de confirmer définitivement votre inscription au sein de l’établissement et de réserver votre place pour la rentrée académique."
    },
    {
      "tag": "p",
      "text": "Une fois ce paiement effectué, l’étudiant reçoit une confirmation et peut poursuivre les démarches administratives nécessaires à la préparation de sa rentrée."
    },
    {
      "tag": "h2",
      "text": "procédure d’inscription"
    },
    {
      "tag": "p",
      "text": "Afin de vous inscrire, veuillez nous envoyer par mail: contact@marnelavallee-bts.fr / admission@marnelavallee-bts.fr"
    },
    {
      "tag": "p",
      "text": "Liste des pièces à fournir :"
    },
    {
      "tag": "li",
      "text": "Dossier d’admission (à télécharger sur le site)"
    },
    {
      "tag": "li",
      "text": "Copie des diplômes obtenus"
    },
    {
      "tag": "li",
      "text": "Copie des relevés de notes des 2 dernières années"
    },
    {
      "tag": "li",
      "text": "Lettre de motivation"
    },
    {
      "tag": "li",
      "text": "CV"
    },
    {
      "tag": "li",
      "text": "Copie de la carte d’identité ou passeport"
    },
    {
      "tag": "p",
      "text": "PAYEZ VOTRE ACOMPTE SCOLARITÉ EN LIGNE"
    },
    {
      "tag": "p",
      "text": "Nos paiements sont sécurisés."
    },
    {
      "tag": "txt",
      "text": "payer en ligne"
    }
  ],
  "contact": [
    {
      "tag": "h1",
      "text": "Contactez-nous"
    },
    {
      "tag": "txt",
      "text": "NOUS RENDRE VISITE"
    },
    {
      "tag": "p",
      "text": "14 Rue Albert Einstein,\n77420 Champs-sur-Marne, France"
    },
    {
      "tag": "txt",
      "text": "Accès et transports"
    },
    {
      "tag": "p",
      "text": "RER A. Gare de Noisy-Champs (sortie 3 – Cité Descartes)\n\nBus. Lignes 312 et 313 ( Arrêt Einstein-Galilée).\n\nRoute. Autoroute A4, sortie n° 10 (Champs-sur-Marne – Cité Descartes)."
    },
    {
      "tag": "txt",
      "text": "Contactez-nous"
    },
    {
      "tag": "p",
      "text": "contact@marnelavallee-bts.fr / admission@marnelavallee-bts.fr"
    },
    {
      "tag": "txt",
      "text": "Horaires"
    },
    {
      "tag": "p",
      "text": "Lundi – Vendredi 9H – 18H / Samedi 10H – 14H"
    },
    {
      "tag": "h6",
      "text": "Entrer en contact"
    },
    {
      "tag": "h2",
      "text": "Contactez notre équipe d'experts"
    },
    {
      "tag": "h4",
      "text": "Contact admissions étudiants hors de France"
    },
    {
      "tag": "p",
      "text": "Appelez-nous : (+33) 01 84 80 24 88"
    },
    {
      "tag": "h4",
      "text": "Contact admissions étudiants en France"
    },
    {
      "tag": "p",
      "text": "Appelez-nous : (+33) 07 81 12 01 66"
    },
    {
      "tag": "h6",
      "text": "Envoyez-nous un message"
    },
    {
      "tag": "h2",
      "text": "Vous avez une question précise ?"
    },
    {
      "tag": "p",
      "text": "Une question, un projet de formation ou besoin d’informations ? Notre équipe est à votre écoute pour vous accompagner."
    }
  ]
};
