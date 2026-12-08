"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/** Counts clicks on phone, WhatsApp and e-mail links anywhere on the page (only after consent). */
export function AnalyticsEvents() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.getAttribute("href") ?? "";
      const params = { link_location: window.location.pathname };
      if (href.startsWith("tel:")) trackEvent("click_phone", params);
      else if (href.startsWith("mailto:")) trackEvent("click_email", params);
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackEvent("click_whatsapp", params);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
