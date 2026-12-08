/**
 * Ratgeber articles. Each answers one concrete question people (and AI search)
 * ask about cleaning and property services in Lübeck. Legal statements cite
 * their source; nothing here is a price list or legal advice.
 */
export interface GuideSection {
  /** Phrased as a question where possible – becomes the H2. */
  heading: string;
  paragraphs: string[];
  list?: string[];
  ordered?: boolean;
  table?: { caption: string; head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  title: string;
  /** ≤ 44 characters (layout appends " | Top Clean Gebäudeservice GmbH"). */
  metaTitle: string;
  metaDescription: string;
  /** 2–3 sentence answer shown directly below the H1. */
  answer: string;
  sections: GuideSection[];
  faq?: { question: string; answer: string }[];
  sources?: { label: string; url: string }[];
  services: { label: string; href: string }[];
  published: string;
  updated: string;
}

export const guides: Guide[] = [
  {
    slug: "raeum-und-streupflicht-luebeck",
    title: "Räum- und Streupflicht in Lübeck: Wer muss wann räumen?",
    metaTitle: "Räum- und Streupflicht in Lübeck",
    metaDescription:
      "Räum- und Streupflicht in Lübeck: Zeiten, Flächen, erlaubtes Streugut und Haftung für Eigentümer – kompakt erklärt. Plus: Pflicht an Winterdienst abgeben.",
    answer:
      "In Lübeck sind die Eigentümer der anliegenden Grundstücke verpflichtet, Gehwege von Schnee und Glätte zu befreien. Nachts gefallener Schnee muss werktags bis 7 Uhr und an Sonn- und Feiertagen bis 9 Uhr beseitigt sein, tagsüber unverzüglich; die Pflicht endet um 20 Uhr. Salz ist auf Gehwegen nicht erlaubt – gestreut wird mit abstumpfendem Material wie Sand oder Granulat.",
    sections: [
      {
        heading: "Wer ist in Lübeck räum- und streupflichtig?",
        paragraphs: [
          "Grundsätzlich ist die Gemeinde für den Winterdienst zuständig. Die Hansestadt Lübeck überträgt die Schnee- und Glättebeseitigung auf Gehwegen aber per Straßenreinigungssatzung auf die Eigentümerinnen und Eigentümer der anliegenden Grundstücke. Das gilt auch für Seiten- und Hinterfronten, wenn ein Grundstück an mehrere Straßen grenzt.",
          "In Mehrfamilienhäusern geben Eigentümer die Pflicht häufig per Mietvertrag an Mieter oder per Dienstleistungsvertrag an einen Winterdienst weiter. Die Verantwortung gegenüber der Stadt und eine Kontrollpflicht bleiben beim Eigentümer.",
        ],
      },
      {
        heading: "Welche Flächen müssen geräumt werden?",
        paragraphs: ["Nach dem Merkblatt der Entsorgungsbetriebe Lübeck (EBL) betrifft die Anliegerpflicht vor allem:"],
        list: [
          "Gehwege einschließlich Verbindungswege",
          "Begehbare Seitenstreifen in Straßen ohne ausgebauten Gehweg",
          "In verkehrsberuhigten Bereichen und Spielstraßen einen Streifen in der für Fußgänger erforderlichen Breite",
          "Bushaltestellen auf Gehwegen",
          "Fußgängerüberwege an Kreuzungen, soweit vom Gehweg aus erreichbar",
        ],
      },
      {
        heading: "Bis wann muss morgens geräumt und gestreut sein?",
        paragraphs: [
          "Die EBL nennen folgende Zeiten (Merkblatt, Stand Januar 2026). Maßgeblich ist der jeweils gültige Satzungstext.",
        ],
        table: {
          caption: "Räum- und Streuzeiten für Anlieger in Lübeck",
          head: ["Situation", "Frist"],
          rows: [
            ["Schnee oder Glätte in der Nacht, Werktag", "beseitigt bis 7:00 Uhr"],
            ["Schnee oder Glätte in der Nacht, Sonn- und Feiertag", "beseitigt bis 9:00 Uhr"],
            ["Schneefall oder Glätte tagsüber", "unverzüglich"],
            ["Ende der Anliegerpflicht", "20:00 Uhr"],
          ],
        },
      },
      {
        heading: "Welches Streugut ist erlaubt?",
        paragraphs: [
          "Auf Gehwegen dürfen in Lübeck keine Auftaumittel wie Salz verwendet werden. Erlaubt ist abstumpfendes Streugut, zum Beispiel körniger Sand oder Granulat. Wenn Streugut knapp wird, nennen die EBL Fugensand, Blähton oder Spielsand als Ausweichmaterial. Katzenstreu ist ungeeignet.",
        ],
      },
      {
        heading: "Wohin mit dem Schnee?",
        paragraphs: [
          "Schnee soll möglichst außerhalb von Gehweg, Radweg und Fahrbahn abgelagert werden, etwa auf Baumstreifen oder im Vorgarten. Hydranten, Gullys und die Standplätze und Wege der Mülltonnen sind freizuhalten.",
        ],
      },
      {
        heading: "Was droht, wenn nicht geräumt wird?",
        paragraphs: [
          "Wer die Räum- und Streupflicht verletzt, haftet bei Unfällen für Schadenersatz – gegenüber den Verletzten, deren Krankenkasse oder Berufsgenossenschaft. Unterlassener Winterdienst ist außerdem eine Ordnungswidrigkeit, und im Ernstfall sind strafrechtliche Folgen wegen fahrlässiger Körperverletzung möglich.",
        ],
      },
      {
        heading: "Wie übertrage ich die Pflicht an einen Winterdienst?",
        paragraphs: [
          "Mit einem schriftlichen Vertrag, der die Flächen, Einsatzzeiten, das Streugut und die Dokumentation regelt. Bei mehreren Objekten hilft eine Liste mit Adressen und Lageplänen. Beauftragen Sie den Dienst im Herbst, damit der Einsatzplan vor dem ersten Frost steht.",
        ],
        list: [
          "Flächen je Objekt mit Lageplan oder Fotos",
          "Einsatzzeiten passend zur Satzung",
          "Streugut (in Lübeck abstumpfend, kein Salz auf Gehwegen)",
          "Dokumentation der Einsätze",
          "Ansprechperson für die Saison",
        ],
        ordered: false,
      },
    ],
    faq: [
      {
        question: "Gelten die Lübecker Zeiten auch in Bad Schwartau oder Stockelsdorf?",
        answer: "Nein, jede Gemeinde regelt den Winterdienst in einer eigenen Satzung. Prüfen Sie die Satzung Ihrer Gemeinde oder fragen Sie beim Ordnungsamt nach.",
      },
      {
        question: "Muss ich als Mieter Schnee räumen?",
        answer: "Nur wenn der Mietvertrag oder die Hausordnung das wirksam regelt. Andernfalls bleibt die Pflicht beim Eigentümer.",
      },
      {
        question: "Wer räumt, wenn ich krank oder verreist bin?",
        answer: "Sie müssen eine Vertretung organisieren, zum Beispiel Nachbarn oder einen Winterdienst. Die Pflicht entfällt bei Abwesenheit nicht.",
      },
    ],
    sources: [
      { label: "Entsorgungsbetriebe Lübeck: Merkblatt Winterdienst (Stand Januar 2026)", url: "https://entsorgung.luebeck.de/files/Flyer/flyer_winterdienst_ebl_deutsch.pdf" },
      { label: "Entsorgungsbetriebe Lübeck: Satzungen", url: "https://www.entsorgung.luebeck.de/Satzungen" },
    ],
    services: [
      { label: "Winterdienst in Lübeck", href: "/winterdienst" },
      { label: "Hausmeisterservice", href: "/hausmeisterservice" },
    ],
    published: "2026-11-16",
    updated: "2026-11-16",
  },

  {
    slug: "treppenhausreinigung-nebenkosten",
    title: "Treppenhausreinigung über die Nebenkosten abrechnen",
    metaTitle: "Treppenhausreinigung & Nebenkosten",
    metaDescription:
      "Ist die Treppenhausreinigung umlagefähig? Was § 2 Nr. 9 BetrKV erlaubt, was im Mietvertrag stehen muss und wie Mieter nach § 35a EStG Steuern sparen.",
    answer:
      "Ja, die Kosten einer beauftragten Treppenhausreinigung sind als Kosten der Gebäudereinigung nach § 2 Nr. 9 Betriebskostenverordnung auf die Mieter umlegbar, wenn der Mietvertrag die Umlage vereinbart. Mieter können den auf sie entfallenden Anteil der Arbeitskosten nach § 35a EStG als haushaltsnahe Dienstleistung steuerlich geltend machen.",
    sections: [
      {
        heading: "Was zählt zur Gebäudereinigung nach BetrKV?",
        paragraphs: [
          "§ 2 Nr. 9 BetrKV nennt die Säuberung der gemeinsam genutzten Gebäudeteile: Zugänge, Flure, Treppen, Keller, Bodenräume, Waschküchen und den Fahrkorb des Aufzugs. Die Treppenhausreinigung fällt damit eindeutig darunter.",
        ],
      },
      {
        heading: "Welche Voraussetzungen gelten für die Umlage?",
        paragraphs: ["Damit Sie die Kosten umlegen können, sollten diese Punkte erfüllt sein:"],
        list: [
          "Der Mietvertrag vereinbart die Umlage der Betriebskosten (Verweis auf die BetrKV genügt).",
          "Die Kosten sind tatsächlich entstanden und laufend, nicht einmalig.",
          "Das Wirtschaftlichkeitsgebot ist beachtet: Preis und Umfang stehen in einem angemessenen Verhältnis.",
          "Die Rechnung lässt sich dem Objekt eindeutig zuordnen.",
        ],
      },
      {
        heading: "Was ist nicht umlagefähig?",
        paragraphs: [
          "Einmalige Sonderreinigungen, etwa nach einer Baumaßnahme, und Reparaturen gehören nicht zu den laufenden Betriebskosten. Auch Verwaltungsaufwand darf nicht über die Reinigungskosten abgerechnet werden.",
        ],
      },
      {
        heading: "Wie sparen Mieter Steuern mit § 35a EStG?",
        paragraphs: [
          "Für haushaltsnahe Dienstleistungen ermäßigt sich die Einkommensteuer um 20 Prozent der Arbeitskosten, höchstens 4.000 Euro im Jahr. Mieter können ihren Anteil geltend machen, wenn er in der Nebenkostenabrechnung oder einer Bescheinigung des Vermieters ausgewiesen ist. Materialkosten zählen nicht.",
        ],
        table: {
          caption: "Treppenhausreinigung: Umlage und Steuer im Überblick",
          head: ["Frage", "Antwort", "Grundlage"],
          rows: [
            ["Umlagefähig?", "Ja, wenn im Mietvertrag vereinbart", "§ 2 Nr. 9 BetrKV, § 556 BGB"],
            ["Steuerlich absetzbar?", "Ja, 20 % der Arbeitskosten, max. 4.000 € pro Jahr", "§ 35a Abs. 2 EStG"],
            ["Voraussetzung Steuer", "Ausweis in Abrechnung oder Bescheinigung", "§ 35a EStG"],
          ],
        },
      },
      {
        heading: "Was sollte im Angebot der Reinigungsfirma stehen?",
        paragraphs: [
          "Ein klares Leistungsverzeichnis (welche Flächen, welche Tätigkeit, welches Intervall) und ein Preis je Objekt. So lassen sich Kosten sauber abrechnen und Arbeitskosten für § 35a ausweisen.",
        ],
      },
    ],
    faq: [
      {
        question: "Darf der Vermieter die Treppenhausreinigung umlegen, wenn Mieter vorher selbst geputzt haben?",
        answer: "Eine Umstellung auf einen Reinigungsdienst ist möglich, wenn der Mietvertrag die Umlage dieser Kosten deckt. Im Zweifel sollte die Rechtslage im Einzelfall geprüft werden.",
      },
      {
        question: "Muss die Rechnung Arbeitskosten getrennt ausweisen?",
        answer: "Für § 35a EStG ist das sinnvoll, weil nur Arbeitskosten begünstigt sind. Ein guter Dienstleister weist sie auf Wunsch getrennt aus.",
      },
    ],
    sources: [
      { label: "§ 2 Betriebskostenverordnung (BetrKV)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
      { label: "§ 35a Einkommensteuergesetz (EStG)", url: "https://www.gesetze-im-internet.de/estg/__35a.html" },
      { label: "§ 556 Bürgerliches Gesetzbuch (BGB)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
    ],
    services: [
      { label: "Treppenhausreinigung in Lübeck", href: "/treppenhausreinigung" },
      { label: "Objektservice für Hausverwaltungen", href: "/hausverwaltungen" },
    ],
    published: "2026-11-16",
    updated: "2026-11-16",
  },

  {
    slug: "unterhaltsreinigung-grundreinigung-unterschied",
    title: "Unterhaltsreinigung oder Grundreinigung? Der Unterschied",
    metaTitle: "Unterhaltsreinigung vs. Grundreinigung",
    metaDescription:
      "Unterhaltsreinigung oder Grundreinigung? Unterschiede bei Ziel, Häufigkeit und Umfang – mit Tabelle und Tipps, wann Sie welche Reinigung brauchen.",
    answer:
      "Die Unterhaltsreinigung ist die regelmäßige Reinigung im laufenden Betrieb und hält ein Gebäude sauber. Die Grundreinigung ist eine intensive Reinigung in größeren Abständen und stellt einen sauberen Ausgangszustand wieder her. Die meisten Objekte brauchen beides: laufend Unterhaltsreinigung, ein- bis zweimal im Jahr eine Grundreinigung.",
    sections: [
      {
        heading: "Was unterscheidet die beiden Reinigungsarten?",
        paragraphs: ["Die wichtigsten Unterschiede auf einen Blick:"],
        table: {
          caption: "Unterhaltsreinigung und Grundreinigung im Vergleich",
          head: ["Merkmal", "Unterhaltsreinigung", "Grundreinigung"],
          rows: [
            ["Ziel", "Sauberkeit im Alltag halten", "Ausgangszustand wiederherstellen"],
            ["Häufigkeit", "Täglich bis wöchentlich", "Ein- bis zweimal im Jahr oder anlassbezogen"],
            ["Umfang", "Sichtbare Flächen, Sanitär, Böden, Abfall", "Alle Flächen inkl. Kalk, Rückstände, schwer erreichbare Bereiche"],
            ["Typischer Anlass", "Laufender Betrieb", "Auszug, Übergabe, Umbau, Schließzeiten"],
            ["Planung", "Fester Leistungsplan", "Einzeltermin mit Besichtigung"],
          ],
        },
      },
      {
        heading: "Wann reicht die Unterhaltsreinigung?",
        paragraphs: [
          "Solange Böden, Sanitär und Kontaktflächen regelmäßig gereinigt werden und sich keine hartnäckigen Ablagerungen bilden. Ein guter Leistungsplan legt für jede Raumart fest, was wie oft passiert.",
        ],
      },
      {
        heading: "Wann ist eine Grundreinigung nötig?",
        paragraphs: ["Typische Anlässe sind:"],
        list: [
          "Mieterwechsel oder Wohnungsübergabe",
          "Übernahme eines neuen Objekts durch einen neuen Reinigungsdienst",
          "Nach Renovierung oder Umbau",
          "Schließzeiten in Kitas und Schulen",
          "Sichtbare Ablagerungen, Kalk oder Pflegefilme auf Böden",
        ],
      },
      {
        heading: "Wie lassen sich beide kombinieren?",
        paragraphs: [
          "Sinnvoll ist eine Grundreinigung zum Start, danach die laufende Unterhaltsreinigung. Einmal im Jahr folgt eine weitere Grundreinigung, idealerweise in einer ruhigen Phase wie Ferien oder Nebensaison.",
        ],
      },
    ],
    services: [
      { label: "Unterhaltsreinigung in Lübeck", href: "/unterhaltsreinigung" },
      { label: "Grundreinigung in Lübeck", href: "/grundreinigung" },
      { label: "Bodenreinigung", href: "/bodenreinigung" },
    ],
    published: "2026-11-16",
    updated: "2026-11-16",
  },

  {
    slug: "kosten-gebaeudereinigung",
    title: "Was kostet Gebäudereinigung? Preisfaktoren und Angebotsvergleich",
    metaTitle: "Kosten der Gebäudereinigung",
    metaDescription:
      "Was kostet Gebäudereinigung in Lübeck? Die wichtigsten Preisfaktoren, übliche Abrechnungsmodelle und worauf Sie beim Vergleich von Angeboten achten.",
    answer:
      "Die Kosten einer Gebäudereinigung hängen vor allem von Fläche, Raumarten, Intervall, Bodenbelägen und Reinigungszeiten ab. Seriöse Anbieter nennen einen Preis erst nach einer Objektaufnahme und legen ein Leistungsverzeichnis bei. Vergleichen Sie Angebote deshalb nicht nur über den Endpreis, sondern über Umfang und Häufigkeit.",
    sections: [
      {
        heading: "Welche Faktoren bestimmen den Preis?",
        paragraphs: ["Diese Punkte haben den größten Einfluss:"],
        list: [
          "Fläche und Anzahl der Räume",
          "Raumarten: Sanitär und Küchen brauchen mehr Zeit als Büroflächen",
          "Intervall: täglich, mehrmals pro Woche oder seltener",
          "Bodenbeläge und Möblierung",
          "Reinigungszeiten: früh morgens, abends oder am Wochenende",
          "Sonderleistungen wie Fenster- oder Grundreinigung",
        ],
      },
      {
        heading: "Welche Abrechnungsmodelle gibt es?",
        paragraphs: ["In der Praxis sind drei Modelle üblich:"],
        table: {
          caption: "Abrechnungsmodelle in der Gebäudereinigung",
          head: ["Modell", "Geeignet für", "Worauf achten"],
          rows: [
            ["Monatspauschale", "Laufende Unterhalts- und Treppenhausreinigung", "Leistungsverzeichnis und Intervall müssen feststehen"],
            ["Preis je Einsatz", "Grund-, Bauend-, Ferienwohnungsreinigung", "Was genau im Einsatz enthalten ist"],
            ["Stundensatz", "Wechselnde oder schwer planbare Aufgaben", "Nachweis der geleisteten Stunden"],
          ],
        },
      },
      {
        heading: "Warum sind sehr günstige Angebote riskant?",
        paragraphs: [
          "In der Gebäudereinigung gilt ein tariflicher Branchenmindestlohn. Liegt ein Angebot weit unter dem Markt, fehlt oft Zeit für die vereinbarten Leistungen – oder Leistungen fehlen im Verzeichnis. Fragen Sie nach, wie viele Stunden kalkuliert sind.",
        ],
      },
      {
        heading: "Wie vergleiche ich Angebote richtig?",
        paragraphs: ["Prüfen Sie jedes Angebot auf dieselben Punkte:"],
        list: [
          "Identische Flächen und Raumliste",
          "Gleiches Intervall je Raumart",
          "Was ist enthalten, was kostet extra (Verbrauchsmaterial, Fenster)?",
          "Vertragslaufzeit und Kündigungsfrist",
          "Feste Ansprechperson und Reaktionszeit bei Mängeln",
        ],
      },
    ],
    services: [
      { label: "Gebäudereinigung in Lübeck", href: "/gebaeudereinigung" },
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung" },
      { label: "Büroreinigung", href: "/bueroreinigung" },
    ],
    published: "2026-11-16",
    updated: "2026-11-16",
  },

  {
    slug: "reinigungsfirma-beauftragen-checkliste",
    title: "Reinigungsfirma beauftragen: Checkliste für Angebot und Vertrag",
    metaTitle: "Reinigungsfirma beauftragen: Checkliste",
    metaDescription:
      "Reinigungsfirma beauftragen: Checkliste für Hausverwaltungen und Unternehmen – Leistungsverzeichnis, Versicherung, Schlüssel, Vertrag und Kontrolle.",
    answer:
      "Bevor Sie eine Reinigungsfirma beauftragen, sollten Leistungsverzeichnis, Intervalle, Preis, Ansprechperson, Schlüsselregelung, Versicherungsschutz und Kündigungsfrist schriftlich feststehen. Eine Objektbegehung vor dem Angebot ist ein gutes Zeichen. Diese Checkliste hilft beim Vergleich und bei der Vertragsprüfung.",
    sections: [
      {
        heading: "Was sollte vor der Anfrage feststehen?",
        paragraphs: ["Je klarer die Anfrage, desto vergleichbarer die Angebote:"],
        list: [
          "Adresse und Objektart",
          "Flächen und Raumliste, gern mit Grundriss",
          "Gewünschte Intervalle je Raumart",
          "Mögliche Reinigungszeiten",
          "Besondere Anforderungen, z. B. Hygieneplan",
        ],
      },
      {
        heading: "Welche Punkte gehören in den Vertrag?",
        paragraphs: ["Prüfen Sie, ob der Vertrag diese Punkte regelt:"],
        list: [
          "Leistungsverzeichnis mit Tätigkeiten und Häufigkeit",
          "Preis und was darin enthalten ist",
          "Laufzeit, Kündigungsfrist und Probezeit",
          "Schlüsselübergabe mit Protokoll",
          "Nachweis einer Betriebshaftpflichtversicherung",
          "Vorgehen bei Mängeln und Ausfällen (Vertretung)",
        ],
        ordered: true,
      },
      {
        heading: "Wie wird die Qualität kontrolliert?",
        paragraphs: [
          "Vereinbaren Sie regelmäßige Begehungen mit der Ansprechperson, besonders in den ersten Wochen. Mängel sollten schriftlich gemeldet und zeitnah nachgearbeitet werden.",
        ],
      },
      {
        heading: "Worauf sollten Hausverwaltungen zusätzlich achten?",
        paragraphs: [
          "Rechnungen je Objekt erleichtern die Betriebskostenabrechnung. Für den Winterdienst muss die Übertragung der Räum- und Streupflicht eindeutig formuliert sein.",
        ],
      },
    ],
    services: [
      { label: "Gebäudereinigung in Lübeck", href: "/gebaeudereinigung" },
      { label: "Objektservice für Hausverwaltungen", href: "/hausverwaltungen" },
    ],
    published: "2026-11-16",
    updated: "2026-11-16",
  },

  {
    slug: "endreinigung-ferienwohnung-checkliste",
    title: "Endreinigung Ferienwohnung: Checkliste für den Gästewechsel",
    metaTitle: "Endreinigung Ferienwohnung: Checkliste",
    metaDescription:
      "Endreinigung der Ferienwohnung: Checkliste für Küche, Bad, Schlafzimmer und Kontrolle – plus Tipps für Wechseltage an der Ostsee. Für Vermieter.",
    answer:
      "Eine gute Endreinigung der Ferienwohnung umfasst Küche, Bad, Böden und Oberflächen, frisch bezogene Betten und eine Kontrolle von Inventar und Schäden. Entscheidend ist eine feste Checkliste je Objekt, damit jeder Gast denselben Zustand vorfindet. An Wechseltagen bleibt oft nur wenig Zeit zwischen Check-out und Check-in.",
    sections: [
      {
        heading: "Was gehört in die Küche?",
        paragraphs: [],
        list: [
          "Geschirr spülen und einräumen, Spülmaschine leeren",
          "Kühlschrank leeren und auswischen",
          "Herd, Backofen und Mikrowelle reinigen",
          "Arbeitsflächen, Fronten und Spüle",
          "Müll entsorgen, Mülleimer reinigen",
        ],
      },
      {
        heading: "Was gehört ins Bad?",
        paragraphs: [],
        list: ["Dusche oder Wanne, Waschbecken, WC", "Spiegel und Armaturen", "Haare aus Abflüssen entfernen", "Handtücher bereitlegen, Verbrauchsmaterial auffüllen"],
      },
      {
        heading: "Was gehört in Wohn- und Schlafräume?",
        paragraphs: [],
        list: ["Betten frisch beziehen", "Staub wischen auf allen Flächen", "Böden saugen und wischen", "Sand aus Eingang und Balkon entfernen", "Fenster und Balkontüren auf Fingerabdrücke prüfen"],
      },
      {
        heading: "Was wird zum Schluss kontrolliert?",
        paragraphs: [
          "Inventar vollständig, nichts beschädigt, Fundsachen gesichert. Schäden werden direkt mit Foto an Vermieter oder Agentur gemeldet, damit sie vor dem nächsten Gast geklärt werden können.",
        ],
      },
      {
        heading: "Wie lassen sich Wechseltage planen?",
        paragraphs: [
          "Teilen Sie dem Reinigungsdienst den Belegungsplan früh mit. Bei mehreren Objekten an einem Tag wird die Tour nach Lage und Check-in-Zeit geplant.",
        ],
      },
    ],
    services: [
      { label: "Ferienwohnungsreinigung Ostsee", href: "/ferienwohnungsreinigung/ostsee" },
      { label: "Ferienwohnungsreinigung", href: "/ferienwohnungsreinigung" },
    ],
    published: "2026-11-16",
    updated: "2026-11-16",
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
