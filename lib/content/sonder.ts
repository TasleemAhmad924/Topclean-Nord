import type { ServicePageContent } from "@/lib/servicePageContent";
import { standardLocations } from "@/lib/content/shared";

const ferienImage = {
  src: "/images/ferienwohnung/ferienwohnung-reinigung-timmendorf-3.jpg",
  alt: "Gereinigtes Schlafzimmer einer Ferienwohnung in Timmendorfer Strand",
  caption: "Ferienobjekt · Timmendorfer Strand",
};

const ferienProcess = [
  "Sie nennen Objekte, Adressen, Ausstattung und typische Wechseltage.",
  "Wir klären Schlüsselübergabe, Wäsche und Checkliste je Objekt.",
  "Sie erhalten ein Angebot je Wechsel oder als Pauschale.",
  "Die Wechsel laufen nach Belegungsplan, Auffälligkeiten melden wir mit Foto.",
];

export const sonderPages: Record<string, ServicePageContent> = {
  grundreinigung: {
    canonical: "/grundreinigung",
    service: "Grundreinigung",
    title: "Grundreinigung in Lübeck für Gewerbe, Einrichtungen und Wohnungen",
    displayTitle: "Grund­reinigung in Lübeck",
    metaTitle: "Grundreinigung in Lübeck",
    metaDescription:
      "Grundreinigung in Lübeck: intensive Reinigung von Böden, Sanitär, Küchen und Flächen – nach Auszug, Umbau oder einmal im Jahr. Angebot anfordern.",
    lead:
      "Intensive Reinigung, die über die laufende Reinigung hinausgeht – einmalig, nach Auszug oder Umbau, oder als jährlicher Termin.",
    answer: {
      question: "Was ist eine Grundreinigung?",
      text:
        "Eine Grundreinigung ist eine gründliche Reinigung aller vereinbarten Flächen, die auch hartnäckige Verschmutzungen, Kalk und Rückstände entfernt, die bei der Unterhaltsreinigung bleiben. Sie wird typischerweise ein- bis zweimal im Jahr, nach einem Auszug oder vor einer Übergabe durchgeführt. TopClean Nord übernimmt Grundreinigungen in Lübeck für Gewerbe, Einrichtungen und Wohnungen.",
    },
    scope: {
      title: "Was gehört zur Grundreinigung?",
      points: [
        "Böden intensiv reinigen, Rückstände alter Pflegemittel entfernen",
        "Sanitärräume entkalken und gründlich reinigen",
        "Küchen inklusive Fronten und Geräte außen",
        "Türen, Zargen, Heizkörper und Fensterbänke",
        "Schwer erreichbare Bereiche und Ecken",
        "Fenster nach Absprache",
      ],
    },
    audiences: ["Unternehmen und Praxen", "Kitas und Schulen in Schließzeiten", "Hausverwaltungen bei Mieterwechsel", "Privathaushalte"],
    sections: [
      {
        title: "Wann ist eine Grundreinigung sinnvoll?",
        body:
          "Nach einem Auszug, vor einer Wohnungsübergabe, nach Renovierungen, bei Übernahme eines neuen Objekts oder als jährlicher Termin, wenn die laufende Reinigung an ihre Grenzen kommt.",
      },
      {
        title: "Wie lange dauert eine Grundreinigung?",
        body: "Das hängt von Fläche und Zustand ab. Nach einer Besichtigung oder anhand von Fotos nennen wir Ihnen Umfang, Personaleinsatz und Termin.",
      },
    ],
    priceFactors: ["Fläche und Raumarten", "Grad der Verschmutzung", "Bodenbeläge und gewünschte Pflege", "Fenster inklusive oder nicht", "Termin (z. B. Wochenende)"],
    locations: standardLocations,
    faq: [
      {
        question: "Was ist der Unterschied zwischen Grund- und Unterhaltsreinigung?",
        answer: "Die Unterhaltsreinigung ist regelmäßig und hält den Zustand. Die Grundreinigung ist intensiv und stellt einen sauberen Ausgangszustand wieder her.",
      },
      {
        question: "Wie oft sollte eine Grundreinigung erfolgen?",
        answer: "In Gewerbe und Einrichtungen meist ein- bis zweimal im Jahr, in Wohnungen bei Bedarf oder vor einer Übergabe.",
      },
      {
        question: "Übernehmen Sie Grundreinigungen nach Auszug?",
        answer: "Ja. Für Hausverwaltungen und Vermieter reinigen wir Wohnungen zwischen zwei Mietverhältnissen.",
      },
      {
        question: "Was kostet eine Grundreinigung?",
        answer: "Das hängt von Fläche, Zustand und Umfang ab. Mit Fotos oder nach einer Besichtigung erhalten Sie ein Festpreisangebot.",
      },
      {
        question: "Muss ich während der Reinigung anwesend sein?",
        answer: "Nein. Nach Schlüsselübergabe und Abnahme der Checkliste arbeiten wir selbstständig. Die Abnahme machen wir gern gemeinsam.",
      },
    ],
    related: [
      { label: "Bodenreinigung", href: "/bodenreinigung", description: "Belagsgerechte Reinigung und Pflege." },
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung", description: "Den Zustand nach der Grundreinigung halten." },
      { label: "Ratgeber: Unterhalts- oder Grundreinigung?", href: "/ratgeber/unterhaltsreinigung-grundreinigung-unterschied", description: "Unterschiede und Intervalle." },
    ],
  },

  bodenreinigung: {
    canonical: "/bodenreinigung",
    service: "Bodenreinigung",
    title: "Bodenreinigung in Lübeck – Reinigung und Pflege nach Belag",
    displayTitle: "Boden­reinigung in Lübeck",
    metaTitle: "Bodenreinigung in Lübeck",
    metaDescription:
      "Bodenreinigung in Lübeck: Fliesen, Linoleum, Vinyl, Stein und Teppich belagsgerecht reinigen und pflegen – für Gewerbe, Einrichtungen und Wohnanlagen.",
    lead:
      "Reinigung und Pflege von Hart- und Textilböden – mit Verfahren und Mitteln, die zum Belag passen.",
    answer: {
      question: "Was gehört zu einer professionellen Bodenreinigung?",
      text:
        "Eine professionelle Bodenreinigung entfernt Schmutz und alte Pflegefilme mit einem Verfahren, das zum Belag passt – etwa Scheuersaugen bei Fliesen, Nassreinigung bei Linoleum oder Sprühextraktion bei Teppich. Danach wird der Boden nach Herstellervorgabe gepflegt. TopClean Nord reinigt Böden in Lübeck für Gewerbe, Einrichtungen und Wohnanlagen.",
    },
    scope: {
      title: "Welche Böden reinigt TopClean Nord?",
      points: [
        "Fliesen und Feinsteinzeug",
        "Linoleum, PVC und Vinyl",
        "Natur- und Kunststein, Terrazzo",
        "Teppichböden",
        "Sport- und Gummiböden",
        "Pflege und Schutzbeschichtung nach Herstellervorgabe",
      ],
    },
    audiences: ["Gewerbe und Büros", "Kitas, Schulen und Praxen", "Hausverwaltungen (Treppenhäuser, Flure)", "Studios und Sportflächen"],
    sections: [
      {
        title: "Warum belagsgerecht reinigen?",
        body:
          "Falsche Mittel können Böden dauerhaft beschädigen: Säure greift Naturstein an, zu viel Wasser schadet Holz und Laminat. Deshalb klären wir vor dem Termin Belag und Herstellerangaben.",
      },
      {
        title: "Einmalig oder als Teil der laufenden Reinigung?",
        body: "Beides ist möglich. Die intensive Bodenreinigung ergänzt die Unterhaltsreinigung, die den Zustand danach hält.",
      },
    ],
    priceFactors: ["Fläche", "Belagart und Zustand", "Verfahren (Reinigung, Pflege, Beschichtung)", "Möblierung und Zugänglichkeit", "Trocknungszeiten und Termin"],
    locations: standardLocations,
    faq: [
      {
        question: "Welche Böden können gereinigt werden?",
        answer: "Fliesen, Linoleum, PVC, Vinyl, Naturstein, Terrazzo, Teppich sowie Sport- und Gummiböden. Den Belag prüfen wir vor dem Angebot.",
      },
      {
        question: "Wie lange ist der Boden nach der Reinigung nicht begehbar?",
        answer: "Das hängt vom Verfahren ab. Nach einer Nassreinigung meist kurz, nach einer Beschichtung länger – die Zeit nennen wir im Angebot.",
      },
      {
        question: "Reinigen Sie auch Teppichböden?",
        answer: "Ja, nach Prüfung von Material und Verschmutzung.",
      },
      {
        question: "Wie oft sollte ein Boden grundgereinigt werden?",
        answer: "In stark genutzten Bereichen meist ein- bis zweimal im Jahr, sonst bei Bedarf.",
      },
      {
        question: "Was kostet die Bodenreinigung?",
        answer: "Das hängt von Fläche, Belag und Verfahren ab. Mit Fotos und ungefährer Quadratmeterzahl erstellen wir ein Angebot.",
      },
    ],
    related: [
      { label: "Grundreinigung", href: "/grundreinigung", description: "Intensivreinigung aller Flächen." },
      { label: "Treppenhausreinigung", href: "/treppenhausreinigung", description: "Terrazzo- und Fliesentreppen im Intervall." },
    ],
  },

  bauendreinigung: {
    canonical: "/bauendreinigung",
    service: "Bauendreinigung",
    title: "Bauendreinigung in Lübeck vor Übergabe und Bezug",
    displayTitle: "Bau­endreinigung in Lübeck",
    metaTitle: "Bauendreinigung in Lübeck",
    metaDescription:
      "Bauendreinigung in Lübeck: Bauschmutz, Staub, Kleber- und Farbreste entfernen – vor Übergabe oder Bezug. Für Bauträger und Eigentümer. Termin anfragen.",
    lead:
      "Reinigung nach Bau- und Umbauarbeiten, abgestimmt auf Baufortschritt und Übergabetermin.",
    answer: {
      question: "Was ist eine Bauendreinigung?",
      text:
        "Die Bauendreinigung ist die Reinigung nach Abschluss der Bauarbeiten: Sie entfernt Baustaub, Kleber-, Farb- und Mörtelreste von Böden, Fenstern, Türen und Sanitärobjekten, damit ein Objekt übergeben oder bezogen werden kann. TopClean Nord übernimmt Bauendreinigungen in Lübeck für Bauträger, Handwerksbetriebe und Eigentümer. Den Termin stimmen wir mit dem Bauzeitenplan ab.",
    },
    scope: {
      title: "Was gehört zur Bauendreinigung?",
      points: [
        "Baustaub von allen Flächen entfernen",
        "Fenster, Rahmen und Fensterbänke inklusive Aufkleber",
        "Böden belagsgerecht reinigen",
        "Sanitärobjekte und Fliesen",
        "Türen, Zargen, Schalter und Heizkörper",
        "Treppenhäuser und Allgemeinflächen",
      ],
    },
    audiences: ["Bauträger und Generalunternehmer", "Handwerksbetriebe", "Eigentümer nach Sanierung", "Hausverwaltungen"],
    sections: [
      {
        title: "Grob- oder Feinreinigung?",
        body:
          "Die Bau-Grobreinigung entfernt Bauschutt und groben Schmutz während der Bauphase. Die Bauendreinigung (Feinreinigung) kommt zum Schluss und macht das Objekt übergabefertig. Wir übernehmen beides oder nur den letzten Schritt.",
      },
      {
        title: "Was muss vorab geklärt sein?",
        body: "Fertigstellungstermin, Zugang, Strom und Wasser vor Ort, Entsorgung und laufende Arbeiten anderer Gewerke. Je früher wir den Termin kennen, desto sicherer ist er.",
      },
    ],
    priceFactors: ["Fläche und Anzahl der Einheiten", "Grad der Verschmutzung", "Fensteranteil", "Grob- und/oder Feinreinigung", "Termindruck"],
    locations: standardLocations,
    faq: [
      {
        question: "Wann sollte die Bauendreinigung beauftragt werden?",
        answer: "Sobald der Fertigstellungstermin absehbar ist. Durchgeführt wird sie, wenn alle Gewerke fertig sind.",
      },
      {
        question: "Werden Aufkleber und Schutzfolien entfernt?",
        answer: "Ja, Aufkleber an Fenstern und Türen gehören zur Feinreinigung. Schutzfolien nach Absprache.",
      },
      {
        question: "Übernehmen Sie auch die Grobreinigung während der Bauphase?",
        answer: "Ja, nach Absprache. Die Entsorgung von Bauschutt regeln wir im Angebot.",
      },
      {
        question: "Was kostet eine Bauendreinigung?",
        answer: "Das hängt von Fläche, Verschmutzung und Fensteranteil ab. Mit Grundriss und Fotos erstellen wir ein Angebot.",
      },
      {
        question: "Reinigen Sie auch einzelne Wohnungen nach Renovierung?",
        answer: "Ja, von der einzelnen Wohnung bis zum Mehrfamilienhaus.",
      },
    ],
    related: [
      { label: "Grundreinigung", href: "/grundreinigung", description: "Intensivreinigung nach Auszug oder Umbau." },
      { label: "Glas- & Fensterreinigung", href: "/glasreinigung", description: "Fenster nach dem Bau streifenfrei." },
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung", description: "Laufende Reinigung nach dem Bezug." },
    ],
  },

  "privathaushalt-reinigung": {
    canonical: "/privathaushalt-reinigung",
    service: "Privathaushalt-Reinigung",
    title: "Reinigung für Privathaushalte in Lübeck",
    displayTitle: "Reinigung für Privat­haushalte in Lübeck",
    metaTitle: "Haushaltsreinigung in Lübeck – privat",
    metaDescription:
      "Reinigung für Privathaushalte in Lübeck: regelmäßig oder einmalig, Wohnung, Bad, Küche und Fenster. Mit Rechnung, nach § 35a EStG absetzbar. Anfragen.",
    lead:
      "Regelmäßige oder einmalige Reinigung Ihrer Wohnung oder Ihres Hauses – mit fester Ansprechperson und ordentlicher Rechnung.",
    answer: {
      question: "Was umfasst die Reinigung im Privathaushalt?",
      text:
        "Die Reinigung im Privathaushalt umfasst Böden, Bad, Küche, Staubwischen und auf Wunsch Fenster – regelmäßig oder als einmaliger Termin. TopClean Nord reinigt Wohnungen und Häuser in Lübeck und Umgebung mit Rechnung. 20 Prozent der Arbeitskosten, höchstens 4.000 Euro im Jahr, können nach § 35a EStG als haushaltsnahe Dienstleistung von der Steuer abgezogen werden.",
    },
    scope: {
      title: "Was wird im Haushalt gereinigt?",
      points: [
        "Böden saugen und wischen",
        "Bad und WC",
        "Küche: Arbeitsflächen, Fronten, Spüle, Geräte außen",
        "Staubwischen auf freien Flächen",
        "Betten beziehen nach Absprache",
        "Fenster nach Absprache",
      ],
    },
    audiences: ["Berufstätige und Familien", "Seniorinnen und Senioren", "Eigentümer vor Verkauf oder Vermietung", "Mieter vor dem Auszug"],
    sections: [
      {
        title: "Regelmäßig oder einmalig?",
        body:
          "Regelmäßige Termine – wöchentlich oder vierzehntäglich – halten den Haushalt im Alltag sauber. Einmalige Termine eignen sich vor Feiertagen, nach einem Umzug oder vor einer Übergabe.",
      },
      {
        title: "Wie lässt sich die Reinigung steuerlich absetzen?",
        body:
          "Nach § 35a Abs. 2 EStG mindern 20 Prozent der Arbeitskosten haushaltsnaher Dienstleistungen die Einkommensteuer, höchstens 4.000 Euro im Jahr. Voraussetzung sind eine Rechnung und die Zahlung per Überweisung. Barzahlungen werden nicht anerkannt.",
      },
    ],
    priceFactors: ["Wohnfläche und Anzahl der Räume", "Häufigkeit", "Zustand bei Erstreinigung", "Zusatzleistungen wie Fenster", "Termin"],
    locations: ["Lübeck – alle Stadtteile", "Bad Schwartau · Stockelsdorf · Ratekau", "Weitere Orte nach Absprache"],
    faq: [
      {
        question: "Kann ich die Haushaltsreinigung von der Steuer absetzen?",
        answer: "Ja. Nach § 35a EStG mindern 20 Prozent der Arbeitskosten die Steuer, höchstens 4.000 Euro im Jahr. Nötig sind Rechnung und Überweisung.",
      },
      {
        question: "Muss ich während der Reinigung zu Hause sein?",
        answer: "Nein. Nach dem ersten Termin und der Schlüsselübergabe ist das nicht nötig.",
      },
      {
        question: "Bringen Sie Reinigungsmittel mit?",
        answer: "Auf Wunsch ja. Wenn Sie eigene Mittel bevorzugen, verwenden wir diese.",
      },
      {
        question: "Kommt immer dieselbe Person?",
        answer: "Wir planen feste Zuständigkeiten, damit Abläufe und Wünsche bekannt sind. Bei Urlaub oder Krankheit sorgen wir für Vertretung.",
      },
      {
        question: "Bieten Sie auch Endreinigung nach Auszug an?",
        answer: "Ja, als einmalige Grundreinigung vor der Wohnungsübergabe.",
      },
    ],
    related: [
      { label: "Grundreinigung", href: "/grundreinigung", description: "Gründliche Reinigung vor Übergabe oder nach Auszug." },
      { label: "Glas- & Fensterreinigung", href: "/glasreinigung", description: "Fenster innen und außen." },
    ],
  },

  ferienwohnungsreinigung: {
    canonical: "/ferienwohnungsreinigung",
    service: "Ferienwohnungsreinigung",
    title: "Ferienwohnungsreinigung an der Lübecker Bucht und in Hamburg",
    displayTitle: "Ferien­wohnungs­reinigung an der Lübecker Bucht",
    metaTitle: "Ferienwohnungsreinigung Ostsee & Hamburg",
    metaDescription:
      "Endreinigung und Wechselservice für Ferienwohnungen in Travemünde, Timmendorfer Strand, Scharbeutz und Hamburg. Für Vermieter und Agenturen – anfragen.",
    lead:
      "Endreinigung zwischen Aufenthalten für Ferienvermieter, Agenturen und Betreiber mehrerer Ferienobjekte.",
    answer: {
      question: "Was gehört zur Endreinigung einer Ferienwohnung?",
      text:
        "Zur Endreinigung einer Ferienwohnung gehören Küche, Bad, Böden und Oberflächen, das Beziehen der Betten und eine Kontrolle der Ausstattung vor dem nächsten Gast. TopClean Nord übernimmt den Wechselservice an der Lübecker Bucht – in Travemünde, Timmendorfer Strand und Scharbeutz – sowie nach Prüfung in Hamburg. Wäsche, Schlüssel und Checkliste regeln wir je Objekt.",
    },
    scope: {
      title: "Was wird beim Wechsel erledigt?",
      points: [
        "Küche inklusive Geschirr, Kühlschrank und Geräte außen",
        "Bad und WC",
        "Böden saugen und wischen",
        "Betten beziehen, Handtücher bereitlegen",
        "Müll entsorgen, Verbrauchsmaterial auffüllen nach Absprache",
        "Kontrolle auf Schäden oder fehlendes Inventar",
      ],
    },
    image: ferienImage,
    audiences: ["Private Ferienvermieter", "Vermietungsagenturen", "Betreiber mehrerer Ferienwohnungen"],
    sections: [
      {
        title: "Wie läuft der Wechsel an Samstagen?",
        body:
          "An typischen Wechseltagen liegen zwischen Check-out und Check-in oft nur wenige Stunden. Deshalb planen wir die Touren nach Lage der Objekte und dem Belegungsplan – für Agenturen auch mit vielen Einheiten am selben Tag.",
      },
      {
        title: "Ostsee und Hamburg",
        body: "Die Lübecker Bucht ist unser Schwerpunkt. Für Hamburg prüfen wir Lage, Wechselrhythmus und Umfang vor einer Zusage einzeln.",
      },
    ],
    process: ferienProcess,
    priceFactors: ["Größe der Wohnung und Anzahl der Betten", "Anzahl der Wechsel pro Monat", "Wäsche: gestellt oder nicht", "Lage und Wegezeiten", "Zusatzleistungen wie Fenster oder Balkon"],
    locations: ["Travemünde", "Timmendorfer Strand · Niendorf", "Scharbeutz", "Hamburg nach individueller Prüfung"],
    faq: [
      {
        question: "Was kostet die Endreinigung einer Ferienwohnung?",
        answer: "Das hängt von Größe, Bettenzahl, Wäsche und Lage ab. Üblich ist ein Festpreis je Wechsel, den wir nach Objektaufnahme anbieten.",
      },
      {
        question: "Übernehmen Sie auch die Wäsche?",
        answer: "Das klären wir je Objekt: Wir beziehen Betten mit Ihrer Wäsche oder arbeiten mit Ihrem Wäschedienst zusammen.",
      },
      {
        question: "Können mehrere Ferienwohnungen gemeinsam betreut werden?",
        answer: "Ja. Agenturen und Vermieter mit mehreren Einheiten schicken uns eine Objektliste und den Belegungsplan.",
      },
      {
        question: "Wie werden Schäden gemeldet?",
        answer: "Auffälligkeiten melden wir direkt nach dem Wechsel mit Foto an Sie oder die Agentur.",
      },
      {
        question: "Betreuen Sie Ferienwohnungen in Hamburg?",
        answer: "Ja, nach individueller Prüfung von Lage, Rhythmus und Umfang.",
      },
    ],
    related: [
      { label: "Ferienwohnungsreinigung an der Ostsee", href: "/ferienwohnungsreinigung/ostsee", description: "Travemünde, Timmendorfer Strand, Scharbeutz." },
      { label: "Ferienwohnungsreinigung in Hamburg", href: "/ferienwohnungsreinigung/hamburg", description: "Hamburger Ferienobjekte nach Prüfung." },
      { label: "Ratgeber: Endreinigung Ferienwohnung", href: "/ratgeber/endreinigung-ferienwohnung-checkliste", description: "Checkliste für den Gästewechsel." },
    ],
  },

  "ferienwohnungsreinigung-ostsee": {
    canonical: "/ferienwohnungsreinigung/ostsee",
    service: "Ferienwohnungsreinigung Ostsee",
    title: "Ferienwohnungsreinigung an der Ostsee: Travemünde, Timmendorfer Strand, Scharbeutz",
    displayTitle: "Ferien­wohnungs­reinigung an der Ostsee",
    metaTitle: "Ferienwohnungsreinigung Ostsee",
    metaDescription:
      "Endreinigung für Ferienwohnungen in Travemünde, Timmendorfer Strand, Niendorf und Scharbeutz. Wechselservice für Vermieter und Agenturen – anfragen.",
    lead:
      "Wechselservice für Ferienvermieter und Agenturen entlang der Lübecker Bucht.",
    answer: {
      question: "Wer reinigt Ferienwohnungen in Timmendorfer Strand und Travemünde?",
      text:
        "TopClean Nord Gebäudeservice GmbH aus Lübeck übernimmt die Endreinigung und den Wechselservice für Ferienwohnungen in Travemünde, Timmendorfer Strand, Niendorf und Scharbeutz. Gereinigt werden Küche, Bad, Böden und Oberflächen, die Betten werden bezogen und die Ausstattung kontrolliert. Die Touren planen wir nach Belegungsplan und Lage der Objekte.",
    },
    scope: {
      title: "Was übernimmt der Wechselservice an der Ostsee?",
      points: [
        "Endreinigung zwischen zwei Aufenthalten",
        "Betten beziehen, Handtücher bereitlegen",
        "Sand und Feuchtigkeit aus Eingangsbereich und Balkon",
        "Inventar- und Schadenskontrolle",
        "Schlüsselübergabe nach Vereinbarung",
      ],
    },
    image: { ...ferienImage, caption: "Ferienobjekt · Ostseeküste" },
    audiences: ["Ferienvermieter", "Agenturen an der Lübecker Bucht", "Betreiber mehrerer Ferienwohnungen"],
    sections: [
      {
        title: "Was ist an der Küste anders?",
        body:
          "Sand, feuchte Handtücher und Balkone mit Salzluft brauchen mehr Aufmerksamkeit als eine Stadtwohnung. In der Hauptsaison konzentrieren sich die Wechsel auf wenige Tage – deshalb planen wir die Touren früh.",
      },
      {
        title: "Einzelobjekt oder mehrere Einheiten",
        body: "Für Agenturen hilft eine Übersicht mit Adressen, Wechselrhythmus und Zugangsregelungen. So lassen sich Zeitfenster und Umfang realistisch planen.",
        points: ["Objektadressen und Anzahl", "Typische An- und Abreisetage", "Besonderheiten zu Zugang oder Ausstattung"],
      },
    ],
    process: ferienProcess,
    priceFactors: ["Größe und Bettenzahl", "Wechsel pro Monat und Saison", "Wäsche gestellt oder nicht", "Lage der Objekte", "Zusatzleistungen wie Balkon oder Fenster"],
    locations: ["Travemünde", "Timmendorfer Strand · Niendorf", "Scharbeutz · Haffkrug", "Weitere Küstenorte nach Absprache"],
    breadcrumb: { label: "Ferienwohnungsreinigung", href: "/ferienwohnungsreinigung" },
    faq: [
      {
        question: "In welchen Ostseeorten reinigen Sie Ferienwohnungen?",
        answer: "In Travemünde, Timmendorfer Strand, Niendorf und Scharbeutz. Weitere Küstenorte nach Absprache.",
      },
      {
        question: "Schaffen Sie mehrere Wechsel am selben Samstag?",
        answer: "Das planen wir anhand des Belegungsplans. Je früher wir die Termine kennen, desto zuverlässiger ist die Tour.",
      },
      {
        question: "Wie werden Schlüssel übergeben?",
        answer: "Per Schlüsselsafe, über die Agentur oder persönlich – das legen wir je Objekt fest.",
      },
      {
        question: "Was kostet die Endreinigung?",
        answer: "In der Regel ein Festpreis je Wechsel, abhängig von Größe, Bettenzahl und Wäsche.",
      },
      {
        question: "Melden Sie Schäden?",
        answer: "Ja, direkt nach dem Wechsel mit Foto.",
      },
    ],
    related: [
      { label: "Ferienwohnungsreinigung", href: "/ferienwohnungsreinigung", description: "Leistungsumfang für Vermieter und Agenturen." },
      { label: "Hotelreinigung", href: "/hotelreinigung", description: "Zimmer und öffentliche Bereiche in Travemünde." },
      { label: "Ratgeber: Endreinigung Ferienwohnung", href: "/ratgeber/endreinigung-ferienwohnung-checkliste", description: "Checkliste für den Gästewechsel." },
    ],
  },

  "ferienwohnungsreinigung-hamburg": {
    canonical: "/ferienwohnungsreinigung/hamburg",
    service: "Ferienwohnungsreinigung Hamburg",
    title: "Ferienwohnungsreinigung in Hamburg für Vermieter und Agenturen",
    displayTitle: "Ferien­wohnungs­reinigung in Hamburg",
    metaTitle: "Ferienwohnungsreinigung Hamburg",
    metaDescription:
      "Endreinigung für Ferienwohnungen in Hamburg nach individueller Prüfung: Lage, Anzahl der Einheiten und Wechselrhythmus abstimmen. Jetzt anfragen.",
    lead:
      "Hamburg ist ein Erweiterungsgebiet für unseren Wechselservice. Ob ein Auftrag passt, klären wir anhand der Objekte und Abläufe.",
    answer: {
      question: "Reinigt TopClean Nord auch Ferienwohnungen in Hamburg?",
      text:
        "Ja, nach individueller Prüfung. TopClean Nord sitzt in Lübeck und übernimmt in Hamburg die Endreinigung von Ferienwohnungen, wenn Lage, Anzahl der Einheiten und Wechselrhythmus eine verlässliche Planung zulassen. Eine Anfrage ist noch keine Zusage – wir prüfen jedes Objekt vorher.",
    },
    scope: {
      title: "Was gehört zum Wechselservice in Hamburg?",
      points: [
        "Endreinigung zwischen zwei Aufenthalten",
        "Betten beziehen, Handtücher bereitlegen",
        "Küche, Bad und Böden",
        "Inventar- und Schadenskontrolle",
      ],
    },
    audiences: ["Ferienvermieter in Hamburg", "Agenturen", "Betreiber mehrerer Einheiten"],
    sections: [
      {
        title: "Welche Angaben helfen bei der Prüfung?",
        body: "Je vollständiger die Eckdaten sind, desto besser lässt sich beurteilen, ob eine Betreuung verlässlich geplant werden kann.",
        points: ["Stadtteil und Objektadressen", "Anzahl der Wohnungen", "Wechseltermine und typische Zeitfenster"],
      },
    ],
    process: ferienProcess,
    priceFactors: ["Größe und Bettenzahl", "Anzahl der Einheiten und Wechsel", "Stadtteil und Wegezeiten", "Wäsche gestellt oder nicht"],
    locations: ["Hamburg nach individueller Prüfung"],
    breadcrumb: { label: "Ferienwohnungsreinigung", href: "/ferienwohnungsreinigung" },
    faq: [
      {
        question: "In welchen Hamburger Stadtteilen sind Sie tätig?",
        answer: "Das prüfen wir je Anfrage anhand von Lage und Umfang.",
      },
      {
        question: "Gibt es eine Mindestanzahl an Wohnungen?",
        answer: "Eine feste Mindestzahl gibt es nicht. Einzelobjekte sind in Hamburg aber schwerer verlässlich planbar als mehrere Einheiten.",
      },
      {
        question: "Wie schnell bekomme ich eine Rückmeldung?",
        answer: "Nach Eingang der Eckdaten melden wir uns, ob und in welchem Umfang eine Betreuung möglich ist.",
      },
      {
        question: "Was kostet die Endreinigung in Hamburg?",
        answer: "In der Regel ein Festpreis je Wechsel, abhängig von Größe, Wäsche und Lage.",
      },
      {
        question: "Übernehmen Sie auch Ferienwohnungen an der Ostsee?",
        answer: "Ja, die Lübecker Bucht ist unser Schwerpunkt: Travemünde, Timmendorfer Strand und Scharbeutz.",
      },
    ],
    related: [
      { label: "Ferienwohnungsreinigung an der Ostsee", href: "/ferienwohnungsreinigung/ostsee", description: "Unser Schwerpunkt an der Lübecker Bucht." },
      { label: "Ferienwohnungsreinigung", href: "/ferienwohnungsreinigung", description: "Leistungsumfang für Vermieter und Agenturen." },
    ],
  },
};
