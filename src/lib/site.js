export const SITE_URL = "https://lafabriqueducode.fr";

export const SERVICES = [
  {
    key: "site-web",
    title: "Création de sites web",
    short: "Site vitrine, e-commerce et hébergement.",
    href: "/creation-site-web",
  },
  {
    key: "automatisation",
    title: "Automatisations",
    short: "Suivi des demandes, rappels et relances.",
    href: "/automatisations",
  },
  {
    key: "agent-ia",
    title: "Assistants IA",
    short: "Tri des messages et préparation de vos réponses.",
    href: "/agents-ia",
  },
];

export const STATUS = {
  nouveau: "Nouveau",
  "a-contacter": "À contacter",
  "en-echange": "En échange",
  "devis-envoye": "Devis envoyé",
  gagne: "Gagné",
  perdu: "Perdu",
  archive: "Archivé",
};

export const SERVICE_LABELS = {
  "site-web": "Création de site web",
  automatisation: "Automatisation n8n",
  "agent-ia": "Assistant IA Hermes",
  "diagnostic-ia": "Diagnostic IA gratuit",
  autre: "Autre besoin",
};

export function contactHref(service = "", source = "") {
  const query = new URLSearchParams();
  if (service) query.set("service", service);
  if (source) query.set("source", source);
  return "/contact" + (query.size ? "?" + query.toString() : "");
}
