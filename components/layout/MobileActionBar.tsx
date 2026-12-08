import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { phoneHref, whatsappHref } from "@/lib/site";

/** Thumb-reachable contact bar, shown below 820px only (see pages.css). */
export function MobileActionBar() {
  return (
    <nav className="mobile-action-bar" aria-label="Schnellkontakt">
      <a href={phoneHref}>
        <Phone aria-hidden size={18} strokeWidth={1.75} />
        Anrufen
      </a>
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon size={18} className="mobile-action-bar-wa" />
        WhatsApp
      </a>
      <Link href="/#kontakt" className="mobile-action-bar-primary">
        Angebot anfordern
      </Link>
    </nav>
  );
}
