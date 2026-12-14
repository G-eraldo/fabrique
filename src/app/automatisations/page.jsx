import AutomationDemo from "@/components/AutomationDemo";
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
  "Automatisation n8n pour professionnels",
  "Suivez une demande de devis du formulaire au tableau de suivi. Gérald François relie vos outils avec n8n et automatise vos rappels et relances.",
  "/automatisations",
);

export default function AutomatisationsPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Automatisation <em>avec n8n</em>
          </>
        }
        trail={[
          ["Expertises", "/services"],
          ["Automatisations", "/automatisations"],
        ]}
        actions={
          <>
            <ActionLink href={contactHref("automatisation", "n8n-hero")}>
              Décrire ma tâche
            </ActionLink>
            <Link className="text-link" href="/diagnostic-ia">
              Demander un diagnostic gratuit
            </Link>
          </>
        }
      >
        Une demande de devis arrive par e-mail. Elle peut rejoindre votre
        tableau de suivi sans que vous ayez à la recopier. Je vérifie la
        compatibilité de vos logiciels, puis je les relie avec n8n.
      </PageHero>
      <section className="section section-white">
        <div className="container">
          <h2 className="sr-only">Suivre une demande de devis</h2>
          <AutomationDemo />
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <SectionIntro title="Avant de vous passer la main" />
          <InfoCards
            items={[
              {
                title: "Une automatisation testée",
                text: "Je vérifie ce qui se passe si le client envoie deux fois sa demande ou si votre tableur est indisponible.",
              },
              {
                title: "Une explication claire",
                text: "Vous savez ce qui se passe, quand, et quoi faire si quelque chose bloque.",
              },
              {
                title: "Une maintenance définie",
                text: "Si j'héberge l'automatisation, la maintenance est comprise dans le contrat. Sur vos serveurs, elle est en option.",
              },
            ]}
          />
        </div>
      </section>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Questions fréquentes" />
          <FAQ
            items={[
              [
                "Peut-on connecter n'importe quel logiciel ?",
                "Non. Il faut que le logiciel le permette (on parle d'API). Je vérifie vos outils avant de vous confirmer que c'est faisable.",
              ],
              [
                "Que se passe-t-il si une automatisation échoue ?",
                "Je prévois une alerte ou une reprise selon l'importance de la tâche, pour qu'une erreur ne passe pas inaperçue.",
              ],
              [
                "Des messages partent-ils sans que je les voie ?",
                "Seulement si vous le décidez. Pour un envoi important, je prévois une validation de votre part.",
              ],
            ]}
          />
          <p className="offer-note">
            <Link className="text-link" href="/guides/que-peut-automatiser-n8n">
              Quelles tâches peut-on automatiser avec n8n ?
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
