import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { jsonLd } from "@/lib/schema";
import { businessId, mailHref, phoneHref, site, whatsappHref } from "@/lib/site";

const description =
  "Kontakt zur Top Clean Gebäudeservice GmbH, Krempelsdorfer Allee 70, Lübeck: Telefon +49 176 23483923, WhatsApp oder Formular. Angebot anfordern.";

export const metadata: Metadata = {
  title: "Kontakt & Angebot – Reinigung Lübeck",
  description,
  alternates: { canonical: "/kontakt" },
  openGraph: { title: `Kontakt | ${site.name}`, description, url: "/kontakt", type: "website" },
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
)}`;

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${site.url}/kontakt`,
    name: `Kontakt – ${site.name}`,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": businessId },
  };

  return (
    <div className="content-page page-width motif motif-rings motif-at-tr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <header className="content-head">
        <h1>Kontakt: Angebot für Ihr Objekt in Lübeck anfragen</h1>
        <p className="content-answer">
          Beschreiben Sie kurz Objekt, Adresse und gewünschte Leistung. Wir melden uns, klären offene Punkte und
          erstellen ein Angebot – bei mehreren Objekten gern auf Basis einer Liste.
        </p>
      </header>

      <div className="contact-page-layout">
        <address className="contact-page-nap">
          <strong>{site.name}</strong>
          <span>{site.ownerRole}: {site.owner}</span>
          <span>{site.address.street}</span>
          <span>
            {site.address.postalCode} {site.address.city}
          </span>
          <a href={phoneHref}>Telefon: {site.phoneDisplay}</a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            WhatsApp: {site.phoneDisplay}
          </a>
          <a href={mailHref}>E-Mail: {site.email}</a>
          <a href={mapsHref} target="_blank" rel="noopener noreferrer">
            In Google Maps öffnen
          </a>
          {/* TODO: Telefonische Erreichbarkeit / Öffnungszeiten ergänzen, sobald bestätigt (lib/site.ts → openingHours). */}
        </address>
        <div>
          <h2>Anfrage senden</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
