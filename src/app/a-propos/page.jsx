import JsonLd, { author } from "@/components/JsonLd";
import { ActionLink, PageHero } from "@/components/Marketing";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/site";

export const metadata = pageMetadata(
  "Gérald François, développeur web",
  "Découvrez le travail de Gérald François, développeur web indépendant à Guillemont dans la Somme, de la conception du site à sa prise en main.",
  "/a-propos",
);

export default function AProposPage() {
  return (
    <>
      <PageHero
        title="Gérald François"
        actions={
          <ActionLink href={contactHref("", "a-propos")}>M’écrire</ActionLink>
        }
      >
        Je suis Gérald François, développeur web indépendant et fondateur de La
        Fabrique du Code à Guillemont, dans la Somme. Quand vous appelez, c’est
        moi qui décroche. C’est aussi moi qui dessine et développe votre site.
      </PageHero>
      <section id="gerald" className="section section-white">
        <div className="container split">
          <div>
            <h2 className="h2">Au premier rendez-vous</h2>
            <Link href="/realisations" className="text-link">
              Les projets du studio
            </Link>
          </div>
          <div className="prose-section">
            <p>
              J’aime bien partir d’un exemple. Imaginons que quelqu’un veuille
              offrir une séance photo à sa sœur. Que doit-il pouvoir faire si la
              date de la séance reste à choisir ?
            </p>
            <p>
              C’est une question qui se pose sur le site de Cécile,{" "}
              <Link href="/creation-site-web/amiens">photographe à Amiens</Link>
              . On peut y choisir un bon cadeau, le personnaliser et le payer en
              ligne. La personne qui le reçoit choisit la date plus tard.
            </p>
            <p>
              Pour votre site aussi, je vous demande comment les choses se
              passent aujourd’hui. À partir de là, on décide des pages et des
              fonctions à prévoir. Je les détaille dans le devis avec le
              calendrier, l’hébergement et le suivi.
            </p>
            <h2 className="h3">Une fois le site en ligne</h2>
            <p>
              Je vous montre les gestes que vous aurez à refaire et je vous
              laisse une documentation. Je propose la{" "}
              <Link href="/creation-site-web">
                création et l’hébergement de sites internet
              </Link>{" "}
              dans la Somme et à distance partout en France.
            </p>
            <p>
              J’ai rassemblé les questions qui reviennent avant un devis dans
              mes <Link href="/guides">guides pratiques</Link>.
            </p>
          </div>
        </div>
      </section>
      <JsonLd
        data={{ "@type": "AboutPage", url: author.url, mainEntity: author }}
      />
    </>
  );
}
