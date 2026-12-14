import FormContent from "@/components/FormContent";
import {
  ActionLink,
  FAQ,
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
        title={
          <>
            Diagnostic IA <em>gratuit</em>
          </>
        }
        trail={[
          ["Expertises", "/services"],
          ["Diagnostic IA", "/diagnostic-ia"],
        ]}
        actions={
          <ActionLink href="#demande-diagnostic">
            Demander le diagnostic
          </ActionLink>
        }
      >
        20 à 30 minutes au téléphone ou en visio, sans engagement. Vous me
        parlez de votre activité et de vos outils. Je vous envoie ensuite par
        e-mail deux ou trois pistes concrètes.
      </PageHero>
      <section className="section section-white" id="demande-diagnostic">
        <div className="container">
          <FormContent
            initialService="diagnostic-ia"
            source="page-diagnostic"
          />
        </div>
      </section>
      <section className="section-tight">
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
