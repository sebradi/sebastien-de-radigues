"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CONSENT_KEY } from "@/lib/analytics-consent";

type Consent = "granted" | "denied";

const CHANGE_EVENT = "ga-consent-change";

function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

// Bandeau rouvert via « Modifier mon choix », le temps de la page.
let reopened = false;

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Supprime les cookies _ga* posés sur le domaine courant et ses parents.
function clearGaCookies() {
  const parts = location.hostname.split(".");
  const domains = parts.map((_, i) => parts.slice(i).join("."));
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", ...domains]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain && `; domain=${domain}`}`;
    }
  }
}

function saveConsent(gaId: string, consent: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, consent);
  } catch {}
  // Si GA est déjà chargé (refus après acceptation), il cesse d'envoyer
  // quoi que ce soit ; le flag est levé si le visiteur accepte à nouveau.
  const win = window as unknown as Record<string, unknown>;
  win[`ga-disable-${gaId}`] = consent === "denied";
  window.gtag?.("consent", "update", { analytics_storage: consent });
  if (consent === "denied") clearGaCookies();
  reopened = false;
  notify();
}

export function openConsentBanner() {
  reopened = true;
  notify();
}

const buttonClass =
  "inline-flex min-h-11 items-center rounded-full px-5 text-[0.9rem] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2";

export function AnalyticsConsent({ gaId }: { gaId: string }) {
  // "pending" côté serveur : rien n'est rendu avant de connaître le choix.
  const consent = useSyncExternalStore<Consent | null | "pending">(
    subscribe,
    readConsent,
    () => "pending",
  );

  const isReopened = useSyncExternalStore(
    subscribe,
    () => reopened,
    () => false,
  );

  // Le script GA n'est chargé qu'après acceptation : aucune requête vers
  // Google tant que le visiteur n'a pas dit oui.
  const analytics = consent === "granted" && <GoogleAnalytics gaId={gaId} />;
  if (consent === "pending" || (consent !== null && !isReopened)) {
    return analytics;
  }

  return (
    <>
      {analytics}
      <div
        role="region"
        aria-label="Consentement aux cookies"
        className="fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto flex max-w-[812px] flex-col gap-4 rounded-card border border-line bg-paper p-5 shadow-[0_8px_30px_rgb(23_24_26/0.08)] sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch] text-[0.92rem] leading-[1.55] text-ink">
            J&apos;utilise Google Analytics pour savoir, de façon agrégée, comment
            ce site est consulté. Rien n&apos;est mesuré sans votre accord.{" "}
            <Link
              href="/confidentialite"
              className="underline decoration-orange underline-offset-2 hover:text-orange-ink"
            >
              En savoir plus
            </Link>
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => saveConsent(gaId, "denied")}
              className={`${buttonClass} border border-line text-ink hover:border-ink focus-visible:outline-ink`}
            >
              Refuser
            </button>
            <button
              type="button"
              onClick={() => saveConsent(gaId, "granted")}
              className={`${buttonClass} bg-ink text-paper hover:bg-dark focus-visible:outline-ink`}
            >
              Accepter
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function ChangeConsentButton() {
  return (
    <button
      type="button"
      onClick={openConsentBanner}
      className={`${buttonClass} border border-line text-ink hover:border-ink focus-visible:outline-ink`}
    >
      Modifier mon choix
    </button>
  );
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
