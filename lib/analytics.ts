/**
 * Google Analytics 4 (G-XFQJ2SGCVQ) is not loaded by this code: CCM19 injects the gtag
 * snippet only after the visitor allows "Statistik". Until then window.gtag is missing
 * and these calls do nothing. Mark the event names as key events in GA4 to count leads.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type LeadEvent = "generate_lead" | "click_phone" | "click_whatsapp" | "click_email";

export function trackEvent(name: LeadEvent, params: Record<string, string> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
