import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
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
        <MessageCircle aria-hidden size={18} strokeWidth={1.75} />
        WhatsApp
      </a>
      <Link href="/#kontakt" className="mobile-action-bar-primary">
        Angebot anfordern
      </Link>
    </nav>
  );
}
