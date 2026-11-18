import type { StoryPanel } from "@/lib/servicePageContent";

export const propertyStoryPanels: StoryPanel[] = [
  {
    id: "treppenhausreinigung",
    title: "Treppenhausreinigung",
    href: "/treppenhausreinigung",
    summary: "Treppenhäuser, Flure und Eingänge im festen Intervall – für ein Haus oder den ganzen Bestand.",
    points: ["Stufen & Podeste", "Geländer & Eingänge", "Intervalle je Objekt"],
    image: {
      src: "/images/vorher-nachher/treppenhaus-reinigung-luebeck-nachher.jpeg",
      alt: "Gereinigte Treppenanlage eines Mehrfamilienhauses in Lübeck",
      caption: "Treppenhaus · Lübeck",
      position: "center 45%",
    },
  },
  {
    id: "hausmeisterservice",
    title: "Hausmeisterservice",
    href: "/hausmeisterservice",
    summary: "Betreuung von Außenanlagen und Gemeinschaftsflächen mit klaren Zuständigkeiten.",
    points: ["Zuständigkeiten festgelegt", "Zugänge & Meldewege"],
    image: {
      src: "/images/vorher-nachher/balkon-reinigung-luebeck-nachher.jpeg",
      alt: "Gepflegte Balkonfläche in Lübeck nach der Reinigung",
      caption: "Außenfläche · Lübeck",
      position: "center 38%",
    },
  },
  {
    id: "winterdienst",
    title: "Winterdienst",
    href: "/winterdienst",
    summary: "Räumen und Streuen von Gehwegen, Zugängen und Zufahrten – vor der Saison geplant.",
    points: ["Wege & Zufahrten", "Einsatzvorgaben vorab"],
    image: {
      src: "/images/vorher-nachher/garten-treppen-reinigung-luebeck-nachher.jpeg",
      alt: "Außentreppe und Wege einer Wohnanlage in Lübeck",
      caption: "Außentreppe & Wege · Lübeck",
      position: "center 62%",
    },
  },
  {
    id: "glasreinigung",
    title: "Glas- und Fensterreinigung",
    href: "/glasreinigung",
    summary: "Fenster, Rahmen und Glasflächen – einmalig oder als Teil der laufenden Betreuung.",
    points: ["Glasflächen & Rahmen", "Einmalig oder wiederkehrend"],
    image: {
      src: "/images/glasreinigung/glasreinigung-luebeck-abzieher.webp",
      alt: "Reinigung einer Glasfläche mit Abzieher",
      caption: "Glasflächen & Fassaden",
      position: "30% 45%",
      zoom: 1.5,
    },
  },
];
