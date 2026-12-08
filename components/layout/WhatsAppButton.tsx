import { whatsappHref } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Floating WhatsApp contact, desktop and tablet only (above 820px).
 * Below that the MobileActionBar carries WhatsApp, so the two never stack.
 */
export function WhatsAppButton() {
  return (
    <a className="whatsapp-float" href={whatsappHref} target="_blank" rel="noopener noreferrer">
      <span className="whatsapp-float-label">WhatsApp schreiben</span>
      <span className="whatsapp-float-icon">
        <WhatsAppIcon size={28} />
      </span>
    </a>
  );
}
