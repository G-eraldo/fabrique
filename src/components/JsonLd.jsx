import { reviewsUrl } from "@/lib/projects";
import { SERVICES, SITE_URL } from "@/lib/site";

const business = { "@id": SITE_URL + "/#entreprise" };
export const author = {
  "@type": "Person",
  "@id": SITE_URL + "/a-propos#gerald",
  name: "Gérald François",
  url: SITE_URL + "/a-propos",
  jobTitle: "Développeur web indépendant",
};

const site = {
  "@graph": [
    {
      "@type": "WebSite",
      "@id": SITE_URL + "/#site",
      name: "La Fabrique du Code",
      url: SITE_URL,
      inLanguage: "fr-FR",
      publisher: business,
    },
    {
      "@type": "LocalBusiness",
      ...business,
      name: "La Fabrique du Code",
      url: SITE_URL,
      logo: SITE_URL + "/logo.webp",
      image: SITE_URL + "/opengraph-image",
      description:
        "Création de sites web sur mesure, automatisations et assistants IA pour les professionnels de la Somme.",
      telephone: "+33767265366",
      email: "contact@lafabriqueducode.fr",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Guillemont",
        postalCode: "80360",
        addressRegion: "Hauts-de-France",
        addressCountry: "FR",
      },
      founder: author,
      sameAs: [reviewsUrl],
      areaServed: [
        { "@type": "City", name: "Amiens" },
        { "@type": "AdministrativeArea", name: "Somme" },
        { "@type": "AdministrativeArea", name: "Hauts-de-France" },
        { "@type": "Country", name: "France" },
      ],
      makesOffer: SERVICES.map(({ title, short, href }) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": SITE_URL + href + "#service",
          url: SITE_URL + href,
          name: title,
          description: short,
          provider: business,
        },
      })),
    },
  ],
};

export default function JsonLd({ data = site }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
