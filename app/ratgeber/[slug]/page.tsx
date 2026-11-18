import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { getGuide, guides } from "@/lib/guides";
import { jsonLd } from "@/lib/schema";
import { businessId, formatDateDe, site } from "@/lib/site";

type GuideRouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuideRouteProps): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const path = `/ratgeber/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: `${guide.metaTitle} | ${site.shortName}`,
      description: guide.metaDescription,
      url: path,
      type: "article",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
    twitter: { card: "summary_large_image", title: `${guide.metaTitle} | ${site.shortName}`, description: guide.metaDescription },
  };
}

export default async function GuidePage({ params }: GuideRouteProps) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const url = `${site.url}/ratgeber/${guide.slug}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.metaDescription,
        url,
        inLanguage: "de-DE",
        datePublished: guide.published,
        dateModified: guide.updated,
        author: { "@id": businessId },
        publisher: { "@id": businessId },
        isPartOf: { "@id": `${site.url}/#website` },
        mainEntityOfPage: url,
        image: `${site.url}/opengraph-image.jpg`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: site.url },
          { "@type": "ListItem", position: 2, name: "Ratgeber", item: `${site.url}/ratgeber` },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
      ...(guide.faq
        ? [
            {
              "@type": "FAQPage",
              mainEntity: guide.faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="content-page page-width">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />
      <nav className="service-breadcrumbs" aria-label="Brotkrumennavigation">
        <ol>
          <li><Link href="/">Startseite</Link></li>
          <li><Link href="/ratgeber">Ratgeber</Link></li>
          <li><span aria-current="page">{guide.metaTitle}</span></li>
        </ol>
      </nav>

      <header className="content-head">
        <h1>{guide.title}</h1>
        <p className="page-updated">
          Von {site.name} · Zuletzt aktualisiert: <time dateTime={guide.updated}>{formatDateDe(guide.updated)}</time>
        </p>
        <p className="content-answer">{guide.answer}</p>
      </header>

      <div className="content-body">
        {guide.sections.map((section) => {
          const List = section.ordered ? "ol" : "ul";
          return (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.list && (
                <List>
                  {section.list.map((item) => <li key={item}>{item}</li>)}
                </List>
              )}
              {section.table && (
                <div className="content-table">
                  <table>
                    <caption>{section.table.caption}</caption>
                    <thead>
                      <tr>{section.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row.join("|")}>
                          {row.map((cell, index) => (index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          );
        })}

        {guide.faq && (
          <section>
            <h2>Häufige Fragen</h2>
            <Accordion items={guide.faq} />
          </section>
        )}

        {guide.sources && (
          <section className="content-sources">
            <h2>Quellen</h2>
            <ul>
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
                </li>
              ))}
            </ul>
            <p className="content-note">Dieser Ratgeber ersetzt keine Rechts- oder Steuerberatung im Einzelfall.</p>
          </section>
        )}
      </div>

      <aside className="content-services" aria-label="Passende Leistungen">
        <p>Passende Leistungen von {site.shortName}</p>
        <ul>
          {guide.services.map((service) => (
            <li key={service.href}>
              <Link href={service.href}>
                {service.label} <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
        <Link className="action-link action-link-primary" href="/kontakt">
          Angebot anfragen <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
        </Link>
      </aside>
    </article>
  );
}
