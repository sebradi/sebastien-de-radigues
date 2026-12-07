import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/components/site";

export const metadata: Metadata = {
  title: "Bras droit · Chief of Staff externe pour dirigeants de PME",
  alternates: { canonical: "/chief-of-staff/" },
  description: "Tout passe par vous et les sujets importants n'avancent pas ? J'épaule les dirigeants de TPE, PME et startups, du business à l'organisation, jusqu'au bout. Namur et Brabant wallon.",
};

const symptoms = [
  "Toutes les décisions repassent par vous, même les plus mineures.",
  "Le savoir de votre équipe vit dans la tête des gens. Quand quelqu'un part, une partie de l'entreprise part avec lui.",
  "Certains sujets n'avancent pas parce que personne n'en est clairement responsable.",
  "Vos process tenaient pour une petite équipe. Ils craquent maintenant qu'elle a grandi.",
  "Vous avez les bons outils, mais chacun les utilise à sa manière.",
  "Vous savez qu'il faut structurer. Vous n'avez jamais le temps de vous y mettre.",
];

const topics = [
  "Clarifier les priorités et suivre les chiffres qui comptent.",
  "Suivre la trésorerie et la rentabilité de chaque service.",
  "Mettre de l'ordre dans le suivi des devis et des clients.",
  "Lancer une nouvelle offre ou un nouveau marché.",
  "Clarifier qui fait quoi.",
  "Choisir et installer les bons outils.",
  "Préparer un recrutement ou une levée de fonds.",
  "Faire le lien avec votre équipe technique : quoi développer, dans quel ordre.",
];

const steps = [
  ["On se parle", "Vous m'expliquez ce qui coince. Sans engagement."],
  ["On choisit", "Les premières semaines, je comprends l'entreprise et on fixe ensemble 2 ou 3 priorités."],
  ["On avance", "Quelques jours par semaine ou une mission ciblée, avec un point régulier pour faire le bilan."],
];

export default function ChiefOfStaff() {
  return (
    <>
      <section className="wrap" style={{ paddingBlock: "clamp(56px, 8vw, 112px)" }}>
        <p className="eyebrow r">Bras droit · Chief of Staff</p>
        <h1 className="display r d1" style={{ fontSize: "clamp(44px, 5.8vw, 92px)", maxWidth: 1100 }}>Vous portez tout. <span className="accent">Et si quelqu'un portait avec vous ?</span></h1>
        <p className="lead r d2" style={{ marginTop: 36 }}>J'épaule les dirigeants sur les sujets qui n'avancent pas, et je les mène jusqu'au bout.</p>
        <div className="cta-row r d3"><a href={site.linkedin} className="btn">Parlons-en sur LinkedIn →</a></div>
      </section>

      <section className="dark section">
        <div className="wrap">
          <p className="eyebrow rv">Le point de bascule</p>
          <h2 className="h2 rv" style={{ marginBottom: 28 }}>Au début, l'instinct suffit.</h2>
          <p className="lead rv" style={{ maxWidth: 760, marginBottom: 48 }}>Votre entreprise s'est construite vite, sans plan figé. Ça a marché. Puis elle a grandi, et ce qui fonctionnait commence à coincer : tout remonte vers vous, les urgences remplissent la journée, le recul disparaît.</p>
          <div className="grid-3">
            {symptoms.map((s) => (
              <p key={s} className="rv" style={{ margin: 0, padding: 24, borderRadius: 16, background: "#1C1C1C", border: "1px solid #2E2E2E", fontSize: 18, lineHeight: 1.45, fontWeight: 500 }}>{s}</p>
            ))}
          </div>
          <p className="statement rv">Il manque rarement des idées. <span className="accent-text">Il manque souvent quelqu'un pour les porter avec vous.</span></p>
        </div>
      </section>

      <section className="wrap section">
        <p className="eyebrow rv">Ce que je peux prendre en charge</p>
        <h2 className="h2 rv">Les sujets qui reviennent sans cesse sur votre table.</h2>
        <ol className="topics">
          {topics.map((t, i) => (
            <li key={t} className="rv"><span className="note accent-text">{String(i + 1).padStart(2, "0")}</span>{t}</li>
          ))}
        </ol>
        <p className="statement rv">Je ne fais pas que conseiller : <span className="accent-text">je porte le sujet jusqu'à ce qu'il tourne.</span></p>
        <Link href="/#projets" className="link-arrow">Voir les projets où j'ai joué ce rôle →</Link>
      </section>

      <section className="peach section">
        <div className="wrap">
          <p className="eyebrow rv">Comment on travaille ensemble</p>
          <h2 className="h2 rv">Trois étapes, sans détour.</h2>
          <div className="grid-3">
            {steps.map(([t, d], i) => (
              <div key={t} className="rv" style={{ background: "var(--ground)", borderRadius: 24, padding: 32, border: "1px solid var(--peach-line)" }}>
                <span className="step-n" style={{ color: "var(--peach-text)" }}>0{i + 1}</span>
                <div className="step-t" style={{ fontSize: 32 }}>{t}</div>
                <p className="body" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2 rv" style={{ marginBottom: 40 }}>Je préfère vous le dire tout de suite.</h2>
        <div className="grid-2">
          <div className="card card-ink rv">
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Pour vous si</div>
            <ul className="bullets">
              <li>Vous dirigez une TPE, une PME ou une startup qui grandit.</li>
              <li>Tout repose encore sur vous.</li>
              <li>Vous voulez quelqu'un qui fait, pas seulement qui conseille.</li>
            </ul>
          </div>
          <div className="card card-alt rv">
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 20, color: "var(--muted)" }}>Pas pour vous si</div>
            <ul className="bullets" style={{ color: "var(--muted)" }}>
              <li>Vous cherchez un rapport de 40 pages.</li>
              <li>Vous voulez un exécutant, sans regard sur l'entreprise.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="dark section">
        <div className="narrow">
          <h2 className="h2 rv" style={{ marginBottom: 28, fontSize: "clamp(38px, 4.6vw, 68px)" }}>Parlons de votre projet.</h2>
          <p className="lead rv" style={{ fontSize: 19, lineHeight: 1.55, maxWidth: 680 }}>Dites-moi ce qui coince. Je vous dis honnêtement si et comment je peux aider. Basé entre Namur et le Brabant wallon, sur place ou à distance.</p>
          <div className="cta-row"><a href={site.linkedin} className="btn btn-light">M'écrire sur LinkedIn →</a></div>
        </div>
      </section>
    </>
  );
}
