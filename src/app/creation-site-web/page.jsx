import {
  ActionLink,
  CheckList,
  FAQ,
  InfoCards,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/site";
import Project from "@/components/Project";
import { projects } from "@/lib/projects";
import Link from "next/link";

export const metadata = pageMetadata(
  "Création de site vitrine et e-commerce",
  "Sites vitrines, e-commerce et développements web sur mesure pour les professionnels de la Somme et de toute la France. Devis personnalisé et accompagnement.",
  "/creation-site-web",
);

const faq = [
  [
    "Combien coûte un site ?",
    "Cela dépend du nombre de pages, des fonctionnalités et des contenus à préparer. Je vous envoie un devis détaillé après un premier échange.",
  ],
  [
    "Combien de temps faut-il pour créer un site ?",
    "Le délai dépend surtout des contenus et de vos validations. Je vous donne un calendrier avec le devis.",
  ],
  [
    "L'hébergement est-il compris ?",
    "Oui, j'héberge les sites que je crée. Les sauvegardes, le support et les coûts sont précisés dans le devis.",
  ],
  [
    "Puis-je modifier mon site après sa mise en ligne ?",
    "Les petites corrections sont incluses dans une limite fixée au contrat. Une nouvelle fonctionnalité ou une refonte fait l'objet d'un devis séparé.",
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
            Création de <em>sites web</em>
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
        Une personne découvre votre travail sur son téléphone. Peut-elle
        vérifier un tarif, demander un devis ou passer commande sans vous
        appeler ? Je conçois votre site autour de ces gestes.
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
          <SectionIntro title="Vitrine, boutique ou outil sur mesure ?">
            Le choix dépend de ce que vous vendez et de la façon dont vos
            clients vous contactent.
          </SectionIntro>
          <InfoCards
            items={[
              {
                title: "Site vitrine",
                text: "Présenter votre métier, vos prestations et vos réalisations, et recevoir des demandes de devis.",
              },
              {
                title: "Boutique en ligne",
                text: "Vendre vos produits avec un catalogue, un panier et le paiement en ligne.",
              },
              {
                title: "Outil sur mesure",
                text: "Un espace client, une réservation ou un outil interne quand une solution toute faite ne suffit pas.",
              },
            ]}
          />
        </div>
      </section>
      <section className="section-tight section-white">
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
    </>
  );
}
