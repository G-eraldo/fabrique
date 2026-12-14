"use client";

import { Bell, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const stages = [
  {
    label: "La demande",
    title: "Une demande pendant le chantier",
    description:
      "Votre prospect remplit le formulaire de votre site. Vous disposez des informations utiles pour commencer à lui répondre.",
  },
  {
    label: "Le suivi n8n",
    title: "Une ligne de plus dans votre tableau",
    description:
      "n8n reprend les informations du formulaire dans votre tableau de suivi et vous prévient.",
  },
  {
    label: "L’aide Hermes",
    title: "Un brouillon à relire",
    description:
      "Hermes pourrait résumer le besoin et préparer un brouillon à partir de vos consignes. Vous relisez et validez avant tout envoi.",
  },
];

export default function AutomationDemo() {
  const [stage, setStage] = useState(0);
  const current = stages[stage];

  return (
    <article
      className="automation-demo"
      aria-labelledby="automation-demo-title"
    >
      <div className="demo-intro">
        <span className="badge">Exemple fictif</span>
        <h3 id="automation-demo-title" className="h3">
          Du premier contact au brouillon de réponse
        </h3>
        <p>
          Vous êtes artisan. Une demande de devis arrive pendant un chantier.
          Voici comment vos outils pourraient prendre le relais.
        </p>
        <p className="demo-caption">
          Simulation sans connexion réelle. Les outils et les actions sont
          vérifiés pour chaque projet.
        </p>
      </div>
      <div className="demo-player">
        <div
          className="demo-controls"
          role="group"
          aria-label="Explorer les étapes de l’exemple"
        >
          {stages.map((item, index) => (
            <button
              type="button"
              key={item.label}
              aria-pressed={stage === index}
              aria-controls="automation-demo-result"
              onClick={() => setStage(index)}
            >
              <span aria-hidden="true">Étape {index + 1}</span>
              {item.label}
            </button>
          ))}
        </div>
        <div
          id="automation-demo-result"
          className="demo-result"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="demo-stage-heading">
            <h4>{current.title}</h4>
          </div>
          <p>{current.description}</p>
          {stage === 0 && (
            <div className="demo-message">
              <span className="demo-label">
                Formulaire du site · Camille, à Amiens
              </span>
              <p>
                Bonjour, je souhaite faire repeindre mon salon de 25 m² à Amiens
                le mois prochain. Pourriez-vous me proposer un devis ?
              </p>
            </div>
          )}
          {stage === 1 && (
            <div className="demo-record">
              <span className="demo-label">Aperçu du suivi</span>
              <dl>
                <div>
                  <dt>Contact</dt>
                  <dd>Camille · Amiens</dd>
                </div>
                <div>
                  <dt>Besoin</dt>
                  <dd>Peinture · salon de 25 m²</dd>
                </div>
                <div>
                  <dt>Échéance</dt>
                  <dd>Le mois prochain</dd>
                </div>
                <div>
                  <dt>Statut</dt>
                  <dd>À recontacter</dd>
                </div>
              </dl>
              <p className="demo-notice">
                <Bell size={16} aria-hidden="true" /> Alerte prévue : nouvelle
                demande de devis.
              </p>
            </div>
          )}
          {stage === 2 && (
            <div className="demo-message">
              <span className="demo-label">
                Exemple de brouillon · à relire
              </span>
              <p>
                Bonjour Camille, merci pour votre demande concernant la peinture
                de votre salon de 25 m² à Amiens. Pour préparer un devis,
                pourriez-vous préciser l’état des murs et vos disponibilités
                pour une visite ?
              </p>
              <p className="demo-notice">
                <CheckCircle2 size={16} aria-hidden="true" /> Votre validation
                reste nécessaire avant l’envoi.
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
