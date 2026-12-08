# SEO- und GEO-Audit – TopClean Gebäudeservice GmbH

Stand: 16. November 2026, aktualisiert 8. Dezember 2026 · Basis: Codebase (Next.js 16.3.6), Live-Site topcleannord.de, Websuche

## 1. Ausgangslage

| Bereich | Befund vorher | Status jetzt |
|---|---|---|
| Live-Site | 80 URLs, viele Orts-Dubletten („bodenreinigung-groemitz“, „treppenhaus-reinigung-haffkrug“ …) mit austauschbarem Text | Neue Struktur: 20 Leistungsseiten, 6 Ratgeber; alle 80 alten URLs per 301 auf die passende Seite (geprüft: 80/80 → 200) |
| NAP | Live: „Schwartauer Allee 99, 23554 Lübeck“, Name uneinheitlich („TopClean Gebäudeservice“, „Top Clean Nord Gebäudeservice“, „TopClean“) | Überall aus `lib/site.ts`: **TopClean Gebäudeservice GmbH · Krempelsdorfer Allee 70 · 23556 Lübeck · +49 176 23483923** |
| Rechtstexte | `/impressum`, `/datenschutz`, `/cookie-einstellungen` lieferten im neuen Projekt 404 | Vorhanden, aktualisiert (DDG/TDDDG statt TMG/TTDSG, keine Google-Analytics/Ads-Abschnitte mehr, weil nicht eingebunden) |
| Startseiten-H1 | Live: „Reinigung auf höchstem Niveau“ (ohne Leistung/Ort) | „Gebäudereinigung in Lübeck.“ |
| Schema | Live: keins erkennbar | WebSite, LocalBusiness+ProfessionalService (@id), OfferCatalog → Service-@id, WebPage, Service, FAQPage, Article, AboutPage, ContactPage, ItemList |
| robots.txt | `Allow: /` für alle | Explizit erlaubt: Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, Perplexity-User, ClaudeBot, Claude-SearchBot, Claude-User, Applebot, Google-Extended; `/api/` gesperrt |
| Lint | 1 Fehler (CookieConsent) | 0 Fehler |

### topclean-gartenbau.de
- Eigene Marke „Topclean Garten- & Landschaftsbau“, Impressum ebenfalls **Schwartauer Allee 99, 23554 Lübeck**, verantwortlich Alican Kücük, Telefon +49 15560 657183.
- Kein kopierter Text zwischen den Domains gefunden, keine gegenseitigen Links.
- **Risiko:** Gleiche Adresse auf zwei Marken, und die Gartenbau-Seite bietet ebenfalls „Winterdienst“ an. Google kann die Einträge vermischen, und beide konkurrieren um „Winterdienst Lübeck“.
- **Empfehlung:** Adressen sauber trennen (TopClean jetzt Krempelsdorfer Allee 70) und im Google-Profil jeweils eigene Kategorien setzen. Optional ein „Partner“-Link mit klarer Abgrenzung (Grünpflege → Gartenbau, Reinigung → TopClean Gebäudeservice).
- `/gartenservice` leitet auf `/hausmeisterservice` weiter. Gartenpflege wird hier nicht angeboten.

## 2. Wettbewerb (Websuche, 16.11.2026)

Die Suchergebnisse zu „Gebäudereinigung Lübeck“, „Treppenhausreinigung Lübeck“ und „Winterdienst Lübeck“ werden von Verzeichnissen dominiert:
- Gelbe Seiten, werkenntdenbesten, kennstdueinen, MyHammer, auftragsbank
- dazu öffentliche Ausschreibungen (TED) und Stellenanzeigen

Firmen-Websites tauchen kaum auf. **Folge:** Mit Verzeichniseinträgen und einem gepflegten Google-Profil lässt sich in Lübeck schnell Sichtbarkeit gewinnen.

| Wettbewerber | Positionierung (öffentlich) |
|---|---|
| Immo Runner | Hausmeister, Reinigung, Gartenpflege, Winterdienst in Lübeck/Hamburg/Kiel; nennt „rund 200 Immobilien“; Profil über Kleinanzeigen, 5,0 bei 16 Bewertungen auf einem Portal |
| M.D Perfect Clean Services (Moisling) | Treppenhaus- und Unterhaltsreinigung |
| Hanseatic Gebäudedienste (St. Jürgen), Hansa Clean Service, RS Gebäudereinigung, Slada, BlitzPutzer | Gebäude-/Glasreinigung |
| Ostseeglanz, Reinigungsservice Tiedemann (Timmendorfer Strand) | Endreinigung Ferienwohnungen Lübecker Bucht |

Kein Text der Wettbewerber wurde übernommen.

## 3. Keyword-Map (eine Seite je Suchintention)

| URL | Haupt-Keyword | Neben-Keywords |
|---|---|---|
| `/` | Gebäudereinigung Lübeck | Reinigungsfirma Lübeck, Gebäudeservice Lübeck |
| `/gebaeudereinigung` | Gebäudereinigung Lübeck | Gebäudereiniger Lübeck, Reinigungsfirma |
| `/treppenhausreinigung` | Treppenhausreinigung Lübeck | Treppenhausreinigung Kosten, Nebenkosten, Kehrwoche |
| `/winterdienst` | Winterdienst Lübeck | Räum- und Streudienst, Schneeräumung Lübeck |
| `/hausmeisterservice` | Hausmeisterservice Lübeck | Hauswart, Objektbetreuung |
| `/hausverwaltungen` | Objektservice Hausverwaltung Lübeck | Dienstleister WEG |
| `/unterhaltsreinigung` | Unterhaltsreinigung Lübeck | regelmäßige Reinigung Gewerbe |
| `/bueroreinigung` | Büroreinigung Lübeck | Reinigungsfirma Büro |
| `/praxisreinigung` | Praxisreinigung Lübeck | Arztpraxis Reinigung |
| `/kita-reinigung` | Kita-Reinigung Lübeck | Kindergarten Reinigung |
| `/schulreinigung` | Schulreinigung Lübeck | – |
| `/hotelreinigung` | Hotelreinigung Lübeck | Hotelreinigung Travemünde |
| `/fitnessstudio-reinigung` | Fitnessstudio Reinigung Lübeck | – |
| `/glasreinigung` | Fensterreinigung Lübeck | Glasreinigung Lübeck |
| `/grundreinigung` | Grundreinigung Lübeck | Reinigung nach Auszug |
| `/bodenreinigung` | Bodenreinigung Lübeck | – |
| `/bauendreinigung` | Bauendreinigung Lübeck | Baureinigung Lübeck |
| `/privathaushalt-reinigung` | Haushaltsreinigung Lübeck | Putzhilfe Lübeck, § 35a |
| `/ferienwohnungsreinigung/ostsee` | Endreinigung Ferienwohnung Timmendorfer Strand | Travemünde, Scharbeutz |
| `/ratgeber/raeum-und-streupflicht-luebeck` | Räumpflicht Lübeck | Streupflicht Uhrzeit Lübeck |
| `/ratgeber/treppenhausreinigung-nebenkosten` | Treppenhausreinigung umlagefähig | § 2 Nr. 9 BetrKV |

**Keine Ortsseiten** (z. B. „Treppenhausreinigung Bad Schwartau“), solange es keine echten Referenzen und Fotos vor Ort gibt. So steht es in der Vorgabe (keine Doorway-Pages).

## 4. GEO – Fragen, die KI-Systeme beantworten sollen

Jede Frage ist auf der Website direkt beantwortet: als Antwortblock, H2 oder FAQ.

| # | Frage | Antwort auf |
|---|---|---|
| 1 | Welche Reinigungsfirma in Lübeck macht Treppenhausreinigung für Hausverwaltungen? | `/treppenhausreinigung`, `/hausverwaltungen` |
| 2 | Wer bietet Winterdienst in Lübeck an? | `/winterdienst` |
| 3 | Bis wann muss man in Lübeck Schnee räumen? | `/ratgeber/raeum-und-streupflicht-luebeck` |
| 4 | Darf man in Lübeck Salz streuen? | Ratgeber + FAQ `/winterdienst` |
| 5 | Ist die Treppenhausreinigung auf Mieter umlegbar? | `/ratgeber/treppenhausreinigung-nebenkosten` |
| 6 | Was kostet Gebäudereinigung in Lübeck? | `/ratgeber/kosten-gebaeudereinigung` |
| 7 | Was ist der Unterschied zwischen Unterhalts- und Grundreinigung? | Ratgeber + `/gebaeudereinigung` |
| 8 | Wer reinigt Ferienwohnungen in Timmendorfer Strand? | `/ferienwohnungsreinigung/ostsee` |
| 9 | Was gehört zur Endreinigung einer Ferienwohnung? | `/ratgeber/endreinigung-ferienwohnung-checkliste` |
| 10 | Kann ich die Haushaltsreinigung von der Steuer absetzen? | `/privathaushalt-reinigung` |
| 11 | Worauf achten bei der Beauftragung einer Reinigungsfirma? | `/ratgeber/reinigungsfirma-beauftragen-checkliste` |
| 12 | Wer reinigt Kitas in Lübeck? | `/kita-reinigung` |
| 13 | Gibt es eine Hotelreinigung in Travemünde? | `/hotelreinigung` |
| 14 | Wer ist die TopClean Gebäudeservice GmbH? | `/ueber-uns`, `llms.txt`, Schema `description` |

## 5. Umgesetzte Technik (Phase 2 + 4b)

**Metadaten und URLs**
- Pro Seite: Title „Leistung in Lübeck | TopClean Gebäudeservice GmbH“, Description ≤ 155 Zeichen mit Handlungsaufforderung.
- Seit Dezember 2026 steht auf Kundenwunsch überall der volle Name. Titel sind dadurch 60–80 Zeichen lang; Google kürzt hinten, Leistung und Ort stehen vorn und bleiben sichtbar.
- Keine Brotkrümel-Navigation und kein BreadcrumbList-Schema mehr (Kundenwunsch, Dezember 2026).
- Canonical, Open Graph und Twitter-Tags auf jeder Seite. Das Root-Layout setzt bewusst kein Canonical mehr, damit die 404-Seite nicht auf `/` zeigt.
- Genau eine H1 je Seite, mit Leistung und Ort.
- Eigene 404-Seite (noindex) mit Links zu den Leistungen.
- Sitemap mit 33 URLs und `lastModified` aus dem Content-Datum.

**Inhalt für Mensch und KI**
- „Zuletzt aktualisiert“ sichtbar auf Leistungsseiten, Ratgebern und Über uns. Im Schema als `dateModified`.
- Einheitliche Entitätsbeschreibung (`site.entityDescription`): genutzt in Schema, Footer, Über uns und llms.txt.
- Prüfung per curl: Titel, Beschreibung, H1, Antwortblöcke und JSON-LD stehen im statischen HTML und sind ohne JavaScript lesbar.

**Crawling und Indexierung**
- IndexNow-Schlüsseldatei `public/98f115f49ed9491c10f625c78f48c69d.txt` und Skript `npm run indexnow` (nach jedem Deployment ausführen).

**Schema-Graph**
- `@id`-Verknüpfungen: `#business` ← `Service.provider`.
- `OfferCatalog.itemOffered` → `{url}#service`.
- `WebPage.about` → `#service`.
- `Article.author` → `#business`.

## 6. Offene `{{TODO}}` – nur mit bestätigten Fakten füllen

Alles liegt in `lib/site.ts`. Felder ohne Wert werden nicht angezeigt und nicht ins Schema geschrieben.

| TODO | Datei / Feld |
|---|---|
| `{{TODO: Öffnungszeiten / telefonische Erreichbarkeit}}` | `site.openingHours` |
| `{{TODO: Gründungsjahr}}` | `site.foundingDate` |
| `{{TODO: Teamgröße}}` | `site.employees` |
| `{{TODO: Betriebshaftpflicht (Versicherer, Deckung)}}` | `site.insurance` |
| `{{TODO: Mitgliedschaften (Innung, IHK)}}` | `site.memberships` |
| `{{TODO: Geo-Koordinaten des Firmensitzes}}` | `site.geo` |
| `{{TODO: Profil-URLs (Google, Bing, Verzeichnisse)}}` | `site.sameAs` |
| `{{TODO: Registergericht + HRB-Nummer (Pflicht für GmbH im Impressum)}}` | `site.registerCourt`, `site.registerNumber` |
| `{{TODO: USt-IdNr. (falls vorhanden)}}` | `site.vatId` |
| `{{TODO: Firmierung und Geschäftsführer mit Registerauszug abgleichen}}` | `site.legalName`, `site.owner` |
| `{{TODO: Web3Forms-Access-Key, AV-Vertrag (web3forms.com/dpa) annehmen}}` | `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` |
| `{{TODO: CCM19-Konto, Einbettungscode, AV-Vertrag}}` | `NEXT_PUBLIC_CCM19_SCRIPT_URL` |
| `{{TODO: Google Places API-Key + Place ID}}` | `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` |
| `{{TODO: Werdegang Geschäftsführer, Teamfoto}}` | `app/ueber-uns/page.tsx` |
| `{{TODO: Referenzkunden (nur mit Freigabe)}}` | – |
| `{{TODO: Rechtstexte juristisch prüfen lassen}}` | Impressum, Datenschutz |

### Aussagen auf der Website, die TopClean bitte bestätigt

1. **Ablauf und Organisation**
   - Objektaufnahme vor dem Angebot, schriftliches Leistungsverzeichnis, feste Ansprechperson
   - Rechnung je Objekt
   - Schadensmeldung mit Foto bei Ferienwohnungen
2. **Leistungsumfang**
   - Reinigungsmittel und Geräte werden gestellt
   - Bei Privathaushalten auf Wunsch auch die Mittel der Kunden
3. **Einsatzgebiet**
   - Saisonale Hotel-Unterstützung in Travemünde
   - Haffkrug und Niendorf im Einsatzgebiet Ostsee
4. **Firmenangabe:** „familiengeführt“ (laut Auftrag bestätigt)
