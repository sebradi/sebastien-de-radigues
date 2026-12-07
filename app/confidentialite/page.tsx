import type { Metadata } from "next";
import { LegalPage } from "@/components/Legal";
import { ManageCookies } from "@/components/Consent";
import { site } from "@/components/site";

export const metadata: Metadata = {
  title: "Confidentialité",
  alternates: { canonical: "/confidentialite/" },
  description: "Quelles données ce site collecte, pourquoi, et comment les gérer.",
};

export default function Confidentialite() {
  return (
    <LegalPage title="Confidentialité">
      <h2>Qui est responsable de ce site</h2>
      <p>Ce site est édité par {site.owner}, en nom propre. Pour toute question sur vos données, contactez-moi sur <a href={site.linkedin}>LinkedIn</a>.</p>

      <h2>Quelles données sont collectées</h2>
      <p>Aucun formulaire ne collecte vos coordonnées : le seul moyen de contact proposé est LinkedIn.</p>
      {site.gaId ? (
        <p>Si vous l'acceptez, ce site utilise Google Analytics pour comprendre, de façon agrégée, comment il est consulté : pages vues, durée de visite, type d'appareil, pays ou ville approximative.</p>
      ) : (
        <p>Ce site n'utilise aucun outil de mesure d'audience et ne dépose aucun cookie.</p>
      )}

      {site.gaId ? (
        <>
          <h2>Cookies</h2>
          <p>Les cookies de mesure d'audience ne sont déposés qu'après votre accord, donné via le bandeau affiché lors de votre première visite. Votre choix est conservé six mois dans votre navigateur. Vous pouvez le modifier à tout moment : <ManageCookies /></p>
          <p>Les données de Google Analytics sont conservées 14 mois, puis supprimées. Elles peuvent être traitées aux États-Unis, dans le cadre du Data Privacy Framework.</p>
        </>
      ) : null}

      <h2>Hébergement</h2>
      <p>Le site est hébergé par {site.host}. Son nom de domaine est géré par OVHcloud. Ces prestataires peuvent traiter des données de connexion standard (adresse IP, journaux serveur) dans le cadre normal de l'hébergement.</p>

      <h2>Vos droits</h2>
      <p>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition. Pour l'exercer, contactez-moi sur <a href={site.linkedin}>LinkedIn</a>.</p>

      <p className="small" style={{ marginTop: 40 }}>Dernière mise à jour : {site.updated}.</p>
    </LegalPage>
  );
}
