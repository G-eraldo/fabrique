import { SITE_URL } from "@/lib/site";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": SITE_URL + "/#entreprise",
    name: "La Fabrique du Code",
    url: SITE_URL,
    logo: SITE_URL + "/logo.svg",
    image: SITE_URL + "/opengraph-image",
    description:
      "Création de sites web sur mesure, automatisations et assistants IA pour les professionnels de la Somme.",
    telephone: "+33767265366",
    email: "contact@lafabriqueducode.fr",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Somme",
      addressCountry: "FR",
    },
    founder: {
      "@type": "Person",
      "@id": SITE_URL + "/a-propos#gerald",
      name: "Gérald François",
      jobTitle: "Créateur de sites web",
    },
    // Fiche Google Business Profile (identifiant stable du Knowledge Graph).
    sameAs: ["https://www.google.com/search?kgmid=/g/11ms2l124y"],
    areaServed: [
      { "@type": "City", name: "Amiens" },
      { "@type": "AdministrativeArea", name: "Somme" },
      { "@type": "AdministrativeArea", name: "Hauts-de-France" },
      { "@type": "Country", name: "France" },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
