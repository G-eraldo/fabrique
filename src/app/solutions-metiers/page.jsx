/* eslint-disable react/no-unescaped-entities */
import { CTABand, PageHero } from "@/components/Marketing";
import { sectors } from "@/lib/sectorContent";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata(
  "Solutions web et IA par métier",
  "Sites web, automatisations et assistants IA adaptés au quotidien des artisans et des restaurants : des pistes concrètes, métier par métier.",
  "/solutions-metiers",
);

export default function SolutionsMetiersPage() {
  return (
    <>
      <PageHero
        title="Votre métier d'abord. Les outils ensuite"
      >
        Un restaurant n'a pas les mêmes besoins qu'un artisan. Ces pages
        montrent ce qu'un site ou une automatisation peut changer dans votre
        métier.
      </PageHero>
      <section className="section-tight">
        <div className="container">
          <h2 className="sr-only">Les métiers</h2>
          <div className="link-grid">
            {Object.entries(sectors).map(([slug, sector]) => (
              <Link
                className="link-card"
                key={slug}
                href={"/solutions-metiers/" + slug}
              >
                <h3>{sector.title}</h3>
                <p>{sector.description}</p>
                <span className="inline-link">Découvrir</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <CTABand source="metiers-index" />
        </div>
      </section>
    </>
  );
}
