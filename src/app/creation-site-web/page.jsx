import {
  ActionLink,
  CheckList,
  FAQ,
  InfoCards,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import { contactHref, SITE_URL } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import Project from "@/components/Project";
import { projects } from "@/lib/projects";
import Link from "next/link";

export const metadata = pageMetadata(
  "Création de site internet sur mesure",
  "Gérald François, développeur freelance dans la Somme, crée et héberge votre site vitrine ou e-commerce partout en France. Consultez ses projets et demandez un devis.",
  "/creation-site-web",
);

const faq = [
  [
    "Combien coûte la création d’un site internet ?",
    "La Fabrique du Code travaille sur devis. Le nombre de pages, la préparation des textes et des photos, la réservation ou le paiement font varier le prix. Je précise le coût de la création et les frais d’hébergement pour que vous puissiez prévoir les dépenses après la mise en ligne.",
  ],
  [
    "Combien de temps faut-il pour créer un site ?",
    "Je joins un calendrier au devis. Si vous avez une date d’ouverture, indiquez-la dès le premier échange avec la liste des textes, photos et produits déjà prêts. Nous pourrons décider ce qui doit être en ligne ce jour-là et ce qui peut attendre.",
  ],
  [
    "Qui héberge le site et répond en cas de problème ?",
    "J’héberge les sites que je crée. Le devis précise le coût, les sauvegardes et les conditions du support. Pour une demande par e-mail, je vous donne une première réponse sous deux jours ouvrés.",
  ],
  [
    "Puis-je modifier mon site après sa mise en ligne ?",
    "Les petites corrections sont incluses dans une limite fixée au contrat. Une nouvelle fonctionnalité ou une refonte fait l’objet d’un devis séparé.",
  ],
  [
    "Mon site sera-t-il bien placé sur Google ?",
    "Je travaille la structure des pages, les titres et la vitesse sur mobile. Votre visibilité dépend aussi de la concurrence et des recherches de vos clients. Je ne garantis aucune position.",
  ],
];

export default function CreationSiteWebPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Création de <em>site internet</em> sur mesure
          </>
        }
        trail={[
          ["Expertises", "/services"],
          ["Création web", "/creation-site-web"],
        ]}
        actions={
          <ActionLink href={contactHref("site-web", "page-web-hero")}>
            Demander un devis
          </ActionLink>
        }
      >
        La Fabrique du Code est le studio de Gérald François, développeur web
        indépendant dans la Somme. Je crée et j’héberge des sites vitrines et
        des boutiques en ligne pour les artisans, commerçants, indépendants et
        associations, à Amiens et à distance partout en France.
      </PageHero>
      <section className="section section-white">
        <div className="container split">
          <div>
            <h2 className="h2">Du premier croquis à la mise en ligne</h2>
            <CheckList
              items={[
                "Un premier échange pour définir vos objectifs et vos contenus",
                "Le design et le développement, adaptés au téléphone",
                "Des pages rapides avec des titres et une structure adaptés au référencement",
                "La mise en ligne et l'hébergement",
                "Les petites corrections après la mise en ligne, dans une limite fixée au contrat",
                "Le support par e-mail, avec une première réponse sous deux jours ouvrés",
              ]}
            />
            <ActionLink href={contactHref("site-web", "page-web-livrables")}>
              Décrire mon projet
            </ActionLink>
          </div>
          <Project
            preload
            item={projects.find((item) => item.id === "cecile")}
          />
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <SectionIntro title="Site vitrine, boutique ou portfolio ?">
            Que doit pouvoir faire votre client depuis son téléphone ? Voici
            trois exemples tirés de sites que j’ai réalisés.
          </SectionIntro>
          <InfoCards
            items={[
              {
                title: "Site vitrine",
                text: (
                  <>
                    Pour présenter vos prestations et recevoir des demandes, un
                    site vitrine suffit souvent. Chez{" "}
                    <Link
                      className="text-link"
                      href="/realisations#hypnodyssee"
                    >
                      Hypn’Odyssée à Rivery
                    </Link>
                    , les familles consultent les ateliers puis contactent
                    l’association pour la prochaine date.
                  </>
                ),
              },
              {
                title: "Boutique en ligne",
                text: (
                  <>
                    Si le client choisit et paie un produit en ligne, il faut
                    prévoir le catalogue, le panier et la livraison. Pour{" "}
                    <Link className="text-link" href="/realisations#maison-jla">
                      Maison JLA
                    </Link>
                    , j’ai relié les collections de bijoux aux fiches produits
                    et au paiement.
                  </>
                ),
              },
              {
                title: "Portfolio avec vente en ligne",
                text: (
                  <>
                    Votre activité peut réunir les deux besoins. Sur{" "}
                    <Link
                      className="text-link"
                      href="/creation-site-web/amiens"
                    >
                      Les Photos de Cécile à Amiens
                    </Link>
                    , on peut parcourir les galeries, commander des tirages ou
                    offrir une séance sans en fixer la date.
                  </>
                ),
              },
            ]}
          />
        </div>
      </section>
      <section className="section-tight section-white">
        <div className="container split">
          <div>
            <h2 className="h2">Que demander pour obtenir un devis précis ?</h2>
            <Link
              className="inline-link"
              href="/guides/qui-peut-creer-mon-site-internet"
            >
              Choisir entre un freelance, une agence et un outil en ligne
            </Link>
          </div>
          <div className="prose-section">
            <p>
              Décrivez une demande que vous recevez souvent. Pour un{" "}
              <Link href="/solutions-metiers/artisans">artisan</Link>, « je veux
              savoir où se trouve le chantier et quelle surface est à peindre »
              me permet de prévoir les champs du formulaire et le contenu du
              message que vous recevrez.
            </p>
            <p>
              Pour un{" "}
              <Link href="/solutions-metiers/restaurants">restaurant</Link>, la
              différence entre « recevoir une demande de table » et « confirmer
              la réservation immédiatement » change le devis. Dans le second
              cas, il faut vérifier les disponibilités dans votre logiciel avant
              de répondre au client.
            </p>
            <p>
              Précisez aussi qui fournira les textes et les photos. Pour
              comparer les propositions, additionnez la création, le nom de
              domaine, l’hébergement et le suivi sur une même durée.
            </p>
            <Link href="/guides/prix-site-internet">
              Voir les repères de prix et comparer deux devis sur trois ans
            </Link>
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <SectionIntro title="Questions fréquentes" />
          <FAQ items={faq} />
          <p className="offer-note">
            <Link className="text-link" href="/creation-site-web/amiens">
              Création de site à Amiens
            </Link>{" "}
            ·{" "}
            <Link className="text-link" href="/guides/preparer-projet-site-web">
              Préparer votre projet de site
            </Link>
          </p>
        </div>
      </section>
      <JsonLd
        data={{
          "@type": "WebPage",
          url: SITE_URL + "/creation-site-web",
          name: "Création de site internet sur mesure",
          mainEntity: { "@id": SITE_URL + "/creation-site-web#service" },
          isPartOf: { "@id": SITE_URL + "/#site" },
        }}
      />
    </>
  );
}
