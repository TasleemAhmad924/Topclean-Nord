import type { Metadata } from "next";
import Link from "next/link";
import { ResetConsentButton } from "@/components/ResetConsentButton";

export const metadata: Metadata = {
  title: "Cookie-Einstellungen",
  description: "Diese Website verwendet nur technisch notwendige Speicherungen. Hier können Sie Ihre Bestätigung zurücksetzen.",
  alternates: { canonical: "/cookie-einstellungen" },
};

export default function CookieSettingsPage() {
  return (
    <div className="content-page page-width">
      <header className="content-head">
        <h1>Cookie-Einstellungen</h1>
      </header>
      <div className="content-body legal">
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
      </div>
    </div>
  );
}
