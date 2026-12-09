# Refonte La Fabrique du Code

- [x] Auditer le dépôt, les routes, le formulaire, le SEO et la stack.
- [x] Refaire le langage visuel et l'accueil avec deux parcours de conversion.
- [x] Créer les pages de services, réalisations, guides et contenus locaux.
- [x] Construire le formulaire progressif, sa validation et le stockage.
- [x] Construire le mini-CRM privé et documenter son exploitation.
- [ ] Vérifier build, lint, parcours, accès privé, SEO et rendu mobile ; terminer le test de bout en bout après configuration de l'URL PostgreSQL Supabase ou de la clé serveur.

Décisions : conserver Next.js, JavaScript, les URL historiques et la marque ambre/ardoise. Utiliser le projet Supabase « suivi-calories » désigné par le propriétaire, avec tables `fabrique_*` isolées, RLS et Auth. Ne rien déployer.

## Accueil : offres et parcours de conversion

- [x] Illustrer les quatre offres par des exemples métier et aérer les cartes.
- [x] Mettre en avant le contenu du diagnostic dès le hero et distinguer sa destination du contact projet.
- [x] Ajouter un exemple interactif n8n / Hermes, identifié comme simulation.
- [x] Vérifier les liens, l'interaction, le rendu ordinateur/mobile et le lint.

Vérification : lint et build réussis. Navigation vers `/diagnostic-ia` et `/contact` testée ; trois étapes et retour au début de la simulation vérifiés. Rendu contrôlé à 1280 px et 375 px, sans débordement horizontal ; captures clients chargées. Aperçu de production local sur le port 3001, car celui du port 3000 conserve une ancienne feuille de style.

## Refonte sobre (branche feat/refonte-design-sobre)

Constat : accueil de 6 400 px (8 écrans et demi), message répété trois fois, jargon (n8n, Hermes, « périmètre cadré »), codes « fait par IA » (verre dépoli, carte flottante, icônes Lucide en carrés, sur-titres en majuscules, numérotation 01 / SOLUTION, double CTA). Décisions du propriétaire : site web d'abord, un seul bouton « Parler de mon projet », tout le site, pas de photo pour l'instant.

Choix de design : palette ardoise/ambre conservée (ambre réservé aux liens), police système Apple, mise en page éditoriale à filets fins, sans cartes à icônes. En-tête opaque, coins de 8 px, transitions de 150 ms, aucun soulèvement au survol.

- [x] Système de styles commun (globals.css) : supprimer verre, dégradés, motifs, ombres, sur-titres.
- [x] Composants partagés : Header (marque texte, nav directe), Footer, Marketing (sans sur-titre ni icônes, CTA unique).
- [x] Accueil : hero clair, réalisations, trois offres, qui je suis, contact. Objectif : environ 3 écrans.
- [x] Pages offres (services, sites web, Amiens, Somme, automatisations, assistants IA, Hermes, diagnostic) : textes raccourcis, sections redondantes retirées.
- [x] Autres pages (réalisations, à propos, métiers, guides, contact, 404).
- [x] Image Open Graph.
- [x] Vérifier : scanner anti-vibecode avant/après, lint, build, rendu 1280 px et 375 px, formulaire.

Vérification : lint et build réussis (le build s'arrête une première fois sur l'alerte de sécurité Next.js 16.4.3, puis passe). Scanner anti-vibecode : 7 signes → 2 (icônes fonctionnelles du menu et du formulaire, tiret long dans l'admin). Accueil : 6 427 px → environ 2 500 px sur ordinateur. Aucun débordement horizontal à 375 px ; menu mobile, démo et première étape du formulaire testés. Image Open Graph présente sur toutes les pages. Envoi réel du formulaire non testé, pour ne pas créer de demande dans le CRM de production.

Reste à faire : mettre Next.js à jour (faille signalée) ; ajouter une photo dans « À propos » et sur l'accueil quand elle sera disponible ; relire les guides et les pages métiers (contenu dans src/lib, non réécrit).
