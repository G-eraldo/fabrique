import Showcase from "@/components/Showcase";
import { pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = pageMetadata(
  "Création de sites web dans la Somme",
  "La Fabrique du Code, studio web de Gérald François dans la Somme. Découvrez les sites vitrines et e-commerce réalisés à Amiens, Rivery et Breteuil.",
  "/",
);

export default function Home() {
  return (
    <>
      <div className="home">
        <div className="masthead">
          <h1>Création de sites internet</h1>
          <p>
            La Fabrique du Code, studio indépendant de Gérald François dans la
            Somme. Sites vitrines et boutiques en ligne.
          </p>
        </div>
        <Showcase />
      </div>
      <section className="studio-note container">
        <h2 className="marker">Expertises</h2>
        <div>
          <p>
            Je crée et j’héberge des sites pour les artisans, les commerces et
            les associations de la Somme et à distance partout en France. Pour{" "}
            <Link href="/creation-site-web/amiens">
              Les Photos de Cécile à Amiens
            </Link>
            , j’ai réuni les galeries, la commande de tirages et les bons
            cadeaux sur un même site.
          </p>
          <Link className="inline-link" href="/realisations">
            Découvrir les projets du studio
          </Link>
        </div>
        <div className="expertise-links">
          {SERVICES.map(({ key, title, href }) => (
            <Link key={key} href={href}>
              {title} <ArrowUpRight aria-hidden="true" size={22} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
