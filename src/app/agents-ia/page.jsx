import {
  ActionLink,
  CTABand,
  FAQ,
  InfoCards,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/site";
import Link from "next/link";

export const metadata = pageMetadata(
  "Assistants IA pour les professionnels",
  "Ce qu'un assistant IA peut préparer pour votre entreprise, ses limites et les validations à prévoir. Découvrez les offres Hermes de La Fabrique du Code.",
  "/agents-ia",
);

export default function AgentsIAPage() {
  return (
    <>
      <PageHero
        title="Un assistant IA qui prépare le travail. Vous gardez la décision"
        actions={
          <>
            <ActionLink href={contactHref("agent-ia", "agents-ia-hero")}>
              Parler de mon projet
            </ActionLink>
            <Link className="text-link" href="/agents-ia/hermes">
              Voir les offres Hermes
            </Link>
          </>
        }
      >
        Un assistant peut lire vos messages, les trier, résumer une demande ou
        préparer une réponse. Nous décidons ensemble de ce qu&apos;il a le droit
        de faire, et de ce qui doit passer par vous.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Ce qu'un assistant peut faire pour vous" />
          <InfoCards
            items={[
              {
                title: "Répondre aux questions courantes",
                text: "Horaires, prestations, délais : il répond à partir des informations que vous lui donnez.",
              },
              {
                title: "Préparer vos réponses",
                text: "Il résume une demande et rédige un brouillon. Vous relisez, corrigez et envoyez.",
              },
              {
                title: "Trier et transmettre",
                text: "Il range les messages par type et prévient la bonne personne quand c'est urgent.",
              },
            ]}
          />
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <h2 className="h2">L&apos;IA propose. Vous décidez</h2>
            <p className="lead">
              L&apos;assistant n&apos;a accès qu&apos;à ce dont il a besoin, et
              vous pouvez lui retirer ces accès à tout moment. Un envoi
              important, une suppression ou une décision financière passent
              toujours par vous.
            </p>
            <Link
              className="inline-link"
              href="/guides/agent-ia-ou-automatisation"
            >
              Lire le guide : agent IA ou automatisation ?
            </Link>
          </div>
          <FAQ
            items={[
              [
                "Un assistant IA peut-il agir seul ?",
                "Pour des tâches simples et limitées, oui. Pour tout ce qui est sensible, il prépare et vous validez.",
              ],
              [
                "Avec quels outils fonctionne-t-il ?",
                "Cela dépend de vos logiciels. Je vérifie chaque connexion avant de vous la proposer.",
              ],
              [
                "Qui paie l'IA et l'hébergement ?",
                "Cela dépend de l'installation choisie : sur vos serveurs ou hébergé par moi. Les coûts sont détaillés dans le devis.",
              ],
            ]}
          />
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <CTABand
            title="Une tâche que l'IA pourrait vous enlever ?"
            description="Décrivez-la en quelques lignes. Je vous dis honnêtement si un assistant est utile, ou si une solution plus simple suffit."
            service="agent-ia"
            source="agents-ia-bas"
          />
        </div>
      </section>
    </>
  );
}
