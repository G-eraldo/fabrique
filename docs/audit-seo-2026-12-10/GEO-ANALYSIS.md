# Audit GEO de La Fabrique du Code

**10 décembre 2026 · lafabriqueducode.fr · 58/100**

Les neuf pages contrôlées servent leur contenu principal dans le HTML initial. Le fichier robots.txt autorise les robots de recherche et **les quatre sites clients du portfolio renvoient déjà vers Fabrique**. La priorité est de rendre ces références plus utiles à la décision, en commençant par une étude de cas amiénoise et une FAQ qui explique concrètement le devis.

## 1. Score de préparation GEO

| Critère | Note | Constat |
|---|---:|---|
| Citabilité | 11/25 | Questions de prix et de délai déjà présentes. Réponses courtes, peu de détails sur ce qui fait varier un devis, peu d’exemples développés. |
| Structure | 14/20 | Un H1 par page contrôlée, titres de section et FAQ lisibles. Peu de comparaisons ou de listes de décision dans les contenus éditoriaux. |
| Multimédia | 8/15 | Captures de vrais projets avec texte alternatif. Les deux guides contrôlés reposent sur le texte. |
| Autorité et marque | 7/20 | Quatre liens clients et un profil Google déclaré. Les guides contrôlés n’affichent ni signature ni date. |
| Accès technique | 18/20 | HTML initial exploitable et robots de recherche autorisés. Indexation des URL et accès depuis les réseaux des opérateurs à confirmer. |
| **Total** | **58/100** | Grille éditoriale pondérée sur neuf pages, dont deux guides. |

Le rapport précédent indiquait 55/100. Les trois points supplémentaires correspondent aux références clients vérifiées et aux illustrations relevées dans le HTML.

## 2. Évaluation par plateforme

Le socle commun vaut **33/60**, somme des trois critères de contenu ci-dessus. Chaque plateforme reçoit ensuite une note sur 25 pour l’accès et la découvrabilité, puis sur 15 pour les preuves et sources pertinentes. Ces notes évaluent la préparation. Les citations effectives dans les interfaces des assistants restent à mesurer.

| Plateforme | Accès et découvrabilité /25 | Preuves et sources /15 | Préparation /100 | Priorité |
|---|---:|---:|---:|---|
| Google AI Overviews / AI Mode | 20 | 8 | **61** | Vérifier les URL Amiens, Somme et les deux guides dans Search Console. Les rendre plus distinctes par leur contenu et leurs preuves locales. |
| ChatGPT Search | 21 | 7 | **61** | Relier la page Amiens au projet Les Photos de Cécile et rendre la relation entre Gérald François et l’entreprise explicite sur À propos. |
| Perplexity | 21 | 6 | **60** | Donner des réponses autonomes dans les guides et relier les affirmations techniques aux documentations d’origine. |

Google conditionne l’éligibilité de ses résultats IA à l’indexation et à la possibilité d’afficher un extrait. Les robots de recherche sont documentés par OpenAI et Perplexity. [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [OpenAI](https://developers.openai.com/api/docs/bots), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

La recherche web du 10 décembre sur le nom et le domaine a retrouvé l’accueil, dont une version plus ancienne figure encore dans un résultat, et les mentions légales de clients. Une requête générique mêlant développement web, Amiens et automatisation a remonté des annuaires et d’autres prestataires dans les résultats consultés. La première série de six requêtes du rapport précédent peut servir à reproduire le contrôle. [Accueil](https://lafabriqueducode.fr/), [Les Photos de Cécile](https://lesphotosdececile.fr/mentions-legales), [France Num](https://www.francenum.gouv.fr/activateurs/azertix)

| Requêtes à relever dans les trois interfaces |
|---|
| « La Fabrique du Code » Gérald François |
| lafabriqueducode.fr |
| créateur de site web Somme artisans |
| création site internet Amiens développeur freelance |
| automatisation n8n artisan PME Hauts-de-France |
| combien coûte un site vitrine pour un artisan dans la Somme |

Pour chaque relevé, conserver la date, la langue, la mention éventuelle de Fabrique, le lien effectivement cité et les autres sources. Répéter les mêmes requêtes après réindexation des changements.

## 3. Accès des robots

[robots.txt](https://lafabriqueducode.fr/robots.txt) répond 200. La règle générique contient `Allow: /`, `Disallow: /admin` et `Disallow: /api/`. Le [sitemap](https://lafabriqueducode.fr/sitemap.xml) répond 200 et liste 22 URL.

| Agents | Usage | Directive pour les pages publiques |
|---|---|---|
| Googlebot, Bingbot | Recherche web | Autorisés |
| OAI-SearchBot, PerplexityBot, Claude-SearchBot | Recherche chez OpenAI, Perplexity et Anthropic | Autorisés |
| ChatGPT-User, Perplexity-User, Claude-User | Consultation déclenchée par l’utilisateur | Aucune restriction déclarée sur les pages publiques. Le traitement de robots.txt dépend du service et du type de consultation. |
| GPTBot, ClaudeBot, CCBot | Collecte pouvant servir à l’entraînement | Autorisés |
| Google-Extended, anthropic-ai, Bytespider, cohere-ai | Autres agents et signaux d’usage | Aucune règle spécifique dans le fichier servi. |

Les statuts HTTP ont été relevés depuis l’environnement de l’audit. Les visites des robots authentifiés et leur passage par d’éventuels filtres réseau restent à vérifier dans les journaux. OpenAI permet de régler indépendamment l’accès d’OAI-SearchBot et de GPTBot. [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

## 4. llms.txt et licence RSL

- [llms.txt](https://lafabriqueducode.fr/llms.txt) répond 404. Priorité basse. Google précise que son moteur ignore ce fichier. Si un usage concret est identifié chez un agent suivi, un index minimal pourrait pointer vers les offres, les réalisations, les guides et À propos, avec une courte description de chaque lien. [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Proposition llms.txt](https://llmstxt.org/)
- Aucun signal RSL détecté dans le robots.txt, les en-têtes HTTP ni les balises de licence des pages échantillonnées. RSL sert à déclarer des conditions d’usage lisibles par machine. Son adoption relève d’une décision de licence. [Spécification RSL 1.0](https://rslstandard.org/rsl)

## 5. Mentions de marque

| Source | Observation |
|---|---|
| Les Photos de Cécile | Les mentions légales attribuent la conception à La Fabrique du Code et à Gérald François. Elles contiennent un lien vers Fabrique, comme le crédit de pied de page. [Mentions légales](https://lesphotosdececile.fr/mentions-legales) |
| Institution du Sacré-Cœur | Crédit et lien en pied de page, avec le libellé « site édité par ». [Mentions légales](https://www.sacrecoeur-breteuil.fr/mentions-legales) |
| Hypn’Odyssée | Crédit de réalisation et lien dans le HTML de l’accueil. [Accueil](https://hypnodyssee.fr/) |
| Maison JLA | Crédit d’édition et lien dans le HTML de l’accueil. [Accueil](https://maisonjla.fr/) |
| Google Business Profile | Seul profil référencé dans le `sameAs` du site. [Profil déclaré](https://www.google.com/search?kgmid=/g/11ms2l124y) |
| LinkedIn, YouTube, Reddit, Wikipédia, Wikidata | Aucun résultat public identifiable avec les variantes testées du nom, du domaine et de Gérald François. |

Uniformiser les noms et le libellé des crédits quand une mise à jour est possible. Chez Les Photos de Cécile, le contact de Fabrique affiché diffère du contact professionnel déclaré sur le site de Fabrique. Confirmer l’adresse à afficher avant de la modifier.

## 6. Passages à renforcer

Les volumes ci-dessous sont approximatifs. Ils comptent le texte extrait de `<main>`, avec les titres et les textes des liens. Le repère de 134 à 167 mots sert à préparer un passage autonome lorsque le sujet le justifie. Google indique qu’il ne fixe aucune longueur idéale. [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

| Page | Mots | Passage et action |
|---|---:|---|
| [Accueil](https://lafabriqueducode.fr/) | 579 | Préciser dès l’introduction les types de sites, les clients visés et la zone desservie. |
| [Création de site web](https://lafabriqueducode.fr/creation-site-web) | 387 | Regrouper budget, calendrier et périmètre du devis dans un passage autonome. La FAQ compte cinq réponses. |
| [Création de site web à Amiens](https://lafabriqueducode.fr/creation-site-web/amiens) | 260 | Enrichir « Un contenu ancré dans votre activité » avec le projet vérifiable Les Photos de Cécile et un lien vers le résultat. |
| [Création de site web dans la Somme](https://lafabriqueducode.fr/creation-site-web/somme) | 251 | Décrire un exemple distinct qui illustre le travail avec un artisan ou commerce du département, une fois documenté. |
| [À propos](https://lafabriqueducode.fr/a-propos) | 191 | Donner les éléments d’expérience vérifiables et renvoyer vers les projets qui les illustrent. |
| [Préparer son projet de site](https://lafabriqueducode.fr/guides/preparer-projet-site-web) | 237 | Faire de « Rassembler les contenus » une liste à préparer avant le devis, avec un exemple de site vitrine. |
| [Que peut-on automatiser avec n8n ?](https://lafabriqueducode.fr/guides/que-peut-automatiser-n8n) | 262 | Détailler un cas de demande entrante, de son déclencheur au traitement d’un échec. |
| [Automatisations](https://lafabriqueducode.fr/automatisations) | 482 | Compléter les exemples par un schéma simple ou un tableau événement, action, contrôle. |
| [Réalisations](https://lafabriqueducode.fr/realisations) | 164 | Ajouter le besoin initial, les éléments livrés, une capture légendée et la source client sur les projets retenus. |

Les paragraphes individuels les plus longs mesurent de 17 à 54 mots selon la page. Deux bons emplacements pour un bloc complet sont le devis web et le cas amiénois. Une réponse de FAQ peut rester courte dès lors qu’elle répond à la question.

## 7. HTML initial et dépendance au JavaScript

Neuf pages publiques ont répondu 200. Chacune a une canonique de production, un H1 et un JSON-LD `ProfessionalService` dans le HTML initial. Aucun `noindex` détecté dans les balises ou en-têtes contrôlés. L’extraction du contenu a été faite directement sur la réponse HTTP, scripts ignorés. Les questions et réponses des cinq entrées de la FAQ web sont déjà présentes dans les éléments `details`. Les réalisations contiennent six images, dont deux maquettes identifiées par le texte de la page.

Le contrôle valide la disponibilité du contenu principal pour un lecteur HTML. Le comportement des interactions et la présence de chaque URL dans les index restent hors de ce relevé.

## 8. Cinq actions par ordre de priorité

1. **Publier le cas Les Photos de Cécile sur la page Amiens**, puis le relier depuis les Réalisations. Décrire le besoin, le travail livré et le résultat public. Ajouter la source client.
2. **Préciser ce que couvre le devis web.** Détailler les facteurs de coût, l’hébergement et le support. Publier une fourchette ou un délai type dès validation des conditions commerciales.
3. **Signer les guides et enrichir un exemple par guide.** Commencer par le devis web et la demande entrante avec n8n. Afficher des dates vérifiées et sourcer les points techniques.
4. **Renforcer la page À propos et les références d’identité.** Rattacher le nom du fondateur, la zone d’intervention et les réalisations aux mêmes informations sur le site et les profils officiels. Valoriser les quatre liens déjà acquis.
5. **Établir la mesure de départ.** Inspecter les URL prioritaires dans Search Console, puis exécuter les mêmes six requêtes dans Google, ChatGPT Search et Perplexity après réindexation. Consigner les liens cités.

## 9. Données structurées

- Conserver l’identifiant `/#entreprise` de `ProfessionalService` et celui de `Person` `/a-propos#gerald`. Rendre cet identifiant navigable dans la page À propos et donner au nœud `Person` cette page comme `url`.
- Réserver `sameAs` aux profils officiels de la même entité. Les crédits clients peuvent figurer comme liens éditoriaux dans les études de cas.
- Ajouter `Article` aux guides lorsque la signature et les dates figurent dans la page. Utiliser `headline`, `author`, `datePublished` et `dateModified` avec des valeurs exactes. Relier l’auteur au nœud `Person`. [Documentation Article](https://developers.google.com/search/docs/appearance/structured-data/article)

## 10. Propositions de réécriture

### Création de site web · Que comprend le devis ?

> La Fabrique du Code établit un devis après avoir défini avec vous le type de site, les pages, les fonctions et les contenus à préparer. Un site vitrine présente les prestations et permet de recevoir des demandes. Une boutique ajoute un catalogue, un panier et le paiement en ligne. Un projet sur mesure peut inclure une réservation ou un espace client.
>
> La prestation comprend la conception, le développement, l’adaptation au téléphone, la mise en ligne et l’hébergement. Le devis précise le calendrier, le coût de l’hébergement, les sauvegardes et le nombre de petites corrections incluses après la publication. Le délai dépend notamment des contenus disponibles et du temps consacré à leur validation. Pour préparer le premier échange, faites la liste des pages indispensables, indiquez qui fournira les textes et les photos, puis notez ce que vos visiteurs doivent pouvoir faire depuis le site.

### Création de site web à Amiens · Ajouter un cas local

> À Amiens, La Fabrique du Code a réalisé le site vitrine et le portfolio de la photographe Les Photos de Cécile. Le projet donne un exemple de site pour une activité dont les clients choisissent une prestation à partir de réalisations visibles. Vous pouvez consulter le site et vérifier le crédit de conception dans ses mentions légales.

Compléter ce bloc avec le besoin initial, les fonctionnalités livrées et un retour client si elle souhaite le publier. [Portfolio de Fabrique](https://lafabriqueducode.fr/realisations), [Site du projet](https://lesphotosdececile.fr/), [Crédit de conception](https://lesphotosdececile.fr/mentions-legales)

### Guide n8n · Ouvrir par une décision concrète

> Un formulaire de contact peut déclencher une automatisation n8n qui enregistre la demande, choisit son destinataire selon le service demandé et avertit la personne chargée du suivi. Avant la mise en service, il faut décider comment traiter un champ manquant, une demande en double et un outil momentanément indisponible.

Poursuivre avec un exemple d’entrée, le résultat attendu et un test d’échec. Indiquer clairement si le workflow correspond à un exemple pédagogique ou à un cas client documenté.
