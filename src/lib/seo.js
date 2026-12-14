import { SITE_URL } from "@/lib/site";

export function pageMetadata(title, description, path, article) {
  const url = new URL(path, SITE_URL).href;
  const images = [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "La Fabrique du Code, création de sites web dans la Somme",
    },
  ];
  return {
    title:
      path === "/" ? { absolute: title + " | La Fabrique du Code" } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...(article
        ? {
            type: "article",
            publishedTime: article.published,
            modifiedTime: article.updated || article.published,
            authors: [SITE_URL + "/a-propos"],
          }
        : { type: "website" }),
      locale: "fr_FR",
      url,
      title,
      description,
      siteName: "La Fabrique du Code",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
