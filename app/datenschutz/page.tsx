import type { Metadata } from "next";
import Link from "next/link";
import { ccm19ScriptUrl } from "@/lib/cookieConsent";
import { mailHref, phoneHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: `Datenschutzerklärung von ${site.name}: welche Daten beim Besuch der Website und bei Anfragen verarbeitet werden.`,
  alternates: { canonical: "/datenschutz" },
};

/*
 * Based on the previous live version (Stand April 2026), updated for the current site:
 * no Google Ads, no externally loaded fonts (Geist is self-hosted via next/font), contact
 * form via Web3Forms, consent via CCM19, Google reviews fetched server-side. Google
 * Analytics 4 (G-XFQJ2SGCVQ) is injected by CCM19 only after consent; GA4 settings checked
 * December 2026: DPA accepted, Google signals off, event data 2 months, user data 14 months.
 * Provider facts: ccm19.de/impressum.html, ccm19.de/datenschutzerklaerung.html,
 * ccm19.de/ccm19-zum-thema-privacy-shield-und-usa.html, web3forms.com/privacy (read December 2026).
 * TODO before go-live: accept the Web3Forms DPA (web3forms.com/dpa) and the CCM19 AVV,
 * then have the text reviewed (e.g. by a lawyer or a generator such as e-recht24).
 */
export default function PrivacyPage() {
  return (
    <div className="content-page page-width">
      <header className="content-head">
        <h1>Datenschutzerklärung</h1>
        <p className="page-updated">Stand: Dezember 2026</p>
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
            Verpflichtung) und lit. f (berechtigtes Interesse).{" "}
            {ccm19ScriptUrl
              ? "Einen Analysedienst setzen wir nur mit Ihrer Einwilligung ein (Abschnitt 5); Marketing-Dienste setzen wir nicht ein."
              : "Diese Website setzt keine Analyse- oder Marketing-Dienste ein."}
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
        {ccm19ScriptUrl ? (
          <section>
            <h2>5. Einwilligungen und Webanalyse</h2>
            <h3>Consent-Tool CCM19</h3>
            <p>
              Für die Verwaltung Ihrer Einwilligungen nutzen wir das Consent-Tool CCM19 der Papoo Software &amp; Media
              GmbH, Auguststr. 4, 53229 Bonn. CCM19 speichert Ihre Auswahl in Ihrem Browser und protokolliert sie, damit
              wir sie bei späteren Besuchen berücksichtigen und nachweisen können. Dabei werden unter anderem Datum und
              Uhrzeit des Seitenaufrufs, eine zufällig erzeugte ID und der Einwilligungsstatus verarbeitet. Die Server
              des Dienstes stehen nach Angaben des Anbieters in Deutschland. Rechtsgrundlage ist Art. 6 Abs. 1 lit. c
              DSGVO in Verbindung mit Art. 7 Abs. 1 DSGVO (Nachweis von Einwilligungen) und § 25 Abs. 2 Nr. 2
              Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG). Ihre Auswahl können Sie jederzeit in den{" "}
              <Link href="/cookie-einstellungen">Cookie-Einstellungen</Link> ändern oder widerrufen. Schriftarten und
              Videos werden von unserem eigenen Server geladen, nicht von Drittanbietern.
            </p>
            <h3>Google Analytics 4</h3>
            <p>
              Wenn Sie im Cookie-Banner der Nutzung von Statistik-Diensten zustimmen, setzen wir Google Analytics 4 ein,
              einen Webanalysedienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland
              („Google“). Ohne Ihre Einwilligung wird Google Analytics nicht geladen.
            </p>
            <p>
              Google Analytics setzt Cookies (_ga und _ga_&lt;ID&gt;, Speicherdauer bis zu zwei Jahre) und erfasst, wie
              Sie unsere Website nutzen: zum Beispiel aufgerufene Seiten, Verweildauer, ungefährer Standort (Land und
              Stadt), Gerät, Browser und woher Sie auf unsere Seite gekommen sind. Außerdem zählen wir Klicks auf
              Telefon-, WhatsApp- und E-Mail-Links sowie das erfolgreiche Absenden des Kontaktformulars, ohne dessen
              Inhalte. Nach Angaben von Google werden IP-Adressen in Google Analytics 4 nicht gespeichert. Google-Signale
              haben wir deaktiviert. Wir nutzen die Auswertungen, um unsere Website und unser Angebot zu verbessern.
            </p>
            <p>
              Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Sie können
              sie jederzeit mit Wirkung für die Zukunft in den{" "}
              <Link href="/cookie-einstellungen">Cookie-Einstellungen</Link> widerrufen. Mit Google haben wir einen
              Vertrag zur Auftragsverarbeitung (Datenverarbeitungsbedingungen für Google-Werbeprodukte) geschlossen.
              Daten können an Google LLC in die USA übermittelt werden; Google LLC ist unter dem EU-US Data Privacy
              Framework zertifiziert (Angemessenheitsbeschluss nach Art. 45 DSGVO). Ereignisdaten löscht Google
              Analytics nach zwei Monaten, nutzerbezogene Daten spätestens 14 Monate nach Ihrem letzten Besuch. Weitere
              Informationen: https://policies.google.com/privacy und https://business.safety.google/privacy/.
            </p>
          </section>
        ) : (
          <section>
            <h2>5. Lokaler Speicher für den Cookie-Hinweis</h2>
            <p>
              Diese Website verwendet ausschließlich technisch notwendige Verfahren. Damit der Hinweis nicht bei jedem
              Besuch erscheint, speichern wir Ihre Bestätigung im lokalen Speicher Ihres Browsers (localStorage,
              Schlüssel „topclean-cookie-consent“). Rechtsgrundlage ist § 25 Abs. 2 Nr. 2
              Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG) in Verbindung mit Art. 6 Abs. 1 lit. f
              DSGVO. Sie können den Eintrag jederzeit in den <Link href="/cookie-einstellungen">Cookie-Einstellungen</Link>{" "}
              oder über Ihre Browsereinstellungen löschen. Schriftarten und Videos werden von unserem eigenen Server
              geladen, nicht von Drittanbietern.
            </p>
          </section>
        )}
        <section>
          <h2>6. Kontaktaufnahme (Formular, E-Mail, Telefon)</h2>
          <p>
            Wenn Sie uns kontaktieren, verarbeiten wir die von Ihnen angegebenen Daten (z. B. Name, E-Mail-Adresse,
            Telefonnummer, Objektangaben, Nachricht), um Ihre Anfrage zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1
            lit. b DSGVO (Anbahnung eines Vertrags) und im Übrigen Art. 6 Abs. 1 lit. f DSGVO. Die Daten verwenden wir
            nur zur Bearbeitung Ihrer Anfrage.
          </p>
          <p>
            Das Kontaktformular übermitteln wir mit dem Dienst Web3Forms (Web3Creative, Indien) per E-Mail an uns. Dabei
            werden Ihre Formularangaben und Ihre IP-Adresse verarbeitet. Web3Forms nutzt Server von Amazon Web Services,
            Cloudflare und Hetzner; zur Abwehr von Spam werden IP-Adresse und E-Mail-Adresse an die Dienste CleanTalk und
            Akismet übermittelt. Web3Forms speichert Formulareinsendungen nach eigenen Angaben höchstens drei Jahre. Da
            der Dienst aus Indien betrieben wird, können Daten in Länder außerhalb der EU übermittelt werden; dies erfolgt
            auf Grundlage der EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO), die Bestandteil des
            Auftragsverarbeitungsvertrags von Web3Forms sind. Weitere Informationen: https://web3forms.com/privacy. Wenn
            Sie das Formular nicht nutzen möchten, erreichen Sie uns ebenso per Telefon, E-Mail oder WhatsApp.
          </p>
        </section>
        <section>
          <h2>7. Google-Bewertungen</h2>
          <p>
            Auf unserer Startseite zeigen wir Bewertungen aus unserem Google-Unternehmensprofil. Diese ruft unser Server
            über die Google Places API der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, ab und
            stellt sie als Text dar. Ihr Browser baut dabei keine Verbindung zu Google auf; Daten von Ihnen werden nicht
            an Google übermittelt. Erst wenn Sie einen Link zu Google anklicken (z. B. „Alle Bewertungen auf Google“ oder
            das Profil einer bewertenden Person), werden Daten an Google übertragen. Rechtsgrundlage für die Darstellung
            ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der Information über unsere Leistungen.
          </p>
        </section>
        <section>
          <h2>8. WhatsApp, Google Maps und externe Links</h2>
          <p>
            Unsere Website enthält Links zu WhatsApp und Google Maps. Erst wenn Sie einen solchen Link anklicken,
            werden Daten an den jeweiligen Anbieter übertragen (Meta Platforms Ireland Ltd. für WhatsApp, Google Ireland
            Limited für Google Maps). Es gelten dann deren Datenschutzbestimmungen.
          </p>
        </section>
        <section>
          <h2>9. Speicherdauer</h2>
          <p>
            Wir speichern personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck erforderlich ist oder
            gesetzliche Aufbewahrungspflichten bestehen (z. B. handels- und steuerrechtliche Fristen).
          </p>
        </section>
        <section>
          <h2>10. Ihre Rechte</h2>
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
          <h2>11. Beschwerderecht</h2>
          <p>
            Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Zuständig ist das Unabhängige
            Landeszentrum für Datenschutz Schleswig-Holstein (ULD), Holstenstraße 98, 24103 Kiel,
            www.datenschutzzentrum.de.
          </p>
        </section>
        <section>
          <h2>12. Datensicherheit und Änderungen</h2>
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
