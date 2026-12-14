import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

export function ActionLink({
  href,
  children,
  variant = "primary",
  arrow = true,
}) {
  return (
    <Link href={href} className={"btn btn-" + variant}>
      {children}
      {arrow && <ArrowUpRight size={19} aria-hidden="true" />}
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

export function PageHero({ title, children, actions, trail }) {
  return (
    <header className="page-hero container">
      {trail && <Breadcrumbs trail={trail} />}
      <div className="title-spread">
        <h1 className="h1">{title}</h1>
        <div>
          <p className="lead">{children}</p>
          {actions && <div className="btn-row">{actions}</div>}
        </div>
      </div>
    </header>
  );
}
