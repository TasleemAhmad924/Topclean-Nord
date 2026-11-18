import type { Metadata } from "next";
import Link from "next/link";
import { mailHref, phoneHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum von ${site.name}, ${site.address.street}, ${site.address.postalCode} ${site.address.city}.`,
  alternates: { canonical: "/impressum" },
  robots: { index: true, follow: true },
};

/* TODO: Für eine GmbH Pflicht: Registergericht + HRB-Nummer (lib/site.ts). USt-IdNr. falls vorhanden. Vor Livegang juristisch prüfen lassen. */
export default function ImprintPage() {
  return (
    <div className="content-page page-width">
      <header className="content-head">
        <h1>Impressum</h1>
        <p className="page-updated">Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</p>
      </header>
      <div className="content-body legal">
        <section>
          <h2>Diensteanbieter</h2>
          <p>
            {site.legalName}
            <br />
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
            <br />
            Deutschland
          </p>
        </section>
        <section>
          <h2>Vertreten durch</h2>
          <p>
            {site.ownerRole}: {site.owner}
          </p>
        </section>
        {(site.registerCourt || site.registerNumber || site.vatId) && (
          <section>
            <h2>Registereintrag und Umsatzsteuer</h2>
            <p>
              {site.registerCourt && site.registerNumber && (
                <>
                  Eintragung im Handelsregister
                  <br />
                  Registergericht: {site.registerCourt}
                  <br />
                  Registernummer: {site.registerNumber}
                  <br />
                </>
              )}
              {site.vatId && <>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {site.vatId}</>}
            </p>
          </section>
        )}
        <section>
          <h2>Kontakt</h2>
          <p>
            Telefon: <a href={phoneHref}>{site.phoneDisplay}</a>
            <br />
            E-Mail: <a href={mailHref}>{site.email}</a>
            <br />
            Internet: {site.url}
          </p>
        </section>
        <section>
          <h2>Berufsrechtliche Angaben</h2>
          <p>
            Zuständige Aufsichtsbehörde nach der Gewerbeordnung (GewO) ist die für den Geschäftssitz zuständige
            Gewerbebehörde der Hansestadt Lübeck. Es gelten die Regelungen der Gewerbeordnung, einsehbar unter
            www.gesetze-im-internet.de.
          </p>
        </section>
        <section>
          <h2>Domain und Hosting</h2>
          <p>
            Die Domain topcleannord.de ist bei der Strato AG, Pascalstraße 10, 10587 Berlin, registriert. Die Website
            wird über die Plattform Vercel (Vercel Inc., USA) bereitgestellt. Einzelheiten finden Sie in der{" "}
            <Link href="/datenschutz">Datenschutzerklärung</Link>.
          </p>
        </section>
        <section>
          <h2>Verbraucherstreitbeilegung</h2>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle im Sinne des Verbraucherstreitbeilegungsgesetzes (VSBG) teilzunehmen,
            sofern nicht gesetzlich etwas anderes vorgeschrieben ist.
          </p>
        </section>
        <section>
          <h2>Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
            verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
            überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen
            zur Entfernung oder Sperrung von Informationen nach den allgemeinen Gesetzen bleiben unberührt. Eine Haftung
            ist erst ab Kenntnis einer konkreten Rechtsverletzung möglich. Entsprechende Inhalte entfernen wir umgehend.
          </p>
        </section>
        <section>
          <h2>Haftung für Links</h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für
            diese Inhalte ist stets der jeweilige Anbieter verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt
            der Verlinkung auf mögliche Rechtsverstöße überprüft. Bei Bekanntwerden von Rechtsverletzungen entfernen
            wir derartige Links umgehend.
          </p>
        </section>
        <section>
          <h2>Urheberrecht</h2>
          <p>
            Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen
            Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen
            des Urheberrechts bedürfen der schriftlichen Zustimmung. Soweit Inhalte nicht vom Betreiber erstellt
            wurden, werden die Urheberrechte Dritter beachtet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung
            aufmerksam werden, bitten wir um einen Hinweis.
          </p>
        </section>
      </div>
    </div>
  );
}
