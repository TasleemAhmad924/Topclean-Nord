import Link from "next/link";
import Image from "next/image";
import { serviceGroups, site, mailHref, phoneHref, whatsappHref } from "@/lib/site";

const legalLinks = [
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Ratgeber", href: "/ratgeber" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
  { label: "Cookie-Einstellungen", href: "/cookie-einstellungen" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-about">
          <Link href="/" className="footer-brand">
            <Image src="/logo.png" alt="" width={48} height={48} />
            <span>{site.shortName}<small>Gebäudeservice GmbH</small></span>
          </Link>
          <p>
            Familiengeführter Gebäudeservice aus Lübeck – für Hausverwaltungen, Unternehmen, Einrichtungen und
            Privatkunden in Lübeck und Umgebung.
          </p>
          <address className="footer-nap">
            <strong>{site.name}</strong>
            <span>{site.address.street}</span>
            <span>{site.address.postalCode} {site.address.city}</span>
            <a href={phoneHref}>{site.phoneDisplay}</a>
            <a href={mailHref}>{site.email}</a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </address>
        </div>

        {serviceGroups.map((group) => (
          <div className="footer-column" key={group.title}>
            <p className="footer-heading">
              <Link href={group.href}>{group.title}</Link>
            </p>
            <ul>
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="page-width footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} {site.name} · Gebäudereinigung in Lübeck, Bad Schwartau & Ostholstein
          </p>
          <ul>
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
