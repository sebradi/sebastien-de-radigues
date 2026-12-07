import type { Metadata } from "next";
import Link from "next/link";

// Ancienne page « Ma méthode » : redirige vers la page Chief of Staff (hébergement statique, pas de redirection serveur)
export const metadata: Metadata = {
  title: "Page déplacée",
  robots: { index: false, follow: true },
  alternates: { canonical: "/chief-of-staff/" },
};

export default function Methode() {
  return (
    <section className="wrap section">
      <meta httpEquiv="refresh" content="0; url=/chief-of-staff/" />
      <p className="eyebrow">Page déplacée</p>
      <h1 className="h2">Cette page a déménagé.</h1>
      <Link href="/chief-of-staff/" className="btn">Aller à la page Bras droit · Chief of Staff →</Link>
    </section>
  );
}
