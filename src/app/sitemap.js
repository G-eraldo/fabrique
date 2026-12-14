import { guides } from "@/lib/guideContent";
import { sectors } from "@/lib/sectorContent";
import { SITE_URL } from "@/lib/site";

export default function sitemap() {
  const paths = [
    "/",
    "/services",
    "/creation-site-web",
    "/creation-site-web/amiens",
    "/automatisations",
    "/agents-ia",
    "/agents-ia/hermes",
    "/diagnostic-ia",
    "/realisations",
    "/solutions-metiers",
    "/guides",
    "/a-propos",
    "/contact",
    "/mentions-legales",
    "/confidentialite",
    ...Object.keys(sectors).map((slug) => "/solutions-metiers/" + slug),
  ];
  return [
    ...paths.map((path) => ({ url: SITE_URL + path })),
    ...Object.entries(guides).map(([slug, guide]) => ({
      url: SITE_URL + "/guides/" + slug,
      lastModified: guide.updated || guide.published,
    })),
  ];
}
