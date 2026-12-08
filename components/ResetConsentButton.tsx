"use client";

import { useState } from "react";
import { ccm19ScriptUrl, clearConsent, openCcm19Settings } from "@/lib/cookieConsent";

/** With CCM19: opens its settings dialog. Without: deletes the stored confirmation of the own notice. */
export function ResetConsentButton() {
  const [done, setDone] = useState(false);

  if (ccm19ScriptUrl) {
    return (
      <p>
        <button type="button" className="action-link action-link-primary" onClick={() => openCcm19Settings()}>
          Cookie-Einstellungen öffnen
        </button>
      </p>
    );
  }

  return (
    <p>
      <button
        type="button"
        className="action-link action-link-primary"
        onClick={() => {
          clearConsent();
          setDone(true);
        }}
      >
        Eintrag löschen
      </button>
      <span role="status" className="reset-consent-status">{done ? " Gelöscht – der Hinweis wird wieder angezeigt." : ""}</span>
    </p>
  );
}
