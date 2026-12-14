import { reviewsUrl } from "@/lib/projects";
import { SERVICES, SITE_URL } from "@/lib/site";

const business = { "@id": SITE_URL + "/#entreprise" };
const areaServed = [
  { "@type": "City", name: "Amiens" },
  { "@type": "AdministrativeArea", name: "Somme" },
  { "@type": "AdministrativeArea", name: "Hauts-de-France" },
  { "@type": "Country", name: "France" },
];

export const author = {
  "@type": "Person",
  "@id": SITE_URL + "/a-propos#gerald",
  name: "Gérald François",
  url: SITE_URL + "/a-propos",
  jobTitle: "Développeur web indépendant",
  worksFor: business,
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
        "Studio web indépendant de Gérald François à Guillemont dans la Somme. Création et hébergement de sites vitrines et e-commerce, automatisations et assistants IA en France.",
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
      areaServed,
      makesOffer: SERVICES.map(({ title, short, href, key }) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": SITE_URL + href + "#service",
          url: SITE_URL + href,
          name: title,
          description: short,
          provider: business,
          ...(key === "site-web" && {
            areaServed,
            serviceType: [
              "Création de site vitrine",
              "Création de boutique en ligne",
              "Hébergement web",
            ],
          }),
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
