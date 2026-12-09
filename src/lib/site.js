export const SITE_URL = "https://lafabriqueducode.fr";

export const SERVICES = [
  {
    key: "site-web",
    number: "01",
    title: "Création de sites web",
    short: "Site vitrine, boutique en ligne ou outil sur mesure. Je m'occupe de tout : conception, développement, mise en ligne et hébergement.",
    example: "Un client vous trouve sur Google, regarde vos réalisations depuis son téléphone et vous demande un devis en deux minutes.",
    href: "/creation-site-web",
    icon: "web",
  },
  {
    key: "automatisation",
    number: "02",
    title: "Automatisations",
    short: "Vos demandes, relances et fichiers passent d'un outil à l'autre sans que vous ayez à les recopier.",
    example: "Une demande de devis arrive pendant que vous êtes sur un chantier : elle est rangée dans votre suivi et vous êtes prévenu sur votre téléphone.",
    href: "/automatisations",
    icon: "workflow",
  },
  {
    key: "agent-ia",
    number: "03",
    title: "Assistants IA",
    short: "Un assistant qui trie vos messages et prépare vos réponses. Vous relisez et validez avant chaque envoi.",
    example: "Le soir, vos messages sont déjà triés et les réponses préparées. Vous relisez, vous corrigez si besoin, vous envoyez.",
    href: "/agents-ia/hermes",
    icon: "spark",
  },
  {
    key: "diagnostic-ia",
    number: "04",
    title: "Diagnostic IA gratuit",
    short: "Un échange de 20 à 30 minutes pour trouver des pistes concrètes.",
    example: "Vous passez vos soirées à recopier des demandes ? Nous regardons vos outils et les premières tâches à simplifier.",
    href: "/diagnostic-ia",
    icon: "search",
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
