# Analyse SEO local : lafabriqueducode.fr

Date : 10 décembre 2026. Sources : le site en ligne, le code du projet, la fiche Google (captures du 9 décembre) et des recherches web.

## 1. Score SEO local : 48/100

| Dimension | Poids | Note | Résumé |
|---|---|---|---|
| Fiche Google (GBP) | 25 | 14 | Bonne catégorie, adresse masquée comme il faut, mais photo de couverture ancienne et nom en minuscules |
| Avis | 20 | 9 | 5,0 étoiles mais 4 avis, sous le seuil de 10, sur une seule plateforme. Un avis récent sans réponse |
| SEO local sur les pages | 20 | 12 | Ville dans les titres et H1, lien `tel:`, pages de service. Pages Amiens et Somme interchangeables |
| Cohérence NAP et annuaires | 15 | 4 | Nom et téléphone identiques sur le site et dans le schéma, mais aucun annuaire trouvé |
| Schéma local | 10 | 7 | `ProfessionalService` correct avec `areaServed`. Pas de `openingHoursSpecification` |
| Liens et autorité locale | 10 | 2 | Aucun lien ni mention locale détecté |

C'est une grille indicative. Elle ne mesure pas la position réelle dans le pack local.

## 2. Type d'activité

**Entreprise de zone de service (SAB).** Pas d'adresse affichée, zone desservie « Somme et les zones à proximité » sur la fiche, `areaServed` dans le schéma sans `streetAddress`. C'est la bonne configuration pour quelqu'un qui travaille depuis chez lui : ne pas afficher l'adresse.

## 3. Secteur

Aucun des secteurs standards (restaurant, santé, juridique…). C'est un prestataire de services B2B. On utilise donc l'analyse générique `LocalBusiness`, avec `ProfessionalService` comme sous-type, ce qui est déjà le cas.

## 4. Fiche Google

| Point | État |
|---|---|
| Catégorie principale « Concepteur de sites Web » | OK, cohérente avec le site |
| Catégories secondaires | Non vérifié. À ajouter si elles existent : « Service de marketing internet », « Consultant en informatique » |
| Adresse masquée, zone desservie | OK |
| Nom | « La fabrique du code » sur la fiche, « La Fabrique du Code » sur le site : à aligner |
| Description | Nouvelle version fournie le 9 décembre, en attente de validation par Google |
| Photo de couverture | Montre l'ancien design : à remplacer |
| Rubrique Services | Vide ou incomplète : à remplir (site vitrine, boutique, automatisations) |
| Posts | Aucun repéré |
| Horaires | Non vérifiés. Absents du site |
| Lien depuis le site | Oui, via « Lire tous les avis sur Google » sur l'accueil |

## 5. Avis

- **Note :** 5,0 sur 5.
- **Nombre :** 4 avis. Le seuil de 10 avis est un repère souvent cité pour peser dans le pack local.
- **Rythme :** le plus récent date d'environ 2 semaines, les autres de 9 et 12 semaines. Pas de rythme régulier.
- **Réponses :** l'avis d'Hélène Guignant n'a pas de réponse (bouton « Répondre » visible). Le statut des autres n'est pas vérifié.
- **Autres plateformes :** aucune.
- **Sur le site :** 3 avis affichés mot pour mot, avec lien vers la fiche. Pas de `aggregateRating` dans le schéma, et c'est volontaire : Google ignore les avis qu'un site publie sur lui-même.
- **Filtrage des avis :** aucun. Le site ne trie pas les clients avant de les envoyer vers Google, ce qui est la bonne pratique.

## 6. Cohérence NAP

| Source | Nom | Adresse | Téléphone |
|---|---|---|---|
| Pages du site (pied de page, contact) | La Fabrique du Code | Non affichée (Somme) | 07 67 26 53 66, lien `tel:+33767265366` |
| JSON-LD | La Fabrique du Code | `addressRegion: Somme` | +33767265366 |
| Fiche Google | La fabrique du code | Masquée | Non vérifié |
| Mentions légales | Nom et adresse complète | 80360 Guillemont | Voulu par toi |

Seul écart : la casse du nom sur la fiche Google. Pense à vérifier que le numéro de la fiche est bien le même.

## 7. Annuaires

Recherches sur Pages Jaunes, societe.com, Pappers et l'annuaire des entreprises : **aucun résultat sous le nom « La Fabrique du Code »**. L'entreprise est probablement enregistrée sous ton nom (entreprise individuelle). Le nom commercial n'est donc relié à rien dans les registres publics.

| Annuaire | État | Pourquoi c'est utile |
|---|---|---|
| Bing Places | Non trouvé | Alimente ChatGPT, Copilot et Alexa |
| Apple Business Connect | Non trouvé | Plans et Siri sur iPhone |
| Pages Jaunes | Non trouvé | Le plus gros annuaire français |
| Annuaire de la CMA ou CCI Amiens-Picardie | Non trouvé | Lien local de confiance |
| LinkedIn (page entreprise) | Non trouvé | Souvent repris par les assistants IA |
| Malt, Codeur | Non trouvé | Ce sont eux qui sortent sur « développeur Amiens » |

## 8. Schéma local

`ProfessionalService` est présent, valide, avec `name`, `telephone`, `email`, `url`, `logo`, `image`, `address` (région seulement), `areaServed`, `founder` et `sameAs` vers la fiche Google.

Manquent :
- `openingHoursSpecification`, si tu as des horaires fixes ;
- `geo` : inutile, et même déconseillé, puisque l'adresse est masquée ;
- `priceRange`, seulement si tu décides d'afficher des prix ;
- les URL des annuaires dans `sameAs`, au fur et à mesure qu'ils sont créés.

## 9. Pages locales

Deux pages : `/creation-site-web/amiens` (264 mots) et `/creation-site-web/somme`.

**Test d'échange : échec.** En remplaçant « Amiens » par « Abbeville » dans la page Amiens, tout le texte reste vrai : « Présenter les quartiers ou communes que vous servez », « Horaires, prestations, accès et contact visibles »… Rien n'est propre à Amiens. Google traite ce genre de page comme une page satellite, et ça peut tirer tout le site vers le bas.

Or tu as du vrai contenu local :
- Les Photos de Cécile, photographe à **Amiens** (réservation des tirages, cartes cadeaux en ligne) ;
- Hypn’Odyssée, association à **Rivery**, à côté d'Amiens ;
- deux avis qui parlent de ces projets.

Ce sont deux études de cas amiénoises réelles. Avec elles, la page Amiens devient unique.

## 10. Les 10 actions prioritaires

**Critique**
1. **Réécrire la page Amiens avec les deux projets amiénois** (Les Photos de Cécile, Hypn’Odyssée) et leurs avis, ou bien la fusionner avec la page Somme et rediriger. *Code, je peux le faire.*
2. **Répondre à l'avis d'Hélène** et à tout avis sans réponse. *Toi, 5 minutes.*

**Élevé**
3. **Créer la fiche Bing Places**, en important directement la fiche Google. *Toi, 10 minutes.*
4. **Demander un avis à chaque client livré**, avec le lien direct de la fiche, jusqu'à dépasser 10 avis. Viser un avis toutes les 2 à 3 semaines plutôt que tous en même temps. *Toi.*
5. **Corriger la fiche Google** : nom « La Fabrique du Code », photo de couverture, rubrique Services, catégories secondaires. *Toi.*

**Moyen**
6. **Pages Jaunes et Apple Business Connect**, avec le même nom, le même téléphone et le lien vers le site. *Toi.*
7. **Page LinkedIn entreprise et profil Malt**, puis ajouter leurs URL dans `sameAs`. *Toi, puis moi pour le code.*
8. **Rendre la page Somme unique** de la même façon : citer les communes où tu as vraiment travaillé, et ajouter une FAQ locale (déplacement ou non, rendez-vous à distance). *Code.*

**Faible**
9. **Ajouter les horaires** sur la page contact et dans le schéma, s'ils sont fixes. *Code, quand tu me les donnes.*
10. **Obtenir des liens locaux** : crédit « Site réalisé par La Fabrique du Code » sur les sites clients, adhésion à la CCI Amiens-Picardie ou à un réseau d'entrepreneurs local. *Toi.*

## 11. Limites de cette analyse

Je n'ai pas pu mesurer :
- les positions réelles dans le pack local Google, ville par ville (il faudrait un suivi en grille géographique, comme Local Falcon ou BrightLocal) ;
- les statistiques de la fiche Google (vues, appels, clics) : seulement dans ton compte Business Profile ;
- l'autorité du domaine et les liens entrants complets (Ahrefs, Semrush) ;
- les catégories secondaires, les horaires et le téléphone de la fiche Google : non visibles sur les captures.

## Sources

- [Pappers](https://www.pappers.fr/entreprise/481705176)
- [societe.com, entreprises de la Somme](https://www.societe.com/entreprises/somme-80)
- [lafabriquedunet.fr](https://www.lafabriquedunet.fr/agences/agence/les-entrecodeurs)
