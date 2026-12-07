# sebastienderadigues.be

Site personnel de Sébastien de Radiguès (Next.js, export statique). Même socle et même système de design que le site marketing (manifeste vivant).

- Installer : `npm ci`
- Développer : `npm run dev`
- Construire : `npm run build` (résultat dans `out/`)

Hébergement : statichost.eu. Commande de build `npm ci && npm run build`, dossier publié `out`.

Réglages (URL du site marketing, Google Analytics...) : `components/site.ts`.
Projets affichés sur l'accueil : `components/projects.ts` (`visible: false` pour préparer une carte sans la publier).
