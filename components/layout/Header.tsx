"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceGroups, site, phoneHref } from "@/lib/site";

const navLinks = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Winterdienst", href: "/winterdienst" },
  { label: "Für Hausverwaltungen", href: "/hausverwaltungen" },
  { label: "Ratgeber", href: "/ratgeber" },
  { label: "Kontakt", href: "/kontakt" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Hide while reading downwards, return as soon as the visitor scrolls up.
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 240);
        lastY = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function closeMenu() {
    setMobileOpen(false);
  }

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${hidden && !mobileOpen ? " is-hidden" : ""}`}
    >
      <div className="page-width header-inner">
        <Link href="/" className="brand-lockup" aria-label={`${site.name} – Startseite`} onClick={closeMenu}>
          <Image src="/logo.png" alt="" width={54} height={54} loading="eager" className="brand-logo" />
          <span className="brand-wordmark">
            <strong>{site.shortName}</strong>
            <span>Gebäudeservice GmbH</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Hauptnavigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={!link.href.includes("#") && pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-contact">
          <a href={phoneHref} className="header-phone">{site.phoneDisplay}</a>
          <Link href="/#kontakt" className="header-cta">
            Angebot anfordern <ArrowUpRight aria-hidden size={16} strokeWidth={1.75} />
          </Link>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span>{mobileOpen ? "Schließen" : "Menü"}</span>
          <span className={`menu-glyph${mobileOpen ? " is-open" : ""}`} aria-hidden>
            <i />
            <i />
          </span>
        </button>
      </div>

      <div id="mobile-navigation" className={`mobile-nav${mobileOpen ? " is-open" : ""}`} hidden={!mobileOpen}>
        <nav className="mobile-nav-links" aria-label="Mobile Hauptnavigation">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              style={{ "--i": index } as CSSProperties}
              aria-current={!link.href.includes("#") && pathname === link.href ? "page" : undefined}
            >
              {link.label}
              <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
            </Link>
          ))}
        </nav>
        <div className="mobile-nav-services">
          {serviceGroups.map((group) => (
            <div key={group.title}>
              <p>{group.title}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={closeMenu}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mobile-nav-contact">
          <a href={phoneHref}>{site.phoneDisplay}</a>
          <Link href="/#kontakt" className="action-link action-link-primary" onClick={closeMenu}>
            Angebot anfordern <ArrowUpRight aria-hidden size={16} strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </header>
  );
}
