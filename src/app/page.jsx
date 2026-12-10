import {
  ActionLink,
  CheckList,
  CTABand,
  OfferList,
  SectionIntro,
} from "@/components/Marketing";
import { contactHref, SITE_URL } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: {
    absolute: "Créateur de sites web dans la Somme | La Fabrique du Code",
  },
  description:
    "Gérald François crée des sites web sur mesure pour les artisans, commerçants, indépendants et PME de la Somme. Un seul interlocuteur et un devis personnalisé.",
  alternates: { canonical: SITE_URL },
};

const work = [
  {
    title: "Institution du Sacré-Cœur",
    text: "Réalisé pour une école et un collège · Breteuil",
    image:
      "https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636417/site_sacre_coeur_wflhdg.jpg",
    url: "https://www.sacrecoeur-breteuil.fr/",
  },
  {
    title: "Les Photos de Cécile",
    text: "Réalisé pour une photographe · Amiens",
    image:
      "https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636416/site_1_i64sv4.jpg",
    url: "https://lesphotosdececile.fr/",
  },
  {
    title: "Maison JLA",
    text: "Réalisé pour une boutique de bijoux en ligne",
    image:
      "https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636416/site_maison_jla_a0p4hr.jpg",
    url: "https://maisonjla.fr/",
  },
];

// Extraits exacts d'avis Google (fiche La Fabrique du Code), coupés seulement aux « […] ».
const reviews = [
  {
    name: "Cécile D.",
    project: "Les Photos de Cécile, photographe",
    text: "J’avais une idée bien précise de ce que je souhaitais, et Gérald a parfaitement su la comprendre et la retranscrire sur le site, exactement comme je l’avais imaginé. […] Un vrai gain de temps pour moi et une expérience beaucoup plus simple pour mes clients.",
  },
  {
    name: "Julia T.",
    project: "Maison JLA, bijoux en ligne",
    text: "J’ai apprécié le fait qu’il prenne vraiment le temps d’écouter mes idées et de comprendre ce que je voulais. Le résultat est au-delà de ce que j’imaginais. Le site est professionnel, moderne, agréable à utiliser et surtout, il me ressemble vraiment.",
  },
  {
    name: "Hélène G.",
    project: "Hypn’Odyssée, association",
    text: "Il a été rapide, à l’écoute et a tout de suite compris ce que je voulais. Il a su retranscrire l’esprit et les valeurs de notre association, et je suis vraiment ravie du résultat.",
  },
];

const GOOGLE_REVIEWS_URL = "https://www.google.com/search?kgmid=/g/11ms2l124y";

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div>
            <h1 className="display">
              Votre site web, <em>fabriqué sur mesure</em>
            </h1>
            <p className="lead">
              Je suis Gérald. Je crée des sites web pour les artisans,
              commerçants, indépendants et PME de la Somme. Des sites clairs,
              rapides et à votre image, pour que vos clients vous trouvent et
              vous contactent. Et si vos journées se perdent en paperasse,
              j&apos;automatise ce qui peut l&apos;être.
            </p>
            <div className="btn-row">
              <ActionLink href={contactHref("", "accueil-hero")}>
                Parler de mon projet
              </ActionLink>
              <span className="hero-contact">
                ou appelez le <a href="tel:+33767265366">07 67 26 53 66</a>
              </span>
            </div>
          </div>
          <figure className="hero-shot">
            <div className="work-image">
              <Image
                src="https://res.cloudinary.com/dlnbsf2ed/image/upload/v1793636416/site_1_i64sv4.jpg"
                alt="Page d'accueil du site Les Photos de Cécile"
                fill
                sizes="(max-width: 800px) 100vw, 520px"
                priority
              />
            </div>
            <figcaption>
              Les Photos de Cécile
              <span>Réalisé pour une photographe · Amiens</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-ink">
        <div className="container">
          <SectionIntro title="Ce que je fais pour vous">
            Le site web d&apos;abord. Les automatisations et l&apos;IA quand
            elles vous font vraiment gagner du temps.
          </SectionIntro>
          <OfferList />
          <p className="offer-note">
            Vous hésitez ?{" "}
            <Link className="text-link" href="/services">
              Comparez les offres
            </Link>{" "}
            ou demandez un{" "}
            <Link className="text-link" href="/diagnostic-ia">
              diagnostic gratuit
            </Link>{" "}
            de 20 à 30 minutes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro title="Quelques sites que j'ai fabriqués">
            Ils sont en ligne, vous pouvez les visiter.
          </SectionIntro>
          <div className="home-work">
            {work.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="work-image">
                  <Image
                    src={item.image}
                    alt={"Page d'accueil du site " + item.title}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 800px) 50vw, 360px"
                  />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </a>
            ))}
          </div>
          <p className="offer-note">
            <Link className="text-link" href="/realisations">
              Voir toutes les réalisations
            </Link>
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionIntro title="Ce qu'en disent mes clients">
            Des avis laissés sur ma fiche Google, notée 5,0 sur 5.
          </SectionIntro>
          <div className="reviews">
            {reviews.map((review) => (
              <figure className="review" key={review.name}>
                <blockquote>
                  <p>{review.text}</p>
                </blockquote>
                <figcaption>
                  {review.name}
                  <span>{review.project}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="offer-note">
            <a
              className="text-link"
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Lire tous les avis sur Google
            </a>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="h2">
              Un seul interlocuteur, du premier appel à la mise en ligne
            </h2>
            <p className="lead">
              Je travaille seul et directement avec vous : la personne qui vous
              écoute est celle qui construit votre site. Je suis basé dans la
              Somme, autour d&apos;Amiens, et j&apos;accompagne aussi des
              entreprises partout en France.
            </p>
            <Link className="inline-link" href="/a-propos">
              En savoir plus sur moi
            </Link>
          </div>
          <CheckList
            items={[
              "Un devis clair après un premier échange",
              "L'hébergement géré dans les offres web",
              "Des petites corrections incluses après la mise en ligne",
              "Une prise en main et une documentation à la livraison",
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CTABand source="accueil-bas" />
        </div>
      </section>
    </>
  );
}
