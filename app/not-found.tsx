import Link from "next/link";
export default function NotFound() {
  return (
    <section className="wrap section">
      <p className="eyebrow">Erreur 404</p>
      <h1 className="display" style={{ fontSize: "clamp(44px, 5.8vw, 92px)" }}>Cette page n'existe <span className="accent">pas, ou plus</span>.</h1>
      <div className="cta-row"><Link href="/" className="btn">Retour à l'accueil</Link></div>
    </section>
  );
}
