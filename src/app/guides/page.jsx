import { PageHero } from "@/components/Marketing";
import { guides } from "@/lib/guideContent";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata(
  "Guides de création web, n8n et IA",
  "Choisissez un prestataire web, comparez deux devis et préparez votre site internet avec les guides de Gérald François. Retrouvez aussi ses conseils sur n8n et l’IA.",
  "/guides",
);

export default function GuidesPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Guides <em>pratiques</em>
          </>
        }
      >
        Les questions que vous me posez avant un devis de site web ou
        l’installation d’un nouvel outil.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <h2 className="sr-only">Les guides</h2>
          <div className="link-grid">
            {Object.entries(guides).map(([slug, guide]) => (
              <Link className="link-card" key={slug} href={"/guides/" + slug}>
                <h3>{guide.title}</h3>
                <p>{guide.description}</p>
                <span className="inline-link">Lire le guide</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
