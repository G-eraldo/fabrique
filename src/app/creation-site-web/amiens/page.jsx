/* eslint-disable react/no-unescaped-entities */
import {
  ActionLink,
  CTABand,
  FAQ,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/site";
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
        title="Création de sites web sur mesure à Amiens"
        actions={
          <ActionLink href={contactHref("site-web", "web-amiens")}>
            Demander un devis pour mon site
          </ActionLink>
        }
      >
        Je suis Gérald François. Je crée des sites vitrines et des boutiques
        en ligne pour les artisans, commerces, indépendants et associations
        d'Amiens et des environs. Je m'occupe de la conception, de la mise en
        ligne et de l'hébergement.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Deux sites réalisés à Amiens et Rivery" />
          <div className="work-grid">
            <article className="work-card">
              <div className="work-body">
                <h3>Les Photos de Cécile, photographe à Amiens</h3>
                <p>
                  Le site réunit son portfolio et les tarifs de ses séances.
                  Ses clients peuvent aussi commander un tirage ou personnaliser
                  et payer un bon cadeau en ligne.
                </p>
                <a className="inline-link" href="https://lesphotosdececile.fr/">
                  Visiter Les Photos de Cécile
                </a>
              </div>
            </article>
            <article className="work-card">
              <div className="work-body">
                <h3>Hypn’Odyssée Bien naître, association à Rivery</h3>
                <p>
                  Le site présente les ateliers parents-bébés et
                  l'accompagnement à l'allaitement. Les familles peuvent
                  consulter les prestations, trouver les coordonnées de
                  l'association et demander la date du prochain Café Bien naître.
                </p>
                <a className="inline-link" href="https://hypnodyssee.fr/">
                  Visiter Hypn’Odyssée Bien naître
                </a>
              </div>
            </article>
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
          <h2 className="h2">Ce que je prépare avec vous</h2>
          <p>
            On part de ce que vos clients cherchent avant de vous appeler.
            Pour un artisan, ce sont souvent les communes desservies, les
            types de travaux et la demande de devis. Pour un commerce, ce
            sont les produits, les horaires et les modalités de retrait.
            Je construis le site autour de ces informations.
          </p>
          <p>
            Le site est adapté au téléphone et je vous montre comment
            l'utiliser après la mise en ligne. Le devis précise les pages,
            les fonctions et les conditions d'hébergement. La maintenance
            et les petites corrections sont définies au contrat.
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
      <section className="section-tight">
        <div className="container">
          <CTABand
            title="Parlons de votre projet à Amiens"
            service="site-web"
            source="web-amiens-bas"
          />
        </div>
      </section>
    </>
  );
}
