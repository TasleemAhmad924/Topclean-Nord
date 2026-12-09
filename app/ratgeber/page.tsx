import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { guides } from "@/lib/guides";
import { jsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const description =
  "Ratgeber der Top Clean Gebäudeservice GmbH: Winterdienst, Treppenhaus, Nebenkosten und Gebäudereinigung in Lübeck – sachlich erklärt, mit Quellen.";

export const metadata: Metadata = {
  title: "Ratgeber Reinigung & Objektservice Lübeck",
  description,
  alternates: { canonical: "/ratgeber" },
  openGraph: { title: `Ratgeber | ${site.name}`, description, url: "/ratgeber", type: "website" },
};

export default function GuidesPage() {
  const list = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Ratgeber",
    url: `${site.url}/ratgeber`,
    isPartOf: { "@id": `${site.url}/#website` },
    hasPart: guides.map((guide) => ({ "@type": "Article", headline: guide.title, url: `${site.url}/ratgeber/${guide.slug}` })),
  };

  return (
    <div className="content-page page-width motif motif-dots motif-at-tr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(list) }} />
      <header className="content-head">
        <h1>Ratgeber für Eigentümer, Verwaltungen und Unternehmen in Lübeck</h1>
        <p className="content-answer">
          Antworten auf Fragen, die uns Hausverwaltungen, Vermieter und Unternehmen regelmäßig stellen: Räum- und
          Streupflicht, Nebenkosten, Reinigungsarten und Kosten. Rechtliche Angaben belegen wir mit Quellen.
        </p>
      </header>
      <ul className="guide-list">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/ratgeber/${guide.slug}`}>
              <span>
                <strong>{guide.title}</strong>
                <small>{guide.metaDescription}</small>
              </span>
              <ArrowUpRight aria-hidden size={22} strokeWidth={1.5} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
