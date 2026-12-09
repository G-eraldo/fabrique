import { ActionLink, CTABand, PageHero } from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/site";

export const metadata = pageMetadata(
  "À propos de Gérald François",
  "Gérald François, l'entrepreneur derrière La Fabrique du Code : création web, automatisations et assistants IA pour professionnels.",
  "/a-propos",
);

export default function AProposPage() {
  return (
    <>
      <PageHero
        title="Je m'appelle Gérald François"
        actions={
          <ActionLink href={contactHref("", "a-propos")}>
            Parler de mon projet
          </ActionLink>
        }
      >
        Je crée des sites web, des automatisations et des assistants IA pour
        les indépendants, artisans, commerces et PME. La Fabrique du Code,
        c&apos;est moi : vous parlez directement à la personne qui fait le
        travail.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container split">
          <div>
            <h2 className="h2">Comment je travaille</h2>
          </div>
          <div className="prose-section">
            <p>
              Avant de parler technique, je cherche à comprendre votre métier :
              qui sont vos clients, comment ils vous trouvent, quels outils vous
              utilisez déjà et ce qui vous fait perdre du temps.
            </p>
            <p>
              Je choisis ensuite la solution la plus simple qui répond au
              besoin, même si elle est plus modeste que prévu. Vous recevez un
              devis qui dit clairement ce qui est livré, ce qui est maintenu et
              ce qui serait une évolution future.
            </p>
            <p>
              À la livraison, je vous explique le fonctionnement et je vous
              laisse une documentation, pour que vous ne dépendiez pas de moi
              pour les gestes du quotidien.
            </p>
            <p>
              Je travaille dans la Somme et autour d&apos;Amiens, et à distance
              avec des entreprises partout en France.
            </p>
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <CTABand source="a-propos-bas" />
        </div>
      </section>
    </>
  );
}
