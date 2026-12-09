import AutomationDemo from "@/components/AutomationDemo";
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
  "Automatisation n8n pour professionnels",
  "Automatisations n8n pour ranger vos demandes, envoyer les relances et relier vos outils. Moins de copier-coller, plus de temps pour votre métier.",
  "/automatisations",
);

const cases = [
  {
    title: "Les demandes de devis",
    before:
      "Une demande arrive par le formulaire ou par e-mail, puis attend dans la boîte de réception ou doit être recopiée à la main.",
    after:
      "Elle est enregistrée dans votre tableau de suivi et vous êtes prévenu tout de suite, avec les informations utiles.",
  },
  {
    title: "Les relances",
    before:
      "Un devis sans réponse ou une échéance dépend de votre mémoire, ou d'un post-it.",
    after:
      "Un rappel part à la bonne date, préparé avec les bonnes informations. Vous décidez de ce qui est envoyé automatiquement.",
  },
  {
    title: "La ressaisie entre logiciels",
    before:
      "Les mêmes informations clients sont tapées dans le site, l'agenda, le tableur et le logiciel de facturation.",
    after:
      "Elles circulent d'un outil à l'autre, quand ces outils le permettent.",
  },
];

export default function AutomatisationsPage() {
  return (
    <>
      <PageHero
        title="Automatisations : moins de copier-coller, plus de temps pour votre métier"
        actions={
          <>
            <ActionLink href={contactHref("automatisation", "n8n-hero")}>
              Parler de mon projet
            </ActionLink>
            <Link className="text-link" href="/diagnostic-ia">
              ou faire le diagnostic gratuit
            </Link>
          </>
        }
      >
        Je relie vos outils entre eux avec n8n pour que les tâches répétitives
        se fassent toutes seules : demandes entrantes, relances,
        synchronisation entre logiciels. Avant de promettre quoi que ce soit, je
        vérifie que vos outils le permettent.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Trois exemples courants" />
          <div className="case-grid">
            {cases.map((item) => (
              <article className="case-card" key={item.title}>
                <h3>{item.title}</h3>
                <div>
                  <p>
                    <strong>Aujourd&apos;hui :</strong> {item.before}
                  </p>
                  <p>
                    <strong>Après :</strong> {item.after}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionIntro title="À quoi ça ressemble">
            Cliquez sur les étapes pour suivre une demande de devis, de son
            arrivée au brouillon de réponse.
          </SectionIntro>
          <AutomationDemo />
        </div>
      </section>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Ce que vous recevez" />
          <InfoCards
            items={[
              {
                title: "Une automatisation testée",
                text: "Je teste les cas normaux et les erreurs prévisibles : doublons, champ vide, outil indisponible.",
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
      <section className="section-tight">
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
            <Link
              className="text-link"
              href="/guides/que-peut-automatiser-n8n"
            >
              Lire le guide : que peut automatiser n8n ?
            </Link>
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <CTABand
            title="Quelle tâche vous prend le plus de temps ?"
            description="Décrivez-la en quelques lignes. Je vous dis si elle peut être automatisée, et comment."
            service="automatisation"
            source="n8n-bas"
          />
        </div>
      </section>
    </>
  );
}
