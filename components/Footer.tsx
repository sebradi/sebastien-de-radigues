import Link from "next/link";
import { site } from "./site";
import { ManageCookies } from "./Consent";

export default function Footer() {
  return (
    <div className="wrap">
      <footer className="site-footer">
        <span><strong style={{ color: "var(--ink)" }}>{site.owner}</strong> · Namur et Brabant wallon, Belgique</span>
        <span style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          <Link href="/confidentialite/">Confidentialité</Link>
          <ManageCookies />
          <a href={site.linkedin}>LinkedIn</a>
        </span>
      </footer>
    </div>
  );
}
