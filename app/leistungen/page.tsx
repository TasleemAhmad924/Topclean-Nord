import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { jsonLd } from "@/lib/schema";
import { businessId, serviceGroups, site } from "@/lib/site";

const description =
  "Leistungen der Top Clean Gebäudeservice GmbH in Lübeck: Gebäude-, Unterhalts- und Treppenhausreinigung, Winterdienst, Hausmeister, Ferienwohnungen.";

export const metadata: Metadata = {
  title: "Leistungen: Reinigung & Objektservice Lübeck",
  description,
  alternates: { canonical: "/leistungen" },
  openGraph: { title: `Leistungen | ${site.name}`, description, url: "/leistungen", type: "website" },
};

const groupIds = ["immobilien", "gewerbe", "sonderreinigung"];

export default function ServicesPage() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Leistungen der Top Clean Gebäudeservice GmbH",
    itemListElement: serviceGroups
      .flatMap((group) => group.items)
      .map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "Service", "@id": `${site.url}${item.href}#service`, name: item.label, url: `${site.url}${item.href}`, provider: { "@id": businessId } },
      })),
  };

  return (
    <div className="content-page page-width motif motif-grid motif-at-tr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(list) }} />
      <header className="content-head">
        <h1>Leistungen: Gebäudereinigung und Objektservice in Lübeck</h1>
        <p className="content-answer">
          {site.name} übernimmt in Lübeck und Umgebung die laufende Reinigung von Wohnanlagen, Büros, Praxen und
          Einrichtungen, den Winterdienst und Hausmeisterservice sowie Grund-, Bauend- und Ferienwohnungsreinigung.
          Jede Leistung wird je Objekt abgestimmt – einzeln oder kombiniert mit einer festen Ansprechperson.
        </p>
      </header>

      {serviceGroups.map((group, index) => (
        <section className="services-overview" id={groupIds[index]} key={group.title} aria-labelledby={`${groupIds[index]}-title`}>
          <h2 id={`${groupIds[index]}-title`}>{group.title}</h2>
          <ul className="guide-list">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.note}</small>
                  </span>
                  <ArrowUpRight aria-hidden size={22} strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="services-overview" aria-labelledby="overview-pages">
        <h2 id="overview-pages">Überblick nach Kundengruppe</h2>
        <ul className="guide-list">
          <li><Link href="/hausverwaltungen"><span><strong>Objektservice für Hausverwaltungen</strong><small>Alle Leistungen für Häuser und Bestände</small></span><ArrowUpRight aria-hidden size={22} strokeWidth={1.5} /></Link></li>
          <li><Link href="/gebaeudereinigung"><span><strong>Gebäudereinigung</strong><small>Laufende Reinigung und Sonderreinigung für Unternehmen</small></span><ArrowUpRight aria-hidden size={22} strokeWidth={1.5} /></Link></li>
          <li><Link href="/ferienwohnungsreinigung"><span><strong>Ferienwohnungsreinigung</strong><small>Wechselservice für Vermieter und Agenturen</small></span><ArrowUpRight aria-hidden size={22} strokeWidth={1.5} /></Link></li>
        </ul>
      </section>

      <aside className="content-services">
        <p>Nicht sicher, welche Leistung passt? Beschreiben Sie Ihr Objekt – wir schlagen den Umfang vor.</p>
        <Link className="action-link action-link-primary" href="/kontakt">
          Anfrage stellen <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
        </Link>
      </aside>
    </div>
  );
}
