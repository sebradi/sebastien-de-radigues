export const CONSENT_KEY = "ga-consent";

// Exécuté avant l'hydratation, donc avant tout appel gtag : tout est refusé
// par défaut, sauf si le visiteur a déjà accepté lors d'une visite précédente.
export const consentDefaultScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied'
});
try {
  if (localStorage.getItem('${CONSENT_KEY}') === 'granted') {
    gtag('consent', 'update', { analytics_storage: 'granted' });
  }
} catch (e) {}
`;
