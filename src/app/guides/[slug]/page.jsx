import { CTABand, PageHero } from "@/components/Marketing";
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
    ? pageMetadata(guide.title, guide.description, "/guides/" + slug)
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
      <PageHero title={guide.title}>
        {guide.intro}
      </PageHero>
      <article className="section-tight section-white">
        <div className="container prose-section">
          <p className="muted guide-meta">
            Par <Link href="/a-propos">Gérald François</Link> · publié le{" "}
            <time dateTime={guide.published}>{formatDate(guide.published)}</time>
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
            <section key={section.title} style={{ marginBottom: "2.6rem" }}>
              <h2 className="h3">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            url: SITE_URL + "/guides/" + slug,
            datePublished: guide.published,
            dateModified: guide.updated || guide.published,
            inLanguage: "fr-FR",
            author: { "@id": SITE_URL + "/a-propos#gerald" },
            publisher: { "@id": SITE_URL + "/#entreprise" },
          }),
        }}
      />
      <section className="section">
        <div className="container">
          <CTABand source={"guide-" + slug} />
        </div>
      </section>
    </>
  );
}
