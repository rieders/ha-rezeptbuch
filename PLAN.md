# Plan: Rezeptbuch

Grundlage: der ursprüngliche Auftrag und die Ergänzungen (Angebote, Panel-Vorgaben).
Reihenfolge wie vereinbart. Nach jedem Schritt gilt: Tests, ruff, Typprüfung und Actions grün,
dann committen und pushen, kurze Zusammenfassung.

| Schritt | Inhalt | Stand |
|---|---|---|
| 1 | DB, Modelle, Zutaten-Parser | ✅ |
| 2 | URL-Import | ✅ |
| 3 | Foto-Import über ai_task | ✅ |
| 4 | Einrichtung, Optionen, Aktionen, Entitäten, Diagnose | ✅ |
| 6+7 | WebSocket-API, HTTP-Views, Panel (Grundumfang) | ✅ |
| – | Smoke-Test im echten HA (`docs/smoke-test.md`) | ✅ Fehler behoben, erneuter Test steht aus |
| 7b | Panel vervollständigen, mit Fehlerbehebungen aus dem Smoke-Test | ✅ |
| 5 | Angebote & Einkauf (Marktguru) | offen |
| 8 | Tests vervollständigen | offen |
| 9 | README, Export/Backup | offen |

## 7b – Panel vervollständigen ✅

Umgesetzt (Fehlerbehebungen aus dem Smoke-Test in 0.2.0, danach der Rest):

- **Rezept bearbeiten** (`/rezept/<id>/bearbeiten`): Titel, Beschreibung, Portionen, Zeiten,
  Zutaten, Schritte mit Timer (leer = automatisch erkennen, 0 = kein Timer), Kategorien, Tags.
  Inhaltliche Änderungen ergeben immer eine neue Version (Label, Standard „Meine Version“,
  Änderungsnotiz); Titel, Kategorien und Tags werden direkt am Rezept geändert.
- **Versionen**: Umschalter, farbiger Diff zum Original, „Als Standard verwenden“,
  „Auf Original zurücksetzen“, eigene Versionen löschen (Ersteller oder Admin).
- **Inline-Notizen** an Zutaten und Schritten; eigene Notizen löschen (Admins alle).
- **Kategoriebaum** als Seitenleiste der Liste (auf dem Handy aufklappbar): Anzahl inkl.
  Unterkategorien, Icon, Farbe, Breadcrumbs, „Unterkategorien einbeziehen“. Verwalten:
  anlegen, umbenennen, Icon/Farbe; Verschieben per Drag & Drop, Pfeilen oder
  „Verschieben nach …“ (Touch), Löschen – Verschieben und Löschen nur für Admins.
- **Kategorien & Tags im Rezept** zuweisen; Breadcrumbs führen zur gefilterten Liste.
- **Kochmodus** (`/rezept/<id>/kochen`): Vollbild, ein Schritt pro Seite, Wischen und
  Pfeiltasten, abhakbare Zutaten, Timer, Wake Lock mit Hinweis, „Wie war's?“ mit Sternen,
  Text, Foto und „Änderungen als neue Version speichern“ (mit dem Kochvorgang verknüpft).
- **Listenfilter**: Tag, Mindestbewertung, nie bzw. seit n Tagen nicht gekocht.
- **Import-Tab „Manuell“** und **Foto vom Ergebnis** (Panel und Aktion `rate_recipe`, Feld `photo`).
- **Titel in der Seitenleiste**: bleibt „Rezeptbuch“ (entschieden).

## 5 – Angebote & Einkauf (Aldi, Lidl & Co.)

Vorgaben aus der Ergänzung zum Auftrag; die Tabellen `offers`, `offer_mappings` und
`watchlist` existieren bereits, alles andere fehlt.

- **Provider**: Modul `offers/` mit austauschbarem Provider (`provider_base.py`:
  `search(query, zip_code)`, `weekly_offers(zip_code, retailers)`). Erster Provider Marktguru
  (`https://api.marktguru.de/api/v1/offers/search`, Parameter `as=web`, `q`, `zipCode`,
  `limit`, `offset`). API-Key nur über die Optionen, nie loggen. Timeouts, HTTP-Fehler und
  geänderte Antwortstruktur → Warnung und Repair-Issue statt Absturz. Drosseln und cachen,
  HA-eigene aiohttp-Session. TODO: Rewe-Provider (Daten aus ha-rewe).
- **Optionen** (Menüpunkt „Angebote“): an/aus, PLZ, Märkte (Mehrfachauswahl), Intervall
  (Standard: täglich früh und Montag nach Prospektwechsel).
- **Daten**: abgelaufene Angebote automatisch entfernen; `offer_mappings` lernen aus
  Bestätigen/Ablehnen.
- **Einkaufsliste mit Angeboten**: Fuzzy-Matching Zutat ↔ Produkt, Synonyme über Mappings,
  Grundvorrat optional ausblenden; Treffer mit Markt, Preis, Grundpreis, gültig bis.
  Ansicht nach Markt gruppiert mit Summen und geschätzter Ersparnis; „günstigster Markt gesamt“
  vs. „max. 2 Märkte“. Sync zu beliebiger todo-Entität (z. B. Bring!), Markt und Preis in der
  Beschreibung.
- **Rezepte aus Angeboten**: „Was kann ich diese Woche günstig kochen?“, kombinierbar mit
  Kategorie- und Bewertungsfilter; `sensor.rezeptbuch_angebots_tipp`.
- **Preisalarm**: Watchlist-Treffer → Event `rezeptbuch_offer_found` und Sensor; jeder Treffer
  nur einmal pro Angebotszeitraum.
- **Aktionen**: `refresh_offers`, `search_offers`, `add_recipe_to_shopping_list`
  (mit `with_offers`), `shopping_list_by_store`, `add_watch`, `remove_watch`.
- **Panel**: Bereich „Einkauf“ mit Tabs Liste | Nach Markt | Angebote | Merkliste; beim Rezept
  „Auf Einkaufsliste“ mit Portionswahl und Angebots-Vorschau.
- **Tests**: nur aufgezeichnete Antworten (Fixtures), Fehlerfälle, Matching und
  Mapping-Lernen, Gruppierung/Summen, Ablauf, Watchlist-Event nur einmal.

## 8 – Tests vervollständigen

Abgleich mit der Liste aus dem Auftrag: Zutaten-Parser, JSON-LD-Fallback, DB-CRUD,
Versionierung und Diff, Bewertungsdurchschnitt und Multi-User, Kategoriebaum (Verschieben,
Zyklen, Löschen, Zählung), Mapping beim Import, Config Flow. Dazu Tests für die neuen Teile
aus 7b und 5 sowie Frontend-Tests für Editor, Kochmodus und Kategoriebaum.

## 9 – README, Export/Backup

- **Export** als ZIP (JSON und Bilder) inkl. Versionen, Bewertungen, Notizen, Kategoriebaum
  und Tags; **Import** dieses Formats mit Zusammenführen statt Duplikaten (Originale müssen
  dabei angelegt werden können). Fehlt bisher komplett.
- TODO markieren: Import von Mealie- und Paprika-Exporten.
- README auf Deutsch mit Screenshot-Platzhaltern; Beispiel-Automationen: Rezept-URL vom Handy
  teilen → importieren, Sprachbefehl „Was koche ich heute?“, Einkaufsliste für den Wochenplan.
- Installationsweg über Marketplace (ab HA 2026.11) und HACS beschreiben.
- GitHub: Repo-Beschreibung und Topics setzen, sonst bleibt der HACS-Check rot.
