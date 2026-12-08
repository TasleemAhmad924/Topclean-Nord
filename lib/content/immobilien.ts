import type { ServicePageContent } from "@/lib/servicePageContent";
import { propertyStoryPanels } from "@/lib/content/panels";
import { standardLocations } from "@/lib/content/shared";

export const immobilienPages: Record<string, ServicePageContent> = {
  hausverwaltungen: {
    canonical: "/hausverwaltungen",
    service: "Objektservice für Hausverwaltungen",
    title: "Objektservice für Hausverwaltungen in Lübeck",
    displayTitle: "Objektservice für Haus­verwaltungen in Lübeck",
    metaTitle: "Objektservice für Hausverwaltungen Lübeck",
    metaDescription:
      "Treppenhausreinigung, Winterdienst, Hausmeisterservice und Glasreinigung für Hausverwaltungen und WEGs in Lübeck. Objektliste schicken, Angebot erhalten.",
    lead:
      "Ein Ansprechpartner für mehrere Objekte: Treppenhausreinigung, Winterdienst, Hausmeisterservice und Glasreinigung – je Haus abgestimmt, gemeinsam geplant.",
    answer: {
      question: "Was übernimmt die Top Clean Gebäudeservice GmbH für Hausverwaltungen?",
      text:
        "Die Top Clean Gebäudeservice GmbH übernimmt für Hausverwaltungen, WEGs und Wohnungsunternehmen in Lübeck die laufende Objektbetreuung: Treppenhausreinigung, Winterdienst, Hausmeisterservice und Glasreinigung. Umfang und Intervall werden je Objekt festgelegt, die Abstimmung läuft über eine feste Ansprechperson. Einzelne Häuser und ganze Bestände lassen sich gemeinsam anfragen.",
    },
    scope: {
      title: "Welche Leistungen gehören zum Objektservice?",
      points: [
        "Treppenhausreinigung: Stufen, Podeste, Flure, Geländer, Eingänge",
        "Winterdienst: Räumen und Streuen von Gehwegen, Zugängen und Zufahrten",
        "Hausmeisterservice: Kontrollgänge, Außenanlagen, Meldung von Mängeln",
        "Glas- und Fensterreinigung: Treppenhausfenster, Eingangstüren, Glasflächen",
        "Grund- und Sonderreinigung nach Auszug, Sanierung oder Schäden",
      ],
    },
    story: propertyStoryPanels,
    image: {
      src: "/images/vorher-nachher/garten-treppen-reinigung-luebeck-nachher.jpeg",
      alt: "Gereinigte Außentreppe mit Grünfläche an einer Wohnanlage in Lübeck",
      caption: "Außenanlage · Lübeck",
      position: "center 60%",
    },
    audiences: ["Hausverwaltungen", "Wohnungseigentümergemeinschaften (WEG)", "Wohnungsunternehmen", "Private und professionelle Vermieter"],
    sections: [
      {
        title: "Wie läuft die Anfrage für mehrere Objekte?",
        body:
          "Eine Tabelle oder Liste genügt: Adresse, Objektart, Etagenzahl und gewünschte Leistungen je Haus. Daraus stellen wir ein Angebot zusammen, das jedes Objekt einzeln ausweist. So lassen sich die Kosten später sauber der jeweiligen Betriebskostenabrechnung zuordnen.",
        points: ["Adresse und Objektart", "Etagen, Eingänge, Außenflächen", "Gewünschte Leistungen und Intervalle"],
      },
      {
        title: "Was wird vor dem Start geregelt?",
        body:
          "Schlüssel und Zugänge, Ansprechpersonen bei Verwaltung und im Haus, Meldewege für Schäden und die Termine für saisonale Aufgaben wie den Winterdienst. Diese Punkte halten wir vor dem ersten Einsatz fest.",
      },
    ],
    priceFactors: [
      "Anzahl und Größe der Objekte",
      "Gewählte Leistungen je Objekt",
      "Intervall der Reinigung und Betreuung",
      "Außenflächen und Wege beim Winterdienst",
      "Lage der Objekte zueinander",
    ],
    locations: standardLocations,
    faq: [
      {
        question: "Welche Leistungen können Hausverwaltungen bei der Top Clean Gebäudeservice GmbH beauftragen?",
        answer:
          "Treppenhausreinigung, Winterdienst, Hausmeisterservice, Glas- und Fensterreinigung sowie Grund- und Sonderreinigungen. Die Leistungen lassen sich einzeln oder kombiniert je Objekt beauftragen.",
      },
      {
        question: "Können mehrere Objekte gemeinsam angefragt werden?",
        answer:
          "Ja. Schicken Sie eine Liste mit Adressen und gewünschten Leistungen. Das Angebot weist jedes Objekt einzeln aus, die Betreuung läuft über eine Ansprechperson.",
      },
      {
        question: "Sind die Kosten auf die Mieter umlegbar?",
        answer:
          "Kosten für Gebäudereinigung, Hauswart und Winterdienst zählen nach § 2 Betriebskostenverordnung grundsätzlich zu den umlagefähigen Betriebskosten, wenn der Mietvertrag die Umlage vorsieht. Die Einordnung im Einzelfall prüft Ihre Verwaltung oder Rechtsberatung.",
      },
      {
        question: "Wie schnell kann die Betreuung beginnen?",
        answer:
          "Das hängt von Umfang und Saison ab. Nach Objektaufnahme und Angebot stimmen wir einen Starttermin ab. Den Winterdienst sollten Sie im Herbst anfragen, damit der Einsatzplan vor dem ersten Frost steht.",
      },
      {
        question: "In welchen Orten betreut die Top Clean Gebäudeservice GmbH Immobilien?",
        answer:
          "In ganz Lübeck sowie in Bad Schwartau, Stockelsdorf, Ratekau, Travemünde, Timmendorfer Strand und Scharbeutz. Reinfeld, Groß Grönau, Krummesse und Lüdersdorf nach Absprache.",
      },
    ],
    related: [
      { label: "Treppenhausreinigung", href: "/treppenhausreinigung", description: "Treppenhäuser und Eingänge im festen Intervall." },
      { label: "Winterdienst", href: "/winterdienst", description: "Räum- und Streupflicht vertraglich übertragen." },
      { label: "Hausmeisterservice", href: "/hausmeisterservice", description: "Kontrollgänge, Außenanlagen, Meldewege." },
      { label: "Ratgeber: Treppenhausreinigung und Nebenkosten", href: "/ratgeber/treppenhausreinigung-nebenkosten", description: "Was umlagefähig ist und was im Mietvertrag stehen sollte." },
    ],
  },

  treppenhausreinigung: {
    canonical: "/treppenhausreinigung",
    service: "Treppenhausreinigung",
    title: "Treppenhausreinigung in Lübeck für Mehrfamilienhäuser und Wohnanlagen",
    displayTitle: "Treppenhaus­reinigung in Lübeck für Wohnanlagen",
    metaTitle: "Treppenhausreinigung in Lübeck",
    metaDescription:
      "Treppenhausreinigung in Lübeck: Stufen, Podeste, Geländer und Eingänge im festen Intervall. Für Hausverwaltungen, WEGs und Vermieter – Angebot anfragen.",
    lead:
      "Das Treppenhaus sehen Mieter, Besucher und Interessenten zuerst. Wir reinigen es im vereinbarten Rhythmus – vom Eingang bis zum Dachboden.",
    answer: {
      question: "Was umfasst die Treppenhausreinigung in Lübeck?",
      text:
        "Die Treppenhausreinigung umfasst das Kehren und Wischen von Stufen, Podesten und Fluren, das Abwischen von Geländern, Handläufen und Lichtschaltern sowie die Reinigung von Eingang und Briefkastenanlage. Die Top Clean Gebäudeservice GmbH reinigt Treppenhäuser in Lübeck und Umgebung wöchentlich, vierzehntäglich oder im vereinbarten Rhythmus. Die Kosten sind nach § 2 Nr. 9 BetrKV in der Regel auf die Mieter umlegbar.",
    },
    scope: {
      title: "Was wird bei der Treppenhausreinigung gereinigt?",
      intro: "Der Umfang richtet sich nach Gebäude und Vereinbarung. Häufig gehören dazu:",
      points: [
        "Treppenstufen, Podeste und Hausflure kehren und nass wischen",
        "Handläufe, Geländer und Lichtschalter",
        "Haustür, Briefkastenanlage und Eingangsbereich",
        "Fensterbänke und Glaseinsätze im Treppenhaus",
        "Spinnweben in Ecken und an Decken entfernen",
        "Kellerflure, Dachbodentreppe und Aufzug nach Absprache",
      ],
    },
    image: {
      src: "/images/vorher-nachher/treppenhaus-reinigung-luebeck-nachher.jpeg",
      alt: "Frisch gereinigtes Treppenhaus mit Terrazzostufen in einem Mehrfamilienhaus in Lübeck",
      caption: "Treppenhaus · Lübeck",
      position: "center 45%",
    },
    proof: {
      before: "/images/vorher-nachher/treppenhaus-reinigung-luebeck-vorher.jpeg",
      after: "/images/vorher-nachher/treppenhaus-reinigung-luebeck-nachher.jpeg",
      label: "Treppenhausreinigung in einem Mehrfamilienhaus in Lübeck",
      title: "Vorher. Nachher.",
      caption: ["Treppenhaus", "Mehrfamilienhaus", "Lübeck"],
    },
    audiences: ["Hausverwaltungen", "Wohnungseigentümergemeinschaften (WEG)", "Wohnungsunternehmen", "Private Vermieter"],
    sections: [
      {
        title: "Wie oft sollte ein Treppenhaus gereinigt werden?",
        body:
          "Ein Haus mit acht Parteien und Kinderwagen im Flur braucht einen anderen Rhythmus als ein ruhiges Dreifamilienhaus. Üblich sind wöchentliche oder vierzehntägliche Termine. Wir richten das Intervall nach Nutzung und Budget und passen es an, wenn sich die Belegung ändert.",
      },
      {
        title: "Ersetzt die Reinigung die Kehrwoche der Mieter?",
        body:
          "Ja. Wird ein Reinigungsdienst beauftragt, entfällt die Reinigungspflicht der Mieter für die vereinbarten Flächen. Das beendet Diskussionen in der Hausgemeinschaft und sorgt für ein gleichbleibendes Ergebnis.",
      },
    ],
    priceFactors: [
      "Anzahl der Etagen und Eingänge",
      "Bodenbelag (Terrazzo, Fliesen, Holz, Linoleum)",
      "Nebenflächen wie Keller, Dachboden oder Aufzug",
      "Intervall: wöchentlich, vierzehntäglich oder monatlich",
      "Zusatzleistungen wie Treppenhausfenster",
    ],
    locations: standardLocations,
    faq: [
      {
        question: "Wie oft sollte ein Treppenhaus gereinigt werden?",
        answer:
          "In den meisten Mehrfamilienhäusern ist eine wöchentliche oder vierzehntägliche Reinigung üblich. Bei vielen Parteien, Gewerbe im Haus oder viel Publikumsverkehr kann ein kürzerer Rhythmus sinnvoll sein.",
      },
      {
        question: "Was kostet eine Treppenhausreinigung in Lübeck?",
        answer:
          "Das hängt von Etagenzahl, Bodenbelag, Nebenflächen wie Keller oder Aufzug und vom Intervall ab. Nach einer kurzen Objektaufnahme erhalten Sie ein festes Angebot je Objekt.",
      },
      {
        question: "Kann ich die Kosten auf die Mieter umlegen?",
        answer:
          "In der Regel ja: Die Kosten der Gebäudereinigung, zu der die Treppenhausreinigung gehört, sind nach § 2 Nr. 9 BetrKV umlagefähig, wenn der Mietvertrag die Umlage vorsieht.",
      },
      {
        question: "Können Mieter die Kosten steuerlich absetzen?",
        answer:
          "Der auf die Mieter entfallende Anteil der Arbeitskosten kann als haushaltsnahe Dienstleistung nach § 35a EStG berücksichtigt werden, wenn er in der Nebenkostenabrechnung ausgewiesen ist. Im Einzelfall entscheidet die Steuerberatung.",
      },
      {
        question: "Ersetzt die Treppenhausreinigung die Kehrwoche?",
        answer:
          "Ja. Mit einem beauftragten Reinigungsdienst entfällt die Reinigungspflicht der Mieter für die vereinbarten Flächen.",
      },
      {
        question: "Können mehrere Häuser gemeinsam beauftragt werden?",
        answer:
          "Ja. Hausverwaltungen und WEGs schicken uns eine Objektliste. Intervalle und Umfang werden je Haus festgelegt, die Betreuung läuft über einen Ansprechpartner.",
      },
      {
        question: "In welchen Orten bieten Sie Treppenhausreinigung an?",
        answer:
          "In ganz Lübeck sowie in Bad Schwartau, Stockelsdorf, Ratekau, Travemünde, Timmendorfer Strand und Scharbeutz. Reinfeld, Groß Grönau, Krummesse und Lüdersdorf nach Absprache.",
      },
    ],
    related: [
      { label: "Winterdienst", href: "/winterdienst", description: "Räum- und Streudienst für Gehwege, Zugänge und Zufahrten." },
      { label: "Glas- & Fensterreinigung", href: "/glasreinigung", description: "Treppenhausfenster und Glasflächen mitreinigen lassen." },
      { label: "Ratgeber: Treppenhausreinigung und Nebenkosten", href: "/ratgeber/treppenhausreinigung-nebenkosten", description: "Umlage nach BetrKV und § 35a EStG kurz erklärt." },
    ],
  },

  winterdienst: {
    canonical: "/winterdienst",
    service: "Winterdienst",
    title: "Winterdienst in Lübeck – Räum- und Streudienst für Immobilien",
    displayTitle: "Winter­dienst in Lübeck für Haus­verwaltungen und Immobilien",
    metaTitle: "Winterdienst in Lübeck – Räumen & Streuen",
    metaDescription:
      "Winterdienst in Lübeck: Gehwege, Zugänge und Zufahrten räumen und streuen. Räum- und Streupflicht schriftlich übertragen – vor Saisonbeginn anfragen.",
    lead:
      "Räumen und Streuen von Gehwegen, Hauszugängen und Zufahrten – mit Flächen, Prioritäten und Zuständigkeiten, die vor dem ersten Frost feststehen.",
    answer: {
      question: "Was leistet ein Winterdienst in Lübeck?",
      text:
        "Ein Winterdienst übernimmt für Eigentümer und Verwaltungen das Räumen von Schnee und das Streuen bei Glätte auf Gehwegen, Hauszugängen und Zufahrten. In Lübeck müssen Anlieger nachts gefallenen Schnee werktags bis 7 Uhr und an Sonn- und Feiertagen bis 9 Uhr beseitigen, die Pflicht endet um 20 Uhr. Die Top Clean Gebäudeservice GmbH übernimmt diese Pflicht vertraglich – mit festgelegten Flächen je Objekt.",
    },
    scope: {
      title: "Welche Flächen übernimmt der Winterdienst?",
      intro: "Betreut werden die Flächen, die mit Ihnen schriftlich vereinbart sind. Typisch sind:",
      points: [
        "Öffentlicher Gehweg vor dem Grundstück",
        "Hauszugänge, Eingangsstufen und Rampen",
        "Zufahrten und Stellplätze",
        "Wege zu Mülltonnen-Standplätzen",
        "Schneeräumung und Streuen mit abstumpfendem Streugut",
      ],
    },
    image: {
      src: "/images/vorher-nachher/garten-treppen-reinigung-luebeck-nachher.jpeg",
      alt: "Freigeräumte Außentreppe und Zugangsweg einer Wohnanlage in Lübeck",
      caption: "Außentreppe & Wege · Lübeck",
      position: "center 62%",
    },
    audiences: ["Hausverwaltungen", "WEGs und Eigentümer", "Wohnungsunternehmen", "Gewerbliche Immobilien"],
    sections: [
      {
        title: "Welche Regeln gelten in Lübeck?",
        body:
          "Rechtsgrundlage ist die Straßenreinigungssatzung der Hansestadt Lübeck. Nach den Informationen der Entsorgungsbetriebe Lübeck (Stand Januar 2026) gilt: Nachts gefallener Schnee und nachts entstandene Glätte müssen werktags bis 7 Uhr, sonn- und feiertags bis 9 Uhr beseitigt sein, danach unverzüglich. Die Anliegerpflicht endet um 20 Uhr. Auf Gehwegen sind Auftaumittel wie Salz nicht erlaubt – gestreut wird mit abstumpfendem Material wie Sand oder Granulat.",
        points: [
          "Werktags bis 7 Uhr, sonn- und feiertags bis 9 Uhr",
          "Tagsüber unverzüglich nach Schneefall oder Glättebildung",
          "Kein Salz auf Gehwegen",
          "Umlandgemeinden haben eigene Satzungen",
        ],
      },
      {
        title: "Kann die Räum- und Streupflicht übertragen werden?",
        body:
          "Ja. Eigentümer können die Pflicht vertraglich an einen Winterdienst weitergeben. Entscheidend ist eine eindeutige Vereinbarung: welche Flächen, welche Zeiten, welches Streumittel. Eine Pflicht, die Ausführung stichprobenartig zu kontrollieren, bleibt beim Eigentümer.",
      },
      {
        title: "Wie werden mehrere Objekte geplant?",
        body:
          "Schicken Sie uns eine Liste mit Adressen und Flächen. Wir ordnen die Objekte nach Lage und planen die Reihenfolge so, dass stark genutzte Zugänge zuerst frei sind.",
      },
    ],
    priceFactors: [
      "Länge und Breite der Gehwege und Zugänge",
      "Zufahrten und Stellplätze",
      "Anzahl der Objekte und ihre Lage zueinander",
      "Vergütungsmodell: Saisonpauschale oder Abrechnung je Einsatz",
      "Streugut und Entsorgung",
    ],
    locations: standardLocations,
    faq: [
      {
        question: "Bis wann muss in Lübeck morgens geräumt sein?",
        answer:
          "Laut Entsorgungsbetrieben Lübeck muss nachts gefallener Schnee werktags bis 7 Uhr und an Sonn- und Feiertagen bis 9 Uhr beseitigt sein. Danach gefallener Schnee ist unverzüglich zu räumen, die Anliegerpflicht endet um 20 Uhr.",
      },
      {
        question: "Darf in Lübeck mit Salz gestreut werden?",
        answer:
          "Auf Gehwegen nicht. Erlaubt ist abstumpfendes Streugut wie Sand oder Granulat. Katzenstreu ist laut den Entsorgungsbetrieben Lübeck ungeeignet.",
      },
      {
        question: "Kann ich die Räum- und Streupflicht als Eigentümer abgeben?",
        answer:
          "Ja, vertraglich an einen Winterdienst. Wichtig ist eine schriftliche Vereinbarung über Flächen, Zeiten und Streumittel. Eine Kontrollpflicht bleibt beim Eigentümer.",
      },
      {
        question: "Wann sollte ich den Winterdienst beauftragen?",
        answer:
          "Im Herbst, bevor die ersten Frostnächte kommen. Dann können Flächen und Prioritäten in Ruhe aufgenommen werden und der Einsatzplan steht, wenn es glatt wird.",
      },
      {
        question: "Welche Angaben braucht die Top Clean Gebäudeservice GmbH für ein Angebot?",
        answer:
          "Objektadresse, die zu betreuenden Wege und Zufahrten (gern mit Fotos oder Lageplan) und gewünschte Prioritäten. Bei mehreren Objekten hilft eine Liste.",
      },
      {
        question: "Sind die Kosten für den Winterdienst auf Mieter umlegbar?",
        answer:
          "Kosten für Schneeräumung und Streuen zählen in der Regel zu den umlagefähigen Betriebskosten nach § 2 BetrKV, sofern der Mietvertrag die Umlage vorsieht.",
      },
    ],
    related: [
      { label: "Ratgeber: Räum- und Streupflicht in Lübeck", href: "/ratgeber/raeum-und-streupflicht-luebeck", description: "Zeiten, Flächen, Streumittel und Haftung im Überblick." },
      { label: "Treppenhausreinigung", href: "/treppenhausreinigung", description: "Treppenhäuser und Eingänge ganzjährig sauber halten." },
      { label: "Hausmeisterservice", href: "/hausmeisterservice", description: "Außenanlagen und Zuständigkeiten aus einer Hand." },
    ],
  },

  hausmeisterservice: {
    canonical: "/hausmeisterservice",
    service: "Hausmeisterservice",
    title: "Hausmeisterservice in Lübeck für verwaltete Immobilien",
    displayTitle: "Hausmeister­service in Lübeck für verwaltete Immobilien",
    metaTitle: "Hausmeisterservice in Lübeck",
    metaDescription:
      "Hausmeisterservice in Lübeck für Hausverwaltungen, WEGs und Vermieter: Kontrollgänge, Außenanlagen, Meldewege. Leistungen je Objekt abstimmen – anfragen.",
    lead:
      "Objektbetreuung für Hausverwaltungen, Wohnungsunternehmen, WEGs und Vermieter – mit klaren Aufgaben, Zugängen und Meldewegen.",
    answer: {
      question: "Was macht ein Hausmeisterservice?",
      text:
        "Ein Hausmeisterservice betreut ein Gebäude regelmäßig vor Ort: Er kontrolliert Allgemeinflächen, pflegt Außenanlagen, kümmert sich um Mülltonnen-Standplätze und meldet Schäden an die Verwaltung. Die Top Clean Gebäudeservice GmbH übernimmt diese Aufgaben in Lübeck und Umgebung nach einem schriftlich vereinbarten Leistungsumfang. Auf Wunsch kombiniert mit Treppenhausreinigung und Winterdienst.",
    },
    scope: {
      title: "Welche Aufgaben übernimmt der Hausmeisterservice?",
      intro: "Welche Aufgaben dazugehören, legen wir je Objekt fest. Häufig sind es:",
      points: [
        "Regelmäßige Kontrollgänge durch Treppenhaus, Keller und Außenanlagen",
        "Pflege von Wegen und Grünflächen nach Absprache",
        "Mülltonnen-Standplätze sauber halten, Tonnen bereitstellen",
        "Leuchtmittel in Allgemeinbereichen tauschen",
        "Schäden und Mängel an die Verwaltung melden",
      ],
    },
    proof: {
      before: "/images/vorher-nachher/garten-treppen-reinigung-luebeck-vorher.jpeg",
      after: "/images/vorher-nachher/garten-treppen-reinigung-luebeck-nachher.jpeg",
      label: "Außentreppe einer Wohnanlage in Lübeck",
      title: "Gepflegte Außenanlagen.",
      caption: ["Außentreppe", "Lübeck"],
    },
    audiences: ["Hausverwaltungen", "Wohnungsunternehmen", "WEGs", "Vermieter"],
    sections: [
      {
        title: "Was sollte vor dem Start geklärt sein?",
        body:
          "Zuständigkeiten, Zugänge, Meldewege und die vereinbarten Aufgaben werden vor Beginn schriftlich festgehalten. So bleibt nachvollziehbar, was im Objekt erledigt wird und an wen Schäden gemeldet werden. Handwerkliche Arbeiten, die einem Fachbetrieb vorbehalten sind, übernehmen wir nicht.",
      },
      {
        title: "Lässt sich der Hausmeisterservice kombinieren?",
        body:
          "Ja. Wer ohnehin regelmäßig im Objekt ist, kennt Zugänge und Schwachstellen. Deshalb lassen sich Hausmeisterservice, Treppenhausreinigung und Winterdienst zu einer Betreuung bündeln.",
      },
    ],
    priceFactors: [
      "Größe des Objekts und der Außenanlagen",
      "Vereinbarte Aufgaben",
      "Häufigkeit der Einsätze",
      "Kombination mit weiteren Leistungen",
    ],
    locations: standardLocations,
    faq: [
      {
        question: "Was kostet ein Hausmeisterservice in Lübeck?",
        answer:
          "Das hängt von Objektgröße, Aufgaben und Einsatzhäufigkeit ab. Nach einer Objektaufnahme erhalten Sie ein Angebot mit festem Leistungsumfang.",
      },
      {
        question: "Sind Hausmeisterkosten umlagefähig?",
        answer:
          "Die Kosten für den Hauswart zählen nach § 2 Nr. 14 BetrKV zu den umlagefähigen Betriebskosten, soweit sie nicht auf Instandhaltung, Instandsetzung oder Verwaltung entfallen und der Mietvertrag die Umlage vorsieht.",
      },
      {
        question: "Übernimmt der Hausmeisterservice auch Reparaturen?",
        answer:
          "Kleine Tätigkeiten wie der Tausch von Leuchtmitteln sind möglich. Arbeiten, die einen Fachbetrieb erfordern, melden wir an die Verwaltung.",
      },
      {
        question: "Kann der Hausmeisterservice mit dem Winterdienst kombiniert werden?",
        answer:
          "Ja. Hausmeisterservice, Winterdienst und Treppenhausreinigung lassen sich je Objekt in einer Betreuung bündeln.",
      },
      {
        question: "Für wen ist der Hausmeisterservice gedacht?",
        answer:
          "Für Hausverwaltungen, WEGs, Wohnungsunternehmen und Vermieter mit einem oder mehreren Objekten in Lübeck und Umgebung.",
      },
    ],
    related: [
      { label: "Objektservice für Hausverwaltungen", href: "/hausverwaltungen", description: "Alle Leistungen für einzelne Häuser und Bestände." },
      { label: "Winterdienst", href: "/winterdienst", description: "Saisonale Betreuung von Wegen und Zufahrten." },
      { label: "Treppenhausreinigung", href: "/treppenhausreinigung", description: "Regelmäßige Reinigung von Treppenanlagen und Eingängen." },
    ],
  },

  glasreinigung: {
    canonical: "/glasreinigung",
    service: "Glas- und Fensterreinigung",
    title: "Glas- und Fensterreinigung in Lübeck für Gewerbe und Immobilien",
    displayTitle: "Glas- und Fenster­reinigung in Lübeck",
    metaTitle: "Fensterreinigung & Glasreinigung in Lübeck",
    metaDescription:
      "Glas- und Fensterreinigung in Lübeck für Büros, Praxen, Läden und Wohnanlagen: Glas, Rahmen, Falze. Einmalig oder regelmäßig – jetzt Angebot anfragen.",
    lead:
      "Fenster und Glasflächen für gewerbliche und verwaltete Objekte – einmalig oder als Teil der laufenden Betreuung.",
    answer: {
      question: "Was gehört zur Fensterreinigung durch eine Reinigungsfirma?",
      text:
        "Zur professionellen Fensterreinigung gehören die Glasflächen innen und außen und nach Vereinbarung Rahmen, Falze und Fensterbänke. Die Top Clean Gebäudeservice GmbH reinigt Fenster und Glasflächen in Lübeck für Büros, Praxen, Ladenlokale und Wohnanlagen – als Einzeltermin oder im festen Intervall. Umfang und Erreichbarkeit klären wir vor dem Termin.",
    },
    scope: {
      title: "Was wird bei der Glasreinigung gereinigt?",
      points: [
        "Glasflächen innen und außen",
        "Fensterrahmen und Falze nach Vereinbarung",
        "Fensterbänke innen",
        "Schaufenster und Eingangstüren",
        "Glaseinsätze und Fenster im Treppenhaus",
      ],
    },
    image: {
      src: "/images/glasreinigung/glasreinigung-luebeck-abzieher.webp",
      alt: "Reinigung einer Glasfläche mit Abzieher in Lübeck",
      caption: "Glasflächen & Fassaden",
      position: "42% 50%",
    },
    audiences: ["Büros und Gewerbe", "Praxen", "Ladenlokale", "Hausverwaltungen und Wohnanlagen"],
    sections: [
      {
        title: "Wie oft sollten Fenster gereinigt werden?",
        body:
          "Schaufenster und Eingangstüren mit viel Publikumsverkehr brauchen häufiger Pflege als Bürofenster im Obergeschoss. Wir legen das Intervall nach Lage, Verschmutzung und Anspruch fest.",
      },
      {
        title: "Was ist bei schwer erreichbaren Flächen wichtig?",
        body:
          "Höhe, Zugang und eventuell nötige Hilfsmittel müssen vor dem Termin bekannt sein. Flächen, die Hubarbeitsbühnen oder Seilzugang erfordern, prüfen wir vorab einzeln.",
      },
    ],
    priceFactors: [
      "Anzahl und Größe der Fenster und Glasflächen",
      "Innen, außen oder beides",
      "Rahmen und Falze inklusive oder nicht",
      "Höhe und Erreichbarkeit",
      "Einmalig oder regelmäßig",
    ],
    locations: standardLocations,
    faq: [
      {
        question: "Werden die Fensterrahmen mitgereinigt?",
        answer:
          "Nach Vereinbarung. Rahmen und Falze legen wir im Angebot ausdrücklich fest, damit klar ist, was enthalten ist.",
      },
      {
        question: "Wie oft sollten Bürofenster gereinigt werden?",
        answer:
          "Üblich sind zwei bis vier Reinigungen im Jahr, bei Schaufenstern und Eingängen häufiger. Das Intervall richten wir nach Lage und Verschmutzung.",
      },
      {
        question: "Kann die Fensterreinigung mit der Unterhaltsreinigung kombiniert werden?",
        answer:
          "Ja. Fenster und Glasflächen lassen sich als Zusatzleistung in eine laufende Unterhalts- oder Treppenhausreinigung aufnehmen.",
      },
      {
        question: "Was kostet eine Fensterreinigung in Lübeck?",
        answer:
          "Das hängt von Anzahl, Größe und Erreichbarkeit der Flächen ab. Mit Fotos oder einer kurzen Objektbeschreibung erstellen wir ein Angebot.",
      },
      {
        question: "Reinigen Sie auch Fenster in Privathaushalten?",
        answer:
          "Ja, im Rahmen der Privathaushalt-Reinigung. Für Wohnungen und Häuser nennen Sie uns Fensteranzahl und Etage.",
      },
    ],
    related: [
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung", description: "Laufende Reinigung für Unternehmen und Einrichtungen." },
      { label: "Objektservice für Hausverwaltungen", href: "/hausverwaltungen", description: "Glasreinigung mit weiteren Objektleistungen bündeln." },
      { label: "Privathaushalt-Reinigung", href: "/privathaushalt-reinigung", description: "Fenster und Wohnung in einem Termin." },
    ],
  },
};
