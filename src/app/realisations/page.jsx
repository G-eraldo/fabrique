import { CTABand, PageHero, SectionIntro } from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMetadata(
  "Réalisations et démonstrations",
  "Découvrez des projets clients publiés et des démonstrations clairement identifiées de La Fabrique du Code.",
  "/realisations",
);

const clients = [
  {
    title: "Institution du Sacré-Cœur",
    description:
      "Le site d'un établissement scolaire de Breteuil : école, collège, SEGPA et internat.",
    image:
      "https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636417/site_sacre_coeur_wflhdg.jpg",
    url: "https://www.sacrecoeur-breteuil.fr/",
  },
  {
    title: "Les Photos de Cécile",
    description:
      "La vitrine et le portfolio d'une photographe professionnelle à Amiens.",
    image:
      "https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636416/site_1_i64sv4.jpg",
    url: "https://lesphotosdececile.fr/",
  },
  {
    title: "Maison JLA",
    description:
      "Une boutique en ligne de bijoux fantaisie, avec catalogue et paiement.",
    image:
      "https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636416/site_maison_jla_a0p4hr.jpg",
    url: "https://maisonjla.fr/",
  },
  {
    title: "Hypn’Odyssée Bien naître",
    description:
      "Le site de l’association présente ses ateliers parents-bébés et son accompagnement à l’allaitement à Rivery, près d’Amiens.",
    image: "/hypnodyssee.webp",
    url: "https://hypnodyssee.fr/",
  },
];
const demos = [
  {
    title: "Restaurant",
    description:
      "Une page d'accueil avec la carte, les informations pratiques et les moyens de contact.",
    image:
      "https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636417/site_4_latymw.jpg",
  },
  {
    title: "Pizzeria",
    description: "Une page qui met en avant les pizzas et la commande.",
    image:
      "https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636417/site_3_dffpzj.png",
  },
];

function WorkCard({ item, demo = false }) {
  return (
    <article className="work-card">
      <div className="work-image">
        <Image
          src={item.image}
          alt={(demo ? "Maquette " : "Page d'accueil du site ") + item.title}
          fill
          sizes="(max-width: 560px) 100vw, 50vw"
        />
      </div>
      <div className="work-body">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {item.url && (
          <a
            className="inline-link"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir le site
          </a>
        )}
      </div>
    </article>
  );
}

export default function RealisationsPage() {
  return (
    <>
      <PageHero title="Réalisations">
        Des sites en ligne que vous pouvez visiter, et deux maquettes pour vous
        donner des idées.
      </PageHero>
      <section className="section-tight" id="sites-clients">
        <div className="container">
          <SectionIntro title="Sites clients">
            Retrouvez les projets des Photos de Cécile et d’Hypn’Odyssée
            sur la page{" "}
            <Link className="inline-link" href="/creation-site-web/amiens">
              création de site web à Amiens
            </Link>
            .
          </SectionIntro>
          <div className="work-grid">
            {clients.map((item) => (
              <WorkCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Maquettes">
            Ces pages ont été créées pour l&apos;exemple. Elles ne
            correspondent pas à de vrais clients.
          </SectionIntro>
          <div className="work-grid">
            {demos.map((item) => (
              <WorkCard key={item.title} item={item} demo />
            ))}
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <CTABand
            title="Et votre site ?"
            service="site-web"
            source="realisations"
          />
        </div>
      </section>
    </>
  );
}
