import {
  ActionLink,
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
        title={
          <>
            Un assistant IA pour <em>vos messages</em>
          </>
        }
        trail={[
          ["Expertises", "/services"],
          ["Assistants IA", "/agents-ia"],
        ]}
        actions={
          <>
            <ActionLink href={contactHref("agent-ia", "agents-ia-hero")}>
              Décrire une tâche
            </ActionLink>
            <Link className="text-link" href="/agents-ia/hermes">
              Voir les offres Hermes
            </Link>
          </>
        }
      >
        Un client vous renvoie un fil de quinze messages et demande où en est
        son dossier. L’assistant peut en extraire les dernières décisions et
        préparer une réponse que vous relisez avant l’envoi.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Dans votre boîte de réception" />
          <InfoCards
            items={[
              {
                title: "Répondre aux questions courantes",
                text: "Pour renseigner un client sur vos horaires ou vos délais, il s’appuie sur les informations que vous lui donnez.",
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
            <h2 className="h2">Qui valide les réponses ?</h2>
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
              Agent IA ou automatisation, que choisir ?
            </Link>
            <p className="offer-note">
              <Link
                className="inline-link"
                href="/guides/cadrer-assistant-ia-entreprise"
              >
                Définir les permissions de votre assistant IA
              </Link>
            </p>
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
    </>
  );
}
