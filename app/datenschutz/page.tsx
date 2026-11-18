import type { Metadata } from "next";
import Link from "next/link";
import { mailHref, phoneHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: `Datenschutzerklärung von ${site.name}: welche Daten beim Besuch der Website und bei Anfragen verarbeitet werden.`,
  alternates: { canonical: "/datenschutz" },
};

/*
 * Based on the previous live version (Stand April 2026), updated for the current site:
 * no Google Analytics, no Google Ads, no externally loaded fonts (Geist is self-hosted
 * via next/font), contact form forwarded via webhook.
 * TODO: name the webhook / e-mail service behind CONTACT_WEBHOOK_URL in section 6 and have the text reviewed.
 */
export default function PrivacyPage() {
  return (
    <div className="content-page page-width">
      <header className="content-head">
        <h1>Datenschutzerklärung</h1>
        <p className="page-updated">Stand: November 2026</p>
      </header>
      <div className="content-body legal">
        <section>
          <h2>1. Verantwortlicher</h2>
          <p>
            Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
            <br />
            {site.legalName}, vertreten durch den {site.ownerRole} {site.owner}
            <br />
            {site.address.street}, {site.address.postalCode} {site.address.city}, Deutschland
            <br />
            Telefon: <a href={phoneHref}>{site.phoneDisplay}</a> · E-Mail: <a href={mailHref}>{site.email}</a>
          </p>
        </section>
        <section>
          <h2>2. Allgemeines zur Datenverarbeitung</h2>
          <p>
            Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung einer funktionsfähigen Website,
            zur Bearbeitung Ihrer Anfragen oder aufgrund gesetzlicher Vorgaben erforderlich ist. Rechtsgrundlagen sind
            insbesondere Art. 6 Abs. 1 lit. b DSGVO (Vertrag und vorvertragliche Maßnahmen), lit. c (rechtliche
            Verpflichtung) und lit. f (berechtigtes Interesse). Diese Website setzt keine Analyse- oder
            Marketing-Dienste ein.
          </p>
        </section>
        <section>
          <h2>3. Hosting (Vercel)</h2>
          <p>
            Diese Website wird auf der Infrastruktur von Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA,
            bereitgestellt. Beim Aufruf werden technisch notwendige Daten verarbeitet, insbesondere Server-Logdaten
            (IP-Adresse, Zeitstempel, angeforderte Ressource, User-Agent), um die Seite auszuliefern und Sicherheit und
            Stabilität zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Soweit Daten in den USA
            verarbeitet werden, stützen wir uns auf geeignete Garantien nach Art. 46 DSGVO (EU-Standardvertragsklauseln)
            und – soweit anwendbar – das EU-US Data Privacy Framework. Weitere Informationen:
            https://vercel.com/legal/privacy-policy.
          </p>
        </section>
        <section>
          <h2>4. Domain (Strato)</h2>
          <p>
            Die Domain topcleannord.de ist bei der Strato AG, Pascalstraße 10, 10587 Berlin, registriert. Im Rahmen der
            Domainregistrierung können dort Vertrags- und Abrechnungsdaten verarbeitet werden.
          </p>
        </section>
        <section>
          <h2>5. Lokaler Speicher für den Cookie-Hinweis</h2>
          <p>
            Diese Website verwendet ausschließlich technisch notwendige Verfahren. Damit der Hinweis nicht bei jedem
            Besuch erscheint, speichern wir Ihre Bestätigung im lokalen Speicher Ihres Browsers (localStorage,
            Schlüssel „topclean-cookie-consent“). Rechtsgrundlage ist § 25 Abs. 2 Nr. 2
            Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG) in Verbindung mit Art. 6 Abs. 1 lit. f DSGVO.
            Sie können den Eintrag jederzeit in den <Link href="/cookie-einstellungen">Cookie-Einstellungen</Link> oder
            über Ihre Browsereinstellungen löschen. Schriftarten und Videos werden von unserem eigenen Server geladen,
            nicht von Drittanbietern.
          </p>
        </section>
        <section>
          <h2>6. Kontaktaufnahme (Formular, E-Mail, Telefon)</h2>
          <p>
            Wenn Sie uns kontaktieren, verarbeiten wir die von Ihnen angegebenen Daten (z. B. Name, E-Mail-Adresse,
            Telefonnummer, Objektangaben, Nachricht), um Ihre Anfrage zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1
            lit. b DSGVO und/oder lit. f DSGVO. Nachrichten aus dem Kontaktformular werden über unsere
            Hosting-Infrastruktur an einen von uns beauftragten Dienst zur Zustellung weitergeleitet. Die Daten werden
            nur zur Bearbeitung Ihrer Anfrage verwendet.
          </p>
        </section>
        <section>
          <h2>7. WhatsApp, Google Maps und externe Links</h2>
          <p>
            Unsere Website enthält Links zu WhatsApp und Google Maps. Erst wenn Sie einen solchen Link anklicken,
            werden Daten an den jeweiligen Anbieter übertragen (Meta Platforms Ireland Ltd. für WhatsApp, Google Ireland
            Limited für Google Maps). Es gelten dann deren Datenschutzbestimmungen.
          </p>
        </section>
        <section>
          <h2>8. Speicherdauer</h2>
          <p>
            Wir speichern personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck erforderlich ist oder
            gesetzliche Aufbewahrungspflichten bestehen (z. B. handels- und steuerrechtliche Fristen).
          </p>
        </section>
        <section>
          <h2>9. Ihre Rechte</h2>
          <p>Sie haben unter den gesetzlichen Voraussetzungen folgende Rechte:</p>
          <ul>
            <li>Auskunft (Art. 15 DSGVO)</li>
            <li>Berichtigung (Art. 16 DSGVO)</li>
            <li>Löschung (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)</li>
          </ul>
          <p>Eine Nachricht an die oben genannten Kontaktdaten genügt.</p>
        </section>
        <section>
          <h2>10. Beschwerderecht</h2>
          <p>
            Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Zuständig ist das Unabhängige
            Landeszentrum für Datenschutz Schleswig-Holstein (ULD), Holstenstraße 98, 24103 Kiel,
            www.datenschutzzentrum.de.
          </p>
        </section>
        <section>
          <h2>11. Datensicherheit und Änderungen</h2>
          <p>
            Wir setzen technische und organisatorische Maßnahmen ein, um ein dem Risiko angemessenes Schutzniveau zu
            gewährleisten. Die Datenübertragung im Internet, etwa per E-Mail, kann Sicherheitslücken aufweisen. Wir
            passen diese Erklärung an, wenn sich Rechtslage oder Verarbeitungen ändern. Es gilt die hier
            veröffentlichte Fassung.
          </p>
        </section>
      </div>
    </div>
  );
}
