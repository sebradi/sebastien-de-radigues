"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "./site";

const KEY = "cookie-consent"; // "granted" | "denied", valable 6 mois
const MAX_AGE = 1000 * 60 * 60 * 24 * 182;

function readChoice(): string | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const { v, t } = JSON.parse(raw);
    return Date.now() - t < MAX_AGE ? v : null;
  } catch { return null; }
}
function saveChoice(v: string) {
  try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })); } catch {}
}
function loadAnalytics() {
  if (!site.gaId || (window as any).__gaLoaded) return;
  (window as any).__gaLoaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${site.gaId}`;
  document.head.appendChild(s);
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag("js", new Date());
  w.gtag("config", site.gaId, { anonymize_ip: true });
}

// Bandeau affiché seulement si une mesure d'audience est configurée. Rien n'est chargé avant l'accord.
export default function Consent() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!site.gaId) return;
    const c = readChoice();
    if (c === "granted") loadAnalytics();
    if (!c) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("open-consent", reopen);
    return () => window.removeEventListener("open-consent", reopen);
  }, []);
  if (!open) return null;
  const choose = (v: "granted" | "denied") => {
    saveChoice(v);
    setOpen(false);
    if (v === "granted") loadAnalytics();
    else if ((window as any).__gaLoaded) window.location.reload();
  };
  return (
    <div role="dialog" aria-live="polite" aria-label="Cookies" className="consent">
      <p>J'aimerais mesurer quelles pages vous lisez, pour améliorer le site. Rien n'est déposé sans votre accord. <Link href="/confidentialite/">En savoir plus</Link></p>
      <div className="consent-actions">
        <button type="button" className="btn btn-ghost" onClick={() => choose("denied")}>Refuser</button>
        <button type="button" className="btn" onClick={() => choose("granted")}>Accepter</button>
      </div>
    </div>
  );
}

export function ManageCookies() {
  if (!site.gaId) return null;
  return <button type="button" className="linklike" onClick={() => window.dispatchEvent(new Event("open-consent"))}>Gérer les cookies</button>;
}
