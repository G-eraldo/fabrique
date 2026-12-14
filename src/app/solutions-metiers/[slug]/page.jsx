/* eslint-disable react/no-unescaped-entities */
import {
  ActionLink,
  InfoCards,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { sectors } from "@/lib/sectorContent";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Object.keys(sectors).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const sector = sectors[slug];
  return sector
    ? pageMetadata(
        sector.title,
        sector.description,
        "/solutions-metiers/" + slug,
      )
    : {};
}

export default async function SectorPage({ params }) {
  const { slug } = await params;
  const sector = sectors[slug];
  if (!sector) notFound();
  return (
    <>
      <PageHero
        title={sector.title}
        trail={[
          ["Par métier", "/solutions-metiers"],
          [sector.label, "/solutions-metiers/" + slug],
        ]}
        actions={
          <ActionLink href={contactHref(sector.service, "metier-" + slug)}>
            Demander un devis pour mon site
          </ActionLink>
        }
      >
        {sector.intro}
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Ce que vos clients cherchent">
            {sector.description}
          </SectionIntro>
          <InfoCards items={sector.problems} />
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <h2 className="h2" style={{ margin: "1rem 0" }}>
              {sector.example}
            </h2>
            <p className="lead">{sector.workflow}</p>
            <Link className="inline-link" href="/automatisations">
              Voir des exemples d’automatisation avec n8n
            </Link>
          </div>
          <div className="benefit-panel">
            <h3 className="h3">Ce que je vérifie avec vous</h3>
            <p>
              Les contenus publiables, les demandes réellement reçues, les accès
              aux applications et la place d'une validation humaine. La solution
              finale et la maintenance sont détaillées dans un devis.
            </p>
            <Link className="inline-link" href="/creation-site-web">
              En savoir plus sur la création web
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
