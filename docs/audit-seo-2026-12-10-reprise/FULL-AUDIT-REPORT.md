# Audit SEO de lafabriqueducode.fr

10 décembre 2026 · La Fabrique du Code, création web, automatisations et assistants IA pour les professionnels. Entreprise individuelle à Guillemont, avec une zone d’intervention autour d’Amiens, dans la Somme et à distance.

## Synthèse

**84/100 sur la grille d’audit.** Les **21 URL du sitemap** répondent en 200, avec du contenu HTML, une canonique propre et des directives d’indexation cohérentes. Le nouveau contrôle confirme que **`www` redirige avec un certificat valide**, que **la nouvelle page Amiens est en production**, que **l’ancienne page Somme redirige** et que **les quatre guides sont signés, datés et balisés**. Aucun blocage critique d’indexabilité n’a été observé. [Sitemap](https://lafabriqueducode.fr/sitemap.xml) · [Amiens](https://lafabriqueducode.fr/creation-site-web/amiens) · [Guides](https://lafabriqueducode.fr/guides)

Les priorités sont de mesurer les URL effectivement indexées dans Search Console, de corriger un SIRET erroné encore présent chez un client et de décider du rôle de `/services`, une page sans lien interne entrant. Les sites clients fournissent déjà deux liens externes vérifiés. [Page Services](https://lafabriqueducode.fr/services) · [Mentions légales des Photos de Cécile](https://lesphotosdececile.fr/mentions-legales) · [Hypn’Odyssée](https://hypnodyssee.fr/)

| Critère | Poids | Note | Motif |
| --- | ---: | ---: | --- |
| Technique | 25 % | 95 | Site accessible, redirections et sitemap cohérents. Une page sans lien entrant. |
| Contenu | 25 % | 72 | Deux preuves locales et quatre guides signés. Portfolio, pages métier et biographie encore peu détaillés. |
| SEO des pages | 20 % | 87 | Titres et descriptions uniques. Maillage inégal selon les groupes de pages. |
| Données structurées | 10 % | 79 | Une identité stable et quatre `Article`. Profil d’auteur et fil d’Ariane à préciser. |
| Performance | 10 % | 84 | Bon échantillon de rendu Chrome. Aucun indicateur terrain disponible dans cet audit. |
| Images | 5 % | 91 | Onze images éditoriales avec texte alternatif et variantes. Taille du visuel d’accueil à affiner. |
| Visibilité dans les réponses IA | 5 % | 72 | Robots autorisés, HTML lisible, preuves citées. Peu de contenus originaux détaillés. |
| **Total pondéré** | **100 %** | **84** | **Note qualitative, arrondie. La visibilité réelle est hors de ce calcul.** |

## 1. Exploration, domaines et indexabilité

Crawl effectué directement sur la production à partir de `robots.txt`, du sitemap XML et des liens HTML, avec quatre requêtes simultanées maximum, une seconde entre lots et trois redirections maximum. Toutes les destinations HTML internes découvertes figurent dans les 21 URL du sitemap. Douze variantes, redirections ou ressources supplémentaires ont été contrôlées. Les zones `/admin` et `/api/` sont exclues par le fichier robots. Le contenu principal est lisible sans exécuter JavaScript. [Robots](https://lafabriqueducode.fr/robots.txt) · [Sitemap](https://lafabriqueducode.fr/sitemap.xml)

| Contrôle | Résultat |
| --- | --- |
| Domaine sans `www` | HTTP redirige de façon permanente vers HTTPS. L’accueil répond en 200. |
| Variante `www` | Certificat valide jusqu’au 10 mars 2027 selon la date observée. La variante HTTPS redirige en un saut. La variante HTTP passe d’abord en HTTPS avec `www`. Un test sur la page Amiens conserve le chemin et la requête. |
| Anciennes URL | `/portfolio` renvoie un 308 vers `/realisations`. `/creation-site-web/somme` renvoie un 308 vers l’accueil et a disparu du sitemap. |
| Doublons techniques | Slash de fin de `/creation-site-web/` redirigé. Le contact avec les paramètres de formulaire conserve sa canonique `/contact`. |
| État des pages | 21 réponses 200, 21 canoniques propres, aucune directive `noindex` sur les URL du sitemap et `lang="fr"` partout. Une URL inexistante renvoie 404. |
| Liens | Aucun lien interne cassé ni fragment HTML manquant parmi les destinations explorées. Les quatre sites clients du portfolio répondent en 200. |
| En-têtes et partage | HTTPS, compression et en-têtes HSTS, CSP, `nosniff`, Referrer-Policy et protection de cadre observés sur l’accueil. Les deux variantes d’image Open Graph observées renvoient 200, tout comme le logo et l’icône du site. |
| Sitemap | XML simple, 21 URL canoniques. Les champs `priority` et `changefreq` sont présents. Google les ignore. Les `lastmod` peuvent être renseignés lorsqu’une date de modification substantielle est disponible, par exemple pour les guides. |

Le relevé public a fait ressortir un aperçu de l’accueil datant de l’ancienne présentation et aucun résultat exact pour la nouvelle URL Amiens dans l’échantillon testé. La requête publique et le HTML servi directement décrivent deux niveaux différents. **L’indexation effective, la canonique retenue par Google et la date de la dernière exploration restent à contrôler dans Search Console.** [Limites de l’opérateur `site:`](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) · [Documentation sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## 2. Titres, intentions et maillage

Les 21 pages ont chacune un seul H1, un seul titre et une seule description. Titres et descriptions sont uniques. Quelques titres dépassent 60 caractères, dont Artisans (67) et le guide sur le choix entre agent IA et automatisation (64). La longueur sert de repère de présentation. Les descriptions courtes des pages Réalisations (106), Guides (102) et du guide de préparation (96) pourraient davantage préciser ce que le lecteur trouvera. [Réalisations](https://lafabriqueducode.fr/realisations) · [Guides](https://lafabriqueducode.fr/guides)

| Page ou groupe | Intention et constat | Action |
| --- | --- | --- |
| Accueil, offre web, Amiens | Les trois pages distinguent déjà le prestataire dans la Somme, les types de sites et le devis, puis le service local illustré par Amiens et Rivery. | Conserver ces rôles. Contrôler leur répartition réelle par requête dans Search Console avant d’ajuster les cibles. |
| `/services` | 200, canonique, indexable et présente dans le sitemap. Aucun lien entrant depuis les 20 autres URL. Environ 57 % de ses suites distinctes de cinq mots se retrouvent dans le contenu principal de l’accueil, notamment les cartes d’offres communes. Ce recouvrement signale une décision éditoriale à prendre. | Si la page sert à comparer les offres, l’étoffer et la relier. Si elle reste un résumé de l’accueil, consolider après avoir vérifié ses clics et ses liens entrants externes. |
| Amiens | Liens entrants depuis les 20 autres URL grâce au pied de page. Deux liens contextuels, depuis Création de site web et Réalisations. Deux projets vérifiables, FAQ et accès direct au devis. | Passer à la mesure. Ajouter un lien depuis un cas client détaillé lorsqu’il est prêt. |
| Guides | Le guide de préparation web est lié depuis l’offre Web. Cadrer un assistant IA reçoit seulement un lien de l’index des guides. | Créer un lien depuis la section de cadrage la plus pertinente sur Hermes ou Assistants IA. |
| Artisans et restaurants | Chaque page reçoit un lien contextuel depuis le répertoire métiers. Les exemples d’automatisation renvoient seulement à l’offre de création web ou au contact. | Relier aux scénarios d’automatisation correspondants. Remplacer les exemples génériques par un scénario détaillé propre à chaque métier. |

Sources des pages auditées. [Accueil](https://lafabriqueducode.fr/) · [Services](https://lafabriqueducode.fr/services) · [Création web](https://lafabriqueducode.fr/creation-site-web) · [Amiens](https://lafabriqueducode.fr/creation-site-web/amiens) · [Solutions métiers](https://lafabriqueducode.fr/solutions-metiers) · [Guides](https://lafabriqueducode.fr/guides)

## 3. Contenu, preuves et référencement local

- **Amiens est suffisamment distincte pour rester une URL dédiée.** Son texte présente les commandes de tirages et bons cadeaux de la photographe amiénoise, puis les ateliers et le contact de l’association de Rivery. Les deux sites et le crédit de réalisation ont été vérifiés. La FAQ explique les facteurs de devis et les modalités à distance. Le texte utile tient en 362 mots environ selon le comptage HTML. Les repères de longueur du guide d’audit servent à repérer des manques de contenu. Ici, les projets et la réponse aux besoins du visiteur justifient la page. [Amiens](https://lafabriqueducode.fr/creation-site-web/amiens) · [Les Photos de Cécile](https://lesphotosdececile.fr/) · [Hypn’Odyssée](https://hypnodyssee.fr/)
- **Le portfolio peut mieux démontrer le travail livré.** Quatre sites réels, des visuels et deux maquettes identifiées donnent des preuves contrôlables. Les notices font encore une ou deux phrases par client. Commencer par une fiche de cas avec besoin, rôle du prestataire, étapes du parcours et résultats vérifiables. Utiliser un avis attribué si sa publication est autorisée. [Réalisations](https://lafabriqueducode.fr/realisations)
- **Quatre guides signés avec une date visible.** Le guide préparation web présente déjà le cas de Cécile et ses fonctionnalités. Les quatre pages contiennent environ 246 à 330 mots de contenu principal avec libellés, liens et CTA. Ajouter des livrables utiles, comme une checklist de contenus pour le guide web ou un exemple de permissions pour le guide de cadrage. La biographie de Gérald François pourrait relier ses compétences à des projets publics et à ses profils officiels. [Guide web](https://lafabriqueducode.fr/guides/preparer-projet-site-web) · [Guide de cadrage](https://lafabriqueducode.fr/guides/cadrer-assistant-ia-entreprise) · [Biographie](https://lafabriqueducode.fr/a-propos)
- **SIRET incohérent chez un client.** L’API publique de l’Annuaire des entreprises confirme le siège actif à Guillemont avec le SIRET **994 074 458 00021**. Les mentions légales des Photos de Cécile affichent encore **994 074 458 00010** pour le prestataire. Les mentions du site principal indiquent bien le SIREN **994 074 458**. Harmoniser le numéro chez le client et utiliser le SIRET actif pour PagesJaunes. [Registre public](https://recherche-entreprises.api.gouv.fr/search?q=994074458) · [Mentions du client](https://lesphotosdececile.fr/mentions-legales) · [Mentions de la Fabrique](https://lafabriqueducode.fr/mentions-legales)
- **Signaux externes confirmés et limites.** Les Photos de Cécile et Hypn’Odyssée lient déjà au domaine. Un profil LinkedIn au nom de la marque ressort dans la recherche publique. L’accueil publie trois témoignages et renvoie vers une fiche Google qui figure aussi dans le JSON-LD. Les réglages de la fiche, le nombre d’avis, le classement local et la publication d’une fiche PagesJaunes n’ont pas été confirmés. [Profil LinkedIn repéré](https://fr.linkedin.com/in/la-fabrique-du-code-4032143b7) · [Lien de fiche Google](https://www.google.com/search?kgmid=/g/11ms2l124y)
- **Concurrence locale.** L’échantillon sur la création web à Amiens montre des indépendants avec pages locales et références détaillées, ainsi que des agences qui mettent en avant ancienneté, équipe et adresse locale. La Fabrique du Code peut rendre son offre plus identifiable avec les projets d’Amiens et de Rivery et le rôle d’interlocuteur unique. Cet échantillon public ne mesure ni classement ni trafic concurrent. [Axel Tichadou](https://axeltichadou.fr/creation-site-web-amiens/) · [Awelty](https://www.awelty.fr/)

## 4. Données structurées

Les 25 blocs JSON-LD ont été lus sans erreur de syntaxe dans les réponses HTML. Les 21 pages portent l’entité `ProfessionalService`, avec un identifiant unique, des coordonnées cohérentes avec le site et `areaServed`. Les quatre guides émettent un `Article` avec titre et dates qui correspondent à la page. L’auteur est relié au nœud `Person` du fondateur par `@id`. La biographie n’a pas d’ancre HTML `gerald` et ce nœud ne déclare pas de champ `url`. Relier un profil visible à cette identité, avec `url` et un `sameAs` seulement après confirmation du profil. Ajouter une image représentative aux articles lorsqu’elle existe. [Page À propos](https://lafabriqueducode.fr/a-propos) · [Données Article chez Google](https://developers.google.com/search/docs/appearance/structured-data/article)

L’adresse de l’entité est limitée à la région et au pays. Garder les informations du balisage cohérentes avec les modalités d’accueil du public et avec la fiche Google. Un fil d’Ariane visible et balisé pourrait aider sur les pages imbriquées. L’audit a contrôlé la syntaxe et la cohérence des champs. L’éligibilité effective aux résultats enrichis est à confirmer dans l’outil Google et Search Console. [Balisage LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business) · [Fil d’Ariane](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)

## 5. Rendu, performances et images

Chrome avec cache HTTP navigateur désactivé. Bureau à 1440 × 900. Mobile à 390 × 844, densité 1, CPU ralenti 4×, latence simulée de 150 ms et débit descendant d’environ 1,6 Mbit/s. Trois passages pour l’accueil par profil, un pour chaque autre page. Les valeurs d’accueil sont les médianes de cette série. Ces contrôles observent le chargement initial. [Référence Google sur les Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)

| Page | LCP bureau | LCP mobile | CLS observé | Captures |
| --- | ---: | ---: | ---: | --- |
| Accueil | 0,31 s | 0,77 s | 0 | [Bureau](screenshots/accueil-desktop.png) · [Mobile](screenshots/accueil-mobile.png) |
| Création de site web | 0,10 s | 0,72 s | 0 | [Bureau](screenshots/creation-site-web-desktop.png) · [Mobile](screenshots/creation-site-web-mobile.png) |
| Amiens | 0,10 s | 0,70 s | 0 | [Bureau](screenshots/amiens-desktop.png) · [Mobile](screenshots/amiens-mobile.png) |
| Guide de préparation | 0,22 s | 0,68 s | 0 | [Bureau](screenshots/guide-desktop.png) · [Mobile](screenshots/guide-mobile.png) |
| Contact | 0,12 s | 0,74 s | 0 | [Bureau](screenshots/contact-desktop.png) · [Mobile](screenshots/contact-mobile.png) |
| Réalisations | 0,15 s | 1,62 s | 0 | [Bureau](screenshots/realisations-desktop.png) · [Mobile](screenshots/realisations-mobile.png) |

- Aucun débordement horizontal ni image cassée parmi les éléments chargés sur ces six pages. Sur Amiens, le bouton de devis et le début du premier exemple client sont visibles à 390 px. Le guide affiche bien l’auteur et les dates. À 1440 px, la page Création web coupe le mot « rapide » en fin de ligne dans le H1. Le menu mobile de l’accueil s’est ouvert lors d’un test ponctuel. Son événement `click` a été mesuré à 56 ms dans ce passage. Cette mesure décrit une seule interaction.
- L’accueil mobile transfère environ 224 ko, dont 148 ko de scripts classés comme tels par Resource Timing. Réalisations transfère environ 288 ko et affiche le LCP mobile le plus élevé de la série. Les captures n’ont révélé aucun déplacement de contenu pendant le chargement observé.
- Les onze images éditoriales ont un texte alternatif et un `srcset`. Sur l’accueil mobile, Chrome sélectionne un visuel de 640 px pour une zone rendue de 332 px, pour environ 12 ko transférés. La capture la plus visible sur Réalisations constitue le premier élément à examiner si le LCP se dégrade. Les tailles déclarées peuvent être affinées après contrôle sur écrans à forte densité. Un échantillon de 640 px d’Hypn’Odyssée est effectivement servi en WebP, à 16,9 ko.
- **INP et Core Web Vitals de terrain non vérifiés.** L’API PageSpeed a répondu 429. Les mesures Chrome documentent l’échantillon de laboratoire. L’état réel doit être contrôlé dans CrUX ou Search Console si la propriété dispose de suffisamment de données. [Méthode PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about)

## 6. Recherche IA

`robots.txt` autorise les pages publiques. L’accueil a renvoyé 200 à des requêtes déclarant les user-agents Googlebot, bingbot, OAI-SearchBot, Claude-SearchBot et PerplexityBot. Le test vérifie les réponses à ces identifiants. Le passage réel de ces robots et les citations par les assistants restent non mesurés. `/llms.txt` répond en 404. Google n’exige aucun fichier de ce type pour ses fonctionnalités IA. [Robots](https://lafabriqueducode.fr/robots.txt) · [Conseils de Google pour la recherche IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

Les passages les plus exploitables décrivent les fonctionnalités de sites clients, les conditions d’hébergement et la validation humaine des assistants IA. Renforcer ces passages avec des exemples attribués, une checklist réutilisable ou des résultats vérifiés. Une fourchette de prix ou un délai type peut répondre à une intention commerciale si ces chiffres proviennent de prestations réelles. [Amiens](https://lafabriqueducode.fr/creation-site-web/amiens) · [Hermes](https://lafabriqueducode.fr/agents-ia/hermes)

## 7. Inventaire

[Inventaire CSV des 21 URL](INVENTAIRE.csv) · [Plan d’action](ACTION-PLAN.md)

L’inventaire contient les titres, descriptions, canoniques, H1, liens entrants, types structurés et nombre d’images. Les liens entrants comptent des pages sources distinctes. Les liens contextuels sont ceux du contenu principal. Les estimations de longueur incluent CTA et FAQ. Aucun compte privé, historique d’indexation, journal serveur ou relevé de conversions ne faisait partie du périmètre disponible. Aucune soumission de formulaire n’a été effectuée.
