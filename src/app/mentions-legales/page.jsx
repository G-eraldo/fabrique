/* eslint-disable react/no-unescaped-entities */
import { PageHero } from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Mentions légales",
  "Consultez les mentions légales de La Fabrique du Code, les coordonnées de l’éditeur et les informations relatives à l’hébergement du site.",
  "/mentions-legales",
);

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero title="Mentions légales">
        Les informations relatives à l'édition du site lafabriqueducode.fr.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container prose-section">
          <h2>Éditeur du site</h2>
          <p>
            La Fabrique du Code est édité par Gérald François, entrepreneur
            individuel, domicilié au 11 rue de la gare, 80360 Guillemont,
            France, immatriculé au R.C.S. d'Amiens sous le numéro 994 074 458
            (SIRET : 994 074 458 00021).
          </p>
          <h2>Directeur de publication</h2>
          <p>Gérald François.</p>
          <h2>Contact</h2>
          <p>
            Par e-mail :{" "}
            <a href="mailto:contact@lafabriqueducode.fr">
              contact@lafabriqueducode.fr
            </a>
            <br />
            Par téléphone : <a href="tel:+33767265366">07 67 26 53 66</a>
            <br />
            Par courrier : 11 rue de la gare, 80360 Guillemont, France.
          </p>
          <h2>Hébergement</h2>
          <p>
            Le site est hébergé par IONOS SE, Elgendorfer Str. 57, 56410
            Montabaur, Allemagne. Les données du formulaire sont hébergées via
            Supabase. Les modalités exactes de traitement sont présentées dans
            la politique de confidentialité.
          </p>
          <h2>Propriété intellectuelle</h2>
          <p>
            Les textes, éléments graphiques et codes propres à ce site ne
            peuvent être réutilisés sans autorisation. Les noms, visuels et
            marques des projets présentés restent la propriété de leurs
            titulaires respectifs.
          </p>
        </div>
      </section>
    </>
  );
}
