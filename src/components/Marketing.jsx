import { contactHref, SERVICES } from "@/lib/site";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export function ActionLink({
  href,
  children,
  variant = "primary",
  arrow = false,
}) {
  return (
    <Link href={href} className={"btn btn-" + variant}>
      {children}
      {arrow && <ArrowRight size={17} aria-hidden="true" />}
    </Link>
  );
}

export function SectionIntro({ title, children }) {
  return (
    <div className="section-intro">
      <h2 className="h2">{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function OfferList() {
  return (
    <div className="offer-cards">
      {SERVICES.filter((item) => item.key !== "diagnostic-ia").map((item) => (
        <article className="offer-card" key={item.key}>
          <h3>{item.title}</h3>
          <p>{item.short}</p>
          <p className="offer-example">
            <strong>Concrètement</strong>
            {item.example}
          </p>
          <Link className="inline-link" href={item.href}>
            En savoir plus
            <span className="sr-only"> : {item.title}</span>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function InfoCards({ items }) {
  return (
    <div className="info-grid">
      {items.map((item) => (
        <article className="info-card" key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="simple-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={18} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function FAQ({ items }) {
  return (
    <div className="faq-list">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CTABand({
  title = "Un projet en tête ?",
  description = "Expliquez-moi en quelques lignes ce que vous voulez faire. Je vous réponds personnellement.",
  service = "",
  source = "bas-de-page",
}) {
  return (
    <div className="cta-band">
      <div>
        <h2 className="h2">{title}</h2>
        <p>{description}</p>
      </div>
      <div className="btn-row">
        <ActionLink href={contactHref(service, source)}>
          Parler de mon projet
        </ActionLink>
        <p className="cta-contact">
          Ou appelez-moi au <a href="tel:+33767265366">07 67 26 53 66</a>
        </p>
      </div>
    </div>
  );
}

export function PageHero({ title, children, actions }) {
  return (
    <header className="page-hero">
      <div className="container">
        <h1 className="h1">{title}</h1>
        <p className="lead">{children}</p>
        {actions && <div className="btn-row">{actions}</div>}
      </div>
    </header>
  );
}
