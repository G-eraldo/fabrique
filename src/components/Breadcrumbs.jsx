import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import Link from "next/link";

export default function Breadcrumbs({ trail }) {
  const items = [["Accueil", "/"], ...trail];
  return (
    <nav className="breadcrumbs" aria-label="Fil d’Ariane">
      <ol>
        {items.map(([name, path], index) => (
          <li key={path}>
            {index === items.length - 1 ? (
              <span aria-current="page">{name}</span>
            ) : (
              <Link href={path}>{name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: items.map(([name, path], index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: SITE_URL + path,
          })),
        }}
      />
    </nav>
  );
}
