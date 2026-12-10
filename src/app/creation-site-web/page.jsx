import {
  ActionLink,
  CheckList,
  CTABand,
  FAQ,
  InfoCards,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/site";
import Image from "next/image";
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
    "Je construis une base propre pour le référencement : structure, titres, vitesse, version mobile. Personne ne peut garantir une position dans Google.",
  ],
];

export default function CreationSiteWebPage() {
  return (
    <>
      <PageHero
        title="Création de site web : clair, rapide et pensé pour le téléphone"
        actions={
          <ActionLink href={contactHref("site-web", "page-web-hero")}>
            Demander un devis
          </ActionLink>
        }
      >
        Site vitrine, boutique en ligne ou outil sur mesure : je m&apos;occupe
        de la conception, du développement, de la mise en ligne et de
        l&apos;hébergement. Vous avez un seul interlocuteur du début à la fin.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Trois types de sites">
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
      <section className="section">
        <div className="container split">
          <div>
            <h2 className="h2">Ce qui est compris</h2>
            <CheckList
              items={[
                "Un premier échange pour définir vos objectifs et vos contenus",
                "Le design et le développement, adaptés au téléphone",
                "Les bases du référencement : titres, structure, vitesse",
                "La mise en ligne et l'hébergement",
                "Les petites corrections après la mise en ligne, dans une limite fixée au contrat",
                "Le support par e-mail, avec une première réponse sous deux jours ouvrés",
              ]}
            />
            <ActionLink href={contactHref("site-web", "page-web-livrables")}>
              Parler de mon site
            </ActionLink>
          </div>
          <div className="work-card">
            <div className="work-image">
              <Image
                src="https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636416/site_1_i64sv4.jpg"
                alt="Page d'accueil du site Les Photos de Cécile"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
              />
            </div>
            <div className="work-body">
              <h3>Les Photos de Cécile</h3>
              <p>Site vitrine et portfolio d&apos;une photographe.</p>
              <a
                className="inline-link"
                href="https://lesphotosdececile.fr/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir le site
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Questions fréquentes" />
          <FAQ items={faq} />
          <p className="offer-note">
            Vous êtes à Amiens ?{" "}
            <Link className="text-link" href="/creation-site-web/amiens">
              Création de site à Amiens
            </Link>{" "}
            · Avant de demander un devis :{" "}
            <Link className="text-link" href="/guides/preparer-projet-site-web">
              préparer son projet de site
            </Link>
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <CTABand
            title="Parlons de votre site"
            description="Même si votre projet n'est pas encore très précis : décrivez-le en quelques lignes, je reviens vers vous pour en discuter."
            service="site-web"
            source="page-web-bas"
          />
        </div>
      </section>
    </>
  );
}
