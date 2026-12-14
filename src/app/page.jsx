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
          <h1>Studio web indépendant</h1>
          <p>
            Sites vitrines et boutiques en ligne par Gérald François, dans la
            Somme.
          </p>
        </div>
        <Showcase />
      </div>
      <section className="studio-note container">
        <h2 className="marker">Expertises</h2>
        <div>
          <p>
            Pour Cécile, photographe à{" "}
            <Link href="/creation-site-web/amiens">Amiens</Link>, j’ai réuni sur
            le même site ses galeries, la commande de tirages et les bons
            cadeaux à personnaliser.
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
