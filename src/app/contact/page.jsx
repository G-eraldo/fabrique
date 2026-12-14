import FormContent from "@/components/FormContent";
import { PageHero } from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import { SERVICE_LABELS } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact et demande de devis",
  "Présentez votre projet de site web, d'automatisation, d'assistant IA ou demandez un diagnostic IA gratuit. Formulaire adapté à votre besoin.",
  "/contact",
);

export default async function ContactPage({ searchParams }) {
  const query = await searchParams;
  const rawService = typeof query?.service === "string" ? query.service : "";
  const rawSource =
    typeof query?.source === "string" ? query.source : "contact-direct";
  const service = Object.hasOwn(SERVICE_LABELS, rawService) ? rawService : "";
  const source = /^[a-z0-9/-]{1,120}$/i.test(rawSource)
    ? rawSource
    : "contact-direct";
  return (
    <>
      <PageHero title="Contact et devis">
        Un site à créer ou à refaire, un logiciel à relier à votre boutique, une
        question sur un devis ? Décrivez-moi ce que vous avez en tête. Je vous
        répondrai moi-même.
      </PageHero>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <FormContent key={service} initialService={service} source={source} />
        </div>
      </section>
    </>
  );
}
