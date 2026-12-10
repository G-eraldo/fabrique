import {
  CTABand,
  InfoCards,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata(
  "Comparer les offres web, automatisation et IA",
  "Site web, automatisation n8n ou assistant IA Hermes : comparez les offres selon vos besoins et choisissez par quoi commencer.",
  "/services",
);

const options = [
  {
    title: "Mieux présenter votre activité ou vendre en ligne",
    description:
      "Commencez par un site web si vos clients peinent à trouver vos prestations, à demander un devis ou à commander. Le choix entre un site vitrine et une boutique dépend de ce qu'ils doivent pouvoir faire en ligne.",
    href: "/creation-site-web",
    label: "Voir l'offre de création web",
  },
  {
    title: "Gagner du temps sur une tâche répétitive",
    description:
      "Choisissez une automatisation si les étapes sont prévisibles. Par exemple, lorsqu'un devis est accepté, le workflow peut mettre à jour le suivi et prévenir l'équipe. Je vérifie d'abord que vos logiciels peuvent échanger ces informations.",
    href: "/automatisations",
    label: "Voir l'offre d'automatisation n8n",
  },
  {
    title: "Traiter des messages qui varient d'un client à l'autre",
    description:
      "Un assistant IA peut préparer une réponse lorsque chaque demande appelle des précisions différentes. Avec Hermes, nous fixons les informations auxquelles il accède et les actions que vous validez.",
    href: "/agents-ia/hermes",
    label: "Découvrir l'assistant IA Hermes",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Site web, automatisation ou assistant IA ?">
        Comparez les trois options selon votre objectif et les tâches qui
        prennent du temps à votre équipe.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Quel besoin traiter en premier ?" />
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
        <div className="container">
          <SectionIntro title="Comment se passe un projet">
            Vous savez ce qui sera livré avant que je commence.
          </SectionIntro>
          <InfoCards
            items={[
              {
                title: "On en parle",
                text: "Votre activité, vos clients, vos outils actuels. Je vous propose ensuite une solution et un devis.",
              },
              {
                title: "Je construis et je teste",
                text: "Vous suivez l'avancement et validez les étapes importantes avant la mise en ligne.",
              },
              {
                title: "Je vous transmets",
                text: "Mise en ligne, prise en main et documentation. Le support et la maintenance sont écrits dans le contrat.",
              },
            ]}
          />
        </div>
      </section>
      <section className="section section-white">
        <div className="container prose-section">
          <h2 className="h2">Si vous avez plusieurs besoins</h2>
          <p>
            Un site peut recueillir les demandes de devis, puis une
            automatisation peut les enregistrer dans votre outil de suivi. Si
            leur contenu varie beaucoup, un assistant peut ensuite en préparer
            un résumé. Vous pouvez commencer par une seule étape.
          </p>
          <p>
            Si vous hésitez sur la première étape, le{" "}
            <Link href="/diagnostic-ia">diagnostic gratuit</Link> dure 20 à 30
            minutes. Nous passons en revue vos outils et je vous envoie des
            pistes par e-mail.
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <CTABand source="services" />
        </div>
      </section>
    </>
  );
}
