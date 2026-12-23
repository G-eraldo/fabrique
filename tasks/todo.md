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

## Audit SEO de la production

- [x] Explorer les URL publiques et contrôler l’indexabilité, les liens, le contenu et le balisage.
- [x] Mesurer les performances en laboratoire et contrôler le rendu sur ordinateur et mobile.
- [x] Rédiger le rapport et le plan d’action, puis vérifier les preuves et les livrables.

Vérification du 10 décembre 2026. 22 URL du sitemap contrôlées et huit captures vérifiées. Certificat `www` expiré et déploiement Vercel introuvable. Indexation effective et Core Web Vitals de terrain à confirmer avec Search Console.

## Mise à jour de l’audit GEO

- [x] Recouper le rapport existant avec les réponses HTTP, le HTML public et les mentions tierces.
- [x] Mettre à jour la grille, les passages et les recommandations, puis vérifier le rapport.

## Nouvel audit SEO indépendant

- [x] Repartir des réponses de production et recouper l’indexabilité, les redirections et le contenu local.
- [x] Refaire les mesures Chrome, les contrôles d’images et la vérification des signaux externes.
- [x] Livrer un inventaire, un rapport et un plan d’action issus des nouvelles observations.

Vérification du 10 décembre 2026. 21 URL canoniques, six pages mesurées sur ordinateur et mobile. Certificat et redirection `www` valides, nouvelle page Amiens et quatre guides signés vérifiés en production. [Rapport](../../SEO/fabrique/audit-seo-2026-12-10-reprise/FULL-AUDIT-REPORT.md).

## Refonte de La Fabrique du Code avec les sites clients en page d’accueil

- [x] Conserver le logo et les sites clients en page d’accueil. Retirer les gravures et créer un décor léger autour des captures sur ordinateur et mobile.
- [x] Décliner le papier crème et les traits vermillon retenus sur les pages publiques, le formulaire et le partage.
- [x] Renforcer le référencement local, les liens entre pages et les données structurées en conservant les URL.
- [x] Vérifier les rendus mobile et ordinateur, les interactions, le lint, la compilation et les pages du sitemap.

Vérification locale du 14 décembre 2026. Lint et compilation réussis. Les 21 pages publiques ont été contrôlées à 320, 390, 1 024 et 1 440 px, ainsi que 420 liens internes, les métadonnées, les données structurées et les redirections. Navigation clavier, geste tactile simulé, FAQ, démo et formulaire testés. Pour le dernier envoi, le champ anti-spam a empêché l’écriture dans le CRM et l’envoi d’un e-mail. Aucune publication.

## Visibilité dans les réponses IA sur la création de sites internet

- [x] Vérifier les pages publiques, les règles d’accès et les mentions du studio sur les sites clients.
- [x] Préciser l’offre, relier les réalisations à leurs sources et publier un guide de choix du prestataire.
- [x] Aligner les données structurées et les liens de découverte sur le contenu visible.
- [x] Contrôler le HTML sans JavaScript, les liens, le rendu et la compilation. Préparer le suivi des citations.

Vérification locale du 14 décembre 2026. Lint et build réussis. 23 pages, 482 liens internes, 46 blocs JSON-LD et les neuf liens de llms.txt contrôlés. Dix pages testées avec Chromium à 320, 390 et 1 440 px, dont les calculs des deux devis. [Protocole de suivi](../../SEO/fabrique/GEO-ANALYSIS.md). Aucune publication.
