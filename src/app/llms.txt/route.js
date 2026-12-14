import { guides } from "@/lib/guideContent";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const webGuides = Object.entries(guides)
    .filter(([, guide]) => guide.related === "/creation-site-web")
    .map(([slug, guide]) => `- [${guide.title}](${SITE_URL}/guides/${slug})`)
    .join("\n");

  return new Response(
    `# La Fabrique du Code

> Studio de Gérald François, développeur web indépendant à Guillemont dans la Somme. Création et hébergement de sites vitrines et de boutiques en ligne, à Amiens et à distance en France. Tarifs sur devis.

## Studio et services

- [Création de site internet](${SITE_URL}/creation-site-web)
- [Sites réalisés à Amiens et Rivery](${SITE_URL}/creation-site-web/amiens)
- [Réalisations, crédits et avis clients](${SITE_URL}/realisations)
- [Gérald François](${SITE_URL}/a-propos)
- [Toutes les expertises](${SITE_URL}/services)
- [Contact et demande de devis](${SITE_URL}/contact)

## Guides de création de site

${webGuides}
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
