import Link from "next/link";
import { site } from "@/components/site";
import { projects } from "@/components/projects";
import { ProjectCard, TagLegend } from "@/components/ProjectCard";

export default function Accueil() {
  const shown = projects.filter((p) => p.visible !== false);
  return (
    <>
      <section className="peach">
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center", paddingBlock: "clamp(56px, 8vw, 112px)" }}>
          <div style={{ flex: "999 1 520px", minWidth: 0 }}>
            <p className="eyebrow r">{site.owner}</p>
            <h1 className="display r d1" style={{ fontSize: "clamp(44px, 5.8vw, 92px)" }}>Un projet avance mieux quand on n'est <span className="accent">pas seul</span> à le porter.</h1>
            <p className="lead r d2" style={{ marginTop: 36, color: "#3B2A20" }}>Depuis 2018, j'épaule des entrepreneurs et des dirigeants sur le business, le marketing et l'organisation. Et quand il faut, je mets les mains dedans.</p>
            <p className="signature r d3">Sébastien</p>
          </div>
          <img src="/sebastien-de-radigues-portrait.jpg" alt="Portrait de Sébastien de Radiguès, souriant, en t-shirt vert dans une rue en ville" width={600} height={750} loading="eager" className="r d3" style={{ flex: "1 1 300px", maxWidth: 400, width: "100%", height: "auto", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 24, background: "var(--peach-deep)" }} />
        </div>
      </section>

      <section className="wrap section">
        <p className="eyebrow rv">Aujourd'hui</p>
        <h2 className="h2 rv">Deux façons de travailler ensemble.</h2>
        <div className="ways">
          <div className="way way-main rv">
            <span className="chip" style={{ alignSelf: "flex-start" }}>Activité principale</span>
            <h3 className="way-t">Trouver des clients</h3>
            <p>Vous êtes bon dans votre métier, mais vos clients arrivent au hasard du bouche-à-oreille. Je cherche ce qui vous en amène de nouveaux, en testant plutôt qu'en promettant. Puis je le pilote pour vous.</p>
            <a href={site.marketingUrl} className="way-link">Découvrir {site.marketingName} →</a>
          </div>
          <div className="way way-alt rv">
            <span className="chip" style={{ alignSelf: "flex-start", background: "var(--ground)", color: "var(--ink)", boxShadow: "inset 0 0 0 1px var(--ink)" }}>Bras droit · Chief of Staff</span>
            <h3 className="way-t">Épauler un dirigeant</h3>
            <p style={{ color: "var(--body)" }}>Tout passe par vous et les sujets importants n'avancent pas assez vite. Je les prends en main à vos côtés, du business à l'organisation.</p>
            <Link href="/chief-of-staff/" className="way-link">En savoir plus →</Link>
          </div>
        </div>
      </section>

      <section className="grey section" id="projets" style={{ scrollMarginTop: 24 }}>
        <div className="wrap">
          <p className="eyebrow rv">Aux côtés d'autres</p>
          <h2 className="h2 rv" style={{ marginBottom: 28 }}>Des projets portés par d'autres. <span className="accent-text">Avec moi à leurs côtés.</span></h2>
          <p className="lead rv" style={{ marginBottom: 36 }}>À chaque fois, quelqu'un porte une idée. Mon rôle : l'aider à avancer, là où ça bloque.</p>
          <TagLegend />
          <div className="grid-2">
            {shown.map((p) => (
              <div key={p.name} className={p.children?.length ? "pj-wide" : undefined} style={{ display: "grid" }}>
                <ProjectCard p={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark section">
        <div className="narrow">
          <h2 className="h2 rv" style={{ marginBottom: 28, fontSize: "clamp(38px, 4.6vw, 68px)" }}>On en parle ?</h2>
          <p className="lead rv" style={{ fontSize: 19, lineHeight: 1.55, maxWidth: 680 }}>Un projet, une question ou l'envie d'échanger : le plus simple, c'est de m'écrire.</p>
          <div className="cta-row"><a href={site.linkedin} className="btn btn-light">M'écrire sur LinkedIn →</a></div>
        </div>
      </section>
    </>
  );
}
