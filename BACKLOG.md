# Backlog für den Lehrerhelfer

## Aktueller Stand

**23.12.2026 · Punkte 70 und 71 · Branch `main`**

- **Ergebnis** — Saisonunabhängiger Feriengruß mit Drachen in `pages/dashboard.js`, `illustrations.js` und `styles.css`. `pages/holidays.js` prüft das Bundesland aus dem Stundenplan unabhängig von der dortigen Ferienanzeige. Version 0.8.0 veröffentlicht. Infoseite in `pages/about.js`, Cache-Version in `service-worker.js` erhöht und `BACKLOG.md` aktualisiert.
- **Prüfung** — Chrome mit simulierten Ferienterminen, Wochenende, Feiertag, fehlendem Bundesland, Netzfehler, Tageswechsel und Bildwechsel. Beide OpenHolidays-Endpunkte für Baden-Württemberg erfolgreich abgerufen. Beide GitHub-Prüfungen bestanden, öffentliches ZIP und GitHub Pages abgeglichen.
- **Offen** — Geräteprüfungen für 8, 48 und 57. Schulinterne freie Tage sind unbekannt.
- **Nächster Schritt** — Auf dem iPad mit eingestelltem Bundesland den Feriengruß am letzten Schultag prüfen.

## 1. Durchzählfunktion

- [x] Eine große, gut lesbare Zahl mittig auf dem Bildschirm anzeigen.
- [x] Mit jedem Druck auf **+** die Zahl um eins erhöhen und mit **−** um eins verringern.

## 2. Kalender mit eigenen Einträgen

- [x] Einen Tag im Kalender auswählen und dort einen oder mehrere Einträge anlegen.
- [x] Gespeicherte Einträge auch nach dem Neuladen am richtigen Datum anzeigen.
- [x] Einträge bearbeiten und löschen können.

## 3. Symbole im Stundenplan

- [x] Für jede Unterrichtsstunde ein Symbol auswählen, wechseln oder entfernen können.
- [x] Das Symbol zusammen mit dem vorhandenen Text speichern und in der Wochen- und Tagesansicht anzeigen.

## 4. Tagesansicht im Stundenplan

- [x] Zwischen Wochen- und Tagesansicht wechseln können.
- [x] In der Tagesansicht Datum, Wochentag und alle Stunden des ausgewählten Tages in der richtigen Reihenfolge anzeigen.
- [x] Zum vorherigen und nächsten Tag wechseln können.

## 5. Einmalige Änderungen im Stundenplan

- [x] Beim Bearbeiten einer Stunde zwischen „Nur an diesem Datum“ und „Jede Woche“ wählen können.
- [x] Einmalige Änderungen in beiden Ansichten kennzeichnen und nur am gewählten Datum anzeigen.
- [x] Eine einmalige Änderung zurücknehmen können, sodass wieder der reguläre Eintrag erscheint.

**Beispiel für eine Vertretung:** Am Mittwoch übernimmt eine Kollegin die dritte Stunde. Die Änderung gilt nur für diesen Mittwoch. In der folgenden Woche erscheint automatisch wieder der reguläre Unterricht.

## 6. Aktuell laufende Unterrichtsstunde anzeigen

- [x] Beginn und Ende jeder Unterrichtsstunde festlegen können.
- [x] Anhand von Datum und Uhrzeit ermitteln, welche Stunde gerade läuft. Einmalige Änderungen wie Vertretungen berücksichtigen.
- [x] Die laufende Stunde in der Tages- und Wochenansicht für heute hervorheben und die Markierung automatisch aktualisieren.
- [x] In Pausen „Pause“ anzeigen. Außerhalb der Unterrichtszeiten und in Freistunden keine Stunde hervorheben.

## 7. Zahl des Tages

- [x] „Zahl des Tages“ als eigenen Menüpunkt hinzufügen.
- [x] Die Klassenstufe auswählbar machen und für jede Stufe einen passenden Zahlenraum festlegen.
- [x] Pro Kalendertag und Klassenstufe eine Zahl zufällig aus dem jeweiligen Zahlenraum auswählen.
- [x] Die Zahl für denselben Tag und dieselbe Klassenstufe beibehalten, auch nach dem Neuladen oder einem Wechsel der Klassenstufe.
- [x] Bei jeder neuen Ziehung die zuletzt für diese Klassenstufe gezogene Zahl ausschließen, auch nach einem Neustart.

## 8. Farbdesign und Symbole überarbeiten

- [x] Für alle Module eine schlichte Farbpalette mit gedeckten Pastelltönen festlegen.
- [x] In der Navigation und auf Schaltflächen einheitliche, filigrane Symbole mit feinen Linien verwenden.
- [x] Karten und Dialoge mit dezenten Rahmen, zurückhaltenden Schatten und einheitlichen Abständen gestalten.
- [x] Die laufende Stunde, einmalige Änderungen und ausgewählte Felder auch ohne Farbe erkennbar machen.
- [ ] Die Lesbarkeit auf einem echten Beamer prüfen. Die rechnerisch geprüften Farbpaare erreichen mindestens 6,1 zu 1.

## 9. Pausenzeiten im Stundenplan flexibel anpassen

- [x] Beginn und Ende jeder Pause zwischen zwei Unterrichtsstunden individuell einstellen und speichern können.
- [x] Auf Überschneidungen mit Unterrichtsstunden hinweisen und direkt aufeinanderfolgende Stunden ohne Pause zulassen.
- [x] Pausen mit ihren Uhrzeiten in der Tages- und Wochenansicht anzeigen und die laufende Pause hervorheben.

## 10. Einstellungen für den Stundenplan bündeln

- [x] Oben rechts auf der Stundenplanseite ein Zahnrad mit der Beschriftung „Einstellungen“ für Screenreader platzieren.
- [x] Über das Zahnrad ein Untermenü für Unterrichtszeiten, Pausen, Standardansicht und Schulferien öffnen.

## 11. Standardansicht des Stundenplans festlegen

- [x] In den Einstellungen die Tages- oder Wochenansicht als Standard auswählen können.
- [x] Beim Öffnen des Stundenplans die gespeicherte Ansicht verwenden. Der direkte Wechsel zwischen beiden Ansichten bleibt möglich.

## 12. Schulferien nach Bundesland anzeigen

- [x] In den Stundenplaneinstellungen das Bundesland über ein Dropdown-Menü auswählen und die Auswahl speichern.
- [x] Die Schulferien für das ausgewählte Bundesland und den angezeigten Zeitraum automatisch aus einer Onlinequelle laden.
- [x] Ferien in der Tages- und Wochenansicht ein- und ausblenden können, ohne Unterrichtseinträge zu verändern.
- [x] Falls die Quelle nicht erreichbar ist, einen Hinweis anzeigen und den Stundenplan weiterhin nutzbar halten.

## 13. Kindgerechte Symbole für Unterrichtsstunden

- [x] Für die Fächer leicht erkennbare, kindgerechte Bildsymbole anbieten, etwa einen Ball für Sport und einen Farbkasten für Kunst.
- [x] Die Symbole in der Auswahl sowie in der Tages- und Wochenansicht gut erkennbar darstellen.

## 14. Klassenlisten anlegen

- [x] Eine Klasse benennen und die Namen der Schülerinnen und Schüler eintragen können.
- [x] Die Klassenliste speichern, wieder öffnen und einzelne Namen ergänzen, ändern oder entfernen können.

## 15. Glücksrad mit den Namen der Anwesenden füllen

- [x] Auf der Glücksradseite eine Klasse auswählen und mit dem Button „Anwesende übernehmen“ die bisherigen Einträge durch die Namen aller heute als anwesend markierten Kinder dieser Klasse ersetzen.
- [x] Das Rad sofort aktualisieren. Ist niemand als anwesend markiert, einen Hinweis anzeigen und die bisherigen Einträge behalten.

## 16. Anwesenheit erfassen

- [x] Eine eigene Seite „Anwesenheit“ im Hauptmenü anlegen.
- [x] Klasse und Datum auswählen und die zugehörige Klassenliste anzeigen. Das heutige Datum vorauswählen.
- [x] Für jedes Kind zwischen „Anwesend“, „Abwesend“ und „Noch nicht erfasst“ wählen können.
- [x] Die Anwesenheit je Klasse und Datum speichern, wieder öffnen und korrigieren können.

## 17. Uhrzeit im Dashboard kompakter anzeigen

- [x] Die laufende Uhr oben rechts in der Kopfzeile des Dashboards platzieren.
- [x] Die Schrift verkleinern und die separate Karte um die Uhr entfernen.

## 18. Dashboard über ein Zahnrad konfigurieren

- [x] Oben rechts neben der Uhr ein Zahnrad mit der zugänglichen Bezeichnung „Dashboard-Einstellungen“ anzeigen.
- [x] Über das Zahnrad ein Menü öffnen, in dem sich die Anzeige des heutigen Stundenplans einstellen lässt.
- [x] Die gewählte Einstellung speichern und beim nächsten Öffnen des Dashboards wiederherstellen.

## 19. Heutigen Stundenplan auf dem Dashboard anzeigen

- [x] In den Dashboard-Einstellungen zwischen „Ausgeblendet“, „Ganzer Tag“ und „Rund um die aktuelle Stunde“ wählen können.
- [x] Unter „Ganzer Tag“ alle Stunden und Pausen des heutigen Tages in zeitlicher Reihenfolge anzeigen.
- [x] Unter „Rund um die aktuelle Stunde“ die vorherige, aktuelle und nächste Stunde sowie die Pausen unmittelbar vor und nach der aktuellen Stunde anzeigen.
- [x] Während einer Pause die laufende Pause und die Stunden direkt davor und danach anzeigen. Am Tagesanfang und Tagesende nur vorhandene Stunden desselben Tages berücksichtigen.
- [x] Die laufende Stunde oder Pause hervorheben und die Anzeige bei Stunden-, Pausen- und Tageswechsel automatisch aktualisieren. Dabei die eingestellten Zeiten und einmaligen Änderungen berücksichtigen.

## 20. Uhrzeiten ohne Sekunden anzeigen

- [x] Uhrzeiten im Format HH:MM anzeigen, zum Beispiel 08:45. Timer und Stoppuhr behalten ihre Sekundenanzeige.

## 21. Laufenden Timer auf dem Dashboard anzeigen

- [x] Bei laufendem Timer die verbleibende Zeit oben rechts in der Kopfzeile des Dashboards direkt links neben der Uhr anzeigen und jede Sekunde aktualisieren.
- [x] Beim Wechsel zwischen Timer und Dashboard denselben Countdown ohne Unterbrechung fortsetzen.
- [x] Die Anzeige beim Zurücksetzen oder Ablaufen ausblenden. Bei Pause bleibt sie gemäß Punkt 61 sichtbar.

## 22. Ruhebild auf dem Dashboard einblenden

- [x] Auf dem Dashboard einen Button „Zu laut“ anbieten.
- [x] Beim Anklicken ein großes, kindgerechtes Bild mit der Aufforderung „Bitte leise!“ über das Dashboard legen.
- [x] Bei einem erneuten Klick auf das Bild die Einblendung schließen und das Dashboard wieder anzeigen. Ein laufender Timer läuft dabei weiter.

## 23. Anwesenheit mit Checkboxen erfassen

- [x] Die Dropdown-Menüs durch Checkboxen neben den Namen ersetzen.
- [x] Für jedes Kind klar anzeigen, ob es anwesend, abwesend oder noch nicht erfasst ist. Einzelne Markierungen lassen sich korrigieren oder zurücknehmen.

## 24. Anwesenheit für die restliche Klasse ergänzen

- [x] Zwischen „Anwesende erfassen“ und „Abwesende erfassen“ wählen. Die Checkboxen markieren jeweils den gewählten Status.
- [x] Im Modus „Anwesende erfassen“ mit „Rest abwesend“ alle noch nicht erfassten Kinder als abwesend markieren.
- [x] Im Modus „Abwesende erfassen“ mit „Rest anwesend“ alle noch nicht erfassten Kinder als anwesend markieren.
- [x] Bereits erfasste Angaben beibehalten und die Änderungen nur für die gewählte Klasse und das gewählte Datum speichern.

## 25. Klassenstufe in der Klassenliste festlegen

- [x] Beim Anlegen und Bearbeiten einer Klasse die Stufe 1, 2, 3 oder 4 auswählen und speichern können.
- [x] Bei bestehenden Klassen die Stufe nachtragen können, ohne Namen oder Anwesenheiten zu verlieren.

## 26. Aktuelle Klasse auf dem Dashboard auswählen

- [x] Auf dem Dashboard die aktuelle Klasse aus den angelegten Klassen auswählen und wechseln können.
- [x] Die gewählte Klasse mit ihrer Stufe anzeigen und die Auswahl beim Seitenwechsel beibehalten.

## 27. Unterrichtsstunden mit Klassen verknüpfen

- [x] Beim Bearbeiten einer Stunde eine Klasse aus den Klassenlisten zuordnen, wechseln oder die Zuordnung entfernen können.
- [x] Den Klassennamen in Tagesansicht, Wochenansicht und Dashboard anzeigen.
- [x] Für einmalige Änderungen eine abweichende Klasse auswählen können, ohne die wöchentliche Zuordnung zu ändern.

## 28. Zahl des Tages an die aktuelle Klasse anpassen

- [x] Die Klassenstufe der auf dem Dashboard gewählten Klasse automatisch für den Zahlenraum verwenden.
- [x] Beim Klassenwechsel die passende Tageszahl anzeigen. Für dieselbe Stufe und denselben Tag bleibt die Zahl gleich.
- [x] Wenn keine Klasse oder Stufe festgelegt ist, die bisherige manuelle Stufenwahl anbieten.

## 29. Drei Fakten und fünf Rechenaufgaben zur Zahl des Tages

- [x] Genau drei unterschiedliche, mathematisch korrekte und für die Klassenstufe verständliche Fakten zur Tageszahl anzeigen.
- [x] Genau fünf unterschiedliche Rechenaufgaben mit Bezug zur Tageszahl erstellen. Rechenarten und Zahlenraum an die Klassenstufe anpassen.
- [x] Fakten und Aufgaben bei einem Wechsel der Tageszahl oder Klassenstufe passend aktualisieren.

## 30. Klasse im Stundenplan auswählen

- [x] Klasse im Untermenü auswählen und die Auswahl mit dem Dashboard synchronisieren.
- [x] Änderungen und Vertretungen für jede Klasse getrennt speichern.

## 31. Auf fehlende Klassen oder Auswahl hinweisen

- [x] Ohne Klassen zum Anlegen einer Klasse führen und bei fehlender Auswahl zum Auswählen auffordern.

## 32. Klassenverwaltung bündeln

- [x] Klassenlisten und Stundenplan als Untermenüs der Klassenverwaltung anbieten.

## 33. Anwesenheit jeden Tag neu beginnen

- [x] Für jede Klasse an einem neuen Tag alle Kinder zunächst als „Noch nicht erfasst“ anzeigen. Keine Markierungen vom Vortag übernehmen.
- [x] Wenn die heutige Anwesenheitsliste über Mitternacht geöffnet bleibt, automatisch zum neuen Datum wechseln.
- [x] Bereits erfasste Angaben beim erneuten Öffnen desselben Tages beibehalten. Frühere Tage weiterhin zur Ansicht und Korrektur verfügbar halten.

## 34. Kommende Termine auf dem Dashboard anzeigen

- [x] Auf dem Dashboard eine Karte „Nächste Termine“ mit Einträgen aus dem Kalender anzeigen.
- [x] Termine ab heute nach Datum sortieren, den nächsten zuerst. Zu jedem Termin das Datum und den Eintrag anzeigen.
- [x] Die Vorschau nach Kalenderänderungen und beim Tageswechsel aktualisieren.
- [x] Wenn keine Termine anstehen, „Keine anstehenden Termine“ anzeigen.

## 35. Zentrales Einstellungsmenü

- [x] Über den Menüpunkt „Einstellungen“ in der Seitenleiste die allgemeinen Programmeinstellungen öffnen können.
- [x] Dort unter „Darstellung“ das Farbschema für das gesamte Programm auswählen können.

## 36. Vier auswählbare Farbschemata

- [x] Vier dezente, gut unterscheidbare Farbschemata mit einer kleinen Farbvorschau anbieten.
- [x] Die Auswahl sofort auf alle Module anwenden und für den nächsten Programmstart speichern.
- [x] In allen vier Farbschemata auf gut lesbare Texte und eindeutig erkennbare Markierungen achten.

## 37. Klassenverwaltung unter Einstellungen verschieben

- [x] Die Klassenverwaltung unter „Einstellungen“ anbieten und den bisherigen eigenen Eintrag in der Seitenleiste entfernen.
- [x] Klassenlisten und Stundenplan weiterhin als Untermenüs der Klassenverwaltung zugänglich machen.

## 38. Grundschrift mit einstöckigem „a“ verwenden

- [x] Eine gut lesbare Schrift im Stil der Grundschrift wählen. Das kleine „a“ soll aus einem Kreis mit einem Strich rechts bestehen und keinen oberen Bogen haben.
- [x] Die Schrift in allen Modulen einschließlich Schaltflächen, Eingabefeldern und Glücksrad verwenden.
- [x] An „Mama“, „Klasse“ und „Mathematik“ prüfen, dass das „a“ auch in fetter Schrift einstöckig bleibt.

## 39. Infoseite mit GitHub-Link erstellen

- [x] Eine Seite „Über den Lehrerhelfer“ über das Menü erreichbar machen.
- [x] Den Zweck des Programms kurz beschreiben.
- [x] Den direkten Link zum GitHub-Repository nach Bestätigung der Adresse eintragen.

## 40. Releaseinformationen anzeigen

- [x] Releaseanzeige mit Datum, Sortierung und Kategorien umsetzen und mit Testdaten ausprobieren.
- [x] Auf der Infoseite die veröffentlichten Versionen mit Versionsnummer und Datum auflisten, die neueste zuerst.
- [x] Neue Funktionen, Verbesserungen und Fehlerkorrekturen für die dokumentierten Stände verständlich zusammenfassen.

## 41. Versionierung einführen

- [x] Ein einheitliches Versionsschema festlegen und dokumentieren, wann die Versionsnummer erhöht wird.
- [x] Die aktuelle Version zentral hinterlegen und auf der Infoseite anzeigen.
- [x] Bei jeder Veröffentlichung prüfen, dass die angezeigte Version mit den neuesten Releaseinformationen übereinstimmt.

## 42. Lehrerhelfer auf dem iPad mit lokaler Datenablage nutzen (obsolet)

- Alle Module auf einem iPad im Hoch- und Querformat mit Touchbedienung prüfen.
- Klassen, Anwesenheiten, Termine, Stundenpläne und Einstellungen möglichst im lokalen App-Speicher unabhängig von Safari ablegen.
- Die Übernahme vorhandener Browserdaten über einen lokalen Export und Import mit fiktiven Daten prüfen.
- Auf einem Testgerät prüfen, dass Daten nach Neustart, App-Update und Löschen der Safari-Websitedaten erhalten bleiben.

## 43. Programm in GitHub verwalten und auf dem iPad bereitstellen (obsolet)

- [x] Das Projekt unter [ansch38/teachershelper](https://github.com/ansch38/teachershelper) auf GitHub führen und auf der Infoseite verlinken.
- [x] Den Quellcode auf GitHub verwalten. Keine Schülerdaten, Datenexporte oder Zugangsdaten ins Repository aufnehmen.
- [x] Version 0.1.0 im bisherigen Repository über GitHub Releases bereitstellen. Für das neue Repository gilt Punkt 47.
- Entfällt – Installation und Updates für das Zielgerät dokumentieren und von einer versionierten Fassung aus testen.
- [x] Den schnellen Test über GitHub Pages und Safari von der Installation einer signierten iPad-App mit eigenem Speicher unterscheiden.
- [x] Das bisherige Repository privat halten und die Web-App ohne alte Git-Historie bereitstellen.

## 44. Aktuelle Unterrichtsstunde in der Kompaktansicht umranden

- [x] Auf dem Dashboard unter „Rund um die aktuelle Stunde“ die laufende Unterrichtsstunde zusätzlich zur Markierung „Jetzt“ auf allen vier Seiten deutlich umranden.
- [x] Den Rahmen beim Stundenwechsel automatisch aktualisieren und die abgeschlossene Stunde nicht mehr umranden.
- [x] Prüfen, dass der Rahmen in allen vier Farbschemata gut erkennbar ist.

## 45. Lehrerhelfer als Web-App lokal testen

- [x] Manifest und App-Symbole für den Start über den Home-Bildschirm bereitstellen.
- [x] Die Anwendung nach dem ersten Laden ohne Netzwerk öffnen und die gespeicherten Testdaten kontrollieren.
- [x] Updates erkennen und einen sofortigen oder späteren Wechsel ermöglichen.
- [x] Navigation bei schmalen Fenstern, im Hochformat und im Querformat prüfen.
- [x] Die Web-App erfolgreich auf einem echten iPad installiert (am 20.12.2026 vom Nutzer bestätigt).

## 46. Fehlende Klasse auf dem Dashboard anzeigen

- [x] Wenn noch keine Klasse angelegt ist, direkt bei der Klassenauswahl „Noch keine Klasse angelegt“ anzeigen, auch bei ausgeblendetem Stundenplan.
- [x] Über „Klasse anlegen“ direkt zur Klassenverwaltung führen.
- [x] Wenn Klassen vorhanden sind, aber keine ausgewählt ist, zur Auswahl auffordern. Nach der Auswahl den Hinweis ausblenden.

## 47. Ersten Release im neuen GitHub-Repository veröffentlichen

- [x] Versionsnummer, Datum und Änderungen auf der Infoseite für den ersten Release in `ansch38/teachershelper` festlegen.
- [x] Den passenden Git-Tag erstellen, die Versionsprüfung abwarten und den Release mit deutschen Hinweisen und einem startfähigen ZIP-Archiv veröffentlichen.
- [x] Release-Link, ZIP-Download und Programmstart aus dem entpackten Archiv prüfen.

- [x] Folgeversion 0.3.0 veröffentlichen und den ZIP-Download prüfen.

## 48. Daten auf dem Gerät sichern und später wiederherstellen

- [x] In den Einstellungen „Sicherung erstellen“ und „Sicherung laden“ anbieten. Die Datei lokal speichern und über die Dateiauswahl wieder öffnen können.
- [x] Klassenlisten mit Stufen, Namen und Zuordnungen, alle Kalendertermine sowie Stundenpläne einschließlich Unterrichtszeiten, Pausen und einmaliger Änderungen sichern.
- [x] Die Datei vor dem Import prüfen und vor dem Überschreiben vorhandener Daten eine Bestätigung einholen. Bei Abbruch oder einer ungültigen Datei die bisherigen Daten unverändert lassen.
- [ ] Mit fiktiven Daten auf dem iPad prüfen, dass sich die Sicherung aus „Auf meinem iPad“ in einer leeren Installation laden lässt und alle Zuordnungen nach dem Neustart stimmen.

## 49. Vor dem Verlust lokal gespeicherter Daten warnen

- [x] Beim Öffnen der App einen gut sichtbaren Hinweis zur lokalen Speicherung anzeigen.
- [x] Den Hinweis nach jeder erfolgreich gespeicherten Änderung an Klassendaten oder Stundenplänen erneut anzeigen.
- [x] Erklären, dass beim Löschen der Websitedaten die lokalen Einträge verloren gehen können und anschließend aus einer Sicherungsdatei neu geladen werden müssen. Auf die Sicherungsfunktion aus Punkt 48 verweisen.

**Vorgeschlagener Hinweis**

> Deine Einträge sind in diesem Browser gespeichert. Wenn du die Websitedaten löschst, können sie verloren gehen. Erstelle vorher eine Sicherung. Danach kannst du deine Daten unter „Einstellungen → Sicherung laden“ wiederherstellen.

## 50. iPad-Anleitung

- [x] Direkt unter dem Website-Link in der README die Installation auf dem Home-Bildschirm beschreiben.
- [x] Bedienung und Entwicklung getrennt darstellen.

## 51. Materialliste

- [x] In den Stufen 1 bis 3 und ohne feste Stufe alle 16 Materialien mit eigenen lokalen Bildern und Wörtern anzeigen.
- [x] In Stufe 4 in beiden Listen nur Wörter zeigen und die Auswahl beim Klassenwechsel erhalten.
- [x] Die Materialauswahl mit einem dezenten, beschrifteten Pfeil ein- und ausblenden.

## 52. Kräftige Farben

- [x] Ozeanblau, Himbeere, Limette und Sonnengelb zusätzlich zu den bisherigen vier Farbschemata anbieten und die Wahl speichern.

## 53. Zahl des Tages erweitern

- [x] Die fünf Aufgaben aus Punkt 29 durch je fünf Aufgaben für Plus, Minus, Mal und Geteilt ersetzen.
- [x] Drei Fakten erhalten und Aufgaben im Zahlenraum der Stufe ohne Divisionsrest erzeugen.

## 54. Dashboard-Bilder

- [x] Neben „Zu laut“ die Schaltflächen „Pause“, „Frühstück“ und „Schulschluss“ anbieten.
- [x] Jedes Bild durch erneutes Tippen schließen.

## 55. Version 0.4.0

- [x] Version mit deutschen Hinweisen und ZIP auf GitHub veröffentlichen.
- [x] Versionsprüfungen, Download, Start und Bereitstellung auf GitHub Pages kontrollieren.

## 56. Ausgewählte Materialien auf dem Dashboard anzeigen

- [x] Bei gefüllter Materialliste alle ausgewählten Materialien auf dem Dashboard anzeigen.
- [x] Beim Zurückkehren zum Dashboard Ergänzungen und entfernte Materialien berücksichtigen. Nach dem Leeren keine bisherigen Materialien mehr anzeigen.
- [x] Wie in Punkt 51 in Stufe 4 nur Wörter und sonst Wörter mit Bildern zeigen.

## 57. Dashboard auf drei Spalten verteilen

- [x] Links die nächsten Termine und darunter den einblendbaren Stundenplan auf 40 % der Breite anzeigen.
- [x] In der Mitte 40 % für die Materialien vorsehen.
- [x] Rechts Datum und Wetter auf 20 % der Breite anzeigen, auch bei ausgeblendetem Stundenplan.
- [ ] Auf dem iPad prüfen, dass lange Termine und Materialnamen innerhalb ihrer Spalten lesbar bleiben und sich die drei Bereiche nicht überlagern.

## 58. Version 0.5.0 veröffentlichen

- [x] Release mit deutschen Hinweisen und ZIP auf GitHub veröffentlichen.
- [x] Versionsprüfungen, Download, Start und Bereitstellung auf GitHub Pages kontrollieren.

## 59. Korrekturversion 0.5.1

- [x] Spaltenfolge und Breiten in allen drei Stundenplanmodi prüfen.
- [x] Release veröffentlichen und ZIP sowie GitHub Pages prüfen.

## 60. Dashboard-Anpassung als Version 0.5.2 veröffentlichen

- [x] Release veröffentlichen und ZIP sowie GitHub Pages prüfen.

## 61. Timer auf dem Dashboard bedienen

- [x] Beim Antippen des laufenden Timers „Pause“ und „Abbruch“ anbieten.
- [x] Bei „Pause“ den Countdown anhalten und die verbleibende Zeit auf dem Dashboard sichtbar lassen.
- [x] Beim Antippen des pausierten Timers „Fortsetzen“ und „Abbruch“ anbieten.
- [x] Mit „Fortsetzen“ ab der angezeigten Restzeit weiterzählen.
- [x] Mit „Abbruch“ den Timer zurücksetzen und auf dem Dashboard ausblenden.

## 62. Stoppuhr auf dem Dashboard anzeigen und bedienen

- [x] Bei laufender Stoppuhr die verstrichene Zeit einschließlich Sekunden auf dem Dashboard anzeigen und laufend aktualisieren.
- [x] Beim Antippen der Stoppuhr „Stopp“ und „Abbruch“ anbieten.
- [x] Mit „Stopp“ die Zeitmessung anhalten und die gemessene Zeit erhalten.
- [x] Mit „Abbruch“ die Stoppuhr zurücksetzen und auf dem Dashboard ausblenden.

## 63. Timer und Stoppuhr gleichzeitig nutzen

- [x] Wenn beide laufen, Restzeit und verstrichene Zeit gleichzeitig und eindeutig beschriftet auf dem Dashboard anzeigen.
- [x] Beim Antippen einer Anzeige nur die zugehörigen Optionen aus Punkt 61 oder 62 öffnen.
- [x] Jede Aktion nur auf die gewählte Zeitmessung anwenden. Die andere läuft unverändert weiter.

## 64. Version 0.6.0 veröffentlichen

- [x] Timer und Stoppuhr im Release-Paket prüfen.
- [x] Veröffentlichung mit ZIP, Versionsprüfungen und GitHub Pages kontrollieren.

## 65. Menüs an den Zeitanzeigen öffnen

- [x] Das Menü direkt unter der angetippten Timer- oder Stoppuhranzeige öffnen.
- [x] Bei Platzmangel nach oben ausweichen und die Position an den Bildschirmrändern begrenzen.
- [x] Beide Zeitmessungen weiterhin unabhängig bedienen können.

## 66. Einheitliche Farben auf dem Dashboard

- [x] Für Timer, Stoppuhr, „Zu laut“, „Pause“, „Frühstück“ und „Schulschluss“ dieselben Hintergrund- und Textfarben aus dem aktiven Farbschema verwenden.
- [x] Beim Überfahren mit dem Mauszeiger alle sechs Schaltflächen gleich hervorheben.

## 67. Version 0.6.1 veröffentlichen

- [x] Menüpositionen und Farben im Release-Paket prüfen.
- [x] Release mit deutschen Hinweisen und ZIP veröffentlichen.
- [x] Versionsprüfungen, Download und GitHub Pages kontrollieren.

## 68. Eigene Verabschiedung in die Weihnachtsferien

- [x] „Schulschluss“ mit dem bisherigen Rucksack und ohne Weihnachtsgruß anzeigen.
- [x] Über den separaten Button „Weihnachtsferien“ einen geschmückten Tannenbaum mit „Frohe Weihnachten und einen guten Rutsch ins neue Jahr!“ anzeigen.
- [x] Das Bild durch Antippen schließen und den Gruß bei allen anderen Bildern ausblenden.

## 69. Version 0.7.0 veröffentlichen

- [x] Abschiedsbilder im Release-Paket prüfen.
- [x] GitHub-Release mit deutschen Hinweisen und ZIP veröffentlichen.
- [x] Versionsprüfungen, Download und GitHub Pages kontrollieren.

## 70. Neutraler Feriengruß am letzten Schultag

- [x] Den Weihnachtsbutton aus Punkt 68 durch „Ferien“ mit einem Drachen und „Schöne Ferien!“ ersetzen. „Schulschluss“ bleibt unverändert.
- [x] Den Button nur am letzten Schultag vor Schulferien des eingestellten Bundeslands anzeigen. Wochenenden und gemeldete Feiertage überspringen.
- [x] Ohne Bundesland oder bestätigte Daten ausblenden und beim lokalen Tageswechsel neu prüfen.

## 71. Version 0.8.0 veröffentlichen

- [x] Ferienanzeige im Release-Paket prüfen.
- [x] GitHub-Release mit deutschen Hinweisen und ZIP veröffentlichen.
- [x] Versionsprüfungen, Download und GitHub Pages kontrollieren.
