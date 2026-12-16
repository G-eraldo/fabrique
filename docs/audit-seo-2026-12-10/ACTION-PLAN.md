# Plan d’action SEO de lafabriqueducode.fr

10 décembre 2026 · [Audit complet et preuves](FULL-AUDIT-REPORT.md)

Les actions ci-dessous sont ordonnées pour rétablir l’accès à toutes les variantes du domaine, mesurer l’indexation et renforcer les pages qui présentent déjà les offres.

## Critique · aujourd’hui

Rattacher `www.lafabriqueducode.fr` à un service actif, délivrer un certificat pour ce nom et installer une redirection permanente vers `https://lafabriqueducode.fr`. Contrôler le DNS et la configuration de l’ancien déploiement Vercel avant le changement. Valider le certificat avec un contrôle TLS standard, puis tester HTTP et HTTPS sur `www` avec la racine, une URL profonde et ses paramètres.

## Cette semaine

| Priorité | Action | Vérification |
| --- | --- | --- |
| Haute · Mesure | Dans la propriété de domaine Search Console, contrôler l’état du sitemap, puis inspecter l’accueil, Création de site web, Amiens, Réalisations et un guide. Exporter un état initial des clics, impressions et pages indexées. | Distinguer pour ces URL la version explorée, l’indexation et la canonique retenue. Comparer les requêtes de marque et les requêtes commerciales. |
| Haute · Amiens | Ajouter deux preuves locales sur la page Amiens, Les Photos de Cécile et Hypn’Odyssée à Rivery. Indiquer le besoin et les fonctionnalités livrées. Ajouter des liens contextuels depuis et vers les réalisations. | Chaque projet pointe vers un site client fonctionnel. La page répond à une demande de création de site à Amiens avec des exemples propres à la zone. |
| Moyenne · Maillage | Ajouter un lien vers `/services` depuis une page pertinente et relier les guides de préparation web et de cadrage IA à leurs offres dans les deux sens. Donner aux pages métier un lien vers les automatisations qui illustrent leurs cas d’usage. | Refaire le crawl. `/services` a un lien entrant hors sitemap et les principaux parcours fonctionnent avec des liens HTML explicites. |

## Dans le mois

| Priorité | Action | Vérification |
| --- | --- | --- |
| Moyenne · Somme | Décrire la zone réelle, le déroulé des rendez-vous et les projets pertinents pour la Somme. Examiner les requêtes et pages retenues avant d’envisager une fusion avec Amiens. | Amiens et Somme apportent des informations et des preuves distinctes. Si fusion, prévoir la redirection permanente et mettre à jour le sitemap et le maillage. |
| Moyenne · Contenu commercial | Développer deux études de cas. Donner dans la FAQ web un exemple de devis par périmètre et une durée indicative lorsque le propriétaire peut les valider. | Les éléments publiés correspondent à des projets, prix ou délais réels. Les réalisations et l’offre se renvoient mutuellement. |
| Moyenne · Guides | Signer et dater les quatre guides, puis enrichir le guide de préparation web avec une checklist et un exemple de projet. Ajouter le nœud `Article` et relier l’auteur à sa biographie. | Auteur et dates correspondent entre contenu et balisage. Tester le JSON-LD en production. |
| Moyenne · Recherche locale | Contrôler dans Google Business Profile la catégorie, la zone, le numéro, les services, les photos et les avis. Confirmer le profil LinkedIn repéré et compléter les liens d’identité de la page À propos. | Les canaux officiels présentent les mêmes coordonnées et les mêmes offres. Les références externes déclarées sont vérifiées. |
| Moyenne · Suivi | Relire les données Search Console quatre semaines après publication et vérifier les demandes issues des pages locales si un suivi des conversions existe. | Comparer les périodes sur une base cohérente, URL par URL. Suivre d’abord l’indexation, puis les impressions, les clics et les demandes. |

## Après ces actions

- Ajouter un fil d’Ariane visible et sa structure aux guides et pages locales quand il facilite la navigation. Ajouter `lastmod` aux entrées dont la date de modification peut être tenue à jour.
- Contrôler les Core Web Vitals dans Search Console si le rapport dispose de données. Reprendre le protocole Chrome de l’audit après une modification d’image ou de JavaScript. Comparer d’abord le LCP mobile de Réalisations et le poids des scripts de l’accueil.
- Réduire le poids du favicon, mesuré à environ 98 Kio transférés sur l’accueil mobile. Comparer les résultats de deux passes Lighthouse avant et après le changement et vérifier le rendu de l’icône dans un onglet.
- Évaluer les descriptions et les aperçus de partage à partir des pages qui gagnent des impressions ou des études de cas qui sont partagées.

Aucun blocage critique de l’indexabilité n’a été observé sur le domaine canonique.
