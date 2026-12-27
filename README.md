# Lehrerhelfer

[Web-App öffnen](https://ansch38.github.io/teachershelper/)

## Auf dem iPad zum Home-Bildschirm hinzufügen

1. Öffne den Link oben in **Safari**.
2. Tippe auf **Teilen** und bei Bedarf auf **Mehr**.
3. Wähle **Zum Home-Bildschirm** und aktiviere **Als Web-App öffnen**, falls angeboten.
4. Tippe auf **Hinzufügen**. Öffne den Lehrerhelfer über das neue Symbol, solange du online bist.
5. Warte unter **Einstellungen → Web-App und Offlinebetrieb** auf „Offline bereit“. Teste den Offline-Start mit einer fiktiven Klasse und einem Testtermin.

[Anleitung von Apple](https://support.apple.com/de-de/guide/ipad/ipad8f1f7a29/ipados) · [Aktuelle Version und ZIP-Download](https://github.com/ansch38/teachershelper/releases/latest)

## Daten sichern und übertragen

Safari und die installierte Web-App können getrennte Datenbestände haben. Beim Löschen der Websitedaten oder durch Speicherbereinigung können Einträge verloren gehen.

- **Sicherung erstellen** unter Einstellungen speichert Klassenlisten, Kalender und Stundenpläne samt Pausen und Ausnahmen als unverschlüsselte JSON-Datei. Lege sie geschützt ab.
- **Sicherung laden** öffnet die Datei auf dem Zielgerät. Sichere vorher den bisherigen Stand und bestätige erst dann das Ersetzen.
- Anwesenheiten und persönliche Einstellungen bleiben im bisherigen Browser. Nach einem Wechsel der Klassenlisten können frühere Anwesenheiten unzugänglich sein.

## Updates und Offlinebetrieb

Unter **Einstellungen → Web-App und Offlinebetrieb** kannst du online nach Updates suchen. Sichere Eingaben und beende laufende Timer vor dem Neuladen. Mit „Später“ läuft die aktuelle Sitzung weiter. Nach dem Schließen aller App-Fenster kann das Update beim nächsten Start aktiv werden. Ferienabruf und externe Links benötigen Internet.

## Entwicklung

Zum lokalen Starten die Datei `index.html` im Browser öffnen. Die Anwendung benötigt keinen Build-Schritt.

### Web-App lokal testen

Im Projektordner mit Python 3 den lokalen Server starten.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Auf demselben Rechner `http://127.0.0.1:8080/` aufrufen. Unter **Einstellungen → Web-App und Offlinebetrieb** auf „Offline bereit“ warten. Den Server stoppen und dieselbe Adresse im selben Browserprofil erneut öffnen. Der Testserver ist nur auf diesem Rechner erreichbar. Beim direkten Öffnen von `index.html` über `file:` ist der Service Worker deaktiviert.

### Offline-Dateien pflegen

Bei Änderungen an Programmdateien die Cache-Version in `service-worker.js` erhöhen und neue lokale Abhängigkeiten in `files` aufnehmen. Nur Programmdateien werden vorab geladen. Alle URLs sind relativ zum Installationsverzeichnis. Bei einer fehlgeschlagenen Installation bleibt die bisherige Version aktiv.

### Versionierung

Der erste Eintrag in `projectHistory` in `pages/about.js` bestimmt die angezeigte Version.
Die Nummer besteht aus drei Teilen. Bei mehreren Änderungen zählt die größte Änderung.

- **Hauptversion** erhöhen, wenn eine Änderung mit bestehenden Daten oder Schnittstellen nicht kompatibel ist.
- **Nebenversion** für neue, kompatible Funktionen erhöhen.
- **Korrekturversion** für kompatible Fehlerkorrekturen erhöhen.

Beim Erhöhen einer Stelle alle rechts davon stehenden Stellen auf null setzen.
Während der Entwicklung trägt die nächste Version den Zusatz `-dev`.

### Veröffentlichung

1. Im obersten Eintrag den Zusatz `-dev` entfernen, das Veröffentlichungsdatum als `JJJJ-MM-TT` setzen und die Änderungen zusammenfassen. Frühere Veröffentlichungen darunter erhalten.
2. Die Infoseite prüfen. Mit Node.js lässt sich der geplante Tag vorab testen, zum Beispiel für Version 0.4.0 mit `export RELEASE_TAG=v0.4.0` und anschließend `cat pages/about.js scripts/check-release.js | node`.
3. Die Änderungen committen. Für Release-Archive nur versionierte Projektdateien verwenden. Den Tag im Format `vX.Y.Z` für genau diesen Commit auf GitHub bereitstellen. Vor dem Erstellen des Releases die erfolgreiche Versionsprüfung abwarten.
4. Beim Veröffentlichen des GitHub-Releases läuft die Prüfung erneut. Sie meldet Abweichungen zwischen Tag, sichtbarer Version und neuestem Releaseeintrag. Sie macht eine Veröffentlichung nicht automatisch rückgängig.
5. Für die nächste Entwicklung einen neuen Eintrag mit dem Zusatz `-dev` voranstellen.
