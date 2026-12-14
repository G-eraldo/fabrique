import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Project({ item, preload = false, showCredit = false }) {
  return (
    <article className="work-card" id={item.id}>
      <a
        href={item.url}
        className="project-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="work-image">
          <div className="work-preview">
            <Image
              src={item.image}
              alt={item.title + " · " + item.category}
              fill
              unoptimized
              loading={preload ? undefined : "eager"}
              preload={preload}
            />
          </div>
        </div>
        <div className="work-heading">
          <h3>{item.title}</h3>
          <ArrowUpRight size={20} aria-hidden="true" />
          <span className="sr-only">Visiter le site dans un nouvel onglet</span>
        </div>
      </a>
      <p>{item.description}</p>
      {showCredit && (
        <a
          className="text-link inline-block mt-2 text-sm"
          href={new URL("/mentions-legales", item.url).href}
        >
          Crédits du site <span className="sr-only">de {item.title}</span>
        </a>
      )}
    </article>
  );
}
