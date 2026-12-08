import type { ServicePageContent } from "@/lib/servicePageContent";
import { standardLocations } from "@/lib/content/shared";

const corePlaces = ["Lübeck – alle Stadtteile", "Bad Schwartau · Stockelsdorf · Ratekau", "Weitere Orte im Umland nach Absprache"];

export const gewerbePages: Record<string, ServicePageContent> = {
  gebaeudereinigung: {
    canonical: "/gebaeudereinigung",
    service: "Gebäudereinigung",
    title: "Gebäudereinigung in Lübeck für Unternehmen, Einrichtungen und Immobilien",
    displayTitle: "Gebäude­reinigung in Lübeck",
    metaTitle: "Gebäudereinigung in Lübeck",
    metaDescription:
      "Gebäudereinigung in Lübeck: Unterhalts-, Büro-, Praxis-, Treppenhaus- und Grundreinigung aus einer Hand. Familiengeführt, ein Ansprechpartner – anfragen.",
    lead:
      "Laufende Reinigung, Sonderreinigung und Objektservice für Büros, Praxen, Einrichtungen und Wohnimmobilien – familiengeführt aus Lübeck.",
    answer: {
      question: "Was umfasst Gebäudereinigung?",
      text:
        "Gebäudereinigung ist der Oberbegriff für die regelmäßige Unterhaltsreinigung und für Sonderreinigungen wie Grund-, Glas- oder Bauendreinigung. Die Top Clean Gebäudeservice GmbH übernimmt beides in Lübeck und Umgebung – für Unternehmen, Praxen, Kitas, Schulen, Hotels und Wohnanlagen. Umfang und Intervall legen wir nach einer Objektaufnahme fest.",
    },
    scope: {
      title: "Welche Leistungen bietet die Top Clean Gebäudeservice GmbH in der Gebäudereinigung?",
      points: [
        "Unterhaltsreinigung im festen Rhythmus",
        "Büro-, Praxis-, Kita- und Schulreinigung",
        "Hotel- und Fitnessstudio-Reinigung",
        "Treppenhausreinigung für Wohnanlagen",
        "Grund-, Boden- und Bauendreinigung",
        "Glas- und Fensterreinigung",
      ],
    },
    image: {
      src: "/images/glasreinigung/glasreinigung-luebeck-abzieher.webp",
      alt: "Gebäudereiniger reinigt eine Glasfläche mit dem Abzieher",
      caption: "Gebäudereinigung · Lübeck",
      position: "42% 50%",
    },
    audiences: ["Unternehmen und Büros", "Praxen und Einrichtungen", "Kitas und Schulen", "Hotels und Studios", "Hausverwaltungen"],
    sections: [
      {
        title: "Was ist der Unterschied zwischen Unterhalts- und Grundreinigung?",
        body:
          "Die Unterhaltsreinigung hält ein Gebäude im laufenden Betrieb sauber – täglich, wöchentlich oder im vereinbarten Rhythmus. Die Grundreinigung ist eine gründliche Reinigung in größeren Abständen, die auch Verschmutzungen entfernt, die bei der laufenden Reinigung nicht erfasst werden. Beides lässt sich kombinieren.",
      },
      {
        title: "Warum ein Ansprechpartner für alle Leistungen?",
        body:
          "Wer laufende Reinigung, Fenster und Sonderreinigungen bei einem Dienstleister bündelt, spart Abstimmungsaufwand. Sie haben eine Ansprechperson, einen Leistungsplan und eine Rechnung.",
      },
    ],
    priceFactors: [
      "Fläche und Raumarten",
      "Intervall und Reinigungszeiten",
      "Bodenbeläge und Ausstattung",
      "Sanitäranteil und Hygieneanforderungen",
      "Sonderleistungen wie Glas- oder Grundreinigung",
    ],
    locations: standardLocations,
    faq: [
      {
        question: "Was kostet Gebäudereinigung in Lübeck?",
        answer:
          "Das hängt von Fläche, Nutzung, Intervall und Ausstattung ab. Feste Preise ohne Objektaufnahme wären unseriös – nach einem kurzen Termin oder anhand von Grundriss und Fotos erhalten Sie ein Angebot.",
      },
      {
        question: "Für welche Objekte bietet die Top Clean Gebäudeservice GmbH Gebäudereinigung an?",
        answer:
          "Für Büros, Praxen, Kitas, Schulen, Hotels, Fitnessstudios, Ladenlokale und Wohnanlagen in Lübeck und Umgebung.",
      },
      {
        question: "Wann wird gereinigt?",
        answer:
          "Zu Zeiten, die zum Betrieb passen – vor Öffnung, nach Feierabend oder im laufenden Betrieb. Die Zeitfenster legen wir vor dem Start fest.",
      },
      {
        question: "Ist die Top Clean Gebäudeservice GmbH ein Familienbetrieb?",
        answer: "Ja. Die Top Clean Gebäudeservice GmbH ist ein familiengeführtes Unternehmen mit Sitz in der Krempelsdorfer Allee 70 in Lübeck.",
      },
      {
        question: "Wie bekomme ich ein Angebot?",
        answer:
          "Über das Kontaktformular, per Telefon oder WhatsApp. Nennen Sie Objektart, Adresse, ungefähre Fläche und gewünschtes Intervall.",
      },
    ],
    related: [
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung", description: "Laufende Reinigung im festen Rhythmus." },
      { label: "Grundreinigung", href: "/grundreinigung", description: "Gründliche Reinigung in größeren Abständen." },
      { label: "Ratgeber: Kosten der Gebäudereinigung", href: "/ratgeber/kosten-gebaeudereinigung", description: "Wovon der Preis abhängt und wie Sie Angebote vergleichen." },
    ],
  },

  unterhaltsreinigung: {
    canonical: "/unterhaltsreinigung",
    service: "Unterhaltsreinigung",
    title: "Unterhaltsreinigung in Lübeck für Unternehmen und Einrichtungen",
    displayTitle: "Unterhalts­reinigung in Lübeck für Unternehmen & Einrich­tungen",
    metaTitle: "Unterhaltsreinigung in Lübeck",
    metaDescription:
      "Unterhaltsreinigung in Lübeck für Büros, Praxen, Kitas und Gewerbe: feste Intervalle, fester Leistungsplan, feste Ansprechperson. Angebot anfordern.",
    lead:
      "Regelmäßige Reinigung für Unternehmen und Einrichtungen – mit festem Leistungsplan und Zeiten, die zum Betrieb passen.",
    answer: {
      question: "Was ist Unterhaltsreinigung?",
      text:
        "Unterhaltsreinigung ist die regelmäßige Reinigung eines Gebäudes im laufenden Betrieb, zum Beispiel täglich, mehrmals pro Woche oder wöchentlich. Sie umfasst typischerweise Böden, Arbeitsflächen, Sanitärräume, Küchen und das Leeren der Abfallbehälter. Die Top Clean Gebäudeservice GmbH übernimmt Unterhaltsreinigung in Lübeck nach einem schriftlichen Leistungsplan.",
    },
    scope: {
      title: "Was gehört zur Unterhaltsreinigung?",
      points: [
        "Böden saugen und feucht wischen",
        "Arbeitsflächen, Tische und Kontaktflächen reinigen",
        "Sanitärräume reinigen, Verbrauchsmaterial auffüllen",
        "Teeküchen und Sozialräume",
        "Papierkörbe und Abfallbehälter leeren",
        "Eingangsbereiche und Flure",
      ],
    },
    audiences: ["Büros und Verwaltungen", "Praxen", "Kitas und soziale Einrichtungen", "Gewerbe und Ladenlokale"],
    sections: [
      {
        title: "Wie wird der Leistungsplan festgelegt?",
        body:
          "Wir gehen die Räume gemeinsam durch und legen fest, welche Tätigkeit in welchem Raum wie oft erledigt wird – etwa Sanitärräume täglich, Böden in Büros zweimal pro Woche. Dieser Plan ist Grundlage für Angebot und Kontrolle.",
      },
      {
        title: "Wann wird gereinigt?",
        body:
          "Vor Arbeitsbeginn, nach Feierabend oder im laufenden Betrieb – je nachdem, was den Ablauf am wenigsten stört. Zugang und Schlüsselregelung klären wir vor dem Start.",
      },
    ],
    priceFactors: [
      "Fläche und Anzahl der Räume",
      "Häufigkeit je Raumart",
      "Anteil Sanitär- und Küchenflächen",
      "Bodenbeläge",
      "Reinigungszeiten (z. B. früh morgens oder abends)",
    ],
    locations: corePlaces,
    faq: [
      {
        question: "Wie oft sollte eine Unterhaltsreinigung stattfinden?",
        answer:
          "Das hängt von Nutzung und Personenzahl ab. Sanitärräume und Küchen werden häufig täglich gereinigt, Büroflächen ein- bis dreimal pro Woche.",
      },
      {
        question: "Was ist der Unterschied zur Grundreinigung?",
        answer:
          "Die Unterhaltsreinigung erfolgt regelmäßig im laufenden Betrieb. Die Grundreinigung ist eine intensive Reinigung in größeren Abständen, etwa ein- bis zweimal im Jahr.",
      },
      {
        question: "Bringt die Top Clean Gebäudeservice GmbH Reinigungsmittel und Geräte mit?",
        answer: "Ja. Reinigungsmittel und Geräte stellen wir. Verbrauchsmaterial wie Papier und Seife regeln wir im Angebot.",
      },
      {
        question: "Welche Angaben helfen bei einem Angebot?",
        answer:
          "Objektart und Adresse, ungefähre Fläche, Anzahl der Sanitärräume, gewünschte Intervalle und mögliche Reinigungszeiten.",
      },
      {
        question: "In welchen Orten ist Unterhaltsreinigung möglich?",
        answer:
          "In Lübeck sowie in Bad Schwartau, Stockelsdorf und Ratekau. Weitere Orte im Umland nach Objekt und Umfang.",
      },
    ],
    related: [
      { label: "Büroreinigung", href: "/bueroreinigung", description: "Arbeitsplätze, Besprechungsräume und Küchen." },
      { label: "Praxisreinigung", href: "/praxisreinigung", description: "Reinigung nach dem Hygieneplan der Praxis." },
      { label: "Ratgeber: Unterhalts- oder Grundreinigung?", href: "/ratgeber/unterhaltsreinigung-grundreinigung-unterschied", description: "Unterschiede, Intervalle und Kombination." },
    ],
  },

  bueroreinigung: {
    canonical: "/bueroreinigung",
    service: "Büroreinigung",
    title: "Büroreinigung in Lübeck für Unternehmen und Verwaltungen",
    displayTitle: "Büro­reinigung in Lübeck",
    metaTitle: "Büroreinigung in Lübeck",
    metaDescription:
      "Büroreinigung in Lübeck: Arbeitsplätze, Besprechungsräume, Küchen und Sanitärräume – vor oder nach Bürozeiten. Fester Leistungsplan, Angebot anfragen.",
    lead:
      "Saubere Arbeitsplätze, Küchen und Sanitärräume – mit Reinigungszeiten, die den Arbeitstag nicht stören.",
    answer: {
      question: "Was umfasst eine professionelle Büroreinigung?",
      text:
        "Eine Büroreinigung umfasst die regelmäßige Reinigung von Arbeitsplätzen, Besprechungsräumen, Teeküchen, Sanitärräumen und Fluren. Die Top Clean Gebäudeservice GmbH reinigt Büros in Lübeck vor oder nach den Bürozeiten nach einem festen Leistungsplan. Häufigkeit und Umfang richten sich nach Mitarbeiterzahl und Nutzung.",
    },
    scope: {
      title: "Was wird bei der Büroreinigung gereinigt?",
      points: [
        "Schreibtische (freie Flächen), Telefone und Kontaktflächen",
        "Böden saugen und wischen",
        "Besprechungsräume und Empfang",
        "Teeküche, Spülmaschine ein- und ausräumen nach Absprache",
        "Sanitärräume inklusive Auffüllen von Verbrauchsmaterial",
        "Papierkörbe leeren, Mülltrennung beachten",
      ],
    },
    audiences: ["Unternehmen", "Kanzleien und Agenturen", "Verwaltungen", "Coworking-Flächen"],
    sections: [
      {
        title: "Wie oft sollte ein Büro gereinigt werden?",
        body:
          "Bei kleinen Büros reichen oft zwei Termine pro Woche, bei vielen Mitarbeitenden und Kundenverkehr ist eine tägliche Reinigung von Küche und Sanitär sinnvoll. Wir kombinieren Intervalle je Raumart, damit nur bezahlt wird, was nötig ist.",
      },
      {
        title: "Wie wird mit vertraulichen Unterlagen umgegangen?",
        body:
          "Schreibtische werden nur auf freien Flächen gereinigt, Unterlagen bleiben liegen, wo sie sind. Schlüssel und Zugänge werden dokumentiert übergeben.",
      },
    ],
    priceFactors: ["Bürofläche und Anzahl der Arbeitsplätze", "Häufigkeit", "Anzahl Küchen und Sanitärräume", "Reinigungszeiten", "Zusatzleistungen wie Fensterreinigung"],
    locations: corePlaces,
    faq: [
      {
        question: "Was kostet Büroreinigung in Lübeck?",
        answer:
          "Der Preis hängt von Fläche, Intervall und Ausstattung ab. Nach einer Besichtigung oder anhand eines Grundrisses erhalten Sie ein Angebot.",
      },
      {
        question: "Reinigen Sie außerhalb der Bürozeiten?",
        answer: "Ja. Früh morgens oder abends, wenn die Räume frei sind. Die Zeitfenster legen wir gemeinsam fest.",
      },
      {
        question: "Wie oft sollte ein Büro gereinigt werden?",
        answer: "Typisch sind zwei bis fünf Termine pro Woche, je nach Mitarbeiterzahl und Kundenverkehr.",
      },
      {
        question: "Können Fenster mitgereinigt werden?",
        answer: "Ja, als Zusatzleistung im festen Intervall oder als Einzeltermin.",
      },
      {
        question: "Gibt es eine Mindestvertragslaufzeit?",
        answer: "Laufzeit und Kündigungsfrist stehen im Angebot und werden vor Vertragsschluss besprochen.",
      },
    ],
    related: [
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung", description: "Laufende Reinigung für alle gewerblichen Objekte." },
      { label: "Glas- & Fensterreinigung", href: "/glasreinigung", description: "Bürofenster und Glastrennwände." },
      { label: "Ratgeber: Reinigungsfirma beauftragen", href: "/ratgeber/reinigungsfirma-beauftragen-checkliste", description: "Checkliste für Angebot und Vertrag." },
    ],
  },

  praxisreinigung: {
    canonical: "/praxisreinigung",
    service: "Praxisreinigung",
    title: "Praxisreinigung in Lübeck für Arzt- und Therapiepraxen",
    displayTitle: "Praxis­reinigung in Lübeck",
    metaTitle: "Praxisreinigung in Lübeck",
    metaDescription:
      "Praxisreinigung in Lübeck für Arzt-, Zahnarzt- und Therapiepraxen: Wartezimmer, Behandlungsräume, Sanitär – nach Ihrem Hygieneplan. Jetzt anfragen.",
    lead:
      "Regelmäßige Reinigung für Praxen – abgestimmt auf Sprechzeiten und den Hygieneplan der Praxis.",
    answer: {
      question: "Was ist bei der Praxisreinigung anders als bei der Büroreinigung?",
      text:
        "In Praxen gelten höhere Hygieneanforderungen: Flächen werden nach dem Hygieneplan der Praxis gereinigt, oft mit getrennten Tüchern je Bereich und festgelegten Mitteln. Die Top Clean Gebäudeservice GmbH reinigt Wartezimmer, Behandlungsräume, Empfang und Sanitärräume in Lübeck außerhalb der Sprechzeiten. Die Desinfektion medizinischer Geräte und Instrumente bleibt Aufgabe des Praxisteams.",
    },
    scope: {
      title: "Welche Bereiche werden in der Praxis gereinigt?",
      points: [
        "Empfang und Wartezimmer",
        "Behandlungsräume: Böden und freigegebene Flächen",
        "Sanitärräume für Patienten und Personal",
        "Personal- und Sozialräume",
        "Türklinken, Lichtschalter und Kontaktflächen",
        "Abfall nach Vorgabe der Praxis",
      ],
    },
    audiences: ["Arztpraxen", "Zahnarztpraxen", "Physiotherapie und Ergotherapie", "Heilpraktiker und Beratungsräume"],
    sections: [
      {
        title: "Wie wird der Hygieneplan berücksichtigt?",
        body:
          "Wir richten Reinigungsschritte, Mittel und Tücher nach dem Hygieneplan Ihrer Praxis aus und legen schriftlich fest, welche Flächen wir reinigen und welche beim Praxisteam bleiben. Zertifizierungen, die wir nicht haben, sagen wir nicht zu.",
      },
      {
        title: "Wann wird gereinigt?",
        body: "Außerhalb der Sprechzeiten – meist abends oder am frühen Morgen, damit Patienten und Abläufe nicht gestört werden.",
      },
    ],
    priceFactors: ["Praxisfläche und Anzahl der Räume", "Häufigkeit", "Anforderungen aus dem Hygieneplan", "Anzahl der Sanitärräume", "Reinigungszeiten"],
    locations: corePlaces,
    faq: [
      {
        question: "Reinigen Sie nach dem Hygieneplan der Praxis?",
        answer: "Ja. Reinigungsschritte und Mittel stimmen wir auf den Hygieneplan ab und halten die Aufteilung der Aufgaben schriftlich fest.",
      },
      {
        question: "Werden auch medizinische Geräte gereinigt?",
        answer: "Nein. Aufbereitung und Desinfektion von Medizinprodukten bleiben beim Praxisteam. Wir reinigen Räume, Böden und freigegebene Flächen.",
      },
      {
        question: "Wann findet die Praxisreinigung statt?",
        answer: "Außerhalb der Sprechzeiten. Die Zeitfenster stimmen wir mit der Praxisleitung ab.",
      },
      {
        question: "Wie oft sollte eine Praxis gereinigt werden?",
        answer: "In den meisten Praxen an jedem Öffnungstag. Häufigkeit je Raum legen wir nach Hygieneplan und Nutzung fest.",
      },
      {
        question: "Was kostet Praxisreinigung in Lübeck?",
        answer: "Das hängt von Fläche, Häufigkeit und Hygieneanforderungen ab. Nach einer Begehung erhalten Sie ein Angebot.",
      },
    ],
    related: [
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung", description: "Laufende Reinigung für Unternehmen und Einrichtungen." },
      { label: "Kita-Reinigung", href: "/kita-reinigung", description: "Reinigung für Kitas und soziale Einrichtungen." },
    ],
  },

  "kita-reinigung": {
    canonical: "/kita-reinigung",
    service: "Kita-Reinigung",
    title: "Kita-Reinigung in Lübeck für Träger und Einrichtungen",
    displayTitle: "Kita-Reinigung in Lübeck",
    metaTitle: "Kita-Reinigung in Lübeck",
    metaDescription:
      "Kita-Reinigung in Lübeck: Gruppenräume, Waschräume, Küche und Flure – nach dem Hygieneplan der Einrichtung und nach Betreuungsschluss. Anfragen.",
    lead:
      "Regelmäßige Reinigung für Kitas und soziale Einrichtungen – nach Betreuungsschluss und nach dem Hygieneplan der Einrichtung.",
    answer: {
      question: "Worauf kommt es bei der Kita-Reinigung an?",
      text:
        "Kitas sind Gemeinschaftseinrichtungen und brauchen nach § 36 Infektionsschutzgesetz einen Hygieneplan. Die Reinigung muss diesen Plan umsetzen: Waschräume, Wickelbereiche und Küchen täglich, Gruppenräume und Böden im vereinbarten Rhythmus. Die Top Clean Gebäudeservice GmbH reinigt Kitas in Lübeck nach Betreuungsschluss und stimmt Mittel und Abläufe mit Träger und Leitung ab.",
    },
    scope: {
      title: "Was wird in der Kita gereinigt?",
      points: [
        "Gruppen- und Schlafräume",
        "Waschräume, Toiletten und Wickelbereiche",
        "Küche und Essbereiche nach Absprache",
        "Flure, Garderoben und Eingänge",
        "Kontaktflächen wie Türklinken und Handläufe",
        "Personal- und Büroräume",
      ],
    },
    audiences: ["Kita-Träger", "Kita-Leitungen", "Soziale Einrichtungen", "Familienzentren"],
    sections: [
      {
        title: "Welche Reinigungsmittel werden eingesetzt?",
        body:
          "Wir stimmen die Mittel mit dem Hygieneplan der Einrichtung ab. Reinigungsmittel und Geräte werden so gelagert, dass Kinder keinen Zugang haben.",
      },
      {
        title: "Wann wird gereinigt?",
        body: "Nach Betreuungsschluss oder in vereinbarten Zeitfenstern, damit der Alltag der Gruppen nicht gestört wird. Schließzeiten nutzen wir für Grundreinigungen.",
      },
    ],
    priceFactors: ["Größe der Einrichtung und Anzahl der Gruppen", "Häufigkeit je Raumart", "Anzahl der Sanitär- und Wickelbereiche", "Küche ja oder nein", "Grundreinigung in Schließzeiten"],
    locations: corePlaces,
    faq: [
      {
        question: "Muss eine Kita einen Hygieneplan haben?",
        answer: "Ja. Gemeinschaftseinrichtungen für Kinder sind nach § 36 Infektionsschutzgesetz verpflichtet, innerbetriebliche Hygienepläne festzulegen. Die Reinigung setzt die Vorgaben dieses Plans um.",
      },
      {
        question: "Wann wird die Kita gereinigt?",
        answer: "Nach Betreuungsschluss. Die Zeitfenster und den Zugang stimmen wir mit Träger oder Leitung ab.",
      },
      {
        question: "Übernehmen Sie auch Grundreinigungen in den Schließzeiten?",
        answer: "Ja. Sommer- oder Winterschließzeiten eignen sich gut für Grund- und Bodenreinigungen.",
      },
      {
        question: "Welche Angaben helfen bei einer Anfrage?",
        answer: "Standort, Anzahl der Gruppen und Räume, gewünschte Intervalle, Zeitfenster und der Hygieneplan der Einrichtung.",
      },
      {
        question: "Ist ein Wechsel des Reinigungsdienstes während des Jahres möglich?",
        answer: "Ja. Wir planen eine Übergabe, die zu den Kündigungsfristen des bisherigen Vertrags passt.",
      },
    ],
    related: [
      { label: "Schulreinigung", href: "/schulreinigung", description: "Reinigung für Schulen und Bildungseinrichtungen." },
      { label: "Grundreinigung", href: "/grundreinigung", description: "Intensivreinigung in den Schließzeiten." },
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung", description: "Laufende Reinigung im festen Rhythmus." },
    ],
  },

  schulreinigung: {
    canonical: "/schulreinigung",
    service: "Schulreinigung",
    title: "Schulreinigung in Lübeck für Schulen und Bildungseinrichtungen",
    displayTitle: "Schul­reinigung in Lübeck",
    metaTitle: "Schulreinigung in Lübeck",
    metaDescription:
      "Schulreinigung in Lübeck: Klassenräume, Flure, Sanitärräume und Turnhallen nach Unterrichtsschluss. Für Schulträger und freie Schulen – Angebot anfragen.",
    lead:
      "Reinigung von Klassenräumen, Fluren und Sanitärbereichen nach Unterrichtsschluss – für Schulträger, freie Schulen und Bildungseinrichtungen.",
    answer: {
      question: "Was gehört zur Schulreinigung?",
      text:
        "Zur Schulreinigung gehören die tägliche Reinigung von Sanitärräumen und Kontaktflächen sowie die regelmäßige Reinigung von Klassenräumen, Fluren, Treppenhäusern und Fachräumen. Schulen sind Gemeinschaftseinrichtungen und brauchen nach § 36 Infektionsschutzgesetz einen Hygieneplan. Die Top Clean Gebäudeservice GmbH reinigt Schulen in Lübeck nach Unterrichtsschluss und nutzt die Ferien für Grundreinigungen.",
    },
    scope: {
      title: "Was wird in der Schule gereinigt?",
      points: [
        "Klassen- und Fachräume",
        "Flure, Treppenhäuser und Eingangsbereiche",
        "Toiletten und Waschräume",
        "Lehrerzimmer und Verwaltung",
        "Mensa und Aufenthaltsräume nach Absprache",
        "Turnhallen und Umkleiden nach Absprache",
      ],
    },
    audiences: ["Schulträger", "Freie Schulen und Privatschulen", "Berufs- und Sprachschulen", "Bildungs- und Weiterbildungseinrichtungen"],
    sections: [
      {
        title: "Wie werden Ferien genutzt?",
        body:
          "In den Schulferien sind Räume frei für Grundreinigungen: Böden intensiv reinigen, Möbel abwaschen, schwer erreichbare Bereiche. Die Termine planen wir mit der Schulleitung im Voraus.",
      },
      {
        title: "Wie läuft die Abstimmung mit der Schule?",
        body: "Ansprechperson ist in der Regel der Hausmeister oder die Schulverwaltung. Raumplan, Schließsystem und Meldewege für Schäden klären wir vor dem Start.",
      },
    ],
    priceFactors: ["Gebäudefläche und Anzahl der Räume", "Häufigkeit je Raumart", "Sanitäranteil", "Sonderflächen wie Turnhalle oder Mensa", "Grundreinigung in den Ferien"],
    locations: corePlaces,
    faq: [
      {
        question: "Wann wird die Schule gereinigt?",
        answer: "Nach Unterrichtsschluss oder in Randzeiten. In den Ferien führen wir Grundreinigungen durch.",
      },
      {
        question: "Übernehmen Sie auch Turnhallen?",
        answer: "Nach Absprache ja. Hallenböden und Umkleiden nehmen wir mit eigenem Intervall in den Leistungsplan auf.",
      },
      {
        question: "Nehmen Sie an öffentlichen Ausschreibungen teil?",
        answer: "Für Anfragen öffentlicher Träger nennen Sie uns bitte Vergabeart und Fristen. Wir prüfen jede Ausschreibung einzeln.",
      },
      {
        question: "Muss eine Schule einen Hygieneplan haben?",
        answer: "Ja. Schulen sind Gemeinschaftseinrichtungen und nach § 36 Infektionsschutzgesetz zu einem Hygieneplan verpflichtet. Die Reinigung setzt dessen Vorgaben um.",
      },
      {
        question: "Welche Angaben helfen bei einer Anfrage?",
        answer: "Adresse, Raumliste oder Grundriss, Unterrichtszeiten, gewünschte Intervalle und Sonderflächen.",
      },
    ],
    related: [
      { label: "Kita-Reinigung", href: "/kita-reinigung", description: "Reinigung für Kitas und soziale Einrichtungen." },
      { label: "Grundreinigung", href: "/grundreinigung", description: "Intensivreinigung in den Ferien." },
      { label: "Bodenreinigung", href: "/bodenreinigung", description: "Belagsgerechte Reinigung und Pflege." },
    ],
  },

  hotelreinigung: {
    canonical: "/hotelreinigung",
    service: "Hotelreinigung",
    title: "Hotelreinigung in Lübeck und Travemünde",
    displayTitle: "Hotel­reinigung in Lübeck und Travemünde",
    metaTitle: "Hotelreinigung in Lübeck & Travemünde",
    metaDescription:
      "Hotelreinigung in Lübeck und Travemünde: Zimmer, Bäder, Lobby, Flure und Nebenflächen – für Hotels, Pensionen und Boardinghouses. Bedarf schildern.",
    lead:
      "Reinigung für Hotels, Pensionen und Boardinghouses – Zimmer, öffentliche Bereiche und Nebenflächen, abgestimmt auf Belegung und Check-out-Zeiten.",
    answer: {
      question: "Welche Bereiche umfasst die Hotelreinigung?",
      text:
        "Die Hotelreinigung umfasst die Zimmerreinigung bei Abreise und während des Aufenthalts sowie die Reinigung öffentlicher Bereiche wie Lobby, Flure, Frühstücksraum und Sanitäranlagen. Die Top Clean Gebäudeservice GmbH übernimmt diese Aufgaben für Hotels und Pensionen in Lübeck und Travemünde – vollständig oder als Unterstützung des eigenen Teams in der Saison. Umfang und Einsatzzeiten richten sich nach Belegung und Check-out.",
    },
    scope: {
      title: "Was übernimmt die Top Clean Gebäudeservice GmbH im Hotel?",
      points: [
        "Zimmerreinigung bei Abreise (Check-out)",
        "Zwischenreinigung bei Bleibegästen nach Absprache",
        "Bäder und Sanitärbereiche",
        "Lobby, Rezeption, Flure und Treppenhäuser",
        "Frühstücksraum und Aufenthaltsbereiche",
        "Nebenflächen wie Personalräume und Lager",
      ],
    },
    audiences: ["Hotels", "Pensionen und Gästehäuser", "Boardinghouses und Apartmenthäuser", "Betreiber von Ferienanlagen"],
    sections: [
      {
        title: "Wie wird die Reinigung an die Belegung angepasst?",
        body:
          "Wir arbeiten mit einer Abreiseliste oder einem abgestimmten Tagesplan. So wissen unsere Mitarbeitenden, welche Zimmer zuerst bezugsfertig sein müssen. Wäscheversorgung und Minibar bleiben in der Regel beim Hotel – das regeln wir im Angebot.",
      },
      {
        title: "Gibt es Unterstützung nur für die Saison?",
        body: "Ja. Gerade in Travemünde und an der Lübecker Bucht schwankt die Belegung stark. Wir besprechen, ob eine saisonale Unterstützung oder eine ganzjährige Betreuung besser passt.",
      },
    ],
    priceFactors: ["Anzahl der Zimmer und Belegungsquote", "Abreise- oder Bleibereinigung", "Öffentliche Bereiche und Nebenflächen", "Einsatzzeiten und Wochenenden", "Saisonal oder ganzjährig"],
    locations: ["Lübeck – alle Stadtteile", "Travemünde", "Timmendorfer Strand · Scharbeutz nach Absprache"],
    faq: [
      {
        question: "Übernehmen Sie die komplette Zimmerreinigung?",
        answer: "Ja, Abreise- und nach Absprache Bleibereinigungen. Den genauen Umfang je Zimmerart legen wir im Leistungsplan fest.",
      },
      {
        question: "Wer kümmert sich um die Wäsche?",
        answer: "In der Regel stellt das Hotel die Wäsche oder einen Wäschedienst. Wir beziehen die Betten und tauschen Handtücher nach Vorgabe.",
      },
      {
        question: "Ist eine Unterstützung nur in der Hochsaison möglich?",
        answer: "Ja, wir besprechen saisonale Einsätze genauso wie eine ganzjährige Betreuung.",
      },
      {
        question: "Wie kurzfristig können Sie Zimmer übernehmen?",
        answer: "Das hängt von Zimmerzahl und Saison ab. Planbar ist es mit einer Abreiseliste am Vortag.",
      },
      {
        question: "Welche Angaben braucht die Top Clean Gebäudeservice GmbH?",
        answer: "Zimmerzahl und -arten, typische Belegung, Check-out- und Check-in-Zeiten, öffentliche Bereiche und gewünschte Leistungen.",
      },
    ],
    related: [
      { label: "Ferienwohnungsreinigung Ostsee", href: "/ferienwohnungsreinigung/ostsee", description: "Wechselreinigung für Ferienwohnungen an der Küste." },
      { label: "Glas- & Fensterreinigung", href: "/glasreinigung", description: "Eingänge, Glastüren und Fenster." },
      { label: "Grundreinigung", href: "/grundreinigung", description: "Intensivreinigung in der Nebensaison." },
    ],
  },

  "fitnessstudio-reinigung": {
    canonical: "/fitnessstudio-reinigung",
    service: "Fitnessstudio-Reinigung",
    title: "Fitnessstudio-Reinigung in Lübeck",
    displayTitle: "Fitnessstudio-Reinigung in Lübeck",
    metaTitle: "Fitnessstudio-Reinigung in Lübeck",
    metaDescription:
      "Fitnessstudio-Reinigung in Lübeck: Trainingsflächen, Geräte-Kontaktflächen, Umkleiden, Duschen und Sanitär – außerhalb der Stoßzeiten. Jetzt anfragen.",
    lead:
      "Reinigung für Fitnessstudios, Kursräume und Sportstätten – mit Fokus auf Umkleiden, Duschen und Kontaktflächen.",
    answer: {
      question: "Was ist bei der Reinigung eines Fitnessstudios wichtig?",
      text:
        "In Fitnessstudios entstehen Feuchtigkeit und viele Kontaktflächen: Duschen, Umkleiden und Sanitärbereiche brauchen tägliche Reinigung, Griffe und Polster der Geräte eine regelmäßige Reinigung mit geeigneten Mitteln. Die Top Clean Gebäudeservice GmbH reinigt Studios in Lübeck außerhalb der Stoßzeiten. Bodenbeläge wie Gummi- oder Sportböden reinigen wir nach Herstellervorgaben.",
    },
    scope: {
      title: "Was wird im Fitnessstudio gereinigt?",
      points: [
        "Trainingsflächen und Bodenbeläge",
        "Kontaktflächen an Geräten (Griffe, Polster, Displays)",
        "Umkleiden und Spinde außen",
        "Duschen, Toiletten und Waschbereiche",
        "Kursräume und Matten nach Absprache",
        "Empfang, Theke und Eingangsbereich",
      ],
    },
    audiences: ["Fitnessstudios", "Kurs- und Yogastudios", "Physiotherapie mit Trainingsfläche", "Vereinsräume und Sportstätten"],
    sections: [
      {
        title: "Wann wird gereinigt?",
        body: "Früh morgens vor Öffnung, spät abends oder in ruhigen Zeiten. Bei Studios mit langen Öffnungszeiten teilen wir die Reinigung auf mehrere kurze Einsätze auf.",
      },
      {
        title: "Wie werden Sportböden gepflegt?",
        body: "Gummi-, Vinyl- und Sportböden reagieren unterschiedlich auf Reinigungsmittel. Wir richten Mittel und Verfahren nach dem Belag und den Vorgaben des Herstellers.",
      },
    ],
    priceFactors: ["Studiofläche", "Anzahl der Duschen und Umkleiden", "Öffnungszeiten und Reinigungsfenster", "Häufigkeit", "Grundreinigung der Böden"],
    locations: corePlaces,
    faq: [
      {
        question: "Wie oft sollten Duschen und Umkleiden gereinigt werden?",
        answer: "Bei täglichem Betrieb mindestens einmal am Tag, bei hoher Auslastung auch häufiger.",
      },
      {
        question: "Reinigen Sie auch die Trainingsgeräte?",
        answer: "Wir reinigen die Kontaktflächen wie Griffe, Polster und Displays. Wartung und technische Pflege der Geräte bleiben beim Studio oder Hersteller.",
      },
      {
        question: "Kann während der Öffnungszeiten gereinigt werden?",
        answer: "Ja, in ruhigen Zeiten. Die Hauptreinigung legen wir außerhalb der Stoßzeiten.",
      },
      {
        question: "Welche Angaben helfen bei einer Anfrage?",
        answer: "Fläche, Öffnungszeiten, Anzahl der Umkleiden und Duschen, Bodenbeläge und gewünschte Häufigkeit.",
      },
      {
        question: "Bieten Sie Grundreinigungen für Sportböden an?",
        answer: "Ja, nach Prüfung des Belags. Termine legen wir in ruhige Zeiten oder Schließtage.",
      },
    ],
    related: [
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung", description: "Laufende Reinigung im festen Rhythmus." },
      { label: "Bodenreinigung", href: "/bodenreinigung", description: "Belagsgerechte Reinigung und Pflege." },
    ],
  },
};
