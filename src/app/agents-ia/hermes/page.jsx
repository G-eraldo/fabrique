import {
  ActionLink,
  FAQ,
  InfoCards,
  PageHero,
  SectionIntro,
} from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/site";

export const metadata = pageMetadata(
  "Assistant IA Hermes : les trois offres",
  "Comparez les offres Hermes Essentiel, Pro et Premium : capacités, intégrations et accompagnement. Devis personnalisé après vérification technique.",
  "/agents-ia/hermes",
);

const rows = [
  [
    "Usage cible",
    "Échanges professionnels cadrés",
    "Assistance adaptée au métier",
    "Processus avancés à superviser",
  ],
  [
    "Personnalisation",
    "Consignes et périmètre de base",
    "Consignes métier et cas d'usage définis",
    "Enchaînement de plusieurs tâches après étude",
  ],
  [
    "Connexions",
    "Canal compatible vérifié",
    "Certaines catégories d'outils après tests",
    "Plusieurs intégrations après tests et cadrage",
  ],
  [
    "Actions et validations",
    "Réponses dans un périmètre défini",
    "Opérations autorisées et validations adaptées",
    "Contrôles, supervision et validations renforcés",
  ],
  [
    "Hébergement",
    "Infrastructure du client ou gérée, selon projet",
    "Infrastructure du client ou gérée, selon projet",
    "Architecture définie après étude",
  ],
  [
    "Transmission",
    "Prise en main prévue au devis",
    "Formation adaptée aux outils retenus",
    "Documentation et accompagnement adaptés au processus",
  ],
  [
    "Maintenance",
    "Selon mode de livraison et contrat",
    "Selon mode de livraison et contrat",
    "Selon mode de livraison et contrat",
  ],
];

export default function HermesPage() {
  return (
    <>
      <PageHero
        title={
          <>
            L’assistant IA <em>Hermes</em>
          </>
        }
        trail={[
          ["Assistants IA", "/agents-ia"],
          ["Hermes", "/agents-ia/hermes"],
        ]}
        actions={
          <ActionLink href={contactHref("agent-ia", "hermes-hero")}>
            Demander un devis Hermes
          </ActionLink>
        }
      >
        Faut-il préparer une réponse dans votre messagerie ou retrouver aussi
        une commande dans un autre logiciel ? Le choix de la formule dépend des
        outils à relier et des actions que vous souhaitez valider.
      </PageHero>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Comparer les offres Hermes">
            Chaque connexion à un outil est testée avant d&apos;être incluse
            dans votre offre.
          </SectionIntro>
          <div className="table-wrap">
            <table className="comparison">
              <caption className="sr-only">
                Comparaison des trois offres Hermes
              </caption>
              <thead>
                <tr>
                  <th scope="col">Capacité</th>
                  <th scope="col">Essentiel</th>
                  <th scope="col">Pro</th>
                  <th scope="col">Premium</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row">{row[0]}</th>
                    {row.slice(1).map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionIntro title="Deux façons de l'installer" />
          <InfoCards
            items={[
              {
                title: "Sur vos serveurs",
                text: "Vous gardez vos comptes et vos accès. J’installe et je configure l’assistant. La maintenance est en option.",
              },
              {
                title: "Hébergé par moi",
                text: "Votre assistant tourne dans un espace séparé que j'héberge et que je maintiens. Les coûts sont précisés dans le contrat.",
              },
              {
                title: "Dans les deux cas",
                text: "L'assistant n'a que les accès nécessaires. Un envoi important, une suppression ou une décision financière passent par vous.",
              },
            ]}
          />
        </div>
      </section>
      <section className="section-tight section-white">
        <div className="container">
          <SectionIntro title="Questions fréquentes" />
          <FAQ
            items={[
              [
                "Quelle différence entre Essentiel, Pro et Premium ?",
                "Les offres progressent en personnalisation, nombre et complexité des intégrations effectivement testées, processus et supervision. Il ne s'agit pas simplement d'un nombre d'agents.",
              ],
              [
                "Puis-je garder mes propres comptes et clés API ?",
                "Oui, avec l'option d'installation sur votre infrastructure. Les droits, la maintenance éventuelle et les responsabilités sont définis contractuellement.",
              ],
              [
                "L'assistant est-il autonome sans limite ?",
                "Non. Le périmètre des tâches, les permissions, les quotas et les validations humaines sont définis pour chaque projet.",
              ],
              [
                "Les canaux et outils sont-ils tous compatibles ?",
                "Non. Je vérifie la documentation, la version déployée et, lorsque c'est possible, un test réel avant de confirmer une intégration.",
              ],
            ]}
          />
        </div>
      </section>
    </>
  );
}
