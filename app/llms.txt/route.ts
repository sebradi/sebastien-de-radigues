import { site } from "@/components/site";
import { projects } from "@/components/projects";

export const dynamic = "force-static";

// Résumé du site pour les assistants IA (format llms.txt)
export function GET() {
  const u = site.url;
  const list = projects
    .filter((p) => p.visible !== false)
    .flatMap((p) => [p, ...(p.children ?? [])])
    .map((p) => `- ${p.name} (${p.role}, ${p.period}) : ${p.description} Aux commandes : ${p.lead.join(", ")}.${p.support?.length ? ` En appui : ${p.support.join(", ")}.` : ""}`)
    .join("\n");
  const body = `# ${site.owner}

> Depuis 2018, ${site.owner} épaule des entrepreneurs et des dirigeants sur le business, le marketing et l'organisation. Activité principale : le marketing digital pour les PME et indépendants (trouver ce qui fait venir les clients, en testant plutôt qu'en promettant). Il intervient aussi comme bras droit ou Chief of Staff externe de dirigeants de TPE, PME et startups. Basé entre Namur et le Brabant wallon (Belgique), sur place ou à distance.

## Pages

- [Accueil](${u}/) : les deux façons de travailler ensemble et les projets menés aux côtés d'autres porteurs.
- [Bras droit · Chief of Staff](${u}/chief-of-staff/) : les sujets pris en charge (priorités, trésorerie, suivi des devis, lancement d'offre, organisation, outils, recrutement, lien avec l'équipe technique) et la façon de travailler.
- [Marketing digital](${site.marketingUrl}) : l'offre marketing.

## Projets

${list}

## Contact

- [LinkedIn](${site.linkedin})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
