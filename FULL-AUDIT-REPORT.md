# Audit SEO de lafabriqueducode.fr

10 décembre 2026 · La Fabrique du Code, activité indépendante de création web, d’automatisation et d’assistance IA dans la Somme et à distance.

## Synthèse

**74/100 sur la grille d’audit**, avec une note de performance provisoire. Le site principal est techniquement accessible sur les 22 URL du sitemap. La variante `www` est en panne. Le potentiel éditorial le plus immédiat se trouve dans les réalisations existantes, en particulier les deux projets d’Amiens et de Rivery qui manquent sur la page locale. [Site principal](https://lafabriqueducode.fr/) · [Réalisations](https://lafabriqueducode.fr/realisations)

**Incident critique.** Le certificat de `www` a expiré le 23 octobre 2026. C’est le seul blocage d’accès observé sur les hôtes publics testés. Voir le [plan d’action](ACTION-PLAN.md).

**Cinq améliorations rapides.** Relier la page Services depuis l’accueil. Relier Amiens et Somme depuis les réalisations pertinentes. Ajouter un lien du guide de choix d’un assistant vers la page Assistants IA. Signer les guides avec un lien vers À propos. Réduire le poids du favicon.

| Catégorie | Poids | Note /100 | Éléments déterminants |
| --- | ---: | ---: | --- |
| SEO technique | 25 % | 80 | Sitemap et canonicals cohérents, 22 réponses 200, hôte `www` indisponible |
| Qualité du contenu | 25 % | 61 | Projets réels et avis visibles, pages locales génériques, guides sans signature ni date |
| SEO des pages | 20 % | 83 | Titres et descriptions uniques, une page orpheline, certains parcours éditoriaux à relier |
| Données structurées | 10 % | 62 | Entité d’entreprise cohérente, types éditoriaux et fil d’Ariane absents |
| Performance | 10 % | 84 | Bon LCP et CLS sur les quatre pages testées en laboratoire, données terrain indisponibles pour cet audit |
| Images | 5 % | 90 | Onze images éditoriales avec alt et variantes, une optimisation de taille mesurable |
| Visibilité dans les réponses IA | 5 % | 64 | Contenu accessible, références clients, peu de réponses factuelles attribuées |
| **Total pondéré** | **100 %** | **74** | **Grille qualitative de cet audit** |

Les URL et mesures proviennent de requêtes directes à la production. Le dépôt au commit `8ad70de` a servi à localiser les réglages. L’aperçu du moteur montrait encore un ancien titre pour l’accueil et un résultat distinct sur la page Services. Les impressions, les clics, les positions réelles, les URL retenues par Google, les conversions et le classement dans Google Maps n’ont pas pu être vérifiés. [Limites de la recherche `site:`](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site)

## 1. Exploration, indexabilité, sitemap et hébergement

- **Priorité critique · `www` inutilisable.** `http://www.lafabriqueducode.fr/` répond `308` vers la variante HTTPS avec `www`. Le certificat de cette dernière a expiré le 23 octobre 2026. Pour identifier l’origine de la panne, une lecture avec vérification TLS désactivée a aussi révélé un `404 DEPLOYMENT_NOT_FOUND` de Vercel. Il faut rattacher ce sous-domaine à un service actif, lui servir un certificat valide, puis rediriger en permanence vers l’hôte canonique en conservant le chemin et la requête. Le domaine principal répond en HTTPS et sa variante HTTP redirige en un saut. L’impact historique sur le trafic et les liens entrants reste inconnu. [Hôte canonique](https://lafabriqueducode.fr/) · [Google sur les URL canoniques](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- **22 URL sur 22 sont techniquement indexables.** Le sitemap est lisible en XML et déclaré dans `robots.txt`. Les URL renvoient le contenu principal en HTML dès la réponse, avec une canonique équivalente à l’URL, `index, follow`, aucun `X-Robots-Tag` restrictif et une page en français. `/admin` et `/api/` sont exclus de l’exploration et du périmètre de cet audit. L’offre mono-française fonctionne avec `lang="fr"` et sans `hreflang`. [Robots](https://lafabriqueducode.fr/robots.txt) · [Sitemap](https://lafabriqueducode.fr/sitemap.xml)
- **Redirections et erreurs.** `/portfolio` redirige en `308` vers `/realisations`. `/creation-site-web/` redirige en `308` vers la version sans slash final. Une URL inexistante répond `404`. Les 30 URL de contact paramétrées présentes dans les liens renvoient `200` et conservent leur canonique `/contact`. Aucun lien interne cassé parmi les destinations HTML publiques découvertes. Les quatre liens vers les sites clients ont renvoyé `200`. [Réalisations](https://lafabriqueducode.fr/realisations) · [Contact](https://lafabriqueducode.fr/contact)
- **Sitemap.** `/services` est dedans, mais aucun lien HTML entrant n’a été trouvé sur les autres pages explorées. Si cette page reste le point d’entrée pour comparer les offres, l’ajouter depuis l’accueil ou au pied de page avec une ancre explicite. Le sitemap émet `priority` et `changefreq`, que Google ignore. Les `lastmod` peuvent être ajoutés à partir de dates fiables de changement du contenu principal. [Page Services](https://lafabriqueducode.fr/services) · [Documentation sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- **En-têtes de la production.** HSTS, CSP, protection contre l’intégration en iframe, `nosniff`, Referrer-Policy et Permissions-Policy ont été observés sur l’accueil. Le site sert le HTML compressé. Le contrôle porte sur la configuration publique et les réponses HTTP. [Accueil en production](https://lafabriqueducode.fr/)

## 2. Titres, descriptions et maillage

Les 22 pages ont chacune un seul H1, un titre et une description distincts, ainsi qu’une image Open Graph déclarée. Le titre HTML direct de l’accueil est « Créateur de sites web dans la Somme | La Fabrique du Code ». Le H1 exprime le sur-mesure et l’introduction nomme déjà la Somme. Un H1 plus explicite sur ce service et sa zone est une optimisation éditoriale possible. [Accueil](https://lafabriqueducode.fr/)

- **Amiens et Somme dépendent d’un seul lien entrant chacune**, depuis la page Création de site web. Relier la page Amiens aux projets de Cécile et d’Hypn’Odyssée dans les deux sens. Contextualiser les liens depuis l’accueil ou les réalisations quand la commune est pertinente. [Amiens](https://lafabriqueducode.fr/creation-site-web/amiens) · [Somme](https://lafabriqueducode.fr/creation-site-web/somme)
- **Trois parcours éditoriaux sont incomplets.** Le guide préparation web renvoie vers l’offre, mais l’offre ne renvoie pas vers lui. Le guide de cadrage IA renvoie vers Hermes sans lien retour. Les deux pages métier renvoient à la création web même lorsque l’automatisation est au cœur de leurs exemples. Ajouter ces liens dans les passages concernés. [Offre web](https://lafabriqueducode.fr/creation-site-web) · [Hermes](https://lafabriqueducode.fr/agents-ia/hermes) · [Solutions métiers](https://lafabriqueducode.fr/solutions-metiers)
- **Les descriptions de Réalisations et du guide de préparation peuvent préciser leur promesse.** Réserver la mention « Amiens » aux preuves liées au territoire et utiliser les réalisations, fonctionnalités ou étapes concrètes pour distinguer ces extraits. Les titres les plus longs concernent les pages métiers et certains guides. Vérifier leur rendu dans les résultats avant de les raccourcir. [Réalisations](https://lafabriqueducode.fr/realisations) · [Guide de préparation](https://lafabriqueducode.fr/guides/preparer-projet-site-web)

## 3. Contenu, expertise et recherche locale

| Groupe de pages | Observation | Modification prioritaire |
| --- | --- | --- |
| Accueil et offre web | Proposition lisible et offre détaillée, avec FAQ sur le prix, le délai et l’hébergement. Le prix et le délai restent conditionnels. | Expliquer quels postes font varier un devis, donner un exemple de périmètre et ajouter une durée ou une fourchette seulement si elle reflète les devis réels. |
| Amiens et Somme | Les deux pages expliquent comment un client pourrait faire son propre référencement local. Dans Amiens, remplacer le nom de la ville laisse presque tout le contenu applicable ailleurs. | Sur Amiens, montrer le travail pour Les Photos de Cécile et Hypn’Odyssée à Rivery. Pour la Somme, documenter la zone réellement servie et les modalités de rendez-vous. Fusionner seulement si les intentions restent indissociables après la réécriture et l’examen des données de recherche. |
| Réalisations | Quatre clients nommés, quatre liens fonctionnels et deux maquettes identifiées comme telles. La présentation des projets est courte. | Écrire deux études de cas avec le besoin, le travail effectué et les fonctionnalités livrées. Ajouter des résultats uniquement lorsqu’ils sont vérifiables. |
| À propos | Fondateur identifié et déroulement du travail expliqué. La page renvoie essentiellement au contact. | Relier la biographie au profil professionnel confirmé et à des réalisations qui illustrent les compétences. |
| Quatre guides | Questions bien ciblées, réponses brèves, aucun auteur ni date visible. | Signer et dater les textes, ajouter un exemple de terrain ou un scénario reproductible. Publier d’abord un guide complet de préparation de site. |
| Artisans et restaurants | Scénarios surtout illustratifs, avec limites annoncées. | Pour chacun, présenter un parcours concret et ses prérequis. Relier les scénarios aux services ou réalisations concernés. |
| Automatisations, assistants IA, Hermes | L’offre distingue automatisation et assistance, précise le rôle de la validation humaine et propose des cas d’usage. | Documenter un cas typique de bout en bout avec les outils à vérifier et ce que le client valide avant la mise en service. |

Les quatre guides comptent de 237 à 265 mots, titres et appels à l’action inclus. Sur les paragraphes et listes, la longueur médiane des phrases va de 12 à 17 mots selon le guide. Deux phrases dépassent 25 mots dans cet échantillon. Le principal gain éditorial vient des exemples et des critères de décision à ajouter.

Sources des constats éditoriaux. [Création web](https://lafabriqueducode.fr/creation-site-web) · [Amiens](https://lafabriqueducode.fr/creation-site-web/amiens) · [Somme](https://lafabriqueducode.fr/creation-site-web/somme) · [Réalisations](https://lafabriqueducode.fr/realisations) · [À propos](https://lafabriqueducode.fr/a-propos) · [Guides](https://lafabriqueducode.fr/guides) · [Solutions métiers](https://lafabriqueducode.fr/solutions-metiers) · [Automatisations](https://lafabriqueducode.fr/automatisations) · [Assistants IA](https://lafabriqueducode.fr/agents-ia)

**Fiche Google et citations locales.** L’accueil affiche trois témoignages et un lien vers la fiche Google. Le numéro publié sur le site concorde avec le JSON-LD. Les réglages, la note actuelle, le nombre d’avis, les réponses et les positions dans le pack local restent à confirmer dans la fiche. Une citation externe et un lien existent déjà dans les mentions légales et le pied de page des Photos de Cécile. Un profil LinkedIn au nom de la marque ressort aussi dans le moteur, avec un texte de présentation signé Gérald. Confirmer sa propriété avant de le déclarer dans `sameAs`. Ces deux observations actualisent les conclusions d’absence de présence externe des analyses précédentes. [Les Photos de Cécile](https://lesphotosdececile.fr/mentions-legales) · [Profil LinkedIn repéré](https://fr.linkedin.com/in/la-fabrique-du-code-4032143b7) · [Fiche Google](https://www.google.com/search?kgmid=/g/11ms2l124y) · [Critères de classement local Google](https://support.google.com/business/answer/7091)

## 4. Données structurées et partage

Le JSON-LD des 22 pages se parse. Il identifie la même entité `ProfessionalService`, son fondateur, ses coordonnées, sa zone de service, son logo SVG et sa fiche Google. Le logo et l’image Open Graph générique renvoient `200`. Le bloc d’adresse mentionne seulement la région et le pays. Le rapport documente la structure publiée. L’éligibilité effective à un résultat enrichi Google reste à vérifier. [Données d’établissement local chez Google](https://developers.google.com/search/docs/appearance/structured-data/local-business)

- Ajouter un nœud `Article` aux guides lorsque l’auteur et les dates figurent sur la page. Relier l’auteur à une URL stable où sa biographie est visible. L’identifiant actuel `/a-propos#gerald` n’a pas d’ancre correspondante dans le composant de la page. [Documentation Article](https://developers.google.com/search/docs/appearance/structured-data/article) · [Page À propos](https://lafabriqueducode.fr/a-propos)
- Ajouter un fil d’Ariane visible et `BreadcrumbList` sur les contenus imbriqués où il aide à revenir au dossier parent, en commençant par les guides et les pages locales. L’image Open Graph générique est un bon défaut. Une variante pour une étude de cas pourra rendre le partage plus reconnaissable. [Google sur le fil d’Ariane](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) · [Image Open Graph en production](https://lafabriqueducode.fr/opengraph-image)

## 5. Performances, images et rendu mobile

Mesures Chrome en production, sur un profil temporaire. Cache HTTP navigateur désactivé. Bureau à 1440 × 900 sur la connexion de test. Mobile à 390 × 844 avec ralentissement CPU ×4, latence simulée de 150 ms et débit descendant d’environ 1,6 Mbit/s. Trois passages pour l’accueil par appareil, un passage par appareil pour les autres pages. Le TTFB mobile proche de 150 ms reflète aussi la simulation. Les captures fixent le premier écran. [Référence Google sur les Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)

| Page | LCP bureau | LCP mobile | CLS observé | Captures |
| --- | ---: | ---: | ---: | --- |
| Accueil | 0,12 s (médiane) | 0,76 s (médiane) | 0 | [Bureau](screenshots/seo-2026-12-10/accueil-desktop.png) · [Mobile](screenshots/seo-2026-12-10/accueil-mobile.png) |
| Création de site web | 0,12 s | 0,72 s | 0 | [Bureau](screenshots/seo-2026-12-10/creation-site-web-desktop.png) · [Mobile](screenshots/seo-2026-12-10/creation-site-web-mobile.png) |
| Contact | 0,11 s | 0,71 s | 0 | [Bureau](screenshots/seo-2026-12-10/contact-desktop.png) · [Mobile](screenshots/seo-2026-12-10/contact-mobile.png) |
| Réalisations | 0,14 s | 1,62 s | 0 | [Bureau](screenshots/seo-2026-12-10/realisations-desktop.png) · [Mobile](screenshots/seo-2026-12-10/realisations-mobile.png) |

- Aucun débordement horizontal ni image cassée parmi les éléments chargés dans ces passages. L’offre et son CTA sont visibles dans le premier écran mobile de l’accueil et de la page web. Le formulaire de contact s’affiche. L’audit de rendu n’a pas soumis de demande.
- À 1440 px, la césure coupe « rapide » en fin de ligne dans le H1 de la page Création de site web. Une largeur de titre ou une règle de césure mieux adaptée faciliterait la lecture. [Capture bureau](screenshots/seo-2026-12-10/creation-site-web-desktop.png)
- Les onze images éditoriales relevées ont un `alt` descriptif et un `srcset`. L’exemple WebP d’Hypn’Odyssée pèse 16,9 ko à 640 px. Sur l’accueil mobile, Chrome choisit un visuel de 640 px pour une zone de 332 px sur l’émulation à densité 1. Son transfert est d’environ 12 ko. On peut ajuster les `sizes` au conteneur après contrôle à plusieurs densités. La même capture apparaît dans le hero et les réalisations de l’accueil, avec des variantes distinctes chargées sur bureau. [Accueil](https://lafabriqueducode.fr/) · [Réalisations](https://lafabriqueducode.fr/realisations)
- L’accueil mobile transfère environ 224 ko, dont 148 ko de scripts classés comme tels par Resource Timing. La page Réalisations transfère environ 282 ko et présente le LCP mobile le plus élevé de l’échantillon. Ces mesures servent de référence pour une prochaine modification du chargement des visuels ou du JavaScript.
- **INP et Core Web Vitals de terrain non vérifiés.** L’API PageSpeed a répondu `429` et aucun relevé CrUX ou Search Console n’était disponible dans cet audit. Les LCP et CLS du tableau sont des mesures de laboratoire et l’INP reste non mesuré. [Méthode PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about)

### Vérification complémentaire avec Lighthouse et Playwright

| Navigation Lighthouse 13.5.0 | Performance | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: |
| Accueil mobile, deux essais | 100/100 | 1,93 s | 0 | 13–15 ms |
| Accueil ordinateur | 100/100 | 0,42 s | 0 | 0 ms |
| Réalisations mobile | 100/100 | 1,88 s | 0 | 12 ms |

Ces essais utilisent les profils standard de Lighthouse. Le TBT décrit le blocage du thread principal en laboratoire. Aucun script tiers n’a été observé pendant les quatre navigations. Le favicon représente environ 98 Kio sur les 372 Kio transférés lors de l’essai mobile d’accueil. Sur cette page, Lighthouse relève aussi l’absence de `fetchpriority=high` sur l’image LCP. Tester le gain avant de modifier sa priorité. [Méthode PageSpeed Insights](https://developer.chrome.com/docs/crux/guides/pagespeed-insights)

Contrôle Playwright complémentaire à 1 440 × 900 et 375 × 812. Le menu mobile mène à Réalisations. Aucun débordement horizontal observé sur les trois pages. [Accueil ordinateur](screenshots/accueil-ordinateur.png) · [Accueil mobile](screenshots/accueil-mobile.png) · [Amiens ordinateur](screenshots/amiens-ordinateur.png) · [Amiens mobile](screenshots/amiens-mobile.png) · [Réalisations ordinateur](screenshots/realisations-ordinateur.png) · [Réalisations mobile](screenshots/realisations-mobile.png)

## 6. Visibilité dans les réponses IA

Les règles publiques autorisent l’exploration des pages commerciales. L’accueil a renvoyé `200` aux requêtes portant les user-agents Googlebot, OAI-SearchBot, Claude-SearchBot et PerplexityBot. Ce test indique la réponse à ces identifiants déclarés. Le passage réel de ces robots, les citations et les positions dans les assistants restent à mesurer. `/llms.txt` renvoie `404` et n’est pas requis pour les fonctionnalités IA de Google. [Robots](https://lafabriqueducode.fr/robots.txt) · [Conseils de Google pour les fonctionnalités IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

Les passages les plus faciles à reprendre décrivent l’hébergement, les limites des offres et les projets clients. Les contenus à renforcer sont la réponse au coût d’un site, les critères de choix entre automatisation et assistant, les pages locales et la méthode de travail. Utiliser des exemples attribués, une formulation directe et des faits vérifiables. La signature des guides et les crédits clients renforcent l’identification de la source. [Offre web](https://lafabriqueducode.fr/creation-site-web) · [Guide Agent IA ou automatisation](https://lafabriqueducode.fr/guides/agent-ia-ou-automatisation)

## 7. Inventaire des 22 URL

Toutes les URL de ce tableau répondent en 200, déclarent une canonique propre et ont un seul titre, une seule description et un seul H1. Le nombre de liens entrants représente les **pages sources distinctes** parmi les autres URL explorées, navigation commune comprise, après retrait des paramètres et fragments. Les pages à un ou deux liens dépendent surtout d’un point d’entrée ciblé.

| URL | Pages sources | Titre HTML |
| --- | ---: | --- |
| [/](https://lafabriqueducode.fr/) | 21 | Créateur de sites web dans la Somme \| La Fabrique du Code |
| [/services](https://lafabriqueducode.fr/services) | 0 | Sites web, automatisations et IA \| La Fabrique du Code |
| [/creation-site-web](https://lafabriqueducode.fr/creation-site-web) | 21 | Création de site vitrine et e-commerce \| La Fabrique du Code |
| [/creation-site-web/amiens](https://lafabriqueducode.fr/creation-site-web/amiens) | 1 | Création de site web à Amiens \| La Fabrique du Code |
| [/creation-site-web/somme](https://lafabriqueducode.fr/creation-site-web/somme) | 1 | Création de site internet dans la Somme \| La Fabrique du Code |
| [/automatisations](https://lafabriqueducode.fr/automatisations) | 21 | Automatisation n8n pour professionnels \| La Fabrique du Code |
| [/agents-ia](https://lafabriqueducode.fr/agents-ia) | 21 | Assistants IA pour les professionnels \| La Fabrique du Code |
| [/agents-ia/hermes](https://lafabriqueducode.fr/agents-ia/hermes) | 4 | Assistant IA Hermes : les trois offres \| La Fabrique du Code |
| [/diagnostic-ia](https://lafabriqueducode.fr/diagnostic-ia) | 21 | Diagnostic IA gratuit, sans engagement \| La Fabrique du Code |
| [/realisations](https://lafabriqueducode.fr/realisations) | 21 | Réalisations et démonstrations \| La Fabrique du Code |
| [/solutions-metiers](https://lafabriqueducode.fr/solutions-metiers) | 21 | Solutions web et IA par métier \| La Fabrique du Code |
| [/guides](https://lafabriqueducode.fr/guides) | 21 | Guides pratiques : web, n8n et IA \| La Fabrique du Code |
| [/a-propos](https://lafabriqueducode.fr/a-propos) | 21 | À propos de Gérald François \| La Fabrique du Code |
| [/contact](https://lafabriqueducode.fr/contact) | 21 | Parler de mon projet \| La Fabrique du Code |
| [/mentions-legales](https://lafabriqueducode.fr/mentions-legales) | 21 | Mentions légales \| La Fabrique du Code |
| [/confidentialite](https://lafabriqueducode.fr/confidentialite) | 21 | Politique de confidentialité \| La Fabrique du Code |
| [/solutions-metiers/artisans](https://lafabriqueducode.fr/solutions-metiers/artisans) | 1 | Solutions web et automatisation pour artisans \| La Fabrique du Code |
| [/solutions-metiers/restaurants](https://lafabriqueducode.fr/solutions-metiers/restaurants) | 1 | Sites et automatisations pour restaurants \| La Fabrique du Code |
| [/guides/agent-ia-ou-automatisation](https://lafabriqueducode.fr/guides/agent-ia-ou-automatisation) | 2 | Agent IA ou automatisation : que choisir ? \| La Fabrique du Code |
| [/guides/que-peut-automatiser-n8n](https://lafabriqueducode.fr/guides/que-peut-automatiser-n8n) | 2 | Que peut-on automatiser avec n8n ? \| La Fabrique du Code |
| [/guides/preparer-projet-site-web](https://lafabriqueducode.fr/guides/preparer-projet-site-web) | 1 | Comment préparer son projet de site web ? \| La Fabrique du Code |
| [/guides/cadrer-assistant-ia-entreprise](https://lafabriqueducode.fr/guides/cadrer-assistant-ia-entreprise) | 1 | Cadrer un assistant IA en entreprise \| La Fabrique du Code |

[Plan d’action priorisé](ACTION-PLAN.md)
