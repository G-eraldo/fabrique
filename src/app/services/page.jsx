import {
  CTABand,
  InfoCards,
  OfferList,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata(
  "Sites web, automatisations et IA",
  "Découvrez les offres de La Fabrique du Code : création de sites web, automatisations n8n, assistants IA Hermes et diagnostic IA gratuit.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Mes offres">
        Un site web pour être trouvé et contacté. Des automatisations et un
        assistant IA pour passer moins de temps sur l&apos;administratif. Chaque
        projet commence par un échange et se termine par un devis clair.
      </PageHero>
      <section className="section-tight">
        <div className="container">
          <h2 className="sr-only">Les offres</h2>
          <OfferList />
          <p className="offer-note">
            Pas encore sûr de ce qu&apos;il vous faut ? Commencez par le{" "}
            <Link className="text-link" href="/diagnostic-ia">
              diagnostic gratuit
            </Link>
            .
          </p>
        </div>
      </section>
      <section className="section section-white">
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
      <section className="section-tight">
        <div className="container">
          <CTABand source="services" />
        </div>
      </section>
    </>
  );
}
