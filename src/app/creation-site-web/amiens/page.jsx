/* eslint-disable react/no-unescaped-entities */
import {
  ActionLink,
  FAQ,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/site";
import Project from "@/components/Project";
import { projects } from "@/lib/projects";
import Link from "next/link";

export const metadata = pageMetadata(
  "Création de site web à Amiens",
  "Création de sites web sur mesure à Amiens pour artisans, commerces et associations. Découvrez deux projets à Amiens et Rivery et demandez un devis.",
  "/creation-site-web/amiens",
);

const faq = [
  [
    "Combien coûte la création d'un site web à Amiens ?",
    "Le devis dépend du nombre de pages, des contenus à préparer et des fonctions utiles, comme le paiement ou la réservation. Après un premier échange, je détaille ce qui est compris dans la création et l'hébergement.",
  ],
  [
    "Intervenez-vous aussi autour d'Amiens ?",
    "Oui. Je travaille avec des professionnels et des associations à Amiens, dans les communes voisines comme Rivery et ailleurs dans la Somme. Nous pouvons aussi faire le point à distance.",
  ],
];

export default function AmiensPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Création de sites web <em>à Amiens</em>
          </>
        }
        trail={[
          ["Création web", "/creation-site-web"],
          ["Amiens", "/creation-site-web/amiens"],
        ]}
        actions={
          <ActionLink href={contactHref("site-web", "web-amiens")}>
            Demander un devis pour mon site
          </ActionLink>
        }
      >
        Vous cherchez un développeur freelance à Amiens ou dans les environs ?
        Je suis Gérald François, fondateur de La Fabrique du Code à Guillemont.
        J’ai créé le site de la photographe Les Photos de Cécile à Amiens et
        celui de l’association Hypn’Odyssée à Rivery.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Deux sites réalisés à Amiens et Rivery" />
          <div className="work-grid">
            {projects
              .filter(({ id }) => id === "cecile" || id === "hypnodyssee")
              .map((item) => (
                <Project key={item.id} item={item} />
              ))}
          </div>
          <p className="offer-note">
            <Link className="inline-link" href="/realisations#sites-clients">
              Voir les autres sites clients
            </Link>
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose-section">
          <h2 className="h2">Offrir une séance photo à Amiens</h2>
          <p>
            Pour Les Photos de Cécile, il fallait aussi penser à la personne qui
            offre une séance. Elle n’a pas les mêmes questions que celle qui
            vient chercher ses tirages. Elle veut voir le style de la
            photographe, connaître les tarifs et pouvoir offrir un cadeau sans
            choisir la date à la place du destinataire.
          </p>
          <p>
            Le site réunit le portfolio et les tarifs. Depuis la rubrique dédiée
            aux cadeaux, on peut personnaliser un bon et le payer en ligne.
            Cécile résume l’effet sur son travail dans son{" "}
            <Link className="text-link" href="/realisations#avis">
              témoignage
            </Link>
            .
          </p>
          <h2 className="h2">Les ateliers d’Hypn’Odyssée à Rivery</h2>
          <p>
            Pour cette association, le site doit aider une famille à trouver un
            atelier parents-bébés ou un accompagnement à l’allaitement. Les
            parents peuvent lire les détails de chaque prestation et contacter
            l’équipe pour connaître la date du prochain Café Bien naître.
          </p>
          <h2 className="h2">Ce que je prépare avec vous</h2>
          <p>
            On part de ce que vos clients cherchent avant de vous appeler. Pour
            un artisan, ce sont souvent les communes desservies, les types de
            travaux et la demande de devis. Pour un commerce, ce sont les
            produits, les horaires et les modalités de retrait. Je construis le
            site autour de ces informations.
          </p>
          <p>
            Je conçois et j’héberge votre site vitrine ou votre boutique en
            ligne. Le devis précise les pages, les fonctions et les conditions
            d’hébergement. Pour évaluer deux propositions, vous pouvez{" "}
            <Link href="/guides/prix-site-internet#comparateur">
              comparer le coût des devis sur trois ans
            </Link>
            .
          </p>
          <p>
            <Link className="inline-link" href="/creation-site-web">
              Découvrir toute l'offre de création web
            </Link>
          </p>
        </div>
      </section>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Questions sur votre projet de site web" />
          <FAQ items={faq} />
        </div>
      </section>
    </>
  );
}
