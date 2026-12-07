"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "./site";

const links = [
  { href: "/#projets", label: "Projets" },
  { href: "/chief-of-staff/", label: "Bras droit · Chief of Staff" },
  { href: site.marketingUrl, label: "Marketing digital" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <div className="wrap">
      <header className="site-header">
        <Link href="/" className="brand" aria-label={`${site.owner}, accueil`}>
          <span className="brand-name">{site.owner}</span>
        </Link>
        <div className="mobile-actions">
          <a href={site.linkedin} className="btn btn-sm">M'écrire</a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Fermer" : "Menu"}</button>
        </div>
        <nav id="menu" className={`nav${open ? " is-open" : ""}`} aria-label="Navigation principale">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a href={site.linkedin} className="btn btn-sm">M'écrire sur LinkedIn</a>
        </nav>
      </header>
    </div>
  );
}
