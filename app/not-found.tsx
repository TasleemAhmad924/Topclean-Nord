import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceGroups } from "@/lib/site";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const services = serviceGroups.flatMap((group) => group.items).slice(0, 8);
  return (
    <div className="content-page page-width motif motif-rings motif-at-tr">
      <header className="content-head">
        <h1>Diese Seite gibt es nicht (mehr).</h1>
        <p className="content-answer">
          Vielleicht wurde die Adresse geändert. Hier geht es zu unseren Leistungen – oder direkt zur Anfrage.
        </p>
      </header>
      <ul className="guide-list">
        {services.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>
              <span>
                <strong>{item.label}</strong>
                <small>{item.note}</small>
              </span>
              <ArrowUpRight aria-hidden size={22} strokeWidth={1.5} />
            </Link>
          </li>
        ))}
      </ul>
      <p className="not-found-actions">
        <Link className="action-link action-link-primary" href="/">Zur Startseite</Link>{" "}
        <Link className="action-link action-link-text" href="/kontakt">Kontakt</Link>
      </p>
    </div>
  );
}
