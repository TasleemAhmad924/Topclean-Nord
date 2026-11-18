import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { PropertyStory } from "@/components/sections/PropertyStory";
import { Accordion } from "@/components/ui/Accordion";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { propertyStoryPanels } from "@/lib/servicePageContent";
import { mailHref, phoneHref, serviceGroups, site, whatsappHref } from "@/lib/site";
import { reviews } from "@/lib/reviews";

const title = "Gebäudereinigung & Winterdienst in Lübeck";
const description =
  "TopClean Nord ist Ihre familiengeführte Reinigungsfirma in Lübeck: Treppenhausreinigung, Winterdienst, Gebäude- und Unterhaltsreinigung. Angebot anfordern.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${site.shortName}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: `${title} | ${site.shortName}`, description, url: "/", type: "website" },
  twitter: { card: "summary_large_image", title: `${title} | ${site.shortName}`, description },
};

const hubs = [
  {
    id: "objektservice",
    title: "Objektservice",
    audience: "Für Hausverwaltungen, WEGs und Wohnungsunternehmen",
    href: "/hausverwaltungen",
    group: serviceGroups[0],
  },
  {
    id: "gebaeudereinigung-hub",
    title: "Gebäude­reinigung",
    audience: "Für Büros, Praxen, Kitas, Schulen, Hotels und Studios",
    href: "/gebaeudereinigung",
    group: serviceGroups[1],
  },
  {
    id: "sonderreinigung-hub",
    title: "Sonder­reinigung & Ferien­objekte",
    audience: "Grund-, Boden- und Bauendreinigung, Privathaushalte und Ferienwohnungen",
    href: "/leistungen#sonderreinigung",
    group: serviceGroups[2],
  },
];

const serviceAreas = [
  { place: "Lübeck", note: "Alle Stadtteile – von St. Jürgen bis Travemünde", href: "/treppenhausreinigung" },
  { place: "Bad Schwartau · Stockelsdorf · Ratekau", note: "Treppenhausreinigung, Winterdienst & Unterhaltsreinigung", href: "/winterdienst" },
  { place: "Timmendorfer Strand · Scharbeutz", note: "Objektservice & Ferienwohnungen", href: "/ferienwohnungsreinigung/ostsee" },
  { place: "Reinfeld · Groß Grönau · Krummesse · Lüdersdorf", note: "Nach Objekt und Leistungsumfang", href: "/kontakt" },
  { place: "Hamburg", note: "Ferienwohnungsreinigung für Vermieter & Agenturen", href: "/ferienwohnungsreinigung/hamburg" },
];

const homeFaq = [
  {
    question: "Welche Reinigungsleistungen bietet TopClean Nord in Lübeck an?",
    answer:
      "Treppenhausreinigung, Winterdienst, Hausmeisterservice und Glasreinigung für Wohnimmobilien; Unterhalts-, Büro-, Praxis-, Kita-, Schul-, Hotel- und Fitnessstudio-Reinigung für Unternehmen und Einrichtungen; dazu Grund-, Boden- und Bauendreinigung, Privathaushalt- und Ferienwohnungsreinigung.",
  },
  {
    question: "Für wen arbeitet TopClean Nord?",
    answer:
      "TopClean Nord Gebäudeservice GmbH ist ein familiengeführter Betrieb aus Lübeck. Wir arbeiten für Hausverwaltungen, WEGs, Wohnungsunternehmen und Vermieter, für Unternehmen, Praxen, Kitas, Schulen und Hotels, für Privathaushalte sowie für Ferienvermieter und Agenturen an der Ostsee.",
  },
  {
    question: "Wann sollte der Winterdienst beauftragt werden?",
    answer:
      "Am besten im Herbst, vor den ersten Frostnächten. Dann stehen Flächen, Prioritäten und die schriftliche Übertragung der Räum- und Streupflicht fest, bevor es glatt wird.",
  },
  {
    question: "In welchen Orten ist TopClean Nord im Einsatz?",
    answer:
      "In Lübeck und Umgebung: Bad Schwartau, Stockelsdorf, Ratekau, Travemünde, Timmendorfer Strand, Scharbeutz sowie Reinfeld, Groß Grönau, Krummesse und Lüdersdorf nach Absprache. Ferienwohnungen betreuen wir zusätzlich in Hamburg.",
  },
  {
    question: "Wie bekomme ich ein Angebot?",
    answer:
      "Über das Formular unten, per Telefon oder WhatsApp. Nennen Sie Objektart, Adresse, gewünschte Leistung und Intervall – bei mehreren Objekten gern als Liste. Danach stimmen wir den Umfang ab und Sie erhalten ein Angebot.",
  },
];

function jsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function Home() {
  const review = reviews[0];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-stage">
          <HeroVideo />
          <div className="hero-frost" aria-hidden />
          <div className="hero-streak" aria-hidden />
          <div className="hero-scrim" aria-hidden />
          <div className="page-width hero-inner">
            <h1 id="hero-title" className="hero-title">
              <span className="hero-line">Gebäude{"\u00ad"}reinigung</span>{" "}
              <span className="hero-line hero-line-accent">in Lübeck.</span>
            </h1>
            <p className="hero-sub">Treppenhaus, Winterdienst und Unterhaltsreinigung aus einer Hand.</p>
            <p className="hero-lead">
              Für Hausverwaltungen, Unternehmen und Einrichtungen in Lübeck, Bad Schwartau und Ostholstein.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-light" href="#kontakt">
                Angebot anfordern <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
              </Link>
              <a className="btn btn-ghost-light" href={phoneHref}>
                <Phone aria-hidden size={16} strokeWidth={1.75} /> {site.phoneDisplay}
              </a>
            </div>
          </div>
          <aside className="hero-glass" aria-label="Direkter Kontakt">
            <p>Direkt erreichbar</p>
            <a href={phoneHref}>{site.phoneDisplay}</a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp schreiben <ArrowUpRight aria-hidden size={14} strokeWidth={1.75} />
            </a>
          </aside>
          <a className="hero-scroll" href="#leistungen" aria-label="Zu den Leistungen scrollen">
            <span />
          </a>
        </div>
        <ul className="page-width hero-facts" aria-label="Auf einen Blick">
          <li><strong>Sitz in Lübeck</strong><span>{site.address.street}</span></li>
          <li><strong>Ein Ansprechpartner</strong><span>Für alle Objekte und Leistungen</span></li>
          <li><strong>Klar vereinbart</strong><span>Umfang, Intervalle und Zugänge</span></li>
          <li><strong>Lübeck &amp; Ostholstein</strong><span>Von Bad Schwartau bis Scharbeutz</span></li>
        </ul>
        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy}>
                {serviceGroups.flatMap((group) => group.items).map((item) => (
                  <li key={item.href}>{item.label}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section id="leistungen" className="services page-width" aria-labelledby="services-title">
        <span id="leistungsbereiche" aria-hidden />
        <div className="section-head">
          <h2 id="services-title" data-reveal="head">Leistungen für Immobilien und Unternehmen.</h2>
          <p>
            Ob einzelnes Mehrfamilienhaus, Praxis oder ganzer Wohnungsbestand: Sie beschreiben das Objekt, wir stimmen
            Umfang und Rhythmus ab und bleiben Ihr fester Kontakt.
          </p>
        </div>

        <div className="services-grid" data-reveal="stagger">
          {hubs.map((hub) => (
            <article id={hub.id} key={hub.id} className="services-col">
              <h3>
                <Link href={hub.href}>{hub.title}</Link>
              </h3>
              <p>{hub.audience}</p>
              <ul>
                {hub.group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <span>
                        <strong>{item.label}</strong>
                        <small>{item.note}</small>
                      </span>
                      <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="winterdienst" className="winter" aria-labelledby="winter-title">
        <div className="page-width winter-layout">
          <div className="winter-copy">
            <h2 id="winter-title" data-reveal="head">Winterdienst in Lübeck – geplant, bevor es glatt wird.</h2>
            <p>
              Als Eigentümer oder Verwaltung tragen Sie die Räum- und Streupflicht für Gehwege und Zugänge. Wir
              übernehmen sie: Flächen, Prioritäten und Einsatzzeiten werden je Objekt schriftlich festgelegt – für ein
              Haus oder den ganzen Bestand.
            </p>
            <Link className="action-link action-link-primary" href="/winterdienst">
              Winterdienst anfragen <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
            </Link>
          </div>
          <dl className="winter-facts" data-reveal="stagger">
            <div>
              <dt>Flächen</dt>
              <dd>Gehwege, Hauszugänge, Eingangsstufen, Zufahrten und Wege zu den Mülltonnen.</dd>
            </div>
            <div>
              <dt>Pflichten</dt>
              <dd>Räum- und Streupflicht vertraglich übertragen – mit klarer Vereinbarung je Objekt.</dd>
            </div>
            <div>
              <dt>Bestände</dt>
              <dd>Mehrere Adressen in einem Einsatzplan, ein Ansprechpartner für die ganze Saison.</dd>
            </div>
          </dl>
        </div>
      </section>

      <div id="hausverwaltungen">
        <PropertyStory
          panels={propertyStoryPanels}
          headingId="property-title"
          cta={{ label: "Objektservice für Hausverwaltungen", href: "/hausverwaltungen" }}
        />
      </div>

      <section id="referenzen" className="references" aria-labelledby="references-title">
        <div className="page-width references-head">
          <h2 id="references-title" data-reveal="head">Vorher. Nachher. Aus Lübeck.</h2>
          <p>Echte Aufträge, keine Symbolbilder. Ziehen Sie den Regler, um den Unterschied zu sehen.</p>
        </div>

        <figure className="reference-feature" data-reveal="mask">
          <BeforeAfter
            before="/images/vorher-nachher/garten-treppen-reinigung-luebeck-vorher.jpeg"
            after="/images/vorher-nachher/garten-treppen-reinigung-luebeck-nachher.jpeg"
            label="Außentreppe in Lübeck"
            aspect="aspect-wide"
            sizes="100vw"
            position="center 58%"
          />
          <figcaption className="page-width reference-caption">
            <h3>Außentreppe einer Wohnanlage</h3>
            <p>Lübeck</p>
          </figcaption>
        </figure>

        <div className="page-width reference-pair">
          <figure className="reference-pair-large" data-reveal="mask">
            <BeforeAfter
              before="/images/vorher-nachher/treppenhaus-reinigung-luebeck-vorher.jpeg"
              after="/images/vorher-nachher/treppenhaus-reinigung-luebeck-nachher.jpeg"
              label="Treppenhaus in Lübeck"
              aspect="aspect-portrait"
              sizes="(min-width: 1000px) 46vw, 100vw"
              position="center 40%"
            />
            <figcaption className="reference-caption">
              <h3>
                <Link href="/treppenhausreinigung">Treppenhausreinigung</Link>
              </h3>
              <p>Mehrfamilienhaus · Lübeck</p>
            </figcaption>
          </figure>
          <figure className="reference-pair-small" data-reveal="mask">
            <BeforeAfter
              before="/images/vorher-nachher/balkon-reinigung-luebeck-vorher.jpeg"
              after="/images/vorher-nachher/balkon-reinigung-luebeck-nachher.jpeg"
              label="Balkon in Lübeck"
              aspect="aspect-square"
              sizes="(min-width: 1000px) 34vw, 100vw"
              position="center 45%"
            />
            <figcaption className="reference-caption">
              <h3>Balkon</h3>
              <p>Lübeck</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="ferienobjekte" className="holiday" aria-labelledby="holiday-title">
        <div className="page-width holiday-layout">
          <figure className="holiday-photo" data-reveal="mask">
            <Image
              src="/images/ferienwohnung/ferienwohnung-reinigung-timmendorf-3.jpg"
              alt="Gepflegtes Schlafzimmer einer Ferienwohnung in Timmendorfer Strand"
              fill
              sizes="(min-width: 1000px) 38vw, 100vw"
              className="holiday-photo-image"
            />
            <figcaption>Timmendorfer Strand</figcaption>
          </figure>
          <div className="holiday-copy">
            <h2 id="holiday-title" data-reveal="head">Ferienwohnung bereit für den nächsten Gast.</h2>
            <p>
              Wechselreinigung für Vermieter und Agenturen in Travemünde, Timmendorfer Strand, Scharbeutz und Hamburg –
              abgestimmt auf Check-out, Check-in und Zugänge.
            </p>
            <ul className="holiday-points">
              <li>Wechseltermine</li>
              <li>Zugänge</li>
              <li>Umfang je Objekt</li>
            </ul>
            <Link className="action-link action-link-primary" href="/ferienwohnungsreinigung">
              Ferienwohnungsreinigung <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      <section className="process page-width" aria-labelledby="process-title">
        <div className="process-head">
          <h2 id="process-title" data-reveal="head">Von der Anfrage zur laufenden Betreuung.</h2>
        </div>
        <ol className="process-steps" data-reveal="line">
          <li><span>1</span><h3>Anfrage</h3><p>Objekt, Adresse und gewünschte Leistung schicken.</p></li>
          <li><span>2</span><h3>Objekt aufnehmen</h3><p>Flächen, Zugänge und Besonderheiten klären.</p></li>
          <li><span>3</span><h3>Angebot</h3><p>Umfang und Intervall schriftlich festhalten.</p></li>
          <li><span>4</span><h3>Betreuung</h3><p>Fester Ansprechpartner ab dem ersten Termin.</p></li>
        </ol>
      </section>

      {review && (
        <section className="review" aria-labelledby="review-title">
          <div className="page-width review-layout">
            <div className="review-label">
              <h2 id="review-title" data-reveal="head">Was Kunden sagen.</h2>
              <p className="review-rating">{review.service} <span aria-hidden>·</span> {review.location}</p>
            </div>
            <figure className="review-quote">
              <blockquote>„{review.quote}“</blockquote>
              <figcaption>{review.author} <span aria-hidden>·</span> {review.location}</figcaption>
            </figure>
          </div>
        </section>
      )}

      <section className="area page-width" aria-labelledby="service-area-title">
        <div className="area-head">
          <h2 id="service-area-title" data-reveal="head">Einsatzgebiet: Lübeck und Region.</h2>
        </div>
        <ul className="area-list" data-reveal="stagger">
          {serviceAreas.map((area) => (
            <li key={area.place}>
              <strong>{area.place}</strong>
              <span><Link href={area.href}>{area.note}</Link></span>
            </li>
          ))}
        </ul>
      </section>

      <section id="faq" className="home-faq" aria-labelledby="home-faq-title">
        <div className="page-width home-faq-layout">
          <h2 id="home-faq-title" data-reveal="head">Häufige Fragen.</h2>
          <Accordion items={homeFaq} />
        </div>
      </section>

      <section id="kontakt" className="contact" aria-labelledby="contact-title">
        <div className="page-width contact-layout">
          <div className="contact-copy">
            <h2 id="contact-title" data-reveal="head">Was braucht Ihr Objekt?</h2>
            <p className="contact-lead">
              Schreiben Sie uns kurz, worum es geht. Wir melden uns und stimmen Umfang und Termin mit Ihnen ab.
            </p>
            <dl className="contact-details">
              <div>
                <dt>Telefon / WhatsApp</dt>
                <dd>
                  <a href={phoneHref}>{site.phoneDisplay}</a>
                  <span aria-hidden> · </span>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </dd>
              </div>
              <div>
                <dt>E-Mail</dt>
                <dd><a href={mailHref}>{site.email}</a></dd>
              </div>
              <div>
                <dt>Adresse</dt>
                <dd>{site.address.street}, {site.address.postalCode} {site.address.city}</dd>
              </div>
            </dl>
          </div>

          <div className="contact-form-panel">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
