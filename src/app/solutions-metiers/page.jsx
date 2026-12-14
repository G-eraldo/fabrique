import { PageHero } from "@/components/Marketing";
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
        title={
          <>
            Un site adapté à <em>votre métier</em>
          </>
        }
      >
        Pendant le service ou sur un chantier, il est parfois difficile de
        répondre au téléphone. Quelles demandes votre site peut-il déjà prendre
        en charge ?
      </PageHero>
      <section className="section-tight section-white">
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
    </>
  );
}
