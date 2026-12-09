import FormContent from "@/components/FormContent";
import {
  ActionLink,
  FAQ,
  InfoCards,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Diagnostic IA gratuit, sans engagement",
  "Un échange gratuit de 20 à 30 minutes par téléphone ou visioconférence, suivi d'un récapitulatif personnalisé par e-mail. Demandez votre diagnostic IA.",
  "/diagnostic-ia",
);

export default function DiagnosticIAPage() {
  return (
    <>
      <PageHero
        title="Un diagnostic gratuit pour savoir ce qui peut vous faire gagner du temps"
        actions={
          <ActionLink href="#demande-diagnostic">Demander le diagnostic</ActionLink>
        }
      >
        20 à 30 minutes au téléphone ou en visio, sans engagement. Vous me
        parlez de votre activité et de vos outils ; je vous envoie ensuite par
        e-mail deux ou trois pistes concrètes.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Comment ça se passe" />
          <InfoCards
            items={[
              {
                title: "Vous remplissez le formulaire",
                text: "Quelques questions sur votre métier, vos outils et les tâches qui vous prennent du temps.",
              },
              {
                title: "On s'appelle",
                text: "Je vous recontacte pour fixer un moment qui vous convient, au téléphone ou en visio.",
              },
              {
                title: "Je vous écris",
                text: "Un récapitulatif par e-mail avec des pistes concrètes. Si un projet a du sens, je vous propose un devis.",
              },
            ]}
          />
        </div>
      </section>
      <section className="section" id="demande-diagnostic">
        <div className="container">
          <SectionIntro title="Parlez-moi de votre activité" />
          <FormContent
            initialService="diagnostic-ia"
            source="page-diagnostic"
          />
        </div>
      </section>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Questions fréquentes" />
          <FAQ
            items={[
              [
                "Est-ce vraiment gratuit ?",
                "Oui, l'échange et le récapitulatif par e-mail sont gratuits et sans engagement.",
              ],
              [
                "Est-ce un audit technique complet ?",
                "Non. Le diagnostic sert à repérer des pistes et à voir si un projet plus poussé vaut la peine.",
              ],
              [
                "Dois-je savoir à l'avance ce dont j'ai besoin ?",
                "Non. On peut très bien conclure qu'un site plus clair ou une automatisation simple suffit, sans IA.",
              ],
            ]}
          />
        </div>
      </section>
    </>
  );
}
