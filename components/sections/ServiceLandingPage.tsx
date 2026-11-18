import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { PropertyStory } from "@/components/sections/PropertyStory";
import { TrustFacts } from "@/components/sections/TrustFacts";
import { Accordion } from "@/components/ui/Accordion";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { businessId, contentUpdated, formatDateDe, phoneHref, serviceAreaTowns, serviceGroups, site } from "@/lib/site";
import { defaultProcess, type ServicePageContent } from "@/lib/servicePageContent";
import { jsonLd } from "@/lib/schema";

export function ServiceLandingPage({ page }: { page: ServicePageContent }) {
  const url = `${site.url}${page.canonical}`;
  const updated = page.updated ?? contentUpdated;
  const process = page.process ?? defaultProcess;
  const breadcrumbItems = [
    { label: "Startseite", href: "/" },
    ...(page.breadcrumb ? [page.breadcrumb] : [{ label: "Leistungen", href: "/leistungen" }]),
    { label: page.service, href: page.canonical },
  ];

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${page.metaTitle} | ${site.shortName}`,
        description: page.metaDescription,
        inLanguage: "de-DE",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        dateModified: updated,
        ...(page.image ? { primaryImageOfPage: `${site.url}${page.image.src}` } : {}),
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.service,
        serviceType: page.service,
        description: page.answer.text,
        url,
        provider: { "@id": businessId },
        areaServed: page.canonical.includes("hamburg")
          ? [{ "@type": "City", name: "Hamburg" }]
          : serviceAreaTowns.map((name) => ({ "@type": "City", name })),
        audience: page.audiences.map((audienceType) => ({ "@type": "Audience", audienceType })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: `${site.url}${item.href}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  const relatedHrefs = new Set(page.related.map((r) => r.href));
  const otherServices = serviceGroups
    .flatMap((group) => group.items)
    .filter((item) => item.href !== page.canonical && !relatedHrefs.has(item.href));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />

      <nav className="page-width service-breadcrumbs" aria-label="Brotkrumennavigation">
        <ol>
          {breadcrumbItems.map((item, index) => (
            <li key={`${item.href}-${index}`}>
              {index < breadcrumbItems.length - 1 ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <header className="page-width service-hero">
        <div className="service-hero-copy">
          <h1>{page.displayTitle ?? page.title}</h1>
          <p className="service-hero-lead">{page.lead}</p>
          <div className="hero-actions">
            <Link className="action-link action-link-primary" href="/kontakt">
              Angebot anfragen <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
            </Link>
            <a className="action-link action-link-text" href={phoneHref}>
              <Phone aria-hidden size={16} strokeWidth={1.75} /> {site.phoneDisplay}
            </a>
          </div>
        </div>

        {page.image ? (
          <figure className="service-hero-media">
            <Image
              src={page.image.src}
              alt={page.image.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1000px) 50vw, 100vw"
              className="service-hero-image"
              style={{ objectPosition: page.image.position }}
            />
            <figcaption>{page.image.caption}</figcaption>
          </figure>
        ) : (
          <aside className="service-hero-audience" aria-label="Zielgruppen">
            <p>Für</p>
            <ul>
              {page.audiences.map((audience) => <li key={audience}>{audience}</li>)}
            </ul>
          </aside>
        )}
      </header>

      <section className="service-overview page-width" aria-labelledby="service-answer-title">
        <h2 id="service-answer-title" data-reveal="head">{page.answer.question}</h2>
        <p className="service-overview-copy">{page.answer.text}</p>
      </section>

      <div className="service-scope">
        <section className="service-scope-item page-width">
          <h2>{page.scope.title}</h2>
          <div className="service-scope-copy">
            {page.scope.intro && <p>{page.scope.intro}</p>}
            <ul>
              {page.scope.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </section>
      </div>

      {page.proof && (
        <section className="service-proof" aria-labelledby="service-proof-title">
          <div className="page-width service-proof-head">
            <h2 id="service-proof-title" data-reveal="head">{page.proof.title}</h2>
          </div>
          <div className="service-proof-media" data-reveal="mask">
            <BeforeAfter
              before={page.proof.before}
              after={page.proof.after}
              label={page.proof.label}
              aspect="aspect-wide"
              sizes="100vw"
              position="center 45%"
            />
          </div>
          <ul className="page-width service-proof-caption" aria-label="Projektdaten">
            {page.proof.caption.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      {page.story && <PropertyStory panels={page.story} headingId="service-story-title" />}

      <div className="service-scope">
        <section className="service-scope-item page-width">
          <h2>Für wen ist das Angebot gedacht?</h2>
          <div className="service-scope-copy">
            <ul>
              {page.audiences.map((audience) => <li key={audience}>{audience}</li>)}
            </ul>
          </div>
        </section>

        {page.sections.map((section) => (
          <section className="service-scope-item page-width" key={section.title}>
            <h2>{section.title}</h2>
            <div className="service-scope-copy">
              <p>{section.body}</p>
              {section.points && (
                <ul>
                  {section.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              )}
            </div>
          </section>
        ))}

        <section className="service-scope-item page-width">
          <h2>Wie läuft die Beauftragung ab?</h2>
          <div className="service-scope-copy">
            <ol className="service-steps">
              {process.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
        </section>

        <section className="service-scope-item page-width">
          <h2>Wovon hängt der Preis ab?</h2>
          <div className="service-scope-copy">
            <p>
              Pauschalpreise ohne Kenntnis des Objekts wären nicht seriös. Sie erhalten ein Angebot nach Objektaufnahme
              – es richtet sich vor allem nach diesen Punkten:
            </p>
            <ul>
              {page.priceFactors.map((factor) => <li key={factor}>{factor}</li>)}
            </ul>
          </div>
        </section>
      </div>

      <section className="service-area page-width" aria-labelledby="service-area-heading">
        <h2 id="service-area-heading" data-reveal="head">Wo ist TopClean Nord im Einsatz?</h2>
        <ul>
          {page.locations.map((location) => <li key={location}>{location}</li>)}
        </ul>
      </section>

      <TrustFacts />

      <section className="service-page-faq" aria-labelledby="service-faq-title">
        <div className="page-width service-page-faq-layout">
          <div>
            <h2 id="service-faq-title" data-reveal="head">Häufige Fragen.</h2>
            <p className="page-updated">
              Zuletzt aktualisiert: <time dateTime={updated}>{formatDateDe(updated)}</time>
            </p>
          </div>
          <Accordion items={page.faq} />
        </div>
      </section>

      <section className="service-page-cta" aria-labelledby="service-cta-title">
        <div className="page-width service-page-cta-inner">
          <div>
            <h2 id="service-cta-title" data-reveal="head">Lassen Sie uns über Ihr Objekt sprechen.</h2>
          </div>
          <Link className="action-link action-link-primary" href="/kontakt">
            Bedarf schildern <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
          </Link>
        </div>
      </section>

      <section className="service-page-related page-width" aria-labelledby="related-heading">
        <div className="service-page-related-heading">
          <h2 id="related-heading" data-reveal="head">Passt dazu.</h2>
        </div>
        <ul>
          {page.related.map((related) => (
            <li key={related.href}>
              <Link href={related.href}>
                <span>
                  <strong>{related.label}</strong>
                  <small>{related.description}</small>
                </span>
                <ArrowUpRight aria-hidden size={22} strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
        {otherServices.length > 0 && (
          <nav className="service-page-more" aria-label="Weitere Leistungen">
            <p>Weitere Leistungen in Lübeck und Umgebung</p>
            <ul>
              {otherServices.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </section>
    </>
  );
}
