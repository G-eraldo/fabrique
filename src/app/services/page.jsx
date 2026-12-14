import { PageHero } from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata(
  "Sites web, automatisation et IA",
  "Découvrez les expertises de Gérald François dans la Somme. Création de sites vitrines et e-commerce, automatisation avec n8n et assistants IA Hermes.",
  "/services",
);

const options = [
  {
    title: "Création de sites web",
    description:
      "Pour Cécile, photographe à Amiens, le portfolio ne représentait qu’une partie du projet. Ses clients voulaient aussi commander des tirages ou offrir une séance. Ils peuvent aujourd’hui le faire depuis son site.",
    href: "/creation-site-web",
    label: "Sites vitrines et boutiques en ligne",
  },
  {
    title: "Automatisation avec n8n",
    description:
      "Vous recopiez les demandes de devis dans un tableur avant de rappeler vos clients ? Je peux relier le formulaire à votre tableau et prévoir une alerte pour chaque nouvelle demande.",
    href: "/automatisations",
    label: "Suivre une demande de devis en trois étapes",
  },
  {
    title: "Assistants IA",
    description:
      "Certains messages demandent un peu de lecture avant de répondre. Un assistant peut résumer les échanges précédents et préparer un brouillon à partir de vos consignes. Vous gardez la main sur l’envoi.",
    href: "/agents-ia",
    label: "Choisir les tâches à confier à un assistant",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Les expertises du studio">
        Je crée votre site et je peux aussi le relier aux outils que vous
        utilisez pour gérer les commandes, les rendez-vous ou les devis.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <h2 className="sr-only">Les prestations de La Fabrique du Code</h2>
          <div className="case-grid">
            {options.map(({ title, description, href, label }) => (
              <article className="case-card" key={href}>
                <h3>{title}</h3>
                <div>
                  <p>{description}</p>
                  <Link className="inline-link" href={href}>
                    {label}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <h2 className="h2">Par où commencer ?</h2>
            <Link href="/solutions-metiers" className="inline-link">
              Exemples pour les artisans et les restaurants
            </Link>
          </div>
          <div className="prose-section">
            <p>
              Montrez-moi la dernière demande que vous avez reçue, en masquant
              les coordonnées du client. Qu’avez-vous dû chercher, recopier ou
              demander avant de lui répondre ?
            </p>
            <p>
              On peut examiner ensemble ces étapes en 20 à 30 minutes. Après
              l’échange, je vous envoie deux ou trois pistes par e-mail.
            </p>
            <Link className="inline-link" href="/diagnostic-ia">
              Demander un diagnostic gratuit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
