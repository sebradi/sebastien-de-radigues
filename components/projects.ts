// Projets affichés sur l'accueil, du plus récent au plus ancien.
// lead = aux commandes (fait moi-même) · support = en appui (soutien au porteur, sans exécuter)
// visible: false = carte prête mais pas encore publiée.

export type Project = {
  name: string;
  initials: string;
  role: string;
  period: string;
  status: "En cours" | "Terminé";
  description: string;
  lead: string[];
  support?: string[];
  related?: string[];
  visible?: boolean;
  children?: Project[];
};

export const projects: Project[] = [
  {
    name: "BeebopCity",
    initials: "BC",
    role: "CMO",
    period: "depuis décembre 2026",
    status: "En cours",
    description: "La structure qui lance des projets tech, du logiciel scolaire à la boutique d'impression en ligne.",
    lead: ["Go-to-market", "Stratégie marketing"],
    related: ["BellTime", "BOP Store"],
    // À passer à true une fois le partenariat signé et la description validée par Olivier
    visible: false,
  },
  {
    name: "La Ferme d'Auwez",
    initials: "FA",
    role: "Bras droit business",
    period: "depuis 2025",
    status: "En cours",
    description: "Le gîte de groupe pour 25 personnes au cœur du Condroz, tenu par mes parents.",
    lead: ["Contenu du site", "Stratégie Instagram", "Partenariats influenceurs", "Offre entreprises"],
    support: ["Rentabilité", "Politique de prix", "Gestion de projet"],
  },
  {
    name: "Boh Technologies",
    initials: "B",
    role: "Responsable marketing",
    period: "2025-2026",
    status: "Terminé",
    description: "La plateforme qui simplifie l'entretien et les réparations des cuisines de restaurants.",
    lead: ["Création du département marketing", "Go-to-market", "Génération de leads", "Process Sales-Ops", "Outils et automatisations", "RH administratif"],
  },
  {
    name: "Make it Studio",
    initials: "MI",
    role: "Venture builder",
    period: "2018-2024",
    status: "Terminé",
    description: "Le startup studio tech qui investit dans des idées et les transforme en startups rentables.",
    lead: ["Validation de 100+ idées", "MVP", "Go-to-market"],
    support: ["Stratégie", "Finance", "RH", "Vente"],
    children: [
      {
        name: "So Match",
        initials: "SM",
        role: "Venture builder",
        period: "2021-2024",
        status: "Terminé",
        description: "La plateforme qui fait repérer les jeunes footballeurs par les recruteurs de centaines de clubs.",
        lead: ["Pilotage du produit (app et site)", "Marketing", "Acquisition de joueurs"],
        support: ["Stratégie", "Vente", "Opérations", "Levée pré-seed"],
      },
      {
        name: "Seemble",
        initials: "SE",
        role: "Venture builder",
        period: "2021-2024",
        status: "Terminé",
        description: "Le magazine déco créé avec ELLE Belgique, où l'on achète tout ce qu'on voit.",
        lead: ["Go-to-market", "Marketing"],
        support: ["Stratégie", "Finance", "Site e-commerce", "Levée pré-seed"],
      },
      {
        name: "Copl",
        initials: "CO",
        role: "Venture builder",
        period: "2021-2023",
        status: "Terminé",
        description: "La plateforme qui accompagne les couples et les oriente vers le bon professionnel.",
        lead: ["Validation du marché", "Pilotage de la plateforme", "Acquisition clients"],
        support: ["Modèle de revenu", "Premiers recrutements", "Financement", "Partenariats"],
      },
    ],
  },
];
