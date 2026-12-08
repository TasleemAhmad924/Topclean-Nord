/**
 * Single source of truth for company facts (NAP), the entity description and
 * the service list. Every page, the JSON-LD graph, llms.txt and the footer read
 * from here, so name, address and phone stay identical everywhere.
 *
 * Values marked `TODO` are facts we do not know yet. They are `null` on purpose:
 * components render nothing for them, and the schema leaves them out. Nothing
 * here may be invented – fill them in only with confirmed information.
 */
export const site = {
  /** Brand name used everywhere (Website, Google-Profil, Verzeichnisse). */
  name: "TopClean Gebäudeservice GmbH",
  shortName: "TopClean",
  /** Firmierung laut Handelsregister. TODO: exakte Schreibweise mit dem Registerauszug abgleichen. */
  legalName: "TopClean Gebäudeservice GmbH",
  legalForm: "GmbH",
  /** Geschäftsführer (vertretungsberechtigt). TODO: mit Handelsregister abgleichen. */
  owner: "Alparslan Berat Kücük",
  ownerRole: "Geschäftsführer",
  /** TODO: Registergericht und HRB-Nummer – Pflichtangabe im Impressum einer GmbH. */
  registerCourt: null as null | string,
  registerNumber: null as null | string,
  /** TODO: Umsatzsteuer-Identifikationsnummer (falls vorhanden). */
  vatId: null as null | string,
  url: "https://www.topcleannord.de",
  /** Short description for meta tags and the footer. */
  description:
    "Gebäudereinigung, Treppenhausreinigung, Winterdienst und Hausmeisterservice in Lübeck und Umgebung – für Hausverwaltungen, Unternehmen und Einrichtungen.",
  /**
   * The one entity description. Used verbatim in JSON-LD, llms.txt, /ueber-uns
   * and as the first sentences AI systems and search engines see about us.
   * Keep it identical in Google-Profil, Bing Places and directory listings.
   */
  entityDescription:
    "TopClean Gebäudeservice GmbH ist ein familiengeführter Reinigungs- und Objektdienstleister mit Sitz in Lübeck (Krempelsdorfer Allee 70). Das Unternehmen übernimmt Gebäude-, Unterhalts- und Treppenhausreinigung, Winterdienst, Hausmeisterservice sowie Sonder- und Ferienwohnungsreinigung für Hausverwaltungen, Unternehmen, Einrichtungen und Privatkunden in Lübeck und Umgebung.",
  address: {
    street: "Krempelsdorfer Allee 70",
    postalCode: "23556",
    city: "Lübeck",
    region: "Schleswig-Holstein",
    country: "DE",
  },
  /** TODO: Koordinaten des Firmensitzes (Google Maps → Rechtsklick auf den Eingang), z. B. { latitude: 53.88, longitude: 10.66 }. */
  geo: null as null | { latitude: number; longitude: number },
  phone: "+49 176 23483923",
  phoneDisplay: "+49 176 23483923",
  email: "info@topcleannord.de",
  whatsappNumber: "4917623483923",
  region: "Lübeck & Umgebung",
  /**
   * TODO: Öffnungszeiten / telefonische Erreichbarkeit, e.g.
   * [{ days: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "07:00", closes: "17:00" }]
   */
  openingHours: null as null | { days: string[]; opens: string; closes: string }[],
  /** TODO: Gründungsjahr (YYYY). */
  foundingDate: null as null | string,
  /** TODO: Anzahl Mitarbeitende (z. B. "5–10"). */
  employees: null as null | string,
  /** TODO: Betriebshaftpflicht (Versicherer, Deckungssumme) – nur bestätigte Angaben. */
  insurance: null as null | string,
  /** TODO: Mitgliedschaften (Innung, IHK-Eintrag …) – nur bestätigte Angaben. */
  memberships: [] as string[],
  /**
   * Profile URLs for schema.org `sameAs` (Google Business Profile, Bing Places,
   * Facebook, Gelbe Seiten …). Add each one as soon as the listing is live –
   * matching entries help search engines tie the listings to this site.
   */
  sameAs: [
    // Google-Unternehmensprofil (dort noch als „Top Clean Gebäudeservice GmbH“ geführt)
    "https://maps.google.com/?cid=4013118099879644503",
  ] as string[],
} as const;

export const whatsappHref = `https://wa.me/${site.whatsappNumber}`;
export const phoneHref = `tel:${site.phone.replace(/\s+/g, "")}`;
export const mailHref = `mailto:${site.email}`;
export const businessId = `${site.url}/#business`;

export type ServiceLink = { label: string; href: string; note: string };

/** Single source for every indexable service page (nav, footer, schema, sitemap). */
export const serviceGroups: { title: string; href: string; items: ServiceLink[] }[] = [
  {
    title: "Für Hausverwaltungen & Immobilien",
    href: "/hausverwaltungen",
    items: [
      { label: "Treppenhausreinigung", href: "/treppenhausreinigung", note: "Stufen, Podeste, Geländer, Eingänge" },
      { label: "Winterdienst", href: "/winterdienst", note: "Räumen und Streuen von Wegen und Zufahrten" },
      { label: "Hausmeisterservice", href: "/hausmeisterservice", note: "Außenanlagen, Zuständigkeiten, Meldewege" },
      { label: "Glas- & Fensterreinigung", href: "/glasreinigung", note: "Fenster, Rahmen, Glasflächen" },
    ],
  },
  {
    title: "Für Unternehmen & Einrichtungen",
    href: "/gebaeudereinigung",
    items: [
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung", note: "Laufende Reinigung im festen Rhythmus" },
      { label: "Büroreinigung", href: "/bueroreinigung", note: "Arbeits- und Gemeinschaftsbereiche" },
      { label: "Praxisreinigung", href: "/praxisreinigung", note: "Abgestimmt auf den Praxisalltag" },
      { label: "Kita-Reinigung", href: "/kita-reinigung", note: "Abläufe mit dem Träger abgestimmt" },
      { label: "Schulreinigung", href: "/schulreinigung", note: "Klassenräume, Flure, Sanitärbereiche" },
      { label: "Hotelreinigung", href: "/hotelreinigung", note: "Zimmer, Lobby und Nebenflächen" },
      { label: "Fitnessstudio-Reinigung", href: "/fitnessstudio-reinigung", note: "Trainingsflächen, Umkleiden, Duschen" },
    ],
  },
  {
    title: "Sonderreinigung, Privat & Ferien",
    href: "/leistungen",
    items: [
      { label: "Grundreinigung", href: "/grundreinigung", note: "Gründlich, einmalig oder periodisch" },
      { label: "Bodenreinigung", href: "/bodenreinigung", note: "Belagsgerechte Reinigung und Pflege" },
      { label: "Bauendreinigung", href: "/bauendreinigung", note: "Vor Übergabe und Bezug" },
      { label: "Privathaushalt-Reinigung", href: "/privathaushalt-reinigung", note: "Regelmäßig oder einmalig zu Hause" },
      { label: "Ferienwohnungsreinigung Ostsee", href: "/ferienwohnungsreinigung/ostsee", note: "Travemünde, Timmendorfer Strand, Scharbeutz" },
      { label: "Ferienwohnungsreinigung Hamburg", href: "/ferienwohnungsreinigung/hamburg", note: "Nach individueller Prüfung" },
    ],
  },
];

export const serviceAreaTowns = [
  "Lübeck",
  "Bad Schwartau",
  "Stockelsdorf",
  "Ratekau",
  "Travemünde",
  "Timmendorfer Strand",
  "Scharbeutz",
  "Reinfeld",
  "Groß Grönau",
  "Krummesse",
  "Lüdersdorf",
] as const;

/** Date the content was last reviewed. Shown as „Zuletzt aktualisiert“ and used as dateModified. */
export const contentUpdated = "2026-12-08";

export function formatDateDe(iso: string) {
  return new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Berlin" }).format(
    new Date(`${iso}T12:00:00Z`),
  );
}
