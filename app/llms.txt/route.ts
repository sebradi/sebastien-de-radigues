import { LINKEDIN_URL, SITE_NAME, SITE_URL } from "@/lib/site";

// Résumé du site pour les moteurs de réponse IA (format llmstxt.org).
export const dynamic = "force-static";

const BODY = `# ${SITE_NAME}

> Chief of Staff externe basé en Belgique. J'aide les startups et les PME qui ont dépassé le stade où le dirigeant peut tout gérer seul à structurer leur marketing et leurs opérations, du diagnostic à l'exécution.

Partenaire opérationnel indépendant, un seul interlocuteur (pas une agence). Parcours : sept ans dans un startup studio à co-lancer des startups, puis responsable marketing dans l'une d'elles, où j'ai créé la structure et les process d'acquisition de zéro. Interventions ponctuelles ou en format fractionné.

## Domaines d'intervention

- Marketing : stratégie, positionnement, funnel, canaux d'acquisition, structuration de l'équipe marketing.
- Opérations : clarification des responsabilités, process, documentation et transmission du savoir, intégration de l'IA là où elle change l'équation.

## Pages

- [Accueil](${SITE_URL}/) : les symptômes d'une structure qui ne suit plus la croissance, et mon rôle.
- [Ma méthode](${SITE_URL}/methode) : parcours et sept principes (diagnostiquer, prioriser, simplifier, impliquer, mesurer, itérer, transmettre).
- [Confidentialité](${SITE_URL}/confidentialite) : données collectées par le site.

## Contact

- [LinkedIn](${LINKEDIN_URL})
`;

export function GET() {
  return new Response(BODY, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
