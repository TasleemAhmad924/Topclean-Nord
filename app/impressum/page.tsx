import type { Metadata } from "next";
import Link from "next/link";
import { mailHref, phoneHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum von ${site.name}, ${site.address.street}, ${site.address.postalCode} ${site.address.city}.`,
  alternates: { canonical: "/impressum" },
  robots: { index: true, follow: true },
};

/*
 * Wording supplied by the client (December 2026).
 * The contact block is required by § 5 Abs. 1 Nr. 2 DDG (e-mail and a fast way to get in touch),
 * so it stays even though the supplied text has none.
 * TODO: Registergericht + HRB-Nummer in lib/site.ts once known (Pflichtangabe einer GmbH).
 */

export default function ImprintPage() {
  return (
    <div className="content-page page-width motif motif-dots motif-at-tr">
      <header className="content-head">
        <h1>Impressum</h1>
        <p className="page-updated">Angaben gemäß § 5 DDG</p>
      </header>
      <div className="content-body legal">
        <section>
          <p>
            {site.legalName}
            <br />
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </p>
          <p>
            <strong>Vertreten durch:</strong>
            <br />
            {site.owner}
          </p>
        </section>
        <section>
          <h2>Kontakt</h2>
          <p>
            Telefon: <a href={phoneHref}>{site.phoneDisplay}</a>
            <br />
            E-Mail: <a href={mailHref}>{site.email}</a>
          </p>
        </section>
        {(site.registerCourt || site.registerNumber || site.vatId) && (
          <section>
            <h2>{site.registerNumber ? "Registereintrag und Umsatzsteuer" : "Umsatzsteuer-ID"}</h2>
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
          <h2>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
          <p>
            Wir nehmen nicht an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teil und sind dazu
            auch nicht verpflichtet.
          </p>
        </section>
        <section>
          <h2>Datenschutzerklärung</h2>
          <p>
            Unter dem folgenden Link finden Sie unsere <Link href="/datenschutz">Datenschutzerklärung</Link>.
          </p>
        </section>
        <section>
          <h2>Haftungsausschluss</h2>
          <h3>Haftung für Inhalte</h3>
          <p>
            Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und
            Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7
            Abs.1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis
            10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
            Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen
            bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer
            konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese
            Inhalte umgehend entfernen.
          </p>
          <h3>Haftung für Links</h3>
          <p>
            Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben.
            Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten
            Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten
            wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum
            Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist
            jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
            Rechtsverletzungen werden wir derartige Links umgehend entfernen.
          </p>
          <h3>Urheberrecht</h3>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen
            Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
            Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit
            die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet.
            Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine
            Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von
            Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
          </p>
        </section>
      </div>
    </div>
  );
}
