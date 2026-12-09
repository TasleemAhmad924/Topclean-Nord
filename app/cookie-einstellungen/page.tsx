import type { Metadata } from "next";
import Link from "next/link";
import { ResetConsentButton } from "@/components/ResetConsentButton";
import { ccm19ScriptUrl } from "@/lib/cookieConsent";

export const metadata: Metadata = {
  title: "Cookie-Einstellungen",
  description: "Welche Speicherungen diese Website nutzt und wie Sie Ihre Auswahl jederzeit ändern können.",
  alternates: { canonical: "/cookie-einstellungen" },
};

export default function CookieSettingsPage() {
  return (
    <div className="content-page page-width motif motif-dots motif-at-tr">
      <header className="content-head">
        <h1>Cookie-Einstellungen</h1>
      </header>
      <div className="content-body legal">
        {ccm19ScriptUrl ? (
          <>
            <section>
              <h2>Was speichert diese Website?</h2>
              <p>
                Ihre Einwilligungen verwalten wir mit dem Consent-Tool CCM19. Dort sehen Sie, welche Cookies und Dienste
                diese Website nutzt, und können Ihre Auswahl jederzeit ändern oder widerrufen. Details stehen in der{" "}
                <Link href="/datenschutz">Datenschutzerklärung</Link>.
              </p>
            </section>
            <section>
              <h2>Auswahl ändern</h2>
              <ResetConsentButton />
            </section>
          </>
        ) : (
          <>
            <section>
              <h2>Was speichert diese Website?</h2>
              <p>
                Wir verwenden keine Analyse-, Werbe- oder Tracking-Cookies. Gespeichert wird nur Ihre Bestätigung des
                Cookie-Hinweises im lokalen Speicher Ihres Browsers (Schlüssel „topclean-cookie-consent“), damit der
                Hinweis nicht bei jedem Besuch erscheint. Details stehen in der{" "}
                <Link href="/datenschutz">Datenschutzerklärung</Link>.
              </p>
            </section>
            <section>
              <h2>Bestätigung zurücksetzen</h2>
              <p>Mit dem Button löschen Sie den gespeicherten Eintrag. Der Hinweis erscheint dann erneut.</p>
              <ResetConsentButton />
            </section>
          </>
        )}
      </div>
    </div>
  );
}
