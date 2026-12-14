import { ActionLink, PageHero } from "@/components/Marketing";

export const metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return (
    <PageHero
      title={
        <>
          Page <em>introuvable</em>
        </>
      }
      actions={<ActionLink href="/">Retour à l’accueil</ActionLink>}
    >
      Cette adresse ne mène à aucune page de La Fabrique du Code.
    </PageHero>
  );
}
