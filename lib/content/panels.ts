import type { StoryPanel } from "@/lib/servicePageContent";

export const propertyStoryPanels: StoryPanel[] = [
  {
    id: "treppenhausreinigung",
    title: "Treppenhausreinigung",
    href: "/treppenhausreinigung",
    summary: "Treppenhäuser, Flure und Eingänge im festen Intervall – für ein Haus oder den ganzen Bestand.",
    points: ["Stufen & Podeste", "Geländer & Eingänge", "Intervalle je Objekt"],
    image: {
      src: "/images/objektservice/treppenhaus.webp",
      alt: "Helles Treppenhaus mit Metallgeländer und Backsteinwand",
      caption: "Treppenhaus",
      position: "center 60%",
    },
  },
  {
    id: "hausmeisterservice",
    title: "Hausmeisterservice",
    href: "/hausmeisterservice",
    summary: "Betreuung von Außenanlagen und Gemeinschaftsflächen mit klaren Zuständigkeiten.",
    points: ["Zuständigkeiten festgelegt", "Zugänge & Meldewege"],
    image: {
      src: "/images/objektservice/hausmeisterservice.webp",
      alt: "Mitarbeiter mit Laubbläser auf der Rasenfläche einer Wohnanlage",
      caption: "Außenanlagen",
      position: "center 50%",
    },
  },
  {
    id: "winterdienst",
    title: "Winterdienst",
    href: "/winterdienst",
    summary: "Räumen und Streuen von Gehwegen, Zugängen und Zufahrten – vor der Saison geplant.",
    points: ["Wege & Zufahrten", "Einsatzvorgaben vorab"],
    image: {
      src: "/images/objektservice/winterdienst.webp",
      alt: "Schneeräumung mit der Schaufel auf einer Zufahrt",
      caption: "Wege & Zufahrten",
      position: "center 55%",
    },
  },
  {
    id: "glasreinigung",
    title: "Glas- & Fensterreinigung",
    href: "/glasreinigung",
    summary: "Fenster, Rahmen und Glasflächen – einmalig oder als Teil der laufenden Betreuung.",
    points: ["Glasflächen & Rahmen", "Einmalig oder wiederkehrend"],
    image: {
      src: "/images/objektservice/glasreinigung.webp",
      alt: "Fensterreiniger an der Glasfassade eines Bürogebäudes",
      caption: "Glasflächen & Fassaden",
      position: "center 96%",
    },
  },
];

/** Homepage only: the Objektservice tabs plus holiday flats (not shown on /hausverwaltungen). */
export const homeStoryPanels: StoryPanel[] = [
  ...propertyStoryPanels,
  {
    id: "ferienwohnungsreinigung",
    title: "Ferienwohnungsreinigung",
    href: "/ferienwohnungsreinigung",
    summary: "Endreinigung zwischen Abreise und Anreise – Küche, Bad, Böden und Betten, abgestimmt auf den Belegungsplan.",
    points: ["Wechseltermine nach Belegung", "Betten & Ausstattung", "Ostsee & Hamburg"],
    image: {
      src: "/images/objektservice/ferienwohnung.webp",
      alt: "Heller Wohn- und Essbereich einer Ferienwohnung mit Terrassentür",
      caption: "Ferienwohnung",
      position: "38% 50%",
    },
  },
];
