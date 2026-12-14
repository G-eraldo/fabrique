import JsonLd, { author } from "@/components/JsonLd";
import { PageHero, SectionIntro } from "@/components/Marketing";
import Project from "@/components/Project";
import { projects, reviews, reviewsUrl } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMetadata(
  "Réalisations de sites web",
  "Portfolio de Gérald François. Explorez les sites web créés pour une photographe à Amiens, une association à Rivery, une école et une boutique de bijoux.",
  "/realisations",
);

const demos = [
  {
    title: "Restaurant",
    description:
      "La carte, les informations pratiques et les moyens de contact dès l’accueil.",
    image: "/projets/restaurant.webp",
  },
  {
    title: "Pizzeria",
    description: "Une sélection de pizzas et un accès direct à la commande.",
    image: "/projets/pizzeria.webp",
  },
];

export default function RealisationsPage() {
  return (
    <>
      <PageHero title="Sites réalisés">
        Quatre sites internet créés par Gérald François chez La Fabrique du
        Code. Chaque capture ouvre le site du client. Ses mentions légales
        précisent le rôle du studio.
      </PageHero>
      <section className="section-tight section-white" id="sites-clients">
        <div className="container">
          <h2 className="sr-only">Sites clients</h2>
          <div className="work-grid">
            {projects.map((item, index) => (
              <Project
                key={item.id}
                item={item}
                preload={index === 0}
                showCredit
              />
            ))}
          </div>
          <p className="offer-note">
            <Link className="text-link" href="/creation-site-web/amiens">
              Les projets de Cécile et d’Hypn’Odyssée à Amiens et Rivery
            </Link>
          </p>
        </div>
      </section>
      <JsonLd
        data={{
          "@type": "CollectionPage",
          url: SITE_URL + "/realisations",
          name: "Sites réalisés par La Fabrique du Code",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "WebSite",
                name: project.title,
                url: project.url,
                image: SITE_URL + project.image,
                description: project.description,
                creator: { "@id": author["@id"] },
              },
            })),
          },
        }}
      />
      <section className="section" id="avis">
        <div className="container">
          <SectionIntro title="Les retours de Cécile, Julia et Hélène" />
          <div className="info-grid">
            {reviews.map(({ name, project, text }) => (
              <figure className="review" key={name}>
                <blockquote>« {text} »</blockquote>
                <figcaption>
                  {name} · {project}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="offer-note">
            <a
              className="text-link"
              href={reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Lire les avis sur Google
            </a>
          </p>
        </div>
      </section>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Maquettes pour la restauration">
            Deux exemples fictifs pour imaginer le{" "}
            <Link className="text-link" href="/solutions-metiers/restaurants">
              site de votre restaurant
            </Link>
            .
          </SectionIntro>
          <div className="work-grid">
            {demos.map(({ title, image, description }) => (
              <article className="work-card" key={title}>
                <div className="work-image demo-image">
                  <Image
                    src={image}
                    alt={"Maquette du site " + title}
                    fill
                    sizes="(max-width: 760px) 90vw, 43vw"
                  />
                </div>
                <div className="work-body">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
