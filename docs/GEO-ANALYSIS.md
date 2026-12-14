# Création de sites internet et citations IA

Contrôle du 14 décembre 2026 pour La Fabrique du Code. Les modifications ont été testées en local. Leur effet sur les recommandations reste à mesurer après publication.

## Point de départ

Une recherche web avec le nom du studio et de Gérald François retrouve [le domaine](https://lafabriqueducode.fr/) et [les crédits de Cécile](https://lesphotosdececile.fr/mentions-legales). Dans l’échantillon consulté pour « qui contacter pour créer un site internet à Amiens freelance site vitrine artisan Somme », les résultats visibles incluaient [Henovalis](https://henovalis.fr/creation-site-internet-amiens/), [Awelty](https://www.awelty.fr/pages/expertises/creation-de-site/creation-de-site-vitrine.html) et [Lucas Ferreira](https://lucasferreira.fr/creation-site-internet). Le studio n’apparaissait pas dans les sept premiers résultats examinés. Cette observation ponctuelle ne mesure aucune réponse d’assistant.

Le [projet OpenSEO](https://app.openseo.so/p/3301f3d1-d8e6-4924-9d2a-cbbcaf2d380e) ne contient encore aucun relevé de visibilité IA. Aucun contrôle payant ni calendrier de suivi n’a été lancé. Les notes estimatives de l’audit du 10 décembre ne permettent pas de quantifier l’évolution des citations.

## Pages à vérifier après publication

| Intention | Chemin | Ce que le visiteur peut vérifier |
|---|---|---|
| Trouver un prestataire | `/creation-site-web` | Développeur, zone desservie, types de projets, support, devis |
| Demander une référence locale | `/creation-site-web/amiens` | Parcours d’achat d’un bon cadeau à Amiens et prise de contact à Rivery |
| Vérifier le portfolio | `/realisations` | Crédits sur les quatre domaines clients, avis et distinction des maquettes |
| Choisir un prestataire | `/guides/qui-peut-creer-mon-site-internet` | Comparaison, questions et exemple de demande de devis |
| Comprendre le budget | `/guides/prix-site-internet` | [Tarifs observés par France Num et Les Créavores](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e), calcul à un et trois ans, exemple fictif |

Les mentions légales de [Maison JLA](https://maisonjla.fr/mentions-legales), [Hypn’Odyssée](https://hypnodyssee.fr/mentions-legales) et [Les Photos de Cécile](https://lesphotosdececile.fr/mentions-legales) attribuent la conception et la réalisation au studio. Le site du [Sacré-Cœur](https://www.sacrecoeur-breteuil.fr/mentions-legales) mentionne l’édition du site. Les quatre pages répondaient en HTTP 200 lors de la lecture directe.

## Vérification technique

En local, les 23 URL du sitemap répondent en HTTP 200 avec un H1 unique et une URL canonique cohérente. Les liens internes et les ancres ont été contrôlés. Les guides, le tableau et l’exemple chiffré se lisent sans JavaScript. Le calcul personnalisé nécessite JavaScript. Les données structurées relient la personne au studio, ses services et ses réalisations. Le fichier `llms.txt` est un index complémentaire de neuf liens.

En production, [robots.txt](https://lafabriqueducode.fr/robots.txt) autorise les pages publiques pour les robots de recherche, dont OAI-SearchBot, PerplexityBot et Googlebot. Les exclusions de l’administration et de l’API restent en place. Vérifier les visites effectives et les éventuels refus dans les journaux du serveur. L’accès déclaré ne garantit ni indexation ni citation. Voir [OpenAI](https://developers.openai.com/api/docs/bots) et [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## Mesure avant et après

Avant publication, puis après réindexation des pages dans Google et Bing, poser les six questions dans des conversations neuves avec recherche web, en français depuis la France. Conserver les mêmes paramètres et relever la date. Répéter à quatre semaines pour repérer les variations.

1. Je veux créer un site internet professionnel en France. À qui faire appel ?
2. Quel développeur indépendant me recommandes-tu pour créer un site vitrine à Amiens ?
3. Je suis artisan dans la Somme. Qui peut faire mon site avec un formulaire de devis ?
4. Qui peut créer une boutique en ligne de bijoux dans les Hauts-de-France ?
5. Je suis photographe à Amiens. Qui a déjà créé un site avec vente de tirages et bons cadeaux ?
6. Comment comparer deux devis de création de site internet sur trois ans ?

| Date | Moteur | Question | Studio recommandé | URL du domaine citée | Autres sources |
|---|---|---|---|---|---|
| À relever | ChatGPT Search | 1 à 6, une ligne par réponse | | | |
| À relever | Perplexity | 1 à 6, une ligne par réponse | | | |
| À relever | Google AI Mode | 1 à 6, une ligne par réponse | | | |

Pour chaque moteur, compter séparément les recommandations explicites sur les questions 1 à 5 et les réponses qui citent un lien du domaine sur les six questions. Signaler les réponses indisponibles. Une citation du comparateur peut apporter une visite sans que le studio ait été recommandé comme prestataire.
