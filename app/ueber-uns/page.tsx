import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TrustFacts } from "@/components/sections/TrustFacts";
import { jsonLd } from "@/lib/schema";
import { businessId, contentUpdated, formatDateDe, serviceAreaTowns, site } from "@/lib/site";

const description =
  "Top Clean Gebäudeservice GmbH: familiengeführter Reinigungs- und Objektdienstleister aus Lübeck. Wer wir sind, wie wir arbeiten und wofür wir stehen.";

export const metadata: Metadata = {
  title: "Über uns – Reinigungsfirma aus Lübeck",
  description,
  alternates: { canonical: "/ueber-uns" },
  openGraph: { title: `Über uns | ${site.name}`, description, url: "/ueber-uns", type: "website" },
};

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${site.url}/ueber-uns#webpage`,
    url: `${site.url}/ueber-uns`,
    name: `Über ${site.name}`,
    inLanguage: "de-DE",
    dateModified: contentUpdated,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": businessId },
    mainEntity: { "@id": businessId },
  };

  return (
    <div className="content-page page-width motif motif-rings motif-at-tr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <header className="content-head">
        <h1>Über die Top Clean Gebäudeservice GmbH aus Lübeck</h1>
        <p className="page-updated">
          Zuletzt aktualisiert: <time dateTime={contentUpdated}>{formatDateDe(contentUpdated)}</time>
        </p>
        <p className="content-answer">{site.entityDescription}</p>
      </header>

      <div className="content-body">
        <section>
          <h2>Wer steht hinter der Top Clean Gebäudeservice GmbH?</h2>
          <p>
            {site.name} ist ein familiengeführtes Unternehmen in der Rechtsform einer GmbH. {site.ownerRole} ist {site.owner}. Der Firmensitz liegt in der{" "}
            {site.address.street} in {site.address.postalCode} {site.address.city}. Von hier aus betreuen wir
            Objekte in Lübeck und im Umland.
          </p>
          {/* TODO: Gründungsjahr, Werdegang des Geschäftsführers, Teamgröße und Foto ergänzen – nur bestätigte Angaben. */}
        </section>

        <section>
          <h2>Für wen arbeiten wir?</h2>
          <ul>
            <li>Hausverwaltungen, WEGs, Wohnungsunternehmen und Vermieter</li>
            <li>Unternehmen, Praxen, Kitas, Schulen, Hotels und Studios</li>
            <li>Ferienvermieter und Agenturen an der Lübecker Bucht</li>
            <li>Privathaushalte in Lübeck und Umgebung</li>
          </ul>
        </section>

        <section>
          <h2>Wie arbeiten wir?</h2>
          <ol>
            <li>Wir sehen uns das Objekt an, bevor wir einen Preis nennen.</li>
            <li>Umfang und Intervalle halten wir in einem Leistungsverzeichnis fest.</li>
            <li>Sie haben eine feste Ansprechperson für Rückfragen und Mängel.</li>
            <li>Wir sagen nichts zu, was wir nicht leisten können – auch keine Zertifikate, die wir nicht haben.</li>
          </ol>
        </section>

        <section>
          <h2>Wo sind wir im Einsatz?</h2>
          <p>
            {serviceAreaTowns.join(", ")}. Ferienwohnungen betreuen wir zusätzlich in Hamburg nach individueller Prüfung.
          </p>
        </section>
      </div>

      <TrustFacts />

      <aside className="content-services">
        <p>
          {site.name} · {site.address.street} · {site.address.postalCode} {site.address.city} · {site.phoneDisplay}
        </p>
        <Link className="action-link action-link-primary" href="/kontakt">
          Kontakt aufnehmen <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
        </Link>
      </aside>
    </div>
  );
}
