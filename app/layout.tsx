import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/caveat/600.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Consent from "@/components/Consent";
import { site } from "@/components/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.owner} · Marketing digital et bras droit de dirigeants`, template: `%s · ${site.owner}` },
  description: "Depuis 2018, j'épaule des entrepreneurs et des dirigeants sur le business, le marketing et l'organisation. Basé entre Namur et le Brabant wallon.",
  alternates: { canonical: "/" },
  applicationName: site.owner,
  authors: [{ name: site.owner, url: site.linkedin }],
  openGraph: { locale: "fr_BE", type: "website", siteName: site.owner, images: ["/sebastien-de-radigues.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.owner,
  url: site.url,
  image: `${site.url}/sebastien-de-radigues.jpg`,
  jobTitle: "Consultant en marketing digital et bras droit de dirigeants (Chief of Staff)",
  description: "Depuis 2018, j'épaule des entrepreneurs et des dirigeants sur le business, le marketing et l'organisation : startup studio Make it Studio, responsable marketing chez Boh Technologies, aujourd'hui indépendant.",
  address: { "@type": "PostalAddress", addressRegion: "Namur et Brabant wallon", addressCountry: "BE" },
  knowsAbout: ["Marketing digital", "Go-to-market", "Chief of Staff", "Lancement de startups", "Organisation d'entreprise"],
  sameAs: [site.linkedin, site.marketingUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
        <a href="#contenu" style={{ position: "absolute", left: -9999 }}>Aller au contenu</a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <Consent />
      </body>
    </html>
  );
}
