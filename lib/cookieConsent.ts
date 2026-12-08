export type CookieConsent = {
  necessary: true;
  decidedAt: string;
};

const STORAGE_KEY = "topclean-cookie-consent";

export function getStoredConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CookieConsent) : null;
  } catch {
    return null;
  }
}

export function storeConsent() {
  const consent: CookieConsent = { necessary: true, decidedAt: new Date().toISOString() };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  window.dispatchEvent(new CustomEvent("topclean:cookie-consent-changed"));
}

export function clearConsent() {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent("topclean:cookie-consent-changed"));
}

export const COOKIE_CONSENT_CHANGED_EVENT = "topclean:cookie-consent-changed";
export const OPEN_COOKIE_BANNER_EVENT = "topclean:open-cookie-banner";

/**
 * CCM19 consent manager (Papoo Software & Media GmbH, servers in Germany).
 * The embed URL is public (it ships in every page). NEXT_PUBLIC_CCM19_SCRIPT_URL overrides it;
 * set it to "off" to fall back to the site's own minimal notice (CookieConsent).
 */
const CCM19_DEFAULT_URL =
  "https://cloud.ccm19.de/app.js?apiKey=676f7266cf98047003807e8d43e50a8635fc2b36e852e6a2&domain=6b1824e05407f255130cd872&lang=de_DE";
const rawCcm19Url = (process.env.NEXT_PUBLIC_CCM19_SCRIPT_URL || CCM19_DEFAULT_URL).trim().replace(/&amp;/g, "&");
export const ccm19ScriptUrl =
  rawCcm19Url && /^https:\/\/[^\s"'<>]+\/app\.js\?\S+$/.test(rawCcm19Url) ? rawCcm19Url : null;

type Ccm19Api = { openWidget?: () => void; openControlPanel?: () => void };

/** Re-opens the CCM19 dialog. Returns false when CCM19 is not loaded. */
export function openCcm19Settings() {
  const ccm = (window as Window & { CCM?: Ccm19Api }).CCM;
  if (!ccm?.openWidget) return false;
  ccm.openWidget();
  return true;
}
