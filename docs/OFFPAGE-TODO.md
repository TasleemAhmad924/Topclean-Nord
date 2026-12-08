# Off-Page-To-dos – TopClean Gebäudeservice GmbH

Die Website ist technisch und inhaltlich vorbereitet. Die Platzierung bei „Winterdienst Lübeck“ oder
„Treppenhausreinigung Lübeck“ entscheidet sich aber zum großen Teil **außerhalb** des Codes:
Google-Unternehmensprofil, Bewertungen, Verzeichnisse und Links von anderen Seiten. Eine Top-Platzierung kann
niemand garantieren. Die Liste ist nach Wirkung sortiert.

**NAP überall exakt so (Name, Adresse, Telefon):**

```
TopClean Gebäudeservice GmbH
Krempelsdorfer Allee 70, 23556 Lübeck
+49 176 23483923 · info@topcleannord.de · https://www.topcleannord.de
```

**Kurzbeschreibung für alle Profile:** Den Text aus `lib/site.ts` → `entityDescription` wörtlich übernehmen.

## 1. Sofort (Woche 1)

- [ ] **Deployment und Indexierung**
  - Deployen.
  - `npm run indexnow` ausführen.
  - In der **Google Search Console** die Property anlegen, `GOOGLE_SITE_VERIFICATION` setzen, `sitemap.xml` einreichen und die neuen URLs per URL-Prüfung anstoßen.
- [ ] **Bing Webmaster Tools:** Site hinzufügen (Import aus der Search Console möglich) und die Sitemap einreichen. Bing beliefert ChatGPT-Suche und Copilot.
- [ ] **Google-Unternehmensprofil** anlegen bzw. auf die **neue Adresse** umstellen.
  - Hauptkategorie: *Gebäudereinigungsdienst*.
  - Zusatzkategorien: *Reinigungsdienst*, *Hausmeisterdienst*, *Schneeräumdienst*, *Fensterreiniger*.
  - Einzugsgebiet: Lübeck, Bad Schwartau, Stockelsdorf, Ratekau, Travemünde, Timmendorfer Strand, Scharbeutz.
  - Leistungen einzeln anlegen und jeweils auf die passende Unterseite verlinken.
  - Echte Fotos hochladen (Team, Fahrzeug, Einsätze), danach monatlich neue.
  - Öffnungszeiten eintragen und identisch in `lib/site.ts` → `openingHours` übernehmen.
- [ ] **Adresskonflikt mit topclean-gartenbau.de klären:** Beide Marken führen derzeit „Schwartauer Allee 99“. Gartenbau-Impressum und -Profile prüfen, damit Google die Unternehmen nicht vermischt.
- [ ] **Alte Einträge mit „Schwartauer Allee 99“** überall auf die neue Adresse ändern (siehe Abschnitt 3).
- [ ] **Firmierung als GmbH** überall nachziehen: Google-Profil, Verzeichnisse, Rechnungen, E-Mail-Signatur – exakt „TopClean Gebäudeservice GmbH“.
- [ ] **Bing Places** (kann das Google-Profil importieren) und **Apple Business Connect** einrichten.
- [ ] Jede Profil-URL in `lib/site.ts` → `sameAs` eintragen.

## 2. Bewertungen (zweitstärkster Faktor im lokalen Ranking)

- [ ] Ziel: 10+ echte Google-Bewertungen. Danach gleichmäßig weiter, lieber 2–3 pro Monat als 10 auf einmal.
- [ ] Nach jedem abgeschlossenen Auftrag den Bewertungslink per WhatsApp schicken. Kunden **nicht vorfiltern** („Review Gating“ verbietet Google). Keine gekauften oder selbst geschriebenen Bewertungen.
- [ ] Auf jede Bewertung antworten und dabei Leistung und Ort natürlich nennen.
- [ ] Mit Einverständnis echte Kundenstimmen in `lib/reviews.ts` übernehmen. Kein `AggregateRating`-Schema für selbst gesammelte Bewertungen.

## 3. Verzeichnisse und Zitate (NAP-Signale + Backlinks)

Überall die identische Schreibweise verwenden, immer mit Link auf die Website. Die Verzeichnisse dominieren derzeit die Suchergebnisse in Lübeck.

- [ ] Gelbe Seiten / Das Örtliche / Das Telefonbuch
- [ ] werkenntdenbesten.de und kennstdueinen.de (beide ranken für „Gebäudereinigung Lübeck“)
- [ ] 11880.com, GoLocal.de, Cylex.de, Yelp.de, meinestadt.de (Lübeck)
- [ ] MyHammer / Check24 Profis (bringen auch direkte Anfragen)
- [ ] wlw.de (für Gewerbekunden)
- [ ] Facebook-Unternehmensseite, Instagram falls genutzt
- [ ] Foursquare (versorgt Apple und andere Kartendienste)
- [ ] sellwerk.de

## 4. Lokale Backlinks mit Gewicht (Monat 1–6)

- [ ] **IHK zu Lübeck:** Firmeneintrag im Mitgliederverzeichnis.
- [ ] **Gebäudereiniger-Innung / Landesinnungsverband Schleswig-Holstein:** Mitgliedschaft prüfen. Bringt einen Link und ein Vertrauenssignal und kommt danach in `site.memberships`.
- [ ] **Haus & Grund Lübeck** und lokale Hausverwalter-Netzwerke: Dienstleisterlisten.
- [ ] Partner (Hausverwaltungen, Ferienwohnungsagenturen) um einen Link „Unsere Dienstleister“ bitten.
- [ ] Lokales Sponsoring (Sportverein, Kita-Fest, Stadtteilfest) → Link von der Vereinsseite.
- [ ] **Pressearbeit im Oktober:** Lokalpresse (LN Online, HL-live.de) das Thema „Räum- und Streupflicht in Lübeck – was Eigentümer jetzt regeln müssen“ anbieten, mit Link auf den Ratgeber.
- [ ] **Öffentliche Ausschreibungen** der Hansestadt Lübeck (TED, Unterhalts- und Schulreinigung) beobachten.

**Keine** gekauften Linkpakete, keine Linkfarmen, kein Linktausch im großen Stil.

## 5. Inhalte, die als Nächstes Rankings bringen

- [ ] Echte Fotos für Winterdienst, Hotel-, Kita- und Büroreinigung. Die neuen Seiten haben noch keine eigenen Bilder.
- [ ] Weitere Vorher-/Nachher-Paare mit Stadtteilangabe.
- [ ] Fehlende Fakten in `lib/site.ts` ergänzen (Gründungsjahr, Team, Versicherung, Öffnungszeiten). Sie erscheinen dann automatisch auf der Website und im Schema.
- [ ] Ortsseiten (z. B. „Treppenhausreinigung Bad Schwartau“) **nur** mit echtem lokalem Inhalt: Referenzen und Fotos vor Ort.
- [ ] Ratgeber jährlich vor der Wintersaison prüfen (Satzung Lübeck, Zeiten), dann `updated` und `contentUpdated` anpassen.

## 6. KI-Sichtbarkeit beobachten (monatlich)

- [ ] Die Fragen aus `SEO-AUDIT.md`, Abschnitt 4, in ChatGPT (mit Suche), Perplexity, Google AI Overviews / AI Mode, Copilot und Claude stellen.
- [ ] Notieren:
  - Wird die TopClean Gebäudeservice GmbH genannt oder verlinkt?
  - Welche Quelle wird stattdessen zitiert?
- [ ] Wenn Verzeichnisse zitiert werden: Dort den Eintrag vervollständigen. KI-Systeme übernehmen oft deren Daten.
- [ ] In der Search Console die Impressionen der Ratgeber-Seiten beobachten. Diese Seiten werden am ehesten in KI-Antworten verwendet.
- [ ] Auf falsche Angaben über TopClean prüfen (z. B. alte Adresse) und an der Quelle korrigieren.
- [ ] Server-Logs bzw. Vercel-Analytics: Kommen OAI-SearchBot, PerplexityBot, ClaudeBot und Bingbot? Falls nicht: robots.txt und Erreichbarkeit prüfen.

## 7. Nach jedem Deployment

- [ ] `npm run indexnow`
- [ ] Rich-Results-Test (search.google.com/test/rich-results) für eine Leistungsseite und einen Ratgeber
- [ ] Stichprobe: `curl -s https://www.topcleannord.de/winterdienst | grep "<h1"`
