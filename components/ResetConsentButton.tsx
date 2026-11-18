"use client";

import { useState } from "react";
import { clearConsent } from "@/lib/cookieConsent";

export function ResetConsentButton() {
  const [done, setDone] = useState(false);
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
