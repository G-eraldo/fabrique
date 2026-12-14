import JsonLd, { author } from "@/components/JsonLd";
import QuoteComparison from "@/components/QuoteComparison";
import { PageHero } from "@/components/Marketing";
import { guides } from "@/lib/guideContent";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = guides[slug];
  return guide
    ? pageMetadata(
        guide.metaTitle || guide.title,
        guide.description,
        "/guides/" + slug,
        guide,
      )
    : {};
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = guides[slug];
  if (!guide) notFound();
  return (
    <>
      <PageHero
        title={guide.title}
        trail={[
          ["Guides", "/guides"],
          [guide.label, "/guides/" + slug],
        ]}
      >
        {guide.intro}
      </PageHero>
      <article className="section-tight section-white">
        <div className="container prose-section">
          <p className="muted guide-meta">
            Par <Link href="/a-propos">Gérald François</Link> · publié le{" "}
            <time dateTime={guide.published}>
              {formatDate(guide.published)}
            </time>
            {guide.updated && (
              <>
                , mis à jour le{" "}
                <time dateTime={guide.updated}>
                  {formatDate(guide.updated)}
                </time>
              </>
            )}
          </p>
          {guide.sections.map((section) => (
            <section
              id={section.id}
              key={section.title}
              style={{ marginBottom: "2.6rem" }}
            >
              <h2 className="h3">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.comparison && (
                <div
                  className="table-wrap"
                  role="region"
                  aria-label={section.title}
                  tabIndex={0}
                >
                  <table className="comparison">
                    <caption className="sr-only">{section.title}</caption>
                    <thead>
                      <tr>
                        {section.comparison.headings.map((label) => (
                          <th key={label} scope="col">
                            {label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.comparison.rows.map(([label, use, question]) => (
                        <tr key={label}>
                          <th scope="row">{label}</th>
                          <td>{use}</td>
                          <td>{question}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.calculator && <QuoteComparison />}
              {section.checklist && (
                <ul className="guide-list">
                  {section.checklist.map((task) => (
                    <li key={task}>
                      <label>
                        <input type="checkbox" />
                        <span>{task}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              )}
              {section.links?.map(([label, url]) => (
                <p key={url}>
                  <Link href={url}>{label}</Link>
                </p>
              ))}
            </section>
          ))}
          <p>
            <Link className="inline-link" href={guide.related}>
              {guide.relatedLabel}
            </Link>
          </p>
          <p>
            <Link className="inline-link" href="/guides">
              Tous les guides
            </Link>
          </p>
        </div>
      </article>
      <JsonLd
        data={{
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          url: SITE_URL + "/guides/" + slug,
          mainEntityOfPage: SITE_URL + "/guides/" + slug,
          datePublished: guide.published,
          dateModified: guide.updated || guide.published,
          inLanguage: "fr-FR",
          author,
          publisher: { "@id": SITE_URL + "/#entreprise" },
        }}
      />
    </>
  );
}
