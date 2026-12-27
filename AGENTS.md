# Arbeitsanleitung für den Lehrerhelfer

Diese Regeln gelten für das gesamte Repository. Schreibe die Benutzeroberfläche, die Projektdokumentation und die Übergabe auf Deutsch.

## Arbeitsbeginn und Übergabe

1. Wenn das lokale Backlog vorhanden ist, lies vor jeder Aufgabe den Abschnitt „Aktueller Stand“ und die betroffenen Punkte in `BACKLOG.md`. Prüfe mit `git status --short --branch`, welche Änderungen bereits vorliegen. Erhalte fremde Änderungen.
2. **Aktualisiere bei jeder Änderung auch die lokale `BACKLOG.md`, sofern vorhanden**, einschließlich Fehlerkorrekturen und Dokumentationsarbeiten. Fasse zusammengehörige Bearbeitungen in einer Übergabe zusammen. Aktualisiere sie auch vor einer Unterbrechung.
3. Behalte bestehende Nummern bei. Ergänze neue Aufgaben fortlaufend mit einzeln prüfbaren Kriterien. Markiere nur erfüllte Kriterien mit `[x]`. Lasse offene Arbeiten und ausstehende Praxisprüfungen mit `[ ]` sichtbar.
4. Ersetze den Abschnitt „Aktueller Stand“ durch eine kurze Übergabe mit Datum, betroffenen Punkten und Dateien, Ergebnis, durchgeführten Prüfungen, offenen Fragen und dem nächsten konkreten Schritt. Halte unerledigte Aufgaben dauerhaft in der Checkliste fest. Verweise nicht auf Chatverläufe oder lokale absolute Pfade.
5. Prüfe vor Abschluss `git diff --check` und `git status --short`. Achte auf neue, noch nicht von Git erfasste Dateien. Das private Backlog bleibt lokal. Schließe es aus Commits, Uploads und Release-Archiven aus.

### Wechsel zwischen Rechnern

Git überträgt nur versionierte und gepushte Änderungen. Sichere ein vorhandenes Backlog vor dem ersten Wechsel auf die neue Ignore-Regel separat und übertrage es bei Bedarf privat. Prüfe am bisherigen PC auch neue Dateien, committe die zusammengehörigen Änderungen und pushe den Arbeitsbranch nach Freigabe. Prüfe am Ziel-PC zuerst den Arbeitsbaum. Wechsle bei sauberem Arbeitsbaum auf denselben Branch, aktualisiere ihn mit `git pull --ff-only` und lies die lokal verfügbare Übergabe, sofern vorhanden. Bei lokalen Änderungen oder auseinanderlaufenden Branches zuerst die Abweichungen klären. Keine Arbeit überschreiben.

Browserdaten bleiben im jeweiligen Browserprofil und beim jeweiligen Ursprung. Git überträgt weder Klassenlisten noch Anwesenheit, Termine oder persönliche Einstellungen aus dem Browserspeicher. Keine echten Schülerdaten, Speicherexporte oder personenbezogenen Testdaten ins Repository aufnehmen.

## Struktur und Architektur

Der Lehrerhelfer ist eine statische Single-Page-Anwendung mit HTML, CSS und JavaScript ohne Build-Schritt. Öffne `index.html` im Browser oder stelle das Projektverzeichnis über einen lokalen statischen Webserver bereit. Verwende für Speichertests durchgehend dieselbe Adresse und dasselbe Browserprofil.

| Datei | Aufgabe |
| --- | --- |
| `index.html` | Seitenleiste, Inhaltsbereich `#app` und Reihenfolge der klassischen Skripte |
| `app.js` | Seitenregister `pages`, Navigation über `showPage()`, Initialisierung und Aufräumen beim Seitenwechsel |
| `storage.js` | JSON-Daten über `loadData()` und `saveData()` in `localStorage` lesen und schreiben |
| `styles.css` | Gemeinsames Layout, Farbvariablen, Komponenten und responsive Regeln |
| `pages/classes.js` | Klassenverwaltung, Klassenauswahl und Anwesenheit |
| `pages/timetable.js`, `pages/holidays.js` | Stundenplan, Ausnahmen, Pausen, Einstellungen und Ferien über OpenHolidays |
| `pages/dashboard.js` | Tagesübersicht, Wetter, Uhr, Stundenplan, Termine und die gemeinsame Funktion `localDay()` |
| `pages/calendar.js` | Kalender, Datumshelfer und Durchzählfunktion |
| `pages/number.js` | Zahl des Tages, Fakten und Aufgaben |
| `pages/materials.js`, `pages/wheel.js`, `pages/timer.js` | Materialien, Glücksrad, Timer und Stoppuhr |
| `pages/settings.js` | Allgemeine Einstellungen und Farbschemata |
| `assets/icons/`, `assets/images/` | Verzeichnisse für lokale Grafiken. Git erfasst leere Ordner nicht. |

## Programmierregeln

- Folge dem bestehenden Stil mit vier Leerzeichen, doppelten Anführungszeichen, Semikolons in JavaScript und aussagekräftigen englischen Bezeichnern. Verwende UTF-8 und halte Änderungen auf die Aufgabe begrenzt.
- Alle klassischen Skripte teilen sich den globalen Namensraum. Vermeide Namenskollisionen. Lade neue Seitenskripte vor `app.js`, registriere die Renderfunktion in `pages` und ergänze bei Bedarf den passenden `data-page`-Button.
- Gib in `render…()` das Markup zurück. Binde Ereignisse und lade den Zustand in `init…()`, sobald `showPage()` den Inhalt eingesetzt hat. Räume seitenspezifische Intervalle und globale Listener auf. Timer und Stoppuhr dürfen beim Navigieren weiterlaufen.
- Füge Benutzereingaben mit `textContent`, `append()` oder `value` ein. Verwende für dynamisches HTML nur vertrauenswürdige Vorlagen. Übermittle keine Klassen- oder Anwesenheitsdaten an externe Dienste.
- Erhalte bestehende Speicherschlüssel und Datenformate. Plane bei Änderungen eine kompatible Migration ein. Prüfe geladene Werte und behandle Lese- und Schreibfehler sichtbar, ohne vorhandene Daten zu überschreiben.
- Verwende stabile Klassen- und Kinder-IDs. Trenne Anwesenheiten nach Klasse und lokalem Datum. Nutze `localDay(new Date())` für den heutigen Tag und berücksichtige beim Datumswechsel bewusst ausgewählte frühere Tage.
- Nutze die gemeinsamen CSS-Variablen für Farben. Erhalte sichtbaren Tastaturfokus, verständliche Beschriftungen und Markierungen, die auch ohne Farbe eindeutig sind.

## Prüfung

Es gibt derzeit keinen eingerichteten Testbefehl. Teste betroffene Ansichten mit fiktiven Daten in einem separaten Browserprofil. Prüfe die Konsole, Seitenwechsel, erneutes Öffnen und bei gespeicherten Werten das Neuladen. Prüfe je nach Änderung auch leere Listen, Klassenwechsel, Mitternacht, alle vier Farbschemata, Tastaturbedienung und schmale Fenster. Dokumentiere in der Übergabe, was tatsächlich geprüft wurde. Die Beamerprüfung erfordert ein echtes Gerät.
